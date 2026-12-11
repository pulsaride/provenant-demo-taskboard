package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import static com.divudi.domain.core.data.inward.AdmissionStatus.ADMITTED_BUT_NOT_DISCHARGED;
import static com.divudi.domain.core.data.inward.AdmissionStatus.ANY_STATUS;
import static com.divudi.domain.core.data.inward.AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;
import static com.divudi.domain.core.data.inward.AdmissionStatus.DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED;

import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.AdmissionCategoryWiseAdmissionDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Element;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.ByteArrayOutputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class AdmissionCategoryWiseAdmissionReportController implements Serializable {

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade peFacade;

    private final InwardBeanController inwardBeanController;

    private final SessionController sessionController;

    private final SearchController searchController;

    private Date fromDate;

    private Date toDate;

    private Date dischargeFromDate;

    private Date dischargeToDate;

    private Date invoiceApprovedFromDate;

    private Date invoiceApprovedToDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private Staff consultant;

    private Institution sponsor;

    private PaymentMethod paymentMethod;

    private AdmissionType admissionType;

    private AdmissionStatus admissionStatus;

    private List<AdmissionCategoryWiseAdmissionDTO> admissionCategoryWiseAdmissionList;

    public AdmissionCategoryWiseAdmissionReportController(InwardBeanController inwardBeanController, SessionController sessionController, SearchController searchController) {
        this.inwardBeanController = inwardBeanController;
        this.sessionController = sessionController;
        this.searchController = searchController;
    }
    // TODO(methods_dropped_legacy_signature: getAdmissionCategoryWiseAdmissionExcel)

    public void processAdmissionCategoryWiseAdmissionReportNew() {
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Admission From Date and Admission To Date are required.");
            admissionCategoryWiseAdmissionList = new ArrayList<>();
            return;
        }

        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();

        jpql.append("SELECT new com.divudi.core.data.dto.AdmissionCategoryWiseAdmissionDTO(")
                .append("pe.id, ")
                .append("pe.bhtNo, ")
                .append("COALESCE(per.name, ''), ")
                .append("per.title, ")
                .append("pe.admissionType, ")
                .append("pe.paymentMethod, ")
                .append("pe.paymentFinalized")
                .append(") FROM PatientEncounter pe ")
                .append("LEFT JOIN pe.finalBill b ")
                .append("LEFT JOIN pe.patient pt ")
                .append("LEFT JOIN pt.person per ")
                .append("LEFT JOIN pe.admissionType at ")
                .append("WHERE pe.id IS NOT NULL ")
                .append("AND (b IS NULL OR (b.billType = :billType AND b.retired = :ret AND b.cancelled = :can)) ")
                .append("AND pe.dateOfAdmission BETWEEN :fromDate AND :toDate ");

        params.put("billType", BillType.InwardFinalBill);
        params.put("ret", false);
        params.put("can", false);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);

        buildAdmissionCategoryFilterJpqlNew(jpql, params);

        jpql.append("ORDER BY at.name, pe.bhtNo ");

        try {
            admissionCategoryWiseAdmissionList = (List<AdmissionCategoryWiseAdmissionDTO>) billFacade.findLightsByJpql(
                    jpql.toString(), params, TemporalType.TIMESTAMP, searchController.getMaxResult());
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error loading admission category wise report: " + e.getMessage());
            admissionCategoryWiseAdmissionList = new ArrayList<>();
            return;
        }

        if (admissionCategoryWiseAdmissionList == null || admissionCategoryWiseAdmissionList.isEmpty()) {
            admissionCategoryWiseAdmissionList = new ArrayList<>();
            return;
        }

        enrichAdmissionCategoryWiseFinancialsFast(admissionCategoryWiseAdmissionList);
    }

    public String navigateToPrintView() {
        processAdmissionCategoryWiseAdmissionReportNew();
        return "admission_category_wise_admission_print_view?faces-redirect=true";
    }

    private void buildAdmissionCategoryFilterJpqlNew(StringBuilder jpql, Map<String, Object> params) {
        if (dischargeFromDate != null && dischargeToDate != null) {
            jpql.append("AND pe.dateOfDischarge BETWEEN :dfd AND :dtd ");
            params.put("dfd", dischargeFromDate);
            params.put("dtd", dischargeToDate);
        }

        if (invoiceApprovedFromDate != null && invoiceApprovedToDate != null) {
            // b is the encounter's confirmed final bill (LEFT JOINed above);
            // its own createdAt is the invoice-approved timestamp. Encounters
            // with no final bill yet (b IS NULL) are naturally excluded by
            // this comparison, which is correct - there is no invoice to
            // have been approved.
            jpql.append("AND b.createdAt BETWEEN :iafd AND :iatd ");
            params.put("iafd", invoiceApprovedFromDate);
            params.put("iatd", invoiceApprovedToDate);
        }

        if (institution != null) {
            jpql.append("AND pe.institution = :inst ");
            params.put("inst", institution);
        }
        if (site != null) {
            jpql.append("AND pe.department.site = :site ");
            params.put("site", site);
        }
        if (department != null) {
            jpql.append("AND pe.department = :dept ");
            params.put("dept", department);
        }
        if (consultant != null) {
            jpql.append("AND pe.referringConsultant = :cons ");
            params.put("cons", consultant);
        }
        if (sponsor != null) {
            jpql.append("AND pe.creditCompany = :sponsor ");
            params.put("sponsor", sponsor);
        }
        if (admissionType != null) {
            jpql.append("AND pe.admissionType = :at ");
            params.put("at", admissionType);
        }
        if (paymentMethod != null) {
            jpql.append("AND pe.paymentMethod = :pm ");
            params.put("pm", paymentMethod);
        }
        if (admissionStatus != null && admissionStatus != ANY_STATUS) {
            switch (admissionStatus) {
                case ADMITTED_BUT_NOT_DISCHARGED:
                    jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = FALSE ");
                    params.put("dis", false);
                    break;
                case DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED:
                    jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = FALSE ");
                    params.put("dis", true);
                    break;
                case DISCHARGED_AND_FINAL_BILL_COMPLETED:
                    jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = TRUE ");
                    params.put("dis", true);
                    break;
                default:
                    break;
            }
        }
    }

    private void enrichAdmissionCategoryWiseFinancialsFast(List<AdmissionCategoryWiseAdmissionDTO> rows) {
        List<Long> encounterIds = rows.stream()
                .filter(dto -> dto != null && dto.getAdmissionId() != null)
                .map(AdmissionCategoryWiseAdmissionDTO::getAdmissionId)
                .distinct()
                .collect(Collectors.toList());

        if (encounterIds.isEmpty()) {
            return;
        }

        Map<Long, FinalBillChargeSummary> chargeSummaryByEncounterId = batchFetchFinalBillChargeSummaryByEncounterIds(encounterIds);
        Map<Long, Double> depositByEncounterId = batchFetchDepositTotalsByEncounterIds(encounterIds);
        Map<Long, Double> paidByPatientByEncounterId = batchFetchPaidByPatientByEncounterIds(encounterIds);

        List<Long> idsWithoutFinalBill = encounterIds.stream()
                .filter(id -> !chargeSummaryByEncounterId.containsKey(id))
                .collect(Collectors.toList());
        Map<Long, PatientEncounter> encounterById = batchFetchPatientEncountersByIds(idsWithoutFinalBill);
        Map<Long, List<PatientEncounter>> childrenByParentId = batchFetchChildEncountersByParentIds(idsWithoutFinalBill);

        for (AdmissionCategoryWiseAdmissionDTO dto : rows) {
            if (dto == null || dto.getAdmissionId() == null) {
                continue;
            }

            Long id = dto.getAdmissionId();
            FinalBillChargeSummary chargeSummary = chargeSummaryByEncounterId.get(id);
            double advance = depositByEncounterId.getOrDefault(id, 0.0);
            double paidByPatient = paidByPatientByEncounterId.getOrDefault(id, 0.0);

            double invoiceAmount;
            double discount;
            double sponsorAmount;
            double patientAmount;
            double professionalFees;
            double hospitalAmount;

            if (chargeSummary != null) {
                invoiceAmount = chargeSummary.netTotal;
                discount = chargeSummary.discount;
                sponsorAmount = chargeSummary.sponsorAmount;
                patientAmount = chargeSummary.patientAmount;
                professionalFees = chargeSummary.professionalFee;
                hospitalAmount = chargeSummary.hospitalFee;
            } else {
                // No confirmed final bill yet - fall back to a running total
                // over the encounter's own charge sources, same as the
                // pre-refactor InwardReportController behaviour.
                PatientEncounter pe = encounterById.get(id);
                invoiceAmount = pe != null
                        ? inwardBeanController.calculateInwardTotal(pe, childrenByParentId.getOrDefault(id, Collections.emptyList()))
                        : 0.0;
                discount = pe != null ? pe.getDiscount() : 0.0;
                sponsorAmount = 0.0;
                patientAmount = 0.0;
                professionalFees = 0.0;
                hospitalAmount = 0.0;
            }

            if (sponsorAmount == 0.0 && patientAmount == 0.0 && invoiceAmount > 0.0) {
                if (dto.getPaymentMethod() == PaymentMethod.Credit) {
                    sponsorAmount = invoiceAmount;
                } else {
                    patientAmount = invoiceAmount;
                }
            }

            dto.setAdvance(advance);
            dto.setProfessionalFees(professionalFees);
            dto.setHospitalAmount(hospitalAmount);
            dto.setSponsorAmount(sponsorAmount);
            dto.setPatientAmount(patientAmount);
            dto.setDiscount(discount);
            dto.setInvoiceAmount(invoiceAmount);
            dto.setBillBalance(invoiceAmount - (sponsorAmount + patientAmount));
            dto.setPatientBalance(patientAmount - paidByPatient);
        }
    }

    private Map<Long, PatientEncounter> batchFetchPatientEncountersByIds(List<Long> encounterIds) {
        if (encounterIds == null || encounterIds.isEmpty()) {
            return Collections.emptyMap();
        }
        List<PatientEncounter> encounters = peFacade.findByJpql(
                "SELECT pe FROM PatientEncounter pe WHERE pe.id IN :ids",
                Collections.singletonMap("ids", encounterIds));
        if (encounters == null) {
            return Collections.emptyMap();
        }
        return encounters.stream().collect(Collectors.toMap(PatientEncounter::getId, pe -> pe));
    }

    private Map<Long, List<PatientEncounter>> batchFetchChildEncountersByParentIds(List<Long> parentEncounterIds) {
        if (parentEncounterIds == null || parentEncounterIds.isEmpty()) {
            return Collections.emptyMap();
        }
        List<PatientEncounter> children = peFacade.findByJpql(
                "SELECT pe FROM PatientEncounter pe WHERE pe.parentEncounter.id IN :ids AND pe.retired = false",
                Collections.singletonMap("ids", parentEncounterIds));
        if (children == null) {
            return Collections.emptyMap();
        }
        return children.stream()
                .filter(pe -> pe.getParentEncounter() != null)
                .collect(Collectors.groupingBy(pe -> pe.getParentEncounter().getId()));
    }

    private Map<Long, FinalBillChargeSummary> batchFetchFinalBillChargeSummaryByEncounterIds(List<Long> encounterIds) {
        if (encounterIds == null || encounterIds.isEmpty()) {
            return Collections.emptyMap();
        }

        String jpql = "SELECT b.patientEncounter.id, b.netTotal, b.discount, b.settledAmountBySponsor, "
                + "b.settledAmountByPatient, bi.inwardChargeType, SUM(bi.netValue) "
                + "FROM Bill b "
                + "LEFT JOIN b.billItems bi "
                + "WHERE b.retired = false "
                + "AND b.cancelled = false "
                + "AND b.billType = :bt "
                + "AND b.id = b.patientEncounter.finalBill.id "
                + "AND (bi.id IS NULL OR bi.retired = false) "
                + "AND b.patientEncounter.id IN :ids "
                + "GROUP BY b.patientEncounter.id, b.netTotal, b.discount, b.settledAmountBySponsor, "
                + "b.settledAmountByPatient, bi.inwardChargeType";

        Map<String, Object> params = new HashMap<>();
        params.put("bt", BillType.InwardFinalBill);
        params.put("ids", encounterIds);

        List<Object[]> rows = billFacade.findObjectsArrayByJpql(jpql, params, TemporalType.TIMESTAMP);
        Map<Long, FinalBillChargeSummary> result = new HashMap<>();
        if (rows == null) {
            return result;
        }
        for (Object[] row : rows) {
            if (row == null || row.length < 7 || row[0] == null) {
                continue;
            }
            Long id = ((Number) row[0]).longValue();
            FinalBillChargeSummary summary = result.computeIfAbsent(id, k -> new FinalBillChargeSummary());
            summary.netTotal = row[1] != null ? ((Number) row[1]).doubleValue() : 0.0;
            summary.discount = row[2] != null ? ((Number) row[2]).doubleValue() : 0.0;
            summary.sponsorAmount = row[3] != null ? ((Number) row[3]).doubleValue() : 0.0;
            summary.patientAmount = row[4] != null ? ((Number) row[4]).doubleValue() : 0.0;

            InwardChargeType chargeType = (InwardChargeType) row[5];
            double net = row[6] != null ? ((Number) row[6]).doubleValue() : 0.0;
            if (chargeType == InwardChargeType.ProfessionalCharge || chargeType == InwardChargeType.DoctorAndNurses
                    || chargeType == InwardChargeType.TechnicianAndParamedicalCharge) {
                summary.professionalFee += net;
            } else if (chargeType != null) {
                summary.hospitalFee += net;
            }
        }
        return result;
    }

    private Map<Long, Double> batchFetchDepositTotalsByEncounterIds(List<Long> encounterIds) {
        if ((encounterIds == null) || encounterIds.isEmpty()) {
            return Collections.emptyMap();
        }
        String jpql = ((((((("SELECT b.patientEncounter.id, SUM(ABS(p.paidValue)) " + "FROM Payment p ") + "JOIN p.bill b ") + "WHERE p.retired = false ") + "AND b.retired = false ") + "AND b.cancelled = false ") + "AND b.billTypeAtomic = :bta ") + "AND b.patientEncounter.id IN :ids ") + "GROUP BY b.patientEncounter.id";
        Map<String, Object> params = new HashMap<>();
        params.put("bta", BillTypeAtomic.INWARD_DEPOSIT);
        params.put("ids", encounterIds);
        return mapEncounterDoubleAggregate(billFacade.findObjectsArrayByJpql(jpql, params, TemporalType.TIMESTAMP));
    }

    private Map<Long, Double> batchFetchPaidByPatientByEncounterIds(List<Long> encounterIds) {
        if ((encounterIds == null) || encounterIds.isEmpty()) {
            return Collections.emptyMap();
        }
        String jpql = (((((("SELECT b.patientEncounter.id, SUM(b.netTotal) " + "FROM Bill b ") + "WHERE b.retired = false ") + "AND b.cancelled = false ") + "AND b.billType = :btp ") + "AND b.paymentMethod <> :pm ") + "AND b.patientEncounter.id IN :ids ") + "GROUP BY b.patientEncounter.id";
        Map<String, Object> params = new HashMap<>();
        params.put("btp", BillType.InwardPaymentBill);
        params.put("pm", PaymentMethod.Credit);
        params.put("ids", encounterIds);
        return mapEncounterDoubleAggregate(billFacade.findObjectsArrayByJpql(jpql, params, TemporalType.TIMESTAMP));
    }

    private Map<Long, Double> mapEncounterDoubleAggregate(List<Object[]> rows) {
        Map<Long, Double> result = new HashMap<>();
        if (rows == null) {
            return result;
        }
        for (Object[] row : rows) {
            if (row == null || row.length < 2 || row[0] == null) {
                continue;
            }
            Long id = ((Number) row[0]).longValue();
            Double value = row[1] != null ? ((Number) row[1]).doubleValue() : 0.0;
            result.put(id, Math.max(0.0, value));
        }
        return result;
    }

    // getAdmissionCategoryWiseAdmissionExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadAdmissionCategoryWiseAdmissionPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAdmissionCategoryWiseAdmissionPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addInfoCell)
    private PdfPTable buildAdmissionCategoryWiseInfoTable(SimpleDateFormat sdt) throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildAdmissionCategoryWiseInfoTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addAdmissionCategoryWiseHeaderRow(PdfPTable table) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addAdmissionCategoryWiseHeaderRow — see lower::lir's module docs");
    }

    private void addAdmissionCategoryWiseRow(PdfPTable table, AdmissionCategoryWiseAdmissionDTO row, int idx) {
        com.lowagie.text.Font normal = FontFactory.getFont(FontFactory.HELVETICA, 7);
        table.addCell(new Phrase(String.valueOf(idx), normal));
        table.addCell(new Phrase(nullSafe(row.getBhtNo()), normal));
        table.addCell(new Phrase(nullSafe(row.getPatientName()), normal));
        table.addCell(new Phrase(nullSafe(row.getCategoryName()), normal));
        PdfPCell c;
        c = new PdfPCell(new Phrase(formatAmount(row.getAdvance()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
        c = new PdfPCell(new Phrase(formatAmount(row.getProfessionalFees()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
        c = new PdfPCell(new Phrase(formatAmount(row.getHospitalAmount()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
        c = new PdfPCell(new Phrase(formatAmount(row.getSponsorAmount()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
        c = new PdfPCell(new Phrase(formatAmount(row.getPatientAmount()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
        c = new PdfPCell(new Phrase(formatAmount(row.getDiscount()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
        c = new PdfPCell(new Phrase(formatAmount(row.getInvoiceAmount()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
        c = new PdfPCell(new Phrase(formatAmount(row.getBillBalance()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
        c = new PdfPCell(new Phrase(formatAmount(row.getPatientBalance()), normal));
        c.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(c);
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addInfoCell(PdfPTable table, String label, String value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addInfoCell — see lower::lir's module docs");
    }

    private String formatAmount(Double v) {
        return CommonFunctions.formatMoneyAmount(v);
    }

    private String nullSafe(String value) {
        return CommonFunctions.nullSafeString(value);
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfMonth(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfMonth(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Date getDischargeFromDate() {
        return dischargeFromDate;
    }

    public void setDischargeFromDate(Date dischargeFromDate) {
        this.dischargeFromDate = dischargeFromDate;
    }

    public Date getDischargeToDate() {
        return dischargeToDate;
    }

    public void setDischargeToDate(Date dischargeToDate) {
        this.dischargeToDate = dischargeToDate;
    }

    public Date getInvoiceApprovedFromDate() {
        return invoiceApprovedFromDate;
    }

    public void setInvoiceApprovedFromDate(Date invoiceApprovedFromDate) {
        this.invoiceApprovedFromDate = invoiceApprovedFromDate;
    }

    public Date getInvoiceApprovedToDate() {
        return invoiceApprovedToDate;
    }

    public void setInvoiceApprovedToDate(Date invoiceApprovedToDate) {
        this.invoiceApprovedToDate = invoiceApprovedToDate;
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

    public Staff getConsultant() {
        return consultant;
    }

    public void setConsultant(Staff consultant) {
        this.consultant = consultant;
    }

    public Institution getSponsor() {
        return sponsor;
    }

    public void setSponsor(Institution sponsor) {
        this.sponsor = sponsor;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public AdmissionStatus getAdmissionStatus() {
        return admissionStatus;
    }

    public void setAdmissionStatus(AdmissionStatus admissionStatus) {
        this.admissionStatus = admissionStatus;
    }

    public List<AdmissionCategoryWiseAdmissionDTO> getAdmissionCategoryWiseAdmissionList() {
        return admissionCategoryWiseAdmissionList;
    }

    public void setAdmissionCategoryWiseAdmissionList(List<AdmissionCategoryWiseAdmissionDTO> admissionCategoryWiseAdmissionList) {
        this.admissionCategoryWiseAdmissionList = admissionCategoryWiseAdmissionList;
    }

    private static final class FinalBillChargeSummary {
        double netTotal;
        double discount;
        double sponsorAmount;
        double patientAmount;
        double professionalFee;
        double hospitalFee;
    }
}
