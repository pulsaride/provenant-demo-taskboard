package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.lab.ListingEntity;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientSample;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class InwardLaboratoryController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final String PATIENT_TYPE_IP = "IP";

    private final PatientInvestigationController patientInvestigationController;

    private final SessionController sessionController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final DepartmentController departmentController;

    private final AdmissionController admissionController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PatientSampleFacade patientSampleFacade;

    @Autowired
    @Lazy
    private PatientReportFacade patientReportFacade;

    private String billNumber;

    private String bhtNumber;

    public InwardLaboratoryController(PatientInvestigationController patientInvestigationController, SessionController sessionController, ConfigOptionApplicationController configOptionApplicationController, DepartmentController departmentController, AdmissionController admissionController) {
        this.patientInvestigationController = patientInvestigationController;
        this.sessionController = sessionController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.departmentController = departmentController;
        this.admissionController = admissionController;
    }

    public String navigateToInwardLaboratoryDashboard() {
        patientInvestigationController.makeNull();
        billNumber = null;
        bhtNumber = null;
        boolean searchByOrderedInstitution = configOptionApplicationController.getBooleanValueByKey("For Lab Sample Barcode Generation, Search by Ordered Institution", false);
        if (searchByOrderedInstitution) {
            patientInvestigationController.setOrderedInstitution(sessionController.getInstitution());
        }
        boolean searchByOrderedDepartment = configOptionApplicationController.getBooleanValueByKey("For Lab Sample Barcode Generation, Search by Ordered Department", false);
        if (searchByOrderedDepartment) {
            patientInvestigationController.setOrderedDepartment(sessionController.getDepartment());
        }
        patientInvestigationController.setType(PATIENT_TYPE_IP);
        patientInvestigationController.listBillsToGenerateBarcodes();
        return "/inward/inward_lab_dashboard?faces-redirect=true";
    }

    public String navigateToBackFromPatientReportPrintView() {
        return "/inward/inward_lab_dashboard?faces-redirect=true";
    }

    public void searchInwardLabBills() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT pi.billItem.bill ")
                .append("FROM PatientInvestigation pi ")
                .append("WHERE pi.billItem.bill.retired = :ret ")
                .append("AND pi.billItem.bill.ipOpOrCc = :type ")
                .append("AND pi.billItem.bill.createdAt BETWEEN :fd AND :td ");
        params.put("ret", false);
        params.put("type", PATIENT_TYPE_IP);
        params.put("fd", patientInvestigationController.getFromDate());
        params.put("td", patientInvestigationController.getToDate());

        if (billNumber != null && !billNumber.trim().isEmpty()) {
            jpql.append("AND pi.billItem.bill.deptId LIKE :billNo ");
            params.put("billNo", "%" + billNumber.trim() + "%");
        }

        if (bhtNumber != null && !bhtNumber.trim().isEmpty()) {
            jpql.append("AND pi.billItem.bill.patientEncounter.bhtNo LIKE :bht ");
            params.put("bht", "%" + bhtNumber.trim() + "%");
        }

        String investigationName = patientInvestigationController.getInvestigationName();
        if (investigationName != null && !investigationName.trim().isEmpty()) {
            jpql.append("AND pi.investigation.name LIKE :inv ");
            params.put("inv", "%" + investigationName.trim() + "%");
        }

        String patientName = patientInvestigationController.getPatientName();
        if (patientName != null && !patientName.trim().isEmpty()) {
            jpql.append("AND pi.billItem.bill.patient.person.name LIKE :pn ");
            params.put("pn", "%" + patientName.trim() + "%");
        }

        if (patientInvestigationController.getPatientInvestigationStatus() != null) {
            jpql.append("AND pi.billItem.bill.status = :status ");
            params.put("status", patientInvestigationController.getPatientInvestigationStatus());
        }

        if (patientInvestigationController.getPriority() != null) {
            jpql.append("AND pi.billItem.priority = :priority ");
            params.put("priority", patientInvestigationController.getPriority());
        }

        if (patientInvestigationController.getSpecimen() != null) {
            jpql.append("AND pi.investigation.sample = :specimen ");
            params.put("specimen", patientInvestigationController.getSpecimen());
        }

        if (patientInvestigationController.getOrderedInstitution() != null) {
            jpql.append("AND pi.billItem.bill.institution = :orderedInstitution ");
            params.put("orderedInstitution", patientInvestigationController.getOrderedInstitution());
        }

        if (patientInvestigationController.getOrderedDepartment() != null) {
            jpql.append("AND pi.billItem.bill.department = :orderedDepartment ");
            params.put("orderedDepartment", patientInvestigationController.getOrderedDepartment());
        }

        jpql.append("GROUP BY pi.billItem.bill ");
        jpql.append("ORDER BY pi.billItem.bill.id DESC");

        List<Bill> result = billFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        patientInvestigationController.setBills(result);
        patientInvestigationController.setListingEntity(ListingEntity.BILLS);
    }

    public void searchPatientSamples() {
        patientInvestigationController.setType(PATIENT_TYPE_IP);
        patientInvestigationController.searchPatientSamples();
    }

    public void searchPatientReports() {
        patientInvestigationController.setType(PATIENT_TYPE_IP);
        patientInvestigationController.searchPatientReports();
    }

    public void clearFilters() {
        billNumber = null;
        bhtNumber = null;
        patientInvestigationController.clearFilters();
    }

    public String navigateToInwardLaboratoryBills() {
        Admission admission = getSelectedAdmissionOrShowError();
        if (admission == null) {
            return null;
        }
        listBillsForAdmission(admission);
        return "/inward/inward_lab_dashboard?faces-redirect=true";
    }

    public String navigateToInwardLaboratorySamples() {
        Admission admission = getSelectedAdmissionOrShowError();
        if (admission == null) {
            return null;
        }
        listSamplesForAdmission(admission);
        return "/inward/inward_lab_dashboard?faces-redirect=true";
    }

    public String navigateToInwardLaboratoryReports() {
        Admission admission = getSelectedAdmissionOrShowError();
        if (admission == null) {
            return null;
        }
        listReportsForAdmission(admission);
        return "/inward/inward_lab_dashboard?faces-redirect=true";
    }

    private Admission getSelectedAdmissionOrShowError() {
        Admission admission = admissionController.getCurrent();
        if ((((admission == null) || (admission.getId() == null)) || (admission.getBhtNo() == null)) || admission.getBhtNo().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please select a BHT before navigating to the Laboratory Dashboard.");
            return null;
        }
        return admission;
    }

    private void listBillsForAdmission(Admission admission) {
        patientInvestigationController.makeNull();
        billNumber = null;
        bhtNumber = admission.getBhtNo();
        Map<String, Object> params = new HashMap<>();
        String jpql = (((("SELECT pi.billItem.bill " + "FROM PatientInvestigation pi ") + "WHERE pi.billItem.bill.retired = :ret ") + "AND pi.billItem.bill.patientEncounter.bhtNo = :bht ") + "GROUP BY pi.billItem.bill ") + "ORDER BY pi.billItem.bill.id DESC";
        params.put("ret", false);
        params.put("bht", admission.getBhtNo());
        List<Bill> result = billFacade.findByJpql(jpql, params);
        patientInvestigationController.setBills(result);
        patientInvestigationController.setListingEntity(ListingEntity.BILLS);
    }

    private void listSamplesForAdmission(Admission admission) {
        patientInvestigationController.makeNull();
        billNumber = null;
        bhtNumber = admission.getBhtNo();
        Map<String, Object> params = new HashMap<>();
        String jpql = ((("SELECT ps " + "FROM PatientSample ps ") + "WHERE ps.retired = :ret ") + "AND ps.bill.patientEncounter.bhtNo = :bht ") + "ORDER BY ps.id DESC";
        params.put("ret", false);
        params.put("bht", admission.getBhtNo());
        List<PatientSample> result = patientSampleFacade.findByJpql(jpql, params);
        patientInvestigationController.setPatientSamples(result);
        patientInvestigationController.setListingEntity(ListingEntity.PATIENT_SAMPLES);
    }

    private void listReportsForAdmission(Admission admission) {
        patientInvestigationController.makeNull();
        billNumber = null;
        bhtNumber = admission.getBhtNo();
        Map<String, Object> params = new HashMap<>();
        String jpql = ((("SELECT r " + "FROM PatientReport r ") + "WHERE r.retired = :ret ") + "AND r.patientInvestigation.billItem.bill.patientEncounter.bhtNo = :bht ") + "ORDER BY r.id DESC";
        params.put("ret", false);
        params.put("bht", admission.getBhtNo());
        List<PatientReport> result = patientReportFacade.findByJpql(jpql, params);
        patientInvestigationController.setPatientReports(result);
        patientInvestigationController.setListingEntity(ListingEntity.PATIENT_REPORTS);
    }

    public void collectSamples() {
        patientInvestigationController.collectSamples();
    }

    public void sendSamplesToLab() {
        patientInvestigationController.sendSamplesToLab(true);
    }

    public void rejectSamples() {
        patientInvestigationController.rejectSamples();
    }

    public void reGenerateSampleForRejectSamples() {
        patientInvestigationController.reGenerateSampleForRejectSamples();
    }

    public List<Department> getInwardTypeDepartments() {
        return departmentController.getInstitutionDepatrments(patientInvestigationController.getOrderedInstitution(), false, DepartmentType.Inward);
    }

    public PatientInvestigationController getPatientInvestigationController() {
        return patientInvestigationController;
    }

    public String getBillNumber() {
        return billNumber;
    }

    public void setBillNumber(String billNumber) {
        this.billNumber = billNumber;
    }

    public String getBhtNumber() {
        return bhtNumber;
    }

    public void setBhtNumber(String bhtNumber) {
        this.bhtNumber = bhtNumber;
    }
}
