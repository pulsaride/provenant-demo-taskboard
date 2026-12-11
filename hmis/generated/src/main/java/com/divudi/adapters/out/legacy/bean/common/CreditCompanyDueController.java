package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.Department; import com.divudi.core.entity.EncounterCreditCompany; import com.divudi.core.entity.Institution; import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.facade.AdmissionFacade; import com.divudi.adapters.out.legacy.core.facade.BillFacade; import com.divudi.adapters.out.legacy.core.facade.EncounterCreditCompanyFacade; import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade; import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.itextpdf.text.*;
import java.util.*;
import org.apache.poi.ss.usermodel.*;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.adapters.out.legacy.core.data.dataStructure.DealerDueDetailRow;
import com.divudi.adapters.out.legacy.core.data.dataStructure.InstitutionBillEncounter;
import com.divudi.adapters.out.legacy.core.data.dataStructure.InstitutionBills;
import com.divudi.adapters.out.legacy.core.data.dataStructure.InstitutionEncounters;
import com.divudi.core.data.reports.CreditReport;
import com.divudi.core.data.reports.FinancialReport;
import com.divudi.adapters.out.legacy.core.data.table.String1Value5;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.CreditBean;
import com.divudi.adapters.out.legacy.service.BillService;
import com.itextpdf.text.Font;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.CashRecieveBillController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;

