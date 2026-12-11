package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.dto.PatientEncounterDto;
import com.divudi.core.data.dto.SurgeryCostEstimationDTO;
import com.divudi.core.data.dto.SurgeryCostSummaryDTO;
import com.divudi.core.data.inward.PatientEncounterComponentType;
import com.divudi.domain.core.data.inward.SurgeryBillType;
import com.divudi.domain.core.data.inward.TheatreOccupancyStatus;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.core.entity.inward.SurgeryType;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.EncounterComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientTransferRequestFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.itextpdf.text.Document;
import com.itextpdf.text.Element;
import com.itextpdf.text.Font;
import com.itextpdf.text.FontFactory;
import com.itextpdf.text.PageSize;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Phrase;
import com.itextpdf.text.Rectangle;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.ByteArrayOutputStream;
import java.io.OutputStream;
import java.io.Serializable;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFDataFormat;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import software.xdev.chartjs.model.charts.BarChart;
import software.xdev.chartjs.model.color.RGBAColor;
import software.xdev.chartjs.model.data.BarData;
import software.xdev.chartjs.model.dataset.BarDataset;
import software.xdev.chartjs.model.options.BarOptions;
import software.xdev.chartjs.model.options.Legend;
import software.xdev.chartjs.model.options.Plugins;
import software.xdev.chartjs.model.options.Title;
import software.xdev.chartjs.model.options.scale.Scales;
import software.xdev.chartjs.model.options.scale.cartesian.linear.LinearScaleOptions;

@Named
@SessionScope
public class SurgeryCostReportController implements Serializable {

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private EncounterComponentFacade encounterComponentFacade;

    @Autowired
    @Lazy
    private PatientTransferRequestFacade patientTransferRequestFacade;

    @Autowired
    @Lazy
    PatientRoomFacade patientRoomFacade;

    private Institution institution;

    private Institution site;

    private Department department;

    private Date fromDate;

    private Date toDate;

    private SurgeryType surgeryType;

    private Item surgeryItem;

    private PatientEncounterDto selectedPatient;

    private Staff selectedAdmitDoctor;

    private Staff selectedSurgeon;

    private Staff selectedAssistantSurgeon;

    private RoomFacilityCharge selectedOtRoom;

    private TheatreOccupancyStatus selectedSurgeryStatus;

    private String surgeryCostEstimationReportType;

    private List<SurgeryCostEstimationDTO> surgeryCostEstimationList;

    private List<SurgeryCostSummaryDTO> surgeryCostSummaryList;

    private String surgeryCostBarChartModel;

    private static final int IN_CLAUSE_BATCH_SIZE = 1000;

    private static final List<BillTypeAtomic> DRUG_CHARGE_BILL_TYPES = Arrays.asList(
            BillTypeAtomic.PHARMACY_DIRECT_ISSUE,
            BillTypeAtomic.PHARMACY_DIRECT_ISSUE_CANCELLED,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION
    );

    public TheatreOccupancyStatus[] getTheatreOccupancyStatusValues() {
        return TheatreOccupancyStatus.values();
    }

    public String getTheatreOccupancyStatusLabel(TheatreOccupancyStatus status) {
        return status == null ? "" : status.getLabel();
    }

    private boolean isSummaryMode() {
        return surgeryCostEstimationReportType != null
                && !surgeryCostEstimationReportType.isEmpty()
                && !"detail".equals(surgeryCostEstimationReportType);
    }

    private String getSurgeryCostEstimationReportTypeLabel() {
        if (surgeryCostEstimationReportType == null) {
            return "Detail";
        }
        switch (surgeryCostEstimationReportType) {
            case "bySurgeon":
                return "Summary By Surgeon";
            case "bySurgeryType":
                return "Summary By Surgery Type";
            case "bySurgeonAndService":
                return "Summary By Surgeon and Service";
            case "byOtRoom":
                return "Summary By OT Room";
            default:
                return surgeryCostEstimationReportType;
        }
    }

    public String getSurgeryCostBarChartModel() {
        return surgeryCostBarChartModel;
    }

    public void setSurgeryCostBarChartModel(String surgeryCostBarChartModel) {
        this.surgeryCostBarChartModel = surgeryCostBarChartModel;
    }

    public void processSurgeryCostEstimationReport() {
        surgeryCostEstimationList = new ArrayList<>();
        surgeryCostSummaryList = new ArrayList<>();
        surgeryCostBarChartModel = null;

        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select both From and To dates.");
            return;
        }

