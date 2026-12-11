package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.adapters.out.legacy.core.data.dataStructure.RosterCell;
import com.divudi.adapters.out.legacy.core.data.dataStructure.RosterRow;
import com.divudi.adapters.out.legacy.core.data.dataStructure.RosterTable;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.hr.Roster;
import com.divudi.core.entity.hr.Shift;
import com.divudi.core.entity.hr.ShiftStaffRequirement;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.adapters.out.legacy.core.facade.ShiftFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import jakarta.inject.Inject;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class RosterGeneratorService implements Serializable {

    @Autowired
    @Lazy
    private StaffShiftFacade staffShiftFacade;

    @Autowired
    @Lazy
    private ShiftFacade shiftFacade;

    @Inject
    private PhDateController phDateController;

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public RosterTable generateRosterTable(Date fromDate, Date toDate, Roster roster) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateRosterTable — see lower::lir's module docs");
    }

    private int resolveRequiredCount(ShiftStaffRequirement req, Date date, DayType holidayType) {
        if (req == null) return 0;

        // Check holiday first (priority)
        if (holidayType != null) {
            if (holidayType == DayType.Poya)               return safe(req.getPoyaDayCount());
            if (holidayType == DayType.PublicHoliday)       return safe(req.getPublicHolidayCount());
            if (holidayType == DayType.MurchantileHoliday)  return safe(req.getMercantileHolidayCount());
        }

        // Fall back to weekday
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        switch (cal.get(Calendar.DAY_OF_WEEK)) {
            case Calendar.MONDAY:    return safe(req.getMondayCount());
            case Calendar.TUESDAY:   return safe(req.getTuesdayCount());
            case Calendar.WEDNESDAY: return safe(req.getWednesdayCount());
            case Calendar.THURSDAY:  return safe(req.getThursdayCount());
            case Calendar.FRIDAY:    return safe(req.getFridayCount());
            case Calendar.SATURDAY:  return safe(req.getSaturdayCount());
            case Calendar.SUNDAY:    return safe(req.getSundayCount());
            default:                 return 0;
        }
    }

    private int safe(Integer val) {
        return val != null ? val : 0;
    }

    private boolean isContinuousShift(Long staffId, Shift currentShift, Map<Long, Set<Long>> currentDayAssignments, Map<Long, Set<Long>> previousDayTracking) {
        // Case 1: Previous shift on same day
        Shift prevShift = currentShift.getPreviousShift();
        if (prevShift != null) {
            Set<Long> prevStaff = currentDayAssignments.getOrDefault(
                    prevShift.getId(), Collections.emptySet());
            if (prevStaff.contains(staffId)) {
                return true;
            }
        }

        // Case 2: First shift of day - check previous day's last shift
        if (currentShift.isFirstShift() || prevShift == null) {
            for (Set<Long> staffSet : previousDayTracking.values()) {
                if (staffSet.contains(staffId)) {
                    return true;
                }
            }
        }

        return false;
    }

    private Comparator<Staff> buildFairnessComparator(Map<Long, Integer> assignmentCounts, Map<Long, Date> lastAssignedDate) {
        return Comparator
                .comparingInt((Staff s) -> assignmentCounts.getOrDefault(s.getId(), 0))
                .thenComparing((Staff s) -> {
                    Date last = lastAssignedDate.get(s.getId());
                    return last != null ? last.getTime() : 0L;
                })
                .thenComparingLong(s -> s.getId());
    }

    private List<Shift> fetchActiveShiftsOrdered(Roster roster) {
        String jpql = ((("SELECT s FROM Shift s " + " WHERE s.roster = :r ") + " AND s.retired = false ") + " AND s.hideShift = false ") + " ORDER BY s.shiftOrder";
        HashMap<String, Object> m = new HashMap<>();
        m.put("r", roster);
        return shiftFacade.findByJpql(jpql, m);
    }

    private Map<Long, Set<Long>> loadPreviousDayAssignments(Date fromDate, List<Staff> allStaff, List<Shift> shifts) {
        Map<Long, Set<Long>> result = new HashMap<>();
        if (shifts.isEmpty() || allStaff.isEmpty()) {
            return result;
        }

        Calendar cal = Calendar.getInstance();
        cal.setTime(fromDate);
        cal.add(Calendar.DATE, -1);
        Date dayStart = clearTime(cal.getTime());

        cal.setTime(dayStart);
        cal.add(Calendar.DATE, 1);
        cal.add(Calendar.MILLISECOND, -1);
        Date dayEnd = cal.getTime();

        Shift lastShift = shifts.get(shifts.size() - 1);

        String jpql = "SELECT ss FROM StaffShift ss "
                + " WHERE ss.retired = false "
                + " AND ss.shift = :shift "
                + " AND ss.roster = :roster "
                + " AND ss.shiftDate >= :dayStart "
                + " AND ss.shiftDate <= :dayEnd";
        HashMap<String, Object> params = new HashMap<>();
        params.put("shift", lastShift);
        params.put("roster", lastShift.getRoster());
        params.put("dayStart", dayStart);
        params.put("dayEnd", dayEnd);

        List<StaffShift> records = staffShiftFacade.findByJpql(jpql, params);

        Set<Long> staffIds = new HashSet<>();
        if (records != null) {
            for (StaffShift ss : records) {
                if (ss.getStaff() != null && ss.getStaff().getId() != null) {
                    staffIds.add(ss.getStaff().getId());
                }
            }
        }
        if (!staffIds.isEmpty()) {
            result.put(lastShift.getId(), staffIds);
        }
        return result;
    }

    public RosterTable fetchExistingRosterTable(Date fromDate, Date toDate, Roster roster) {
        RosterTable result = new RosterTable();
        List<String> warnings = new ArrayList<>();

        if (roster == null || fromDate == null || toDate == null) {
            warnings.add("Roster, from date, and to date are required.");
            result.setWarnings(warnings);
            return result;
        }

        if (fromDate.after(toDate)) {
            warnings.add("From date must be before to date.");
            result.setWarnings(warnings);
            return result;
        }

        // --- Load shifts ---
        List<Shift> shifts = fetchActiveShiftsOrdered(roster);
        if (shifts.isEmpty()) {
            warnings.add("No active shifts found for this roster.");
            result.setWarnings(warnings);
            return result;
        }

        // --- Build date list ---
        List<Date> dates = buildDateList(fromDate, toDate);
        result.setDates(dates);

        // --- Bulk fetch all StaffShift records for this roster + date range ---
        Map<String, List<Staff>> cellMap = buildCellMap(roster, fromDate, toDate);

        // --- Pre-compute holiday types once per date ---
        Map<Long, DayType> holidayTypeMap = new HashMap<>();
        for (Date date : dates) {
            holidayTypeMap.put(clearTime(date).getTime(), phDateController.getHolidayType(date));
        }

        // --- Build rows (one per shift) ---
        for (Shift shift : shifts) {
            RosterRow row = new RosterRow();
            row.setShift(shift);
            row.setShiftName(shift.getName());
            row.setShiftOrder(shift.getShiftOrder());
            row.setDayOff(shift.isDayOff());
            row.setCells(new ArrayList<>());

            for (Date date : dates) {
                DayType holidayType = holidayTypeMap.get(clearTime(date).getTime());
                RosterCell cell = new RosterCell();
                cell.setDate(date);

                String key = shift.getId() + "_" + clearTime(date).getTime();
                List<Staff> assigned = cellMap.getOrDefault(key, new ArrayList<>());
                cell.setAssignedStaff(assigned);

                if (!shift.isDayOff()) {
                    int requiredCount = resolveRequiredCount(shift.getStaffRequirement(), date, holidayType);
                    cell.setRequiredCount(requiredCount);
                    if (assigned.size() < requiredCount) {
                        warnings.add("Understaffed: " + shift.getName()
                                + " on " + formatDate(date)
                                + " - need " + requiredCount
                                + ", have " + assigned.size());
                    }
                }

                row.getCells().add(cell);
            }

            result.getRows().add(row);
        }

        result.setWarnings(warnings);
        return result;
    }

    private Map<String, List<Staff>> buildCellMap(Roster roster, Date fromDate, Date toDate) {
        Map<String, List<Staff>> cellMap = new HashMap<>();

        String jpql = "SELECT ss FROM StaffShift ss "
                + " WHERE ss.retired = false "
                + " AND ss.roster = :roster "
                + " AND ss.shiftDate >= :fromDate "
                + " AND ss.shiftDate <= :toDate";
        HashMap<String, Object> params = new HashMap<>();
        params.put("roster", roster);
        params.put("fromDate", clearTime(fromDate));
        params.put("toDate", clearTime(toDate));

        List<StaffShift> records = staffShiftFacade.findByJpql(jpql, params);
        if (records == null) return cellMap;

        for (StaffShift ss : records) {
            if (ss.getShift() == null || ss.getStaff() == null) continue;
            String key = ss.getShift().getId() + "_" + clearTime(ss.getShiftDate()).getTime();
            cellMap.computeIfAbsent(key, k -> new ArrayList<>()).add(ss.getStaff());
        }

        return cellMap;
    }

    private Date clearTime(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        return cal.getTime();
    }

    private List<Date> buildDateList(Date from, Date to) {
        List<Date> dates = new ArrayList<>();
        Calendar cal = Calendar.getInstance();
        cal.setTime(from);
        while (!cal.getTime().after(to)) {
            dates.add(cal.getTime());
            cal.add(Calendar.DATE, 1);
        }
        return dates;
    }

    private String formatDate(Date date) {
        java.text.SimpleDateFormat sdf = new java.text.SimpleDateFormat("yyyy-MM-dd");
        return sdf.format(date);
    }

    private void populateDayType(StaffShift ss) {
        DayType shiftDayType = ss.getShift() != null ? ss.getShift().getDayType() : null;
        DayType resolved = shiftDayType == DayType.DayOff
                ? shiftDayType
                : phDateController.getHolidayType(ss.getShiftDate());
        ss.setDayType(resolved != null ? resolved : shiftDayType);
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void replaceRosterShifts(Roster roster, Date fromDate, Date toDate, RosterTable rosterTable, WebUser retirer) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for replaceRosterShifts — see lower::lir's module docs");
    }
}
