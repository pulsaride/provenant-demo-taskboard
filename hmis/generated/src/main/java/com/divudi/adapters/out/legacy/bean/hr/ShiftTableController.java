package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.DateGroup;
import com.divudi.adapters.out.legacy.core.data.dataStructure.RosterCell;
import com.divudi.adapters.out.legacy.core.data.dataStructure.RosterRow;
import com.divudi.adapters.out.legacy.core.data.dataStructure.RosterTable;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.Roster;
import com.divudi.core.entity.hr.Shift;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftHistoryFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.Iterator;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ShiftTableController implements Serializable {

    Date fromDate;

    Date toDate;

    Roster roster;

    Shift shift;

    StaffShift staffShift;

    RosterTable rosterTable;

    private List<DateGroup> dateGroups = new ArrayList<>();

    private String viewMode = "ALL";

    private Long selectedFilterStaffId;

    private Staff selectedFilterStaff;

    @Autowired
    @Lazy
    RosterGeneratorService rosterGeneratorService;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    @Inject
    SessionController sessionController;

    @Inject
    ShiftController shiftController;

    boolean all;

    Staff staff;

    private Integer activeDateIndex = -1;

    private RosterCell addingToCell;

    private Shift addingToShift;

    private Long staffToAddId;

    private List<Staff> availableStaffForAdd;

    private Long selectedShiftId;

    @Inject
    PhDateController phDateController;

    @Autowired
    @Lazy
    StaffShiftHistoryFacade staffShiftHistoryFacade;
    // TODO(methods_dropped_legacy_signature: onShiftChange)

    public void makeNull() {
        fromDate = null;
        toDate = null;
        roster = null;
        rosterTable = null;
        clearAddDialogState();
        dateGroups = new ArrayList<>();
        viewMode = "ALL";
        selectedFilterStaffId = null;
        selectedFilterStaff = null;
    }

    public void makeTableNull() {
        rosterTable = null;
        clearAddDialogState();
        dateGroups = new ArrayList<>();
    }

    // TODO(body: retention_calls_stubbed_member:generateRosterTable)
    public void generateAutoRoster() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateAutoRoster — see lower::lir's module docs");
    }

    public void fetchShiftTable() {
        if (roster == null) {
            JsfUtil.addErrorMessage("Please select a roster.");
            return;
        }
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select from and to dates.");
            return;
        }
        rosterTable = rosterGeneratorService.fetchExistingRosterTable(fromDate, toDate, roster);
        if (rosterTable != null && rosterTable.getWarnings() != null) {
            for (String w : rosterTable.getWarnings()) {
                JsfUtil.addErrorMessage(w);
            }
        }
        if (rosterTable == null || rosterTable.getRows() == null || rosterTable.getRows().isEmpty()) {
            JsfUtil.addErrorMessage("No existing roster data found for the selected period.");
        }
        rebuildDateGroups();
    }

    public void selectRosterLstener() {
        makeTableNull();
        selectedFilterStaffId = null;
        selectedFilterStaff = null;
        getShiftController().setCurrentRoster(roster);
    }

    public List<DateGroup> getDateGroups() {
        return dateGroups;
    }

    private void rebuildDateGroups() {
        dateGroups = new ArrayList<>();
        if (rosterTable == null || rosterTable.getDates() == null
                || rosterTable.getRows() == null) {
            return;
        }

        for (int dateIdx = 0; dateIdx < rosterTable.getDates().size(); dateIdx++) {
            Date d = rosterTable.getDates().get(dateIdx);
            DateGroup group = new DateGroup(d);

            for (RosterRow row : rosterTable.getRows()) {
                if (row.getCells() == null) continue;
                if (dateIdx >= row.getCells().size()) continue;

                RosterCell cell = row.getCells().get(dateIdx);
                DateGroup.ShiftGroup sg = new DateGroup.ShiftGroup(
                        row.getShift(),
                        row.getShiftName(),
                        cell
                );
                group.getShiftGroups().add(sg);
            }

            dateGroups.add(group);
        }
    }

    public List<Shift> getAvailableShifts() {
        List<Shift> shifts = new ArrayList<>();
        if (rosterTable == null || rosterTable.getRows() == null) return shifts;
        for (RosterRow row : rosterTable.getRows()) {
            if (row.getShift() == null) continue;
            if (row.isDayOff() || row.getShift().isDayOff()) continue;
            shifts.add(row.getShift());
        }
        return shifts;
    }

    public void changeStaffShift(RosterCell currentCell, Staff staffMember, Long targetShiftId) {
        if (currentCell == null || staffMember == null || targetShiftId == null) {
            return;
        }

        Shift currentShift = findShiftForCell(currentCell);
        if (currentShift != null && targetShiftId.equals(currentShift.getId())) {
            return; // no-op: same shift
        }

        RosterCell targetCell = findCellForShiftAndDate(targetShiftId, currentCell.getDate());
        if (targetCell == null) {
            JsfUtil.addErrorMessage("Target shift not found.");
            return;
        }

        // Prevent duplicate in target
        if (targetCell.getAssignedStaff() != null) {
            for (Staff s : targetCell.getAssignedStaff()) {
                if (s != null && s.getId() != null
                        && s.getId().equals(staffMember.getId())) {
                    JsfUtil.addErrorMessage(staffLabel(staffMember)
                            + " is already in that shift.");
                    return;
                }
            }
        }

        removeStaffById(currentCell, staffMember.getId());

        if (targetCell.getAssignedStaff() == null) {
            targetCell.setAssignedStaff(new ArrayList<>());
        }
        targetCell.getAssignedStaff().add(staffMember);
        rebuildDateGroups();
    }

    public void removeStaffFromCell(RosterCell cell, Staff staffMember) {
        if (cell == null || staffMember == null) return;
        removeStaffById(cell, staffMember.getId());
        rebuildDateGroups();
    }

    private void removeStaffById(RosterCell cell, Long staffId) {
        if (cell == null || staffId == null) return;
        if (cell.getAssignedStaff() == null) return;
        Iterator<Staff> it = cell.getAssignedStaff().iterator();
        while (it.hasNext()) {
            Staff s = it.next();
            if (s != null && s.getId() != null && s.getId().equals(staffId)) {
                it.remove();
                return;
            }
        }
    }

    private Shift findShiftForCell(RosterCell cell) {
        if (cell == null || rosterTable == null || rosterTable.getRows() == null) {
            return null;
        }
        for (RosterRow row : rosterTable.getRows()) {
            if (row.getCells() == null) continue;
            for (RosterCell c : row.getCells()) {
                if (c == cell) return row.getShift();
            }
        }
        return null;
    }

    private RosterCell findCellForShiftAndDate(Long shiftId, Date date) {
        if (shiftId == null || date == null || rosterTable == null
                || rosterTable.getRows() == null) {
            return null;
        }
        Date target = clearTime(date);
        for (RosterRow row : rosterTable.getRows()) {
            if (row.getShift() == null || row.getShift().getId() == null) continue;
            if (!row.getShift().getId().equals(shiftId)) continue;
            if (row.getCells() == null) continue;
            for (RosterCell c : row.getCells()) {
                if (c.getDate() != null && clearTime(c.getDate()).equals(target)) {
                    return c;
                }
            }
        }
        return null;
    }

    public Long getSelectedShiftId() {
        return selectedShiftId;
    }

    public void setSelectedShiftId(Long selectedShiftId) {
        this.selectedShiftId = selectedShiftId;
    }

    // TODO(body: retention_calls_stubbed_member:refreshAvailableStaffForAdd)
    public void openAddStaffDialog(RosterCell cell, Shift shiftParam) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for openAddStaffDialog — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    private void refreshAvailableStaffForAdd() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refreshAvailableStaffForAdd — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:refreshAvailableStaffForAdd)
    public void confirmAddStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for confirmAddStaff — see lower::lir's module docs");
    }

    private String findSameDayAssignment(Long staffId, Date date, RosterCell excludeCell) {
        if (staffId == null || date == null) return null;
        if (rosterTable == null || rosterTable.getRows() == null) return null;
    
        Date target = clearTime(date);
    
        for (RosterRow row : rosterTable.getRows()) {
            if (row.getCells() == null) continue;
            for (RosterCell c : row.getCells()) {
                if (c == excludeCell) continue;
                if (c.getDate() == null) continue;
                if (!clearTime(c.getDate()).equals(target)) continue;
                if (c.getAssignedStaff() == null) continue;
                for (Staff s : c.getAssignedStaff()) {
                    if (s != null && s.getId() != null
                            && s.getId().equals(staffId)) {
                        return row.getShiftName();
                    }
                }
            }
        }
        return null;
    }

    private void clearAddDialogState() {
        addingToCell = null;
        addingToShift = null;
        staffToAddId = null;
        availableStaffForAdd = null;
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

    // TODO(body: retention_calls_stubbed_member:replaceRosterShifts)
    public void save() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for save — see lower::lir's module docs");
    }

    // onShiftChange() not reproduced: its real signature needs jakarta.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void onFilterStaffChange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onFilterStaffChange — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public List<Staff> getRosterStaffList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getRosterStaffList — see lower::lir's module docs");
    }

    public void toggleStaffInCell(RosterCell cell) {
        if (cell == null || selectedFilterStaff == null) return;
    
        if (isStaffAssignedToCell(cell)) {
            removeStaffById(cell, selectedFilterStaff.getId());
        } else {
            String conflictShift = findSameDayAssignment(
                    selectedFilterStaff.getId(), cell.getDate(), cell);
            if (conflictShift != null) {
                JsfUtil.addErrorMessage("Warning: " + staffLabel(selectedFilterStaff)
                        + " is also assigned to " + conflictShift + " on this day.");
            }
            if (cell.getAssignedStaff() == null) {
                cell.setAssignedStaff(new ArrayList<>());
            }
            cell.getAssignedStaff().add(selectedFilterStaff);
        }
        rebuildDateGroups();
    }

    public boolean isStaffAssignedToCell(RosterCell cell) {
        if (cell == null || selectedFilterStaff == null) return false;
        if (cell.getAssignedStaff() == null) return false;
        for (Staff s : cell.getAssignedStaff()) {
            if (s != null && s.getId() != null
                    && s.getId().equals(selectedFilterStaff.getId())) {
                return true;
            }
        }
        return false;
    }

    public String staffLabel(Staff s) {
        if (s == null) return "(unknown)";

        // --- name part ---
        String name = "";
        if (s.getPerson() != null && s.getPerson().getName() != null
                && !s.getPerson().getName().trim().isEmpty()) {
            name = s.getPerson().getName().trim();
        } else {
            name = "Staff #" + (s.getId() != null ? s.getId() : "?");
        }

        // --- code part (read-only; avoids Staff.getCode() side effect) ---
        String code = s.getCodeRaw();
        if (code == null || code.trim().isEmpty()) {
            // Mirror getCode()'s name-based fallback, but WITHOUT writing back.
            if (s.getPerson() != null && s.getPerson().getName() != null
                    && !s.getPerson().getName().trim().isEmpty()) {
                String temName = s.getPerson().getName() + "      ";
                code = temName.substring(0, 5);
            } else {
                code = s.getId() != null ? String.valueOf(s.getId()) : "?";
            }
        } else {
            code = code.trim();
        }

        return name + " (" + code + ")";
    }

    public ShiftController getShiftController() {
        return shiftController;
    }

    public void setShiftController(ShiftController shiftController) {
        this.shiftController = shiftController;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }

    public Roster getRoster() {
        return roster;
    }

    public void setRoster(Roster roster) {
        this.roster = roster;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public StaffShiftFacade getStaffShiftFacade() {
        return staffShiftFacade;
    }

    public void setStaffShiftFacade(StaffShiftFacade staffShiftFacade) {
        this.staffShiftFacade = staffShiftFacade;
    }

    public boolean isAll() {
        return all;
    }

    public void setAll(boolean all) {
        this.all = all;
    }

    public StaffShiftHistoryFacade getStaffShiftHistoryFacade() {
        return staffShiftHistoryFacade;
    }

    public void setStaffShiftHistoryFacade(StaffShiftHistoryFacade staffShiftHistoryFacade) {
        this.staffShiftHistoryFacade = staffShiftHistoryFacade;
    }

    public Shift getShift() {
        return shift;
    }

    public void setShift(Shift shift) {
        this.shift = shift;
    }

    public StaffShift getStaffShift() {
        return staffShift;
    }

    public void setStaffShift(StaffShift staffShift) {
        this.staffShift = staffShift;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public RosterTable getRosterTable() {
        return rosterTable;
    }

    public void setRosterTable(RosterTable rosterTable) {
        this.rosterTable = rosterTable;
    }

    public RosterCell getAddingToCell() {
        return addingToCell;
    }

    public void setAddingToCell(RosterCell addingToCell) {
        this.addingToCell = addingToCell;
    }

    public Shift getAddingToShift() {
        return addingToShift;
    }

    public void setAddingToShift(Shift addingToShift) {
        this.addingToShift = addingToShift;
    }

    public Long getStaffToAddId() {
        return staffToAddId;
    }

    public void setStaffToAddId(Long staffToAddId) {
        this.staffToAddId = staffToAddId;
    }

    public List<Staff> getAvailableStaffForAdd() {
        if (availableStaffForAdd == null) {
            availableStaffForAdd = new ArrayList<>();
        }
        return availableStaffForAdd;
    }

    public void setAvailableStaffForAdd(List<Staff> availableStaffForAdd) {
        this.availableStaffForAdd = availableStaffForAdd;
    }

    public Integer getActiveDateIndex() {
        return activeDateIndex;
    }

    public void setActiveDateIndex(Integer activeDateIndex) {
        this.activeDateIndex = activeDateIndex;
    }

    public String getViewMode() {
        return viewMode;
    }

    public void setViewMode(String viewMode) {
        this.viewMode = viewMode;
    }

    public Long getSelectedFilterStaffId() {
        return selectedFilterStaffId;
    }

    public void setSelectedFilterStaffId(Long selectedFilterStaffId) {
        this.selectedFilterStaffId = selectedFilterStaffId;
    }

    public Staff getSelectedFilterStaff() {
        return selectedFilterStaff;
    }

    public void setSelectedFilterStaff(Staff selectedFilterStaff) {
        this.selectedFilterStaff = selectedFilterStaff;
    }
}