        boolean isSummaryMode = isSummaryMode();

        if (isSummaryMode) {
            fetchSurgeryCostSummary(surgeryCostEstimationReportType);
            createSurgeryCostEstimationChart();
            return;
        }

        List<SurgeryCostEstimationDTO> list = fetchBaseSurgeryCostEstimationList();
        if (list == null || list.isEmpty()) {
            JsfUtil.addErrorMessage("No records found.");
            return;
        }

        ReportLookups lookups = buildLookups(list);

        enrichSurgeonsAndAssistants(lookups.procIds, lookups.dtosByProcId);
        enrichOtRoomAndStatus(lookups.billIds, lookups.dtoByBillId);
        enrichChildBillCharges(lookups.billIds, lookups.dtoByBillId);
        enrichRoomCharges(lookups.procIds, lookups.dtosByProcId);
        enrichDrugCharges(lookups.peIds, lookups.dtosByPeId);

        computeTotals(list);

        surgeryCostEstimationList = list;
        createSurgeryCostEstimationChart();
    }

    @SuppressWarnings(value = "unchecked")
    private List<SurgeryCostEstimationDTO> fetchBaseSurgeryCostEstimationList() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(1024);

        // bedNo sources from room.roomFacilityCharge.room.name (the actual bed/room
        // number, e.g. "Room 103") - the same path NursingWorkBenchController uses
        // for its bed display. PatientRoom.name (the pre-refactor field) is never
        // populated in practice (verified: NULL on all 64 currently-admitted
        // patients locally); RoomFacilityCharge.name is a compound facility label
        // (e.g. "Room 103 wom"), not a bed number.
        jpql.append("SELECT new com.divudi.core.data.dto.SurgeryCostEstimationDTO( ")
                .append("sb.id, proc.id, admission.patient.phn, admission.patient.person.name, ")
                .append("admission.bhtNo, admission.dateOfAdmission, room.roomFacilityCharge.room.name, ")
                .append("item.name, cat.name, admission.id) ")
                .append("FROM BilledBill sb ")
                .append("JOIN sb.procedure proc ")
                .append("JOIN proc.item item ")
                .append("LEFT JOIN item.category cat ")
                .append("JOIN sb.patientEncounter admission ")
                .append("LEFT JOIN admission.currentPatientRoom room ")
                .append("WHERE sb.retired = false ")
                .append("AND sb.cancelled = false ")
                .append("AND sb.billType = :surgeryBillType ")
                .append("AND admission.discharged = true ")
                .append("AND admission.dateOfDischarge BETWEEN :fromDate AND :toDate ")
                .append("AND NOT EXISTS ( ")
                .append("  SELECT cb.id FROM CancelledBill cb ")
                .append("  WHERE cb.retired = false AND cb.billedBill = sb) ");

        params.put("surgeryBillType", BillType.SurgeryBill);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);

        appendOptionalFilters(jpql, params);

        jpql.append(" ORDER BY admission.dateOfDischarge ASC ");

        return (List<SurgeryCostEstimationDTO>) billFacade.findDTOsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    private void appendOptionalFilters(StringBuilder jpql, Map<String, Object> params) {
        if (institution != null) {
            jpql.append(" AND sb.institution = :institution ");
            params.put("institution", institution);
        }
        if (site != null) {
            jpql.append(" AND sb.department.site = :site ");
            params.put("site", site);
        }
        if (department != null) {
            jpql.append(" AND sb.department = :department ");
            params.put("department", department);
        }
        if (surgeryType != null) {
            jpql.append(" AND item.category = :surgeryType ");
            params.put("surgeryType", surgeryType);
        }
        if (surgeryItem != null) {
            jpql.append(" AND item = :surgeryItem ");
            params.put("surgeryItem", surgeryItem);
        }

        // Prefer an exact PHN match - selectedPatient comes from a
        // forceSelection="true" autocomplete, so the user has already picked
        // one specific patient; a name substring match could silently widen
        // the filter to other patients sharing part of that name.
        if (selectedPatient != null && selectedPatient.getPhn() != null && !selectedPatient.getPhn().trim().isEmpty()) {
            jpql.append(" AND admission.patient.phn = :selectedPatientPhn ");
            params.put("selectedPatientPhn", selectedPatient.getPhn().trim());
        } else {
            String patientSearchTerm = resolvePatientSearchTerm();
            if (patientSearchTerm != null) {
                jpql.append(" AND (LOWER(admission.patient.person.name) LIKE :pn ")
                        .append("     OR LOWER(admission.patient.phn) LIKE :pn) ");
                params.put("pn", "%" + patientSearchTerm + "%");
            }
        }

        if (selectedAdmitDoctor != null) {
            jpql.append(" AND admission.referringDoctor = :selectedAdmitDoctor ");
            params.put("selectedAdmitDoctor", selectedAdmitDoctor);
        }
        if (selectedSurgeon != null) {
            jpql.append(" AND EXISTS (SELECT ec.id FROM EncounterComponent ec ")
                    .append("   WHERE ec.patientEncounter = proc AND ec.retired = false ")
                    .append("     AND ec.patientEncounterComponentType = com.divudi.core.data.inward.PatientEncounterComponentType.Performed_By ")
                    .append("     AND ec.staff = :selectedSurgeon) ");
            params.put("selectedSurgeon", selectedSurgeon);
        }
        if (selectedAssistantSurgeon != null) {
            jpql.append(" AND EXISTS (SELECT ec.id FROM EncounterComponent ec ")
                    .append("   WHERE ec.patientEncounter = proc AND ec.retired = false ")
                    .append("     AND ec.patientEncounterComponentType = com.divudi.core.data.inward.PatientEncounterComponentType.Assisted_by ")
                    .append("     AND ec.staff = :selectedAssistantSurgeon) ");
            params.put("selectedAssistantSurgeon", selectedAssistantSurgeon);
        }
        if (selectedOtRoom != null) {
            jpql.append(" AND EXISTS (SELECT ptr.id FROM PatientTransferRequest ptr ")
                    .append("   WHERE ptr.surgeryBill = sb AND ptr.retired = false ")
                    .append("     AND ptr.id = (SELECT MAX(ptr2.id) FROM PatientTransferRequest ptr2 ")
                    .append("       WHERE ptr2.surgeryBill = sb AND ptr2.retired = false) ")
                    .append("     AND ptr.toRoomFacilityCharge = :selectedOtRoom) ");
            params.put("selectedOtRoom", selectedOtRoom);
        }
        if (selectedSurgeryStatus != null) {
            jpql.append(" AND EXISTS (SELECT ptr.id FROM PatientTransferRequest ptr ")
                    .append("   WHERE ptr.surgeryBill = sb AND ptr.retired = false ")
                    .append("     AND ptr.id = (SELECT MAX(ptr2.id) FROM PatientTransferRequest ptr2 ")
                    .append("       WHERE ptr2.surgeryBill = sb AND ptr2.retired = false) ")
                    .append("     AND ptr.theatreOccupancyStatus = :selectedSurgeryStatus) ");
            params.put("selectedSurgeryStatus", selectedSurgeryStatus);
        }
    }

    private String resolvePatientSearchTerm() {
        if (selectedPatient == null) {
            return null;
        }
        if (selectedPatient.getPatientName() != null && !selectedPatient.getPatientName().trim().isEmpty()) {
            return selectedPatient.getPatientName().trim().toLowerCase();
        }
        if (selectedPatient.getPhn() != null && !selectedPatient.getPhn().trim().isEmpty()) {
            return selectedPatient.getPhn().trim().toLowerCase();
        }
        return null;
    }

    private ReportLookups buildLookups(List<SurgeryCostEstimationDTO> list) {
        ReportLookups lookups = new ReportLookups();
        for (SurgeryCostEstimationDTO dto : list) {
            initializeDtoDefaults(dto);
            lookups.billIds.add(dto.getSurgeryBillId());
            lookups.procIds.add(dto.getProcedureId());
            lookups.dtoByBillId.put(dto.getSurgeryBillId(), dto);
            lookups.dtosByProcId.computeIfAbsent(dto.getProcedureId(), k -> new ArrayList<>()).add(dto);
            if (dto.getAdmissionId() != null) {
                lookups.peIds.add(dto.getAdmissionId());
                lookups.dtosByPeId.computeIfAbsent(dto.getAdmissionId(), k -> new ArrayList<>()).add(dto);
            }
        }
        return lookups;
    }

    private void initializeDtoDefaults(SurgeryCostEstimationDTO dto) {
        dto.setTotalHospitalCharge(0.0);
        dto.setProfessionalCharge(0.0);
        dto.setTotalAmount(0.0);
        dto.setBillDiscount(0.0);
        dto.setNetAmount(0.0);
        dto.setRoomCharges(0.0);
        dto.setDrugCharges(0.0);
    }

    private void enrichSurgeonsAndAssistants(Set<Long> procIds, Map<Long, List<SurgeryCostEstimationDTO>> dtosByProcId) {
        if (procIds.isEmpty()) {
            return;
        }

        // Resolves via the staff's linked person only. The pre-refactor
        // resolveStaffName(ec) had a second fallback to ec.getStaff().getName(),
        // but Staff.name is @Transient (never mapped to a column, and never
        // populated anywhere in this codebase - confirmed via grep and via a
        // live JPQL failure: "st.name cannot be resolved to a valid type"),
        // so that fallback was always a no-op producing "" in practice. Does
        // NOT fall back to the bill fee's (possibly different) staff.
        String ecJpql = "SELECT ec.patientEncounter.id, ec.patientEncounterComponentType, "
                + " stp.title, stp.name "
                + "FROM EncounterComponent ec "
                + "LEFT JOIN ec.staff st LEFT JOIN st.person stp "
                + "WHERE ec.retired = false AND ec.patientEncounter.id IN :procIds "
                + "AND ec.patientEncounterComponentType IN (:perfType, :asstType)";

        for (List<Long> batch : partition(procIds, IN_CLAUSE_BATCH_SIZE)) {
            Map<String, Object> params = new HashMap<>();
            params.put("procIds", batch);
            params.put("perfType", PatientEncounterComponentType.Performed_By);
            params.put("asstType", PatientEncounterComponentType.Assisted_by);

            List<Object[]> rows = encounterComponentFacade.findAggregates(ecJpql, params);
            if (rows == null) {
                continue;
            }

            for (Object[] row : rows) {
                Long procId = (Long) row[0];
                PatientEncounterComponentType type = (PatientEncounterComponentType) row[1];
                com.divudi.core.data.Title personTitle = (com.divudi.core.data.Title) row[2];
                String personName = (String) row[3];

                String fullName = (personName != null && !personName.trim().isEmpty())
                        ? (personTitle != null ? personTitle.getLabel() : "") + personName.trim()
                        : "";

                List<SurgeryCostEstimationDTO> targetDtos = dtosByProcId.get(procId);
                if (targetDtos == null) {
                    continue;
                }
                boolean isPerformer = type == PatientEncounterComponentType.Performed_By;
                for (SurgeryCostEstimationDTO dto : targetDtos) {
                    if (isPerformer) {
                        dto.setSurgeonName(fullName);
                    } else if (type == PatientEncounterComponentType.Assisted_by) {
                        dto.setAssistantSurgeonName(fullName);
                    }
                }
            }
        }
    }

    private void enrichOtRoomAndStatus(Set<Long> billIds, Map<Long, SurgeryCostEstimationDTO> dtoByBillId) {
        if (billIds.isEmpty()) {
            return;
        }

        // Room name and status must come from the SAME PatientTransferRequest
        // row (the single latest one per bill, by id) - independently
        // overwriting each field from every row (regardless of status) let a
        // stale room pair with a newer status or vice versa.
        String ptrJpql = "SELECT ptr.surgeryBill.id, ptr.theatreOccupancyStatus, ptr.toRoomFacilityCharge.name "
                + "FROM PatientTransferRequest ptr "
                + "WHERE ptr.retired = false "
                + "AND ptr.surgeryBill.id IN :billIds "
                + "AND ptr.id = (SELECT MAX(ptr2.id) FROM PatientTransferRequest ptr2 "
                + "  WHERE ptr2.surgeryBill.id = ptr.surgeryBill.id AND ptr2.retired = false)";

        for (List<Long> batch : partition(billIds, IN_CLAUSE_BATCH_SIZE)) {
            Map<String, Object> params = new HashMap<>();
            params.put("billIds", batch);

            List<Object[]> rows = patientTransferRequestFacade.findAggregates(ptrJpql, params);
            if (rows == null) {
                continue;
            }

            for (Object[] row : rows) {
                Long billId = (Long) row[0];
                TheatreOccupancyStatus status = (TheatreOccupancyStatus) row[1];
                String roomName = (String) row[2];

                SurgeryCostEstimationDTO dto = dtoByBillId.get(billId);
                if (dto == null) {
                    continue;
                }
                dto.setOtRoomName(roomName);
                dto.setSurgeryStatusLabel(status != null ? getTheatreOccupancyStatusLabel(status) : null);
            }
        }
    }

    private void enrichChildBillCharges(Set<Long> billIds, Map<Long, SurgeryCostEstimationDTO> dtoByBillId) {
        if (billIds.isEmpty()) {
            return;
        }

        String childJpql = "SELECT b.forwardReferenceBill.id, b.surgeryBillType, SUM(b.netTotal), SUM(b.discount) "
                + "FROM Bill b WHERE b.retired = false AND b.cancelled = false "
                + "AND b.forwardReferenceBill.id IN :billIds "
                + "GROUP BY b.forwardReferenceBill.id, b.surgeryBillType";

        for (List<Long> batch : partition(billIds, IN_CLAUSE_BATCH_SIZE)) {
            Map<String, Object> params = new HashMap<>();
            params.put("billIds", batch);

            List<Object[]> childBillsAgg = billFacade.findAggregates(childJpql, params);
            if (childBillsAgg == null) {
                continue;
            }

            for (Object[] row : childBillsAgg) {
                Long parentId = (Long) row[0];
                SurgeryBillType sbType = (SurgeryBillType) row[1];
                double net = toDouble(row[2]);
                double discount = toDouble(row[3]);

                SurgeryCostEstimationDTO dto = dtoByBillId.get(parentId);
                if (dto == null) {
                    continue;
                }
                if (sbType == SurgeryBillType.ProfessionalFee) {
                    dto.setProfessionalCharge(dto.getProfessionalCharge() + net);
                    dto.setBillDiscount(dto.getBillDiscount() + discount);
                } else if (sbType == SurgeryBillType.Service
                        || sbType == SurgeryBillType.PharmacyItem
                        || sbType == SurgeryBillType.TimedService) {
                    dto.setTotalHospitalCharge(dto.getTotalHospitalCharge() + net);
                    dto.setBillDiscount(dto.getBillDiscount() + discount);
                }
            }
        }
    }

    private void enrichRoomCharges(Set<Long> procIds, Map<Long, List<SurgeryCostEstimationDTO>> dtosByProcId) {
        if (procIds.isEmpty()) {
            return;
        }

        String roomJpql
                = "SELECT p.patientEncounter.id, "
                + " SUM(p.calculatedRoomCharge - p.discountRoomCharge) "
                + "   + SUM(p.calculatedMoCharge - p.discountMoCharge) "
                + "   + SUM(p.calculatedNursingCharge - p.discountNursingCharge) "
                + "   + SUM(p.calculatedMaintainCharge - p.discountMaintainCharge) "
                + "   + SUM(p.calculatedMedicalCareCharge - p.discountMedicalCareCharge) "
                + "   + SUM(p.calculatedAdministrationCharge - p.discountAdministrationCharge) "
                + "   + SUM(p.calculatedLinenCharge - p.discountLinenCharge) "
                + "   + SUM(COALESCE(( "
                + "         SELECT SUM(t.calculatedCharge - t.discountCharge) "
                + "         FROM PatientRoomTimedItemCharge t "
                + "         WHERE t.patientRoom = p), 0)) "
                + "FROM PatientRoom p "
                + "WHERE p.retired = false AND p.patientEncounter.id IN :procIds "
                + "GROUP BY p.patientEncounter.id";

        for (List<Long> batch : partition(procIds, IN_CLAUSE_BATCH_SIZE)) {
            Map<String, Object> params = new HashMap<>();
            params.put("procIds", batch);

            List<Object[]> roomList = patientRoomFacade.findAggregates(roomJpql, params);
            if (roomList == null) {
                continue;
            }

            for (Object[] row : roomList) {
                Long procId = (Long) row[0];
                double totalRoomCharge = toDouble(row[1]);

                List<SurgeryCostEstimationDTO> dtos = dtosByProcId.get(procId);
                if (dtos == null) {
                    continue;
                }
                for (SurgeryCostEstimationDTO dto : dtos) {
                    dto.setRoomCharges(dto.getRoomCharges() + totalRoomCharge);
                }
            }
        }
    }

    private void enrichDrugCharges(Set<Long> peIds, Map<Long, List<SurgeryCostEstimationDTO>> dtosByPeId) {
        if (peIds.isEmpty()) {
            return;
        }

        String drugJpql = "SELECT pb.patientEncounter.id, SUM(pb.netTotal) "
                + "FROM Bill pb "
                + "WHERE pb.retired = false "
                + "AND pb.billTypeAtomic IN :btas "
                + "AND pb.patientEncounter.id IN :peIds "
                + "GROUP BY pb.patientEncounter.id";

        for (List<Long> batch : partition(peIds, IN_CLAUSE_BATCH_SIZE)) {
            Map<String, Object> params = new HashMap<>();
            params.put("peIds", batch);
            params.put("btas", DRUG_CHARGE_BILL_TYPES);

            List<Object[]> drugList = billFacade.findAggregates(drugJpql, params);
            if (drugList == null) {
                continue;
            }

            for (Object[] row : drugList) {
                Long peId = (Long) row[0];
                double drugVal = toDouble(row[1]);

                List<SurgeryCostEstimationDTO> dtos = dtosByPeId.get(peId);
                if (dtos == null) {
                    continue;
                }
                for (SurgeryCostEstimationDTO dto : dtos) {
                    dto.setDrugCharges(drugVal);
                }
            }
        }
    }

    private void computeTotals(List<SurgeryCostEstimationDTO> list) {
        for (SurgeryCostEstimationDTO dto : list) {
            double net = dto.getTotalHospitalCharge() + dto.getProfessionalCharge();
            double total = net + dto.getBillDiscount();
            dto.setNetAmount(net);
            dto.setTotalAmount(total);
        }
    }

    @SuppressWarnings(value = "unchecked")
    private void fetchSurgeryCostSummary(String type) {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(1024);
        switch (type) {
            case "bySurgeon":
                jpql.append("SELECT new com.divudi.core.data.dto.SurgeryCostSummaryDTO(p.person.name, COUNT(DISTINCT sb.id)) ")
                        .append("FROM BilledBill sb ")
                        .append("JOIN sb.procedure proc ")
                        .append("JOIN proc.item item ")
                        .append("LEFT JOIN sb.staff p ")
                        .append("JOIN sb.patientEncounter admission ");
                appendSummaryWhereClause(jpql, params);
                jpql.append(" GROUP BY p.id, p.person.name ORDER BY COUNT(DISTINCT sb.id) DESC");
                break;
            case "bySurgeryType":
                jpql.append("SELECT new com.divudi.core.data.dto.SurgeryCostSummaryDTO(cat.name, COUNT(DISTINCT sb.id)) ")
                        .append("FROM BilledBill sb ")
                        .append("JOIN sb.procedure proc ")
                        .append("JOIN proc.item item ")
                        .append("LEFT JOIN item.category cat ")
                        .append("JOIN sb.patientEncounter admission ");
                appendSummaryWhereClause(jpql, params);
                jpql.append(" GROUP BY cat.id, cat.name ORDER BY COUNT(DISTINCT sb.id) DESC");
                break;
            case "bySurgeonAndService":
                jpql.append("SELECT new com.divudi.core.data.dto.SurgeryCostSummaryDTO(p.person.name, item.name, COUNT(DISTINCT sb.id)) ")
                        .append("FROM BilledBill sb ")
                        .append("JOIN sb.procedure proc ")
                        .append("JOIN proc.item item ")
                        .append("LEFT JOIN sb.staff p ")
                        .append("JOIN sb.patientEncounter admission ");
                appendSummaryWhereClause(jpql, params);
                jpql.append(" GROUP BY p.id, p.person.name, item.id, item.name ORDER BY p.person.name ASC, COUNT(DISTINCT sb.id) DESC");
                break;
            case "byOtRoom":
                jpql.append("SELECT new com.divudi.core.data.dto.SurgeryCostSummaryDTO(room.name, COUNT(DISTINCT sb.id)) ")
                        .append("FROM BilledBill sb ")
                        .append("JOIN sb.procedure proc ")
                        .append("JOIN proc.item item ")
                        .append("JOIN sb.patientEncounter admission ")
                        .append("LEFT JOIN PatientTransferRequest ptr ON ptr.surgeryBill = sb AND ptr.retired = false ")
                        .append("   AND ptr.id = (SELECT MAX(ptr2.id) FROM PatientTransferRequest ptr2 ")
                        .append("                 WHERE ptr2.retired = false AND ptr2.surgeryBill = sb) ")
                        .append("LEFT JOIN ptr.toRoomFacilityCharge room ");
                appendSummaryWhereClause(jpql, params);
                jpql.append(" GROUP BY room.id, room.name ORDER BY COUNT(DISTINCT sb.id) DESC");
                break;
            default:
                JsfUtil.addErrorMessage("Unsupported summary type: " + type);
                return;
        }

        surgeryCostSummaryList = (List<SurgeryCostSummaryDTO>) billFacade.findDTOsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    private void appendSummaryWhereClause(StringBuilder jpql, Map<String, Object> params) {
        appendSummaryWhereClause(jpql, params, BillType.SurgeryBill, null);
    }

    private void appendSummaryWhereClause(StringBuilder jpql, Map<String, Object> params, BillType billType, BillTypeAtomic billTypeAtomic) {
        jpql.append("WHERE sb.retired = false ")
                .append("AND sb.cancelled = false ")
                .append("AND sb.billType = :surgeryBillType ");
        params.put("surgeryBillType", billType);

        if (billTypeAtomic != null) {
            jpql.append("AND sb.billTypeAtomic = :surgeryBillTypeAtomic ");
            params.put("surgeryBillTypeAtomic", billTypeAtomic);
        }

        jpql.append("AND admission.discharged = true ")
                .append("AND admission.dateOfDischarge BETWEEN :fromDate AND :toDate ")
                .append("AND NOT EXISTS ( ")
                .append("  SELECT cb.id FROM CancelledBill cb ")
                .append("  WHERE cb.retired = false AND cb.billedBill = sb) ");

        params.put("fromDate", fromDate);
        params.put("toDate", toDate);

        appendOptionalFilters(jpql, params);
    }

    private void createSurgeryCostEstimationChart() {
        if ((surgeryCostEstimationList == null || surgeryCostEstimationList.isEmpty())
                && (surgeryCostSummaryList == null || surgeryCostSummaryList.isEmpty())) {
            surgeryCostBarChartModel = null;
            return;
        }

        BarChart barChart = new BarChart();
        BarData barData = new BarData();

        boolean isSummary = isSummaryMode();

        if (isSummary) {
            BarDataset dataset = new BarDataset()
                    .setLabel("Surgery Count")
                    .setBackgroundColor(new RGBAColor(41, 128, 185, 0.7))
                    .setBorderColor(new RGBAColor(41, 128, 185, 1.0))
                    .setBorderWidth(1);

            for (SurgeryCostSummaryDTO dto : surgeryCostSummaryList) {
                String label = dto.getLabel1() != null ? dto.getLabel1() : "Unknown";
                if (dto.getLabel2() != null && !dto.getLabel2().isEmpty()) {
                    label += " - " + dto.getLabel2();
                }
                barData.addLabel(label);
                dataset.addData(dto.getCount());
            }
            barData.addDataset(dataset);
        } else {
            BarDataset dataset = new BarDataset()
                    .setLabel("Net Amount (LKR)")
                    .setBackgroundColor(new RGBAColor(41, 128, 185, 0.7))
                    .setBorderColor(new RGBAColor(41, 128, 185, 1.0))
                    .setBorderWidth(1);

            int limit = Math.min(surgeryCostEstimationList.size(), 20);
            for (int i = 0; i < limit; i++) {
                SurgeryCostEstimationDTO dto = surgeryCostEstimationList.get(i);
                String label = dto.getPatientName() != null ? dto.getPatientName() : dto.getPhn();
                barData.addLabel(label != null ? label : "Unknown");
                dataset.addData(dto.getNetAmount() != null ? dto.getNetAmount() : 0.0);
            }
            barData.addDataset(dataset);
        }

        barChart.setData(barData);

        BarOptions barOptionsObj = new BarOptions();
        Plugins plugins = new Plugins();
        String titleText = "Surgery Cost Estimation";
        if (isSummary) {
            titleText += " - " + getSurgeryCostEstimationReportTypeLabel();
        } else {
            titleText += " - Detail (Top 20)";
        }
        plugins.setTitle(new Title().setDisplay(true).setText(titleText));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        barOptionsObj.setPlugins(plugins);

        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true));
        barOptionsObj.setScales(scales);

        barChart.setOptions(barOptionsObj);
        surgeryCostBarChartModel = barChart.toJson();
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadSurgeryCostEstimationExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadSurgeryCostEstimationExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadSurgeryCostEstimationPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadSurgeryCostEstimationPdf — see lower::lir's module docs");
    }

    private void addInfoRow(PdfPTable info, String label, String value) {
        PdfPCell l = new PdfPCell(new Phrase(label, FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9)));
        l.setBorder(Rectangle.NO_BORDER);
        l.setPadding(3);
        info.addCell(l);
        PdfPCell v = new PdfPCell(new Phrase(value, FontFactory.getFont(FontFactory.HELVETICA, 9)));
        v.setBorder(Rectangle.NO_BORDER);
        v.setPadding(3);
        info.addCell(v);
    }

    private static double toDouble(Object value) {
        return value instanceof Number ? ((Number) value).doubleValue() : 0.0;
    }

    private static List<List<Long>> partition(Collection<Long> ids, int batchSize) {
        List<List<Long>> batches = new ArrayList<>();
        List<Long> current = new ArrayList<>(batchSize);
        for (Long id : ids) {
            current.add(id);
            if (current.size() == batchSize) {
                batches.add(current);
                current = new ArrayList<>(batchSize);
            }
        }
        if (!current.isEmpty()) {
            batches.add(current);
        }
        return batches;
    }

    public List<SurgeryCostEstimationDTO> getSurgeryCostEstimationList() {
        return surgeryCostEstimationList;
    }

    public void setSurgeryCostEstimationList(List<SurgeryCostEstimationDTO> surgeryCostEstimationList) {
        this.surgeryCostEstimationList = surgeryCostEstimationList;
    }

    public List<SurgeryCostSummaryDTO> getSurgeryCostSummaryList() {
        return surgeryCostSummaryList;
    }

    public void setSurgeryCostSummaryList(List<SurgeryCostSummaryDTO> surgeryCostSummaryList) {
        this.surgeryCostSummaryList = surgeryCostSummaryList;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public PatientEncounterDto getSelectedPatient() {
        return selectedPatient;
    }

    public void setSelectedPatient(PatientEncounterDto selectedPatient) {
        this.selectedPatient = selectedPatient;
    }

    public Staff getSelectedAdmitDoctor() {
        return selectedAdmitDoctor;
    }

    public void setSelectedAdmitDoctor(Staff selectedAdmitDoctor) {
        this.selectedAdmitDoctor = selectedAdmitDoctor;
    }

    public Staff getSelectedSurgeon() {
        return selectedSurgeon;
    }

    public void setSelectedSurgeon(Staff selectedSurgeon) {
        this.selectedSurgeon = selectedSurgeon;
    }

    public Staff getSelectedAssistantSurgeon() {
        return selectedAssistantSurgeon;
    }

    public void setSelectedAssistantSurgeon(Staff selectedAssistantSurgeon) {
        this.selectedAssistantSurgeon = selectedAssistantSurgeon;
    }

    public TheatreOccupancyStatus getSelectedSurgeryStatus() {
        return selectedSurgeryStatus;
    }

    public void setSelectedSurgeryStatus(TheatreOccupancyStatus selectedSurgeryStatus) {
        this.selectedSurgeryStatus = selectedSurgeryStatus;
    }

    public SurgeryType getSurgeryType() {
        return surgeryType;
    }

    public void setSurgeryType(SurgeryType surgeryType) {
        this.surgeryType = surgeryType;
    }

    public RoomFacilityCharge getSelectedOtRoom() {
        return selectedOtRoom;
    }

    public void setSelectedOtRoom(RoomFacilityCharge selectedOtRoom) {
        this.selectedOtRoom = selectedOtRoom;
    }

    public Item getSurgeryItem() {
        return surgeryItem;
    }

    public void setSurgeryItem(Item surgeryItem) {
        this.surgeryItem = surgeryItem;
    }

    public String getSurgeryCostEstimationReportType() {
        return surgeryCostEstimationReportType;
    }

    public void setSurgeryCostEstimationReportType(String surgeryCostEstimationReportType) {
        this.surgeryCostEstimationReportType = surgeryCostEstimationReportType;
    }

    private static final class ReportLookups {
        final Set<Long> billIds = new LinkedHashSet<>();
        final Set<Long> procIds = new LinkedHashSet<>();
        final Set<Long> peIds = new LinkedHashSet<>();
        final Map<Long, SurgeryCostEstimationDTO> dtoByBillId = new HashMap<>();
        final Map<Long, List<SurgeryCostEstimationDTO>> dtosByProcId = new HashMap<>();
        final Map<Long, List<SurgeryCostEstimationDTO>> dtosByPeId = new HashMap<>();
    }
}