// TODO(field: ejb_reference_not_carried: institutionFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: paymentFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: encounterCreditCompanyFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: admissionFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: patientEncounterFacade: ejb_ref_unresolved)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class CreditCompanyDueController implements Serializable {

    public CreditCompanyDueController() {
    }

    @Inject
    private SessionController sessionController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private CashRecieveBillController cashRecieveBillController;

    @Autowired
    @Lazy
    private CreditBean creditBean;

    @Autowired
    @Lazy
    BillService billService;

    private Date fromDate;

    private Date toDate;

    private String dateBasis = "dischargeDate";

    Admission patientEncounter;

    boolean withOutDueUpdate;

    Institution creditCompany;

    private int manageInwardDueAndAccessIndex;

    private int managePharmacyDueAndAccessIndex;

    private List<InstitutionBills> items;

    private List<InstitutionEncounters> institutionEncounters;

    List<PatientEncounter> patientEncounters;

    private List<String1Value5> creditCompanyAge;

    private List<String1Value5> filteredList;

    @Autowired
    @Lazy
    private ReportTimerController reportTimerController;

    double finalTotal;

    double finalPaidTotal;

    double finalPaidTotalPatient;

    double finalTransPaidTotal;

    double finalTransPaidTotalPatient;

    private double payableByPatient;

    private double payableByCompany;

    private double gopAmount;

    private Institution institutionOfDepartment;

    private Department department;

    private Institution site;

    private String billType;

    private String visitType;

    // TODO(initializer: unsupported_form)
    Map<PatientEncounter, List<Bill>> billPatientEncounterMap;

    private Map<String, Map<String, EncounterCreditCompany>> encounterCreditCompanyMap;

    private int rowCounter = 0;

    // TODO(initializer: unsupported_form)
    private List<Bill> bills;

    // TODO(initializer: unsupported_form)
    private Map<Long, Boolean> paymentSelectionMap;

    // TODO(initializer: unsupported_form)
    Map<Institution, Double> instituteGopMap;

    // TODO(initializer: unsupported_form)
    Map<Institution, Double> institutPaidByCompanyMap;

    // TODO(initializer: unsupported_form)
    Map<Institution, Double> institutePayableByCompanyMap;

    private Map<PatientEncounter, Double> patientEncounterGopMap;

    private Map<PatientEncounter, Double> patientEncounterPaidByCompanyMap;

    Map<Institution, List<InstitutionBillEncounter>> billInstitutionEncounterMap;

    private Map<PatientEncounter, List<InstitutionBillEncounter>> institutionBillPatientEncounterMap;

    List<DealerDueDetailRow> dealerDueDetailRows;

    AdmissionType admissionType;

    PaymentMethod paymentMethod;

    // TODO(initializer: unsupported_form)
    private List<CompanyDueRow> ccDueRows;

    double billed;

    double paidByPatient;

    double paidByCompany;

    private double dueByCompany;

    // TODO(initializer: unsupported_form)
    private List<CreditAccessGroup> creditAccessGroups;

    private Institution institution;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: unsupported_form)
    private Map<Long, Double> patientPaidByEncounterId;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: unsupported_form)
    private Map<Long, double[]> ccFiguresByFinalBillId;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: unsupported_form)
    private Map<Long, Map<Long, double[]>> ccCompanyRawByFinalBillId;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: unsupported_form)
    private Map<Long, List<CcCompanyFigures>> ccCompanyMergedByFinalBillId;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: unsupported_form)
    private Map<Long, Institution> institutionsById;
    // TODO(methods_dropped_legacy_signature: getPdfExportOptions)

    public Map<Institution, List<InstitutionBillEncounter>> getBillInstitutionEncounterMap() {
        return billInstitutionEncounterMap;
    }

    public void setBillInstitutionEncounterMap(Map<Institution, List<InstitutionBillEncounter>> billInstitutionEncounterMap) {
        if (billInstitutionEncounterMap == null) {
            billInstitutionEncounterMap = new HashMap<>();
        }
        this.billInstitutionEncounterMap = billInstitutionEncounterMap;
    }

    public Map<PatientEncounter, Double> getPatientEncounterGopMap() {
        if (patientEncounterGopMap == null) {
            patientEncounterGopMap = new HashMap<>();
        }
        return patientEncounterGopMap;
    }

    public void setPatientEncounterGopMap(Map<PatientEncounter, Double> patientEncounterGopMap) {
        this.patientEncounterGopMap = patientEncounterGopMap;
    }

    public Map<PatientEncounter, Double> getPatientEncounterPaidByCompanyMap() {
        if (patientEncounterPaidByCompanyMap == null) {
            patientEncounterPaidByCompanyMap = new HashMap<>();
        }
        return patientEncounterPaidByCompanyMap;
    }

    public void setPatientEncounterPaidByCompanyMap(Map<PatientEncounter, Double> patientEncounterPaidByCompanyMap) {
        this.patientEncounterPaidByCompanyMap = patientEncounterPaidByCompanyMap;
    }

    public Map<PatientEncounter, List<InstitutionBillEncounter>> getInstitutionBillPatientEncounterMap() {
        if (institutionBillPatientEncounterMap == null) {
            institutionBillPatientEncounterMap = new HashMap<>();
        }
        return institutionBillPatientEncounterMap;
    }

    public void setInstitutionBillPatientEncounterMap(Map<PatientEncounter, List<InstitutionBillEncounter>> institutionBillPatientEncounterMap) {
        if (institutionBillPatientEncounterMap == null) {
            institutionBillPatientEncounterMap = new HashMap<>();
        }
        this.institutionBillPatientEncounterMap = institutionBillPatientEncounterMap;
    }

    public Map<Institution, Double> getInstituteGopMap() {
        return instituteGopMap;
    }

    public void setInstituteGopMap(Map<Institution, Double> instituteGopMap) {
        this.instituteGopMap = instituteGopMap;
    }

    public Map<Institution, Double> getInstitutPaidByCompanyMap() {
        return institutPaidByCompanyMap;
    }

    public void setInstitutPaidByCompanyMap(Map<Institution, Double> institutPaidByCompanyMap) {
        this.institutPaidByCompanyMap = institutPaidByCompanyMap;
    }

    public Map<Institution, Double> getInstitutePayableByCompanyMap() {
        return institutePayableByCompanyMap;
    }

    public void setInstitutePayableByCompanyMap(Map<Institution, Double> institutePayableByCompanyMap) {
        this.institutePayableByCompanyMap = institutePayableByCompanyMap;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public List<PatientEncounter> getPatientEncounters() {
        return patientEncounters;
    }

    public void setPatientEncounters(List<PatientEncounter> patientEncounters) {
        this.patientEncounters = patientEncounters;
    }

    // TODO(body: body_reaches_dropped_member:encounterCreditCompanyFacade)
    public EncounterCreditCompanyFacade getEncounterCreditCompanyFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEncounterCreditCompanyFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:encounterCreditCompanyFacade)
    public void setEncounterCreditCompanyFacade(EncounterCreditCompanyFacade encounterCreditCompanyFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setEncounterCreditCompanyFacade — see lower::lir's module docs");
    }

    public Institution getInstitutionOfDepartment() {
        return institutionOfDepartment;
    }

    // TODO(body: retention_unresolved_type_name)
    public void setInstitutionOfDepartment(Institution institutionOfDepartment) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInstitutionOfDepartment — see lower::lir's module docs");
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public void resetLocationFilters() {
        setSite(null);
        setDepartment(null);
    }

    public void resetDepartment() {
        setDepartment(null);
    }

    public int nextRowCounter() {
        return ++rowCounter;
    }

    public void resetCounter() {
        rowCounter = 0;
    }

    public Map<PatientEncounter, List<Bill>> getBillPatientEncounterMap() {
        return billPatientEncounterMap;
    }

    public void setBillPatientEncounterMap(Map<PatientEncounter, List<Bill>> billPatientEncounterMap) {
        this.billPatientEncounterMap = billPatientEncounterMap;
    }

    public Map<String, Map<String, EncounterCreditCompany>> getEncounterCreditCompanyMap() {
        if (encounterCreditCompanyMap == null) {
            encounterCreditCompanyMap = new HashMap<>();
        }
        return encounterCreditCompanyMap;
    }

    public void setEncounterCreditCompanyMap(Map<String, Map<String, EncounterCreditCompany>> encounterCreditCompanyMap) {
        this.encounterCreditCompanyMap = encounterCreditCompanyMap;
    }

    public double getPayableByPatient() {
        return payableByPatient;
    }

    public double getPayableByCompany() {
        return payableByCompany;
    }

    public void setPayableByCompany(double payableByCompany) {
        this.payableByCompany = payableByCompany;
    }

    public double getGopAmount() {
        return gopAmount;
    }

    public void setGopAmount(double gopAmount) {
        this.gopAmount = gopAmount;
    }

    public void setPayableByPatient(double payableByPatient) {
        this.payableByPatient = payableByPatient;
    }

    public void makeNull() {
        fromDate = null;
        toDate = null;
        items = null;
        institutionEncounters = null;
        creditCompanyAge = null;
        filteredList = null;
        visitType = null;
        institutionOfDepartment = null;
        site = null;
        department = null;
        institution = null;
        creditCompany = null;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createAgeTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAgeTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void createAgeTablePharmacy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAgeTablePharmacy — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createAgeAccessTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAgeAccessTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardAgeTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardAgeTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createInwardAgeTable)
    public void createInwardAgeTableWithFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardAgeTableWithFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createInwardAgeTable)
    public void createInwardAgeTableWithDateRange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardAgeTableWithDateRange — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createInwardAgeTable(boolean applyDateRange) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardAgeTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, Map<String, EncounterCreditCompany>> getEncounterCreditCompanies(List<PatientEncounter> patientEncounters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEncounterCreditCompanies — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<Institution, List<Bill>> getCreditCompanyBillsGroupedByCreditCompany(boolean applyDateRange) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCreditCompanyBillsGroupedByCreditCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCreditCompanyDueAgeDetailToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCreditCompanyDueAgeDetailToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void insertBillCell(Row row, List<Bill> bills, Institution institution, int index, int startCol, XSSFCellStyle amountStyle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for insertBillCell — see lower::lir's module docs");
    }

    private void insertSubHeaderCell(Row row, int startCol, XSSFCellStyle boldStyle) {
        Cell cell0 = row.createCell(startCol);
        cell0.setCellValue("BHT No");
        cell0.setCellStyle(boldStyle);
        Cell cell1 = row.createCell(startCol + 1);
        cell1.setCellValue("Patient");
        cell1.setCellStyle(boldStyle);
        Cell cell2 = row.createCell(startCol + 2);
        cell2.setCellValue("Policy Number");
        cell2.setCellStyle(boldStyle);
        Cell cell3 = row.createCell(startCol + 3);
        cell3.setCellValue("Reference Number");
        cell3.setCellStyle(boldStyle);
        Cell cell4 = row.createCell(startCol + 4);
        cell4.setCellValue("Admission Date");
        cell4.setCellStyle(boldStyle);
        Cell cell5 = row.createCell(startCol + 5);
        cell5.setCellValue("Discharge Date");
        cell5.setCellStyle(boldStyle);
        Cell cell6 = row.createCell(startCol + 6);
        cell6.setCellValue("Amount");
        cell6.setCellStyle(boldStyle);
    }

    public List<DealerDueDetailRow> getDealerDueDetailRows() {
        return dealerDueDetailRows;
    }

    public void setDealerDueDetailRows(List<DealerDueDetailRow> dealerDueDetailRows) {
        this.dealerDueDetailRows = dealerDueDetailRows;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardAgeDetailAnalysis() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardAgeDetailAnalysis — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardAgeDetailAnalysisWithFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardAgeDetailAnalysisWithFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCashAgeTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCashAgeTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardAgeTableAccess() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardAgeTableAccess — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardAgeTableAccessWithFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardAgeTableAccessWithFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCashAgeTableAccess() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCashAgeTableAccess — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCashAgeTableAccessWithFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCashAgeTableAccessWithFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setValues(Institution inst, String1Value5 dataTable5Value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setValuesPharmacy(Institution inst, String1Value5 dataTable5Value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setValuesPharmacy — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setValuesAccess(Institution inst, String1Value5 dataTable5Value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setValuesAccess — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<Institution, List<PatientEncounter>> dischargedAdmissionsByCreditCompany(PaymentMethod pm, boolean withCompanyDue, Institution insd, Department dep, Institution siteFilter) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for dischargedAdmissionsByCreditCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setInwardDueAgeValues(List<PatientEncounter> lst, Institution company, String1Value5 dataTable5Value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInwardDueAgeValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setInwardAccessAgeValues(List<PatientEncounter> lst, Institution company, String1Value5 dataTable5Value, boolean paidLessUsed) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInwardAccessAgeValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setInwardValues(Institution inst, String1Value5 dataTable5Value, PaymentMethod paymentMethod, Institution institutionOfDepartment, Department department, Institution site) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInwardValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setInwardValues(String1Value5 dataTable5Value, List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInwardValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setInwardValuesAccessForExcess(Institution inst, String1Value5 dataTable5Value, PaymentMethod paymentMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInwardValuesAccessForExcess — see lower::lir's module docs");
    }

    private void setInwardValuesAccessForExcess(List<InstitutionBillEncounter> institutionBillEncounters, String1Value5 dataTable5Value) {
        for (InstitutionBillEncounter b : institutionBillEncounters) {

            Long dayCount = CommonFunctions.getDayCountTillNow(b.getPatientEncounter().getFinalBill().getCreatedAt());

            double finalValue = (b.getCompanyExcess());

            if (dayCount < 30) {
                dataTable5Value.setValue1(dataTable5Value.getValue1() + finalValue);
            } else if (dayCount < 60) {
                dataTable5Value.setValue2(dataTable5Value.getValue2() + finalValue);
            } else if (dayCount < 90) {
                dataTable5Value.setValue3(dataTable5Value.getValue3() + finalValue);
            } else {
                dataTable5Value.setValue4(dataTable5Value.getValue4() + finalValue);
            }
        }
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    // TODO(body: retention_unresolved_type_name)
    public Date getFromDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFromDate — see lower::lir's module docs");
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public String getDateBasis() {
        return dateBasis;
    }

    public void setDateBasis(String dateBasis) {
        this.dateBasis = dateBasis;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void createOpdCreditDue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOpdCreditDue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createOpdCreditDueByBillTypeAtomic() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOpdCreditDueByBillTypeAtomic — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void createPharmacyCreditDue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyCreditDue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createOpdCreditDueBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOpdCreditDueBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createOpdCreditAccess() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOpdCreditAccess — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCreditDue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCreditDue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadInwardCreditDueExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadInwardCreditDueExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadInwardCreditDuePdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadInwardCreditDuePdf — see lower::lir's module docs");
    }

    // getPdfExportOptions() not reproduced: its real signature needs org.primefaces.component.export.PDFOptions — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:getFromDate)
    public String getPatientDueExportTitle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPatientDueExportTitle — see lower::lir's module docs");
    }

    private String inwardCreditDueFilterLine() {
        return "Institution : " + (institution != null ? institution.getName() : "All")
                + "    Site : " + (site != null ? site.getName() : "All")
                + "    Department : " + (department != null ? department.getName() : "All")
                + "    Admission Type : " + (admissionType != null ? admissionType.getName() : "All")
                + "    Payment Method : " + (paymentMethod != null ? paymentMethod.getLabel() : "All");
    }

    private void addRightCell(PdfPTable table, String text, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(cell);
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCreditDueWithAdditionalFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCreditDueWithAdditionalFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateCreditCompanyDueTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateCreditCompanyDueTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<InstitutionBillEncounter> buildExcessRows(List<PatientEncounter> encounters, Institution companyFilter, boolean includePatientExcess) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildExcessRows — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<InstitutionBillEncounter> buildDueRows(List<PatientEncounter> encounters, Institution companyFilter) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildDueRows — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateCreditCompanyExcessTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateCreditCompanyExcessTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportDueSearchCreditCompanyToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDueSearchCreditCompanyToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportDueSearchCreditCompanyToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDueSearchCreditCompanyToPdf — see lower::lir's module docs");
    }

    public double createInwardPaymentTotal(PatientEncounter pe, Date fd, Date td, BillType bt) {
        String sql;
        Map m = new HashMap();
        sql = ((((("select sum(b.netTotal) from BilledBill b where " + " b.billType=:billType ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.refunded=false ") + " and b.cancelled=false ") + " and b.patientEncounter=:pe ";
        m.put("pe", pe);
        m.put("billType", bt);
        m.put("toDate", td);
        m.put("fromDate", fd);
        if (institutionOfDepartment != null) {
            sql += "AND b.institution = :insd ";
            m.put("insd", institutionOfDepartment);
        }
        if (department != null) {
            sql += "AND b.department = :dep ";
            m.put("dep", department);
        }
        if (site != null) {
            sql += "AND b.department.site = :site ";
            m.put("site", site);
        }
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public double createInwardPaymentTotalCredit(PatientEncounter pe, Date fd, Date td, BillType bt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardPaymentTotalCredit — see lower::lir's module docs");
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    // TODO(body: body_reaches_dropped_member:patientEncounterFacade)
    public PatientEncounterFacade getPatientEncounterFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPatientEncounterFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:patientEncounterFacade)
    public void setPatientEncounterFacade(PatientEncounterFacade patientEncounterFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPatientEncounterFacade — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCashDue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCashDue — see lower::lir's module docs");
    }

    public List<CompanyDueRow> getCcDueRows() {
        return ccDueRows;
    }

    public int getCcDueAdmissionCount() {
        return patientEncounters == null ? 0 : patientEncounters.size();
    }

    public double getDueByCompany() {
        return dueByCompany;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCashDueData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCashDueData — see lower::lir's module docs");
    }

    public String getPolicyNumberFromEncounterCreditCompanyMap(String bht, String creditCompanyName) {
        Map<String, EncounterCreditCompany> creditCompanyMap = getEncounterCreditCompanyMap().get(bht);
        if (creditCompanyMap != null) {
            EncounterCreditCompany ecc = creditCompanyMap.get(creditCompanyName);
            if (ecc != null) {
                return ecc.getPolicyNo();
            }
        }
        return "";
    }

    public String getReferenceNumberFromEncounterCreditCompanyMap(String bht, String creditCompanyName) {
        Map<String, EncounterCreditCompany> creditCompanyMap = getEncounterCreditCompanyMap().get(bht);
        if (creditCompanyMap != null) {
            EncounterCreditCompany ecc = creditCompanyMap.get(creditCompanyName);
            if (ecc != null) {
                return ecc.getReferanceNo();
            }
        }
        return "";
    }

    // TODO(body: retention_unresolved_type_name)
    public double calculatePayableByPatient(PatientEncounter patientEncounter, List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculatePayableByPatient — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCashExcess() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCashExcess — see lower::lir's module docs");
    }

    private Map<String, Map<String, EncounterCreditCompany>> getEncounterCreditCompanies() {
        return getEncounterCreditCompanies(getBillPatientEncounterMap().keySet());
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, Map<String, EncounterCreditCompany>> getEncounterCreditCompanies(java.util.Collection<PatientEncounter> encounters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEncounterCreditCompanies — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:loadCcFigures)
    private void removeSettledAndExcessBills(List<PatientEncounter> patientEncounters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeSettledAndExcessBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void updateSettledAmountsForIP(List<PatientEncounter> patientEncounters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateSettledAmountsForIP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Bill> calculateSettledPatientBillIP(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSettledPatientBillIP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Bill> calculateSettledSponsorBillIP(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSettledSponsorBillIP — see lower::lir's module docs");
    }

    public double getBilled() {
        return billed;
    }

    public void setBilled(double billed) {
        this.billed = billed;
    }

    public double getPaidByPatient() {
        return paidByPatient;
    }

    public void setPaidByPatient(double paidByPatient) {
        this.paidByPatient = paidByPatient;
    }

    public double getPaidByCompany() {
        return paidByCompany;
    }

    public void setPaidByCompany(double paidByCompany) {
        this.paidByCompany = paidByCompany;
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportInwardCashDueToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportInwardCashDueToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportInwardCashDueToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportInwardCashDueToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCreditAccess() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCreditAccess — see lower::lir's module docs");
    }

    public List<CreditAccessGroup> getCreditAccessGroups() {
        return creditAccessGroups;
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<Institution, List<PatientEncounter>> searchSettledAdmissionsByCreditCompany(PaymentMethod pm, boolean applyDepartmentFilters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchSettledAdmissionsByCreditCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardCreditAccessWithFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCreditAccessWithFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCreditCompanyInwardExcessToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCreditCompanyInwardExcessToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCreditCompanyInwardExcessToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCreditCompanyInwardExcessToPdf — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:fillCashAccess)
    public void createInwardCashAccess() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCashAccess — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:fillCashAccess)
    public void createInwardCashAccessWithFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardCashAccessWithFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void fillCashAccess(boolean applyDepartmentFilters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillCashAccess — see lower::lir's module docs");
    }

    public List<InstitutionBills> getItems() {
        return items;
    }

    public List<Bill> getItems2() {
        String sql;
        HashMap hm;
        sql = ("Select b From Bill b where b.retired=false and b.createdAt " + "  between :frm and :to and b.creditCompany=:cc ") + " and b.paymentMethod= :pm and b.billType=:tp";
        hm = new HashMap();
        hm.put("frm", getFromDate());
        hm.put("to", getToDate());
        hm.put("cc", getInstitution());
        hm.put("pm", PaymentMethod.Credit);
        hm.put("tp", BillType.OpdBill);
        return getBillFacade().findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double getCreditTotal() {
        String sql;
        HashMap hm;
        sql = ("Select sum(b.netTotal) From Bill b where b.retired=false and b.createdAt " + "  between :frm and :to and b.creditCompany=:cc ") + " and b.paymentMethod= :pm and b.billType=:tp";
        hm = new HashMap();
        hm.put("frm", getFromDate());
        hm.put("to", getToDate());
        hm.put("cc", getInstitution());
        hm.put("pm", PaymentMethod.Credit);
        hm.put("tp", BillType.OpdBill);
        return getBillFacade().findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportOpdCreditDueToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpdCreditDueToPDF — see lower::lir's module docs");
    }

    private int createHeaderCell(Row row, int columnIndex, String value, CellStyle style) {
        Cell cell = row.createCell(columnIndex);
        cell.setCellValue(value);
        if (style != null) {
            cell.setCellStyle(style);
        }
        return columnIndex + 1;
    }

    public void setItems(List<InstitutionBills> items) {
        this.items = items;
    }

    public Map<Long, Boolean> getPaymentSelectionMap() {
        if (paymentSelectionMap == null) {
            paymentSelectionMap = new HashMap<>();
        }
        return paymentSelectionMap;
    }

    public void setPaymentSelectionMap(Map<Long, Boolean> paymentSelectionMap) {
        this.paymentSelectionMap = paymentSelectionMap;
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectAllPaymentsForInstitution(Institution institution) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectAllPaymentsForInstitution — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleSelectedOpdDueBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleSelectedOpdDueBills — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:institutionFacade)
    public InstitutionFacade getInstitutionFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getInstitutionFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:institutionFacade)
    public void setInstitutionFacade(InstitutionFacade institutionFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInstitutionFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public BillFacade getBillFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public void setBillFacade(BillFacade billFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillFacade — see lower::lir's module docs");
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public CreditBean getCreditBean() {
        return creditBean;
    }

    public void setCreditBean(CreditBean creditBean) {
        this.creditBean = creditBean;
    }

    public List<String1Value5> getCreditCompanyAge() {
        return creditCompanyAge;
    }

    public void setCreditCompanyAge(List<String1Value5> creditCompanyAge) {
        this.creditCompanyAge = creditCompanyAge;
    }

    private List<String1Value5> getCreditCompanyAgeShownRows() {
        if (filteredList != null) {
            return filteredList;
        }
        return creditCompanyAge;
    }

    private double sumCreditCompanyAgeBucket(int bucket) {
        double total = 0.0;
        List<String1Value5> rows = getCreditCompanyAgeShownRows();
        if (rows == null) {
            return total;
        }
        for (String1Value5 r : rows) {
            if (r == null) {
                continue;
            }
            switch (bucket) {
                case 1:
                    total += r.getValue1();
                    break;
                case 2:
                    total += r.getValue2();
                    break;
                case 3:
                    total += r.getValue3();
                    break;
                default:
                    total += r.getValue4();
                    break;
            }
        }
        return total;
    }

    public double getCreditCompanyAgeTotal1() {
        return sumCreditCompanyAgeBucket(1);
    }

    public double getCreditCompanyAgeTotal2() {
        return sumCreditCompanyAgeBucket(2);
    }

    public double getCreditCompanyAgeTotal3() {
        return sumCreditCompanyAgeBucket(3);
    }

    public double getCreditCompanyAgeTotal4() {
        return sumCreditCompanyAgeBucket(4);
    }

    public List<String1Value5> getFilteredList() {
        return filteredList;
    }

    public void setFilteredList(List<String1Value5> filteredList) {
        this.filteredList = filteredList;
    }

    public List<InstitutionEncounters> getInstitutionEncounters() {
        return institutionEncounters;
    }

    public void setInstitutionEncounters(List<InstitutionEncounters> institutionEncounters) {
        this.institutionEncounters = institutionEncounters;
    }

    public Admission getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(Admission patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    // TODO(body: body_reaches_dropped_member:admissionFacade)
    public AdmissionFacade getAdmissionFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAdmissionFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:admissionFacade)
    public void setAdmissionFacade(AdmissionFacade admissionFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setAdmissionFacade — see lower::lir's module docs");
    }

    public boolean isWithOutDueUpdate() {
        return withOutDueUpdate;
    }

    public void setWithOutDueUpdate(boolean withOutDueUpdate) {
        this.withOutDueUpdate = withOutDueUpdate;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public double getFinalTotal() {
        return finalTotal;
    }

    public void setFinalTotal(double finalTotal) {
        this.finalTotal = finalTotal;
    }

    public double getFinalPaidTotal() {
        return finalPaidTotal;
    }

    public void setFinalPaidTotal(double finalPaidTotal) {
        this.finalPaidTotal = finalPaidTotal;
    }

    public double getFinalPaidTotalPatient() {
        return finalPaidTotalPatient;
    }

    public void setFinalPaidTotalPatient(double finalPaidTotalPatient) {
        this.finalPaidTotalPatient = finalPaidTotalPatient;
    }

    public double getFinalTransPaidTotal() {
        return finalTransPaidTotal;
    }

    public void setFinalTransPaidTotal(double finalTransPaidTotal) {
        this.finalTransPaidTotal = finalTransPaidTotal;
    }

    public double getFinalTransPaidTotalPatient() {
        return finalTransPaidTotalPatient;
    }

    public void setFinalTransPaidTotalPatient(double finalTransPaidTotalPatient) {
        this.finalTransPaidTotalPatient = finalTransPaidTotalPatient;
    }

    public int getManageInwardDueAndAccessIndex() {
        return manageInwardDueAndAccessIndex;
    }

    public void setManageInwardDueAndAccessIndex(int manageInwardDueAndAccessIndex) {
        this.manageInwardDueAndAccessIndex = manageInwardDueAndAccessIndex;
    }

    public int getManagePharmacyDueAndAccessIndex() {
        return managePharmacyDueAndAccessIndex;
    }

    public void setManagePharmacyDueAndAccessIndex(int managePharmacyDueAndAccessIndex) {
        this.managePharmacyDueAndAccessIndex = managePharmacyDueAndAccessIndex;
    }

    public String getVisitType() {
        return visitType;
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    public String getBillType() {
        return billType;
    }

    public void setBillType(String billType) {
        this.billType = billType;
    }

    // TODO(body: retention_calls_stubbed_member:addCcFigures)
    private void loadCcFigures(List<PatientEncounter> encounters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadCcFigures — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void addCcFigures(List<PatientEncounter> encounters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addCcFigures — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void putPatientPaid(List<Long> encounterIds) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for putPatientPaid — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void putCcFigures(List<Long> finalBillIds) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for putCcFigures — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void putCcCompanyFigures(List<Long> finalBillIds) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for putCcCompanyFigures — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:institutionFacade)
    private Institution institutionById(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for institutionById — see lower::lir's module docs");
    }

    private static boolean isSameCompany(Institution a, Institution b) {
        Long ai = a == null ? null : a.getId();
        Long bi = b == null ? null : b.getId();
        return ai == null ? bi == null : ai.equals(bi);
    }

    // TODO(body: retention_unresolved_type_name)
    private List<CcCompanyFigures> ccCompanyFigures(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for ccCompanyFigures — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:ccCompanyFigures)
    private CcCompanyFigures ccFiguresForCompany(PatientEncounter pe, Institution company) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for ccFiguresForCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:ccFiguresForCompany)
    public double getCcCommittedForCompany(PatientEncounter pe, Institution company) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCcCommittedForCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:ccFiguresForCompany)
    public double getCcPaidForCompany(PatientEncounter pe, Institution company) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCcPaidForCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:ccFiguresForCompany)
    public double getCcDueForCompany(PatientEncounter pe, Institution company) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCcDueForCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:ccFiguresForCompany)
    public double getCcBalanceForCompany(PatientEncounter pe, Institution company) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCcBalanceForCompany — see lower::lir's module docs");
    }

    private static Institution noCompanyPlaceholder() {
        Institution i = new Institution();
        i.setName("(no company)");
        return i;
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<Institution, List<PatientEncounter>> groupByCommitmentCompany(List<PatientEncounter> admissions, boolean dueOnly) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupByCommitmentCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private double[] ccFigures(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for ccFigures — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:ccFigures)
    public double getCcCommitted(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCcCommitted — see lower::lir's module docs");
    }

    private static boolean usesLegacyCompanyFigures(PatientEncounter pe) {
        return ((pe != null) && (pe.getPaymentMethod() == PaymentMethod.Credit)) && (pe.getCreditCompany() != null);
    }

    // TODO(body: retention_calls_stubbed_member:ccFigures)
    public double getCcPaid(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCcPaid — see lower::lir's module docs");
    }

    public double getAdmissionPaid(PatientEncounter pe) {
        return Math.round((getPatientPaid(pe) + getCcPaid(pe)) * 100.0) / 100.0;
    }

    public double getAdmissionExcess(PatientEncounter pe) {
        if ((pe == null) || (pe.getFinalBill() == null)) {
            return 0.0;
        }
        return Math.round(((getPatientPaid(pe) + getCcPaid(pe)) - pe.getFinalBill().getNetTotal()) * 100.0) / 100.0;
    }

    public double getCcDue(PatientEncounter pe) {
        return Math.max(0.0, getCcCommitted(pe) - getCcPaid(pe));
    }

    // TODO(body: retention_unresolved_type_name)
    public double getPatientPaid(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPatientPaid — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardPatientCopaymentDueSearch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardPatientCopaymentDueSearch — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardPatientCopaymentDueAge() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardPatientCopaymentDueAge — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardOutstandingSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardOutstandingSummary — see lower::lir's module docs");
    }

    private void addToAgeBucket(String1Value5 row, double amount, int days) {
        if (days <= 30) {
            row.setValue1(row.getValue1() + amount);
        } else {
            if (days <= 60) {
                row.setValue2(row.getValue2() + amount);
            } else {
                if (days <= 90) {
                    row.setValue3(row.getValue3() + amount);
                } else {
                    row.setValue4(row.getValue4() + amount);
                }
            }
        }
    }

    public String getPatientCcStatus(PatientEncounter pe) {
        double ccCommitted = getCcCommitted(pe);
        if (ccCommitted <= 0.01) {
            return "N/A";
        }
        double ccPaid = getCcPaid(pe);
        if (ccPaid >= (ccCommitted - 0.01)) {
            return "SETTLED";
        }
        if (ccPaid > 0.01) {
            return "PARTIAL";
        }
        return "PENDING";
    }

    public double getPatientCopaymentDue(PatientEncounter pe) {
        if ((pe == null) || (pe.getFinalBill() == null)) {
            return 0.0;
        }
        double due = (pe.getFinalBill().getNetTotal() - getCcCommitted(pe)) - getPatientPaid(pe);
        return Math.max(0.0, Math.round(due * 100.0) / 100.0);
    }

    public static class CreditAccessGroup implements Serializable {

        private CreditAccessGroup(Institution institution) {
            this.institution = institution;
        }
        private final Institution institution;
        // TODO(initializer: unsupported_form)
        private List<CompanyDueRow> rows;
        private double committedTotal;
        private double paidTotal;
        private double finalTotal;
        private double patientPaidTotal;

        public Institution getInstitution() {
            return institution;
        }

        public List<CompanyDueRow> getRows() {
            return rows;
        }

        public double getCommittedTotal() {
            return committedTotal;
        }

        public double getPaidTotal() {
            return paidTotal;
        }

        public double getBalanceTotal() {
            return committedTotal - paidTotal;
        }

        public double getExcessTotal() {
            return paidTotal - committedTotal;
        }

        public double getFinalTotal() {
            return finalTotal;
        }

        public double getPatientPaidTotal() {
            return patientPaidTotal;
        }
    }

    private static class CcCompanyFigures implements Serializable {

        private CcCompanyFigures(Institution company, double committed, double paid) {
            this.company = company;
            this.committed = committed;
            this.paid = paid;
        }
        private final Institution company;
        private double committed;
        private double paid;

        private double due() {
            return Math.max(0.0, committed - paid);
        }
    }

    public static class CompanyDueRow implements Serializable {

        private CompanyDueRow(PatientEncounter encounter, Institution company, double committed, double paid, boolean firstOfAdmission) {
            this.encounter = encounter;
            this.company = company;
            this.committed = committed;
            this.paid = paid;
            this.firstOfAdmission = firstOfAdmission;
        }
        private final PatientEncounter encounter;
        private final Institution company;
        private final double committed;
        private final double paid;
        private final boolean firstOfAdmission;

        public PatientEncounter getEncounter() {
            return encounter;
        }

        public Institution getCompany() {
            return company;
        }

        public double getCommitted() {
            return committed;
        }

        public double getPaid() {
            return paid;
        }

        public double getDue() {
            return Math.max(0.0, committed - paid);
        }

        public double getBalance() {
            return committed - paid;
        }

        public double getExcess() {
            return paid - committed;
        }

        public boolean isFirstOfAdmission() {
            return firstOfAdmission;
        }
    }
}
