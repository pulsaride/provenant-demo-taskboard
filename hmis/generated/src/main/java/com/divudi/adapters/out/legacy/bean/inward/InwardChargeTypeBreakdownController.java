package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.domain.core.data.inward.CalculationMethod;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PatientItem;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class InwardChargeTypeBreakdownController implements Serializable {

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private PatientItemFacade patientItemFacade;

    @Autowired
    @Lazy
    private PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final BillBeanController billBeanController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.inward.InwardProfessionalFeeClassificationService professionalFeeClassificationService;

    private Date fromDate = startOfCurrentMonth();

    private Date toDate = new Date();

    private String dateBasis = "dischargeDate";

    private AdmissionStatus admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;

    private AdmissionType admissionType;

    private Institution institution;

    private Institution site;

    private Department department;

    private InwardChargeType selectedChargeType;

    private List<String> columnKeys;

    private List<String> columnLabels;

    private List<BhtBreakdownRow> rows;

    private List<Double> columnTotals;

    private double grandTotal;

    private String errorMessage;

    public InwardChargeTypeBreakdownController(ConfigOptionApplicationController configOptionApplicationController, BillBeanController billBeanController) {
        this.configOptionApplicationController = configOptionApplicationController;
        this.billBeanController = billBeanController;
    }

    public void generateReport() {
        errorMessage = null;
        columnKeys   = null;
        columnLabels = null;
        rows         = null;
        columnTotals = null;
        grandTotal   = 0.0;

        if (selectedChargeType == null) {
            errorMessage = "Please select an Inward Charge Type before generating the report.";
            return;
        }

        // Only reachable with a selection made before the merge setting was turned
        // on — the picker does not offer a suppressed charge type (issue #23543).
        if (professionalFeeClassificationService.isSuppressed(selectedChargeType)) {
            errorMessage = "This hospital bills professional and assisting fees as one charge type,"
                    + " so there are no separate assisting charges. Select Professional Charge instead.";
            return;
        }

        if ("dischargeDate".equals(dateBasis)
                && admissionStatus == AdmissionStatus.ADMITTED_BUT_NOT_DISCHARGED) {
            errorMessage = "Cannot filter by discharge date for patients not yet discharged.";
            return;
        }

        if (fromDate != null && toDate != null && fromDate.after(toDate)) {
            errorMessage = "From date must not be after To date.";
            return;
        }

        CalculationMethod method = selectedChargeType.getCalculationMethod();
        switch (method) {
            case BILL_ITEM:
                buildFromBillItems();
                break;
            case PHARMACY_BILL:
                buildFromPharmacyBillItems();
                break;
            case STORE_BILL:
                buildFromStoreBillItems();
                break;
            case PATIENT_ROOM:
                buildFromPatientRoom();
                break;
            case BILL_FEE:
                buildFromBillFees();
                break;
            case ADMISSION_FEE:
                buildFromAdmissionFee();
                break;
            default:
                buildFromBillItems();
        }
    }

    private void appendEncounterFilters(StringBuilder jpql, Map<String, Object> params, String encAlias) {
        jpql.append(" and ").append(encAlias).append(".retired = false");

        if (fromDate != null && toDate != null) {
            if ("admissionDate".equals(dateBasis)) {
                jpql.append(" and ").append(encAlias).append(".dateOfAdmission between :fromDate and :toDate");
            } else {
                jpql.append(" and ").append(encAlias).append(".dateOfDischarge between :fromDate and :toDate");
            }
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);
        }

        if (admissionStatus != null && admissionStatus != AdmissionStatus.ANY_STATUS) {
            switch (admissionStatus) {
                case ADMITTED_BUT_NOT_DISCHARGED:
                    jpql.append(" and ").append(encAlias).append(".discharged = :dis");
                    params.put("dis", false);
                    break;
                case DISCHARGED_AND_FINAL_BILL_COMPLETED:
                    jpql.append(" and ").append(encAlias).append(".discharged = :dis");
                    jpql.append(" and ").append(encAlias).append(".paymentFinalized = :pf");
                    params.put("dis", true);
                    params.put("pf", true);
                    break;
                case DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED:
                    jpql.append(" and ").append(encAlias).append(".discharged = :dis");
                    jpql.append(" and ").append(encAlias).append(".paymentFinalized = :pf");
                    params.put("dis", true);
                    params.put("pf", false);
                    break;
                default:
                    break;
            }
        }

        if (admissionType != null) {
            jpql.append(" and ").append(encAlias).append(".admissionType = :admType");
            params.put("admType", admissionType);
        }

        if (institution != null) {
            jpql.append(" and ").append(encAlias).append(".institution = :ins");
            params.put("ins", institution);
        }

        if (site != null) {
            jpql.append(" and ").append(encAlias).append(".department.site = :site");
            params.put("site", site);
        }

        if (department != null) {
            jpql.append(" and ").append(encAlias).append(".department = :dept");
            params.put("dept", department);
        }
    }

    private void buildPivotFromBillItems(List<BillItem> rawList) {
        // 1. Collect distinct column keys (item.id → item.name); skip null items
        Map<String, String> keyToLabel = new LinkedHashMap<>();
        for (BillItem bi : rawList) {
            if (bi.getItem() == null) {
                continue;
            }
            String key = String.valueOf(bi.getItem().getId());
            keyToLabel.put(key, bi.getItem().getName());
        }

        // 2. Sort entries alphabetically by label (item name)
        List<Map.Entry<String, String>> sortedEntries = new ArrayList<>(keyToLabel.entrySet());
        sortedEntries.sort(Comparator.comparing(e -> e.getValue() == null ? "" : e.getValue()));

        columnKeys   = new ArrayList<>();
        columnLabels = new ArrayList<>();
        for (Map.Entry<String, String> entry : sortedEntries) {
            columnKeys.add(entry.getKey());
            columnLabels.add(entry.getValue());
        }

        // 3. Group by BHT
        Map<String, BhtBreakdownRow> bhtMap = new LinkedHashMap<>();
        for (BillItem bi : rawList) {
            if (bi.getItem() == null || bi.getBill() == null) {
                continue;
            }
            PatientEncounter enc = bi.getBill().getPatientEncounter();
            if (enc == null || enc.getBhtNo() == null) {
                continue;
            }
            String bhtNo = enc.getBhtNo();
            BhtBreakdownRow row = bhtMap.computeIfAbsent(bhtNo, k -> createRow(enc));
            String key = String.valueOf(bi.getItem().getId());
            double net = bi.getNetValue();
            row.getCellValues().merge(key, net, Double::sum);
        }

        // 4. Sort rows by bhtNo and calculate row totals
        rows = new ArrayList<>(bhtMap.values());
        rows.sort(Comparator.comparing(BhtBreakdownRow::getBhtNo,
                Comparator.nullsLast(Comparator.naturalOrder())));
        for (BhtBreakdownRow row : rows) {
            double total = row.getCellValues().values().stream()
                    .mapToDouble(Double::doubleValue).sum();
            row.setRowTotal(total);
        }

        // 5. Calculate column totals and grand total
        columnTotals = new ArrayList<>();
        grandTotal = 0.0;
        for (String key : columnKeys) {
            double colSum = 0;
            for (BhtBreakdownRow row : rows) {
                Double val = row.getCellValues().get(key);
                if (val != null) {
                    colSum += val;
                }
            }
            columnTotals.add(colSum);
            grandTotal += colSum;
        }
    }

    private void buildFromBillItems() {
        // --- Service / outside-charge BillItems ---
        // LEFT JOIN bi.item so that InwardOutSideBill items (bi.item = null) are
        // not dropped by implicit inner-join semantics when the OR clause navigates
        // through i.inwardChargeType.
        StringBuilder jpql = new StringBuilder(
                "select bi from BillItem bi join bi.bill b join b.patientEncounter enc"
                + " left join bi.item i"
                + " where bi.retired = false"
                + " and b.retired = false"
                + " and b.cancelled = false"
                + " and b.billType in :btps"
                + " and (bi.inwardChargeType = :ct or i.inwardChargeType = :ct)");

        Map<String, Object> params = new HashMap<>();
        List<BillType> btps = new ArrayList<>();
        btps.add(BillType.InwardBill);
        btps.add(BillType.InwardOutSideBill);
        params.put("btps", btps);
        params.put("ct", selectedChargeType);
        appendEncounterFilters(jpql, params, "enc");

        List<BillItem> rawBillItems = billItemFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        if (rawBillItems == null) {
            rawBillItems = new ArrayList<>();
        }

        // --- PatientItems (timed services) for the same charge type ---
        // pi.billItem is null guards against double-counting if a PatientItem is
        // ever linked back to a BillItem in the future.
        StringBuilder jpql2 = new StringBuilder(
                "select pi from PatientItem pi join pi.patientEncounter enc"
                + " where pi.retired = false"
                + " and pi.billItem is null"
                + " and type(pi.item) = TimedItem"
                + " and pi.item.inwardChargeType = :ct");
        Map<String, Object> params2 = new HashMap<>();
        params2.put("ct", selectedChargeType);
        appendEncounterFilters(jpql2, params2, "enc");

        List<PatientItem> rawPatientItems = patientItemFacade.findByJpql(jpql2.toString(), params2, TemporalType.TIMESTAMP);
        if (rawPatientItems == null) {
            rawPatientItems = new ArrayList<>();
        }

        buildPivotFromBillAndPatientItems(rawBillItems, rawPatientItems);
    }

    private void buildPivotFromBillAndPatientItems(List<BillItem> billItems, List<PatientItem> patientItems) {
        // 1. Collect distinct columns from both sources
        Map<String, String> keyToLabel = new LinkedHashMap<>();
        for (BillItem bi : billItems) {
            if (bi.getItem() == null) {
                continue;
            }
            keyToLabel.put(String.valueOf(bi.getItem().getId()), bi.getItem().getName());
        }
        for (PatientItem pi : patientItems) {
            if (pi.getItem() == null) {
                continue;
            }
            keyToLabel.put(String.valueOf(pi.getItem().getId()), pi.getItem().getName());
        }

        // 2. Sort columns alphabetically by label
        List<Map.Entry<String, String>> sortedEntries = new ArrayList<>(keyToLabel.entrySet());
        sortedEntries.sort(Comparator.comparing(e -> e.getValue() == null ? "" : e.getValue()));
        columnKeys   = new ArrayList<>();
        columnLabels = new ArrayList<>();
        for (Map.Entry<String, String> entry : sortedEntries) {
            columnKeys.add(entry.getKey());
            columnLabels.add(entry.getValue());
        }

        // 3. Accumulate BillItem values per BHT
        Map<String, BhtBreakdownRow> bhtMap = new LinkedHashMap<>();
        for (BillItem bi : billItems) {
            if (bi.getItem() == null || bi.getBill() == null) {
                continue;
            }
            PatientEncounter enc = bi.getBill().getPatientEncounter();
            if (enc == null || enc.getBhtNo() == null) {
                continue;
            }
            BhtBreakdownRow row = bhtMap.computeIfAbsent(enc.getBhtNo(), k -> createRow(enc));
            row.getCellValues().merge(String.valueOf(bi.getItem().getId()), bi.getNetValue(), Double::sum);
        }

        // 4. Accumulate PatientItem (timed service) values per BHT
        for (PatientItem pi : patientItems) {
            if (pi.getItem() == null) {
                continue;
            }
            PatientEncounter enc = pi.getPatientEncounter();
            if (enc == null || enc.getBhtNo() == null) {
                continue;
            }
            BhtBreakdownRow row = bhtMap.computeIfAbsent(enc.getBhtNo(), k -> createRow(enc));
            double net = (pi.getServiceValue() != null ? pi.getServiceValue() : 0.0) - pi.getDiscount();
            row.getCellValues().merge(String.valueOf(pi.getItem().getId()), net, Double::sum);
        }

        // 5. Sort rows and compute row totals
        rows = new ArrayList<>(bhtMap.values());
        rows.sort(Comparator.comparing(BhtBreakdownRow::getBhtNo,
                Comparator.nullsLast(Comparator.naturalOrder())));
        for (BhtBreakdownRow row : rows) {
            double total = row.getCellValues().values().stream()
                    .mapToDouble(Double::doubleValue).sum();
            row.setRowTotal(total);
        }

        // 6. Compute column totals and grand total
        columnTotals = new ArrayList<>();
        grandTotal = 0.0;
        for (String key : columnKeys) {
            double colSum = 0;
            for (BhtBreakdownRow row : rows) {
                Double val = row.getCellValues().get(key);
                if (val != null) {
                    colSum += val;
                }
            }
            columnTotals.add(colSum);
            grandTotal += colSum;
        }
    }

    private void buildFromPharmacyBillItems() {
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_ISSUE);
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_ISSUE_CANCELLED);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION);
        btas.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD);
        btas.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN);
        btas.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION);

        StringBuilder jpql = new StringBuilder(
                "select bi from BillItem bi join bi.bill b join b.patientEncounter enc"
                + " where bi.retired = false"
                + " and b.retired = false"
                + " and b.cancelled = false"
                + " and b.billTypeAtomic in :btas"
                + " and bi.inwardChargeType = :ct");

        Map<String, Object> params = new HashMap<>();
        params.put("btas", btas);
        params.put("ct", selectedChargeType);
        appendEncounterFilters(jpql, params, "enc");

        List<BillItem> raw = billItemFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        if (raw == null) {
            raw = new ArrayList<>();
        }
        buildPivotFromBillItems(raw);
    }

    private void buildFromStoreBillItems() {
        StringBuilder jpql = new StringBuilder(
                "select bi from BillItem bi join bi.bill b join b.patientEncounter enc"
                + " where bi.retired = false"
                + " and b.retired = false"
                + " and b.cancelled = false"
                + " and b.billType = :btp"
                + " and bi.inwardChargeType = :ct");

        Map<String, Object> params = new HashMap<>();
        params.put("btp", BillType.StoreBhtPre);
        params.put("ct", selectedChargeType);
        appendEncounterFilters(jpql, params, "enc");

        List<BillItem> raw = billItemFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        if (raw == null) {
            raw = new ArrayList<>();
        }
        buildPivotFromBillItems(raw);
    }

    private void buildFromPatientRoom() {
        columnKeys   = Arrays.asList("TIME_BASED", "SERVICE_ITEMS");
        columnLabels = Arrays.asList("Time-based Charge", "Service Items");

        // Sub-query 1: PatientRoom time-based calculated charges
        StringBuilder jpql1 = new StringBuilder(
                "select pr from PatientRoom pr join pr.patientEncounter enc"
                + " where pr.retired = false");
        Map<String, Object> params1 = new HashMap<>();
        appendEncounterFilters(jpql1, params1, "enc");

        List<PatientRoom> patientRooms = patientRoomFacade.findByJpql(
                jpql1.toString(), params1, TemporalType.TIMESTAMP);

        Map<String, BhtBreakdownRow> bhtMap = new LinkedHashMap<>();
        if (patientRooms != null) {
            for (PatientRoom pr : patientRooms) {
                PatientEncounter enc = pr.getPatientEncounter();
                if (enc == null || enc.getBhtNo() == null) {
                    continue;
                }
                String bhtNo = enc.getBhtNo();
                BhtBreakdownRow row = bhtMap.computeIfAbsent(bhtNo, k -> createRow(enc));
                double charge = extractPatientRoomCharge(pr);
                if (charge != 0.0) {
                    row.getCellValues().merge("TIME_BASED", charge, Double::sum);
                }
            }
        }

        // Sub-query 2: Service BillItems under the same charge type (InwardBill only), summed per BHT
        StringBuilder jpql2 = new StringBuilder(
                "select bi from BillItem bi join bi.bill b join b.patientEncounter enc"
                + " where bi.retired = false"
                + " and b.retired = false"
                + " and b.cancelled = false"
                + " and b.billType = :btp"
                + " and bi.inwardChargeType = :ct");
        Map<String, Object> params2 = new HashMap<>();
        params2.put("btp", BillType.InwardBill);
        params2.put("ct", selectedChargeType);
        appendEncounterFilters(jpql2, params2, "enc");

        List<BillItem> serviceItems = billItemFacade.findByJpql(
                jpql2.toString(), params2, TemporalType.TIMESTAMP);
        if (serviceItems != null) {
            for (BillItem bi : serviceItems) {
                if (bi.getBill() == null) {
                    continue;
                }
                PatientEncounter enc = bi.getBill().getPatientEncounter();
                if (enc == null || enc.getBhtNo() == null) {
                    continue;
                }
                String bhtNo = enc.getBhtNo();
                BhtBreakdownRow row = bhtMap.computeIfAbsent(bhtNo, k -> createRow(enc));
                row.getCellValues().merge("SERVICE_ITEMS", bi.getNetValue(), Double::sum);
            }
        }

        // Sort and finalise
        rows = new ArrayList<>(bhtMap.values());
        rows.sort(Comparator.comparing(BhtBreakdownRow::getBhtNo,
                Comparator.nullsLast(Comparator.naturalOrder())));
        for (BhtBreakdownRow row : rows) {
            double total = row.getCellValues().values().stream()
                    .mapToDouble(Double::doubleValue).sum();
            row.setRowTotal(total);
        }

        columnTotals = new ArrayList<>();
        grandTotal = 0.0;
        for (String key : columnKeys) {
            double colSum = 0;
            for (BhtBreakdownRow row : rows) {
                Double val = row.getCellValues().get(key);
                if (val != null) {
                    colSum += val;
                }
            }
            columnTotals.add(colSum);
            grandTotal += colSum;
        }
    }

    private double extractPatientRoomCharge(PatientRoom pr) {
        switch (selectedChargeType) {
            case RoomCharges:          return pr.getCalculatedRoomCharge();
            case MOCharges:            return pr.getCalculatedMoCharge();
            case NursingCharges:       return pr.getCalculatedNursingCharge();
            case LinenCharges:         return pr.getCalculatedLinenCharge();
            case AdministrationCharge: return pr.getCalculatedAdministrationCharge();
            case MedicalCareICU:       return pr.getCalculatedMedicalCareCharge();
            case MaintainCharges:      return pr.getCalculatedMaintainCharge();
            default:                   return 0.0;
        }
    }

    private void buildFromBillFees() {
        Map<String, Object> params = new HashMap<>();

        StringBuilder jpql = new StringBuilder(
                "select bf from BillFee bf join bf.bill b join b.patientEncounter enc"
                + " where bf.retired = false"
                + " and b.retired = false"
                + " and b.cancelled = false"
                + " and b.billType = :btp"
                // Without this both professional charge types pivoted the same full set
                // of fees, so either selection produced an identical table (issue #23543).
                + professionalFeeClassificationService.staffCondition("bf", selectedChargeType, params));

        params.put("btp", BillType.InwardProfessional);
        appendEncounterFilters(jpql, params, "enc");

        List<BillFee> raw = billFeeFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        if (raw == null) {
            raw = new ArrayList<>();
        }

        // Collect distinct staff names as column keys (sorted alphabetically)
        Map<String, String> keyToLabel = new LinkedHashMap<>();
        for (BillFee bf : raw) {
            String key = resolveStaffName(bf);
            keyToLabel.put(key, key);
        }
        List<String> sortedKeys = new ArrayList<>(keyToLabel.keySet());
        sortedKeys.sort(Comparator.nullsLast(Comparator.naturalOrder()));
        columnKeys   = sortedKeys;
        columnLabels = new ArrayList<>(sortedKeys);

        // Group by BHT
        Map<String, BhtBreakdownRow> bhtMap = new LinkedHashMap<>();
        for (BillFee bf : raw) {
            if (bf.getBill() == null) {
                continue;
            }
            PatientEncounter enc = bf.getBill().getPatientEncounter();
            if (enc == null || enc.getBhtNo() == null) {
                continue;
            }
            String bhtNo = enc.getBhtNo();
            BhtBreakdownRow row = bhtMap.computeIfAbsent(bhtNo, k -> createRow(enc));
            String key = resolveStaffName(bf);
            row.getCellValues().merge(key, bf.getFeeValue(), Double::sum);
        }

        rows = new ArrayList<>(bhtMap.values());
        rows.sort(Comparator.comparing(BhtBreakdownRow::getBhtNo,
                Comparator.nullsLast(Comparator.naturalOrder())));
        for (BhtBreakdownRow row : rows) {
            double total = row.getCellValues().values().stream()
                    .mapToDouble(Double::doubleValue).sum();
            row.setRowTotal(total);
        }

        columnTotals = new ArrayList<>();
        grandTotal = 0.0;
        for (String key : columnKeys) {
            double colSum = 0;
            for (BhtBreakdownRow row : rows) {
                Double val = row.getCellValues().get(key);
                if (val != null) {
                    colSum += val;
                }
            }
            columnTotals.add(colSum);
            grandTotal += colSum;
        }
    }

    private String resolveStaffName(BillFee bf) {
        if (((bf.getStaff() != null) && (bf.getStaff().getPerson() != null)) && (bf.getStaff().getPerson().getNameWithTitle() != null)) {
            return bf.getStaff().getPerson().getNameWithTitle();
        }
        return "Unknown";
    }

    private void buildFromAdmissionFee() {
        columnKeys   = Arrays.asList("ADMISSION_FEE");
        columnLabels = Arrays.asList("Admission Fee");

        StringBuilder jpql = new StringBuilder(
                "select enc from PatientEncounter enc where enc.retired = false");
        Map<String, Object> params = new HashMap<>();
        appendEncounterFilters(jpql, params, "enc");

        List<PatientEncounter> encounters = patientEncounterFacade.findByJpql(
                jpql.toString(), params, TemporalType.TIMESTAMP);

        Map<String, BhtBreakdownRow> bhtMap = new LinkedHashMap<>();
        if (encounters != null) {
            for (PatientEncounter enc : encounters) {
                if (enc.getBhtNo() == null) {
                    continue;
                }
                double fee = resolveBilledAdmissionFee(enc);
                if (fee == 0.0) {
                    continue;
                }
                BhtBreakdownRow row = bhtMap.computeIfAbsent(enc.getBhtNo(), k -> createRow(enc));
                row.getCellValues().put("ADMISSION_FEE", fee);
            }
        }

        rows = new ArrayList<>(bhtMap.values());
        rows.sort(Comparator.comparing(BhtBreakdownRow::getBhtNo,
                Comparator.nullsLast(Comparator.naturalOrder())));
        for (BhtBreakdownRow row : rows) {
            Double val = row.getCellValues().get("ADMISSION_FEE");
            row.setRowTotal(val != null ? val : 0.0);
        }

        double colSum = 0;
        for (BhtBreakdownRow row : rows) {
            Double val = row.getCellValues().get("ADMISSION_FEE");
            if (val != null) {
                colSum += val;
            }
        }
        grandTotal = colSum;
        columnTotals = Arrays.asList(colSum);
    }

    private double resolveBilledAdmissionFee(PatientEncounter enc) {
        BillItem billed = billBeanController.fetchBillItem(enc, BillType.InwardFinalBill, InwardChargeType.AdmissionFee);
        if (billed == null) {
            billed = billBeanController.fetchBillItem(enc, BillType.InwardIntrimBill, InwardChargeType.AdmissionFee);
        }
        if (billed != null) {
            return billed.getAdjustedValue();
        }
        return (enc.getAdmissionType() != null) ? enc.getAdmissionType().getAdmissionFee() : 0.0;
    }

    private BhtBreakdownRow createRow(PatientEncounter enc) {
        BhtBreakdownRow row = new BhtBreakdownRow();
        row.setBhtNo(enc.getBhtNo());
        if ((enc.getPatient() != null) && (enc.getPatient().getPerson() != null)) {
            row.setPatientName(enc.getPatient().getPerson().getNameWithTitle());
        }
        row.setDateOfAdmission(enc.getDateOfAdmission());
        row.setDateOfDischarge(enc.getDateOfDischarge());
        return row;
    }

    public List<InwardChargeType> getAllChargeTypes() {
        return professionalFeeClassificationService.visible(Arrays.asList(InwardChargeType.values()));
    }

    public List<InwardChargeType> completeInwardChargeType(String query) {
        String lower = query == null ? "" : query.toLowerCase();
        List<InwardChargeType> results = new ArrayList<>();
        for (InwardChargeType ct : professionalFeeClassificationService.visible(InwardChargeType.values())) {
            String label = configOptionApplicationController.getInwardChargeTypeLabel(ct);
            if (label == null) {
                label = "";
            }
            if (label.toLowerCase().contains(lower) || ct.name().toLowerCase().contains(lower)) {
                results.add(ct);
            }
        }
        return results;
    }

    public String getChargeTypeLabel(InwardChargeType type) {
        if (type == null) {
            return "";
        }
        return configOptionApplicationController.getInwardChargeTypeLabel(type);
    }

    public void makeNull() {
        fromDate = startOfCurrentMonth();
        toDate = new Date();
        dateBasis = "dischargeDate";
        admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;
        admissionType = null;
        institution = null;
        site = null;
        department = null;
        selectedChargeType = null;
        columnKeys = null;
        columnLabels = null;
        rows = null;
        columnTotals = null;
        grandTotal = 0.0;
        errorMessage = null;
    }

    private static Date startOfCurrentMonth() {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.DAY_OF_MONTH, 1);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        return cal.getTime();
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

    public String getDateBasis() {
        return dateBasis;
    }

    public void setDateBasis(String dateBasis) {
        this.dateBasis = dateBasis;
    }

    public AdmissionStatus getAdmissionStatus() {
        return admissionStatus;
    }

    public void setAdmissionStatus(AdmissionStatus admissionStatus) {
        this.admissionStatus = admissionStatus;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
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

    public InwardChargeType getSelectedChargeType() {
        return selectedChargeType;
    }

    public void setSelectedChargeType(InwardChargeType selectedChargeType) {
        this.selectedChargeType = selectedChargeType;
    }

    public List<String> getColumnKeys() {
        return columnKeys;
    }

    public List<String> getColumnLabels() {
        return columnLabels;
    }

    public List<BhtBreakdownRow> getRows() {
        return rows;
    }

    public List<Double> getColumnTotals() {
        return columnTotals;
    }

    public double getGrandTotal() {
        return grandTotal;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public static class BhtBreakdownRow implements Serializable {
        private String bhtNo;
        private String patientName;
        private Date dateOfAdmission;
        private Date dateOfDischarge;
        private Map<String, Double> cellValues = new LinkedHashMap<>();
        private double rowTotal;

        public String getBhtNo() {
            return bhtNo;
        }

        public void setBhtNo(String bhtNo) {
            this.bhtNo = bhtNo;
        }

        public String getPatientName() {
            return patientName;
        }

        public void setPatientName(String patientName) {
            this.patientName = patientName;
        }

        public Date getDateOfAdmission() {
            return dateOfAdmission;
        }

        public void setDateOfAdmission(Date dateOfAdmission) {
            this.dateOfAdmission = dateOfAdmission;
        }

        public Date getDateOfDischarge() {
            return dateOfDischarge;
        }

        public void setDateOfDischarge(Date dateOfDischarge) {
            this.dateOfDischarge = dateOfDischarge;
        }

        public Map<String, Double> getCellValues() {
            return cellValues;
        }

        public void setCellValues(Map<String, Double> cellValues) {
            this.cellValues = cellValues;
        }

        public double getRowTotal() {
            return rowTotal;
        }

        public void setRowTotal(double rowTotal) {
            this.rowTotal = rowTotal;
        }
    }
}
