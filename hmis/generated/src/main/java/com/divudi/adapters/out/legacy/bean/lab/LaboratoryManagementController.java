package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.ReportTimerController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.LoginPage;
import com.divudi.core.data.PatientReportLight;
import com.divudi.domain.core.data.ReportType;
import com.divudi.core.data.dto.PatientInvestigationDTO;
import com.divudi.core.data.dto.SampleDTO;
import com.divudi.adapters.out.legacy.core.data.lab.BillBarcode;
import com.divudi.domain.core.data.lab.ListingEntity;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.adapters.out.legacy.core.data.lab.PatientInvestigationWrapper;
import com.divudi.adapters.out.legacy.core.data.lab.PatientSampleWrapper;
import com.divudi.domain.core.data.lab.Priority;
import com.divudi.core.data.reports.CommonReports;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Route;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientSample;
import com.divudi.core.entity.lab.PatientSampleComponant;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleComponantFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleFacade;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class LaboratoryManagementController implements Serializable {

    public LaboratoryManagementController() {
        activeIndex = 1;
        listingEntity = ListingEntity.BILLS;
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PatientSampleFacade patientSampleFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    private PatientSampleComponantFacade patientSampleComponantFacade;

    @Autowired
    @Lazy
    PatientReportFacade patientReportFacade;

    @Autowired
    @Lazy
    UploadFacade uploadFacade;

    @Inject
    PatientReportController patientReportController;

    @Inject
    PatientReportUploadController patientReportUploadController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    SessionController sessionController;

    @Inject
    PatientInvestigationController patientInvestigationController;

    @Inject
    ReportTimerController reportTimerController;

    @Inject
    LaboratoryDoctorDashboardController laboratoryDoctorDashboardController;

    @Inject
    LaboratoryCommonController laboratoryCommonController;

    @Inject
    LabTestHistoryController labTestHistoryController;

    @Inject
    com.divudi.bean.common.WebUserController webUserController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.LabSampleLockService labSampleLockService;

    private String sampleCollectionCancelReason;

    private ListingEntity listingEntity;

    private int activeIndex = 0;

    private Date fromDate;

    private Date toDate;

    private String patientName;

    private String type;

    private Staff referringDoctor;

    private PatientInvestigationStatus patientInvestigationStatus;

    private Route route;

    private Institution collectionCenter;

    private Institution orderedInstitution;

    private Department orderedDepartment;

    private Institution performingInstitution;

    private Department performingDepartment;

    private String billNo;

    private String bhtNo;

    private List<PatientInvestigationStatus> availableStatus;

    private boolean selectAll = false;

    private String sampleId;

    private String sampleRejectionComment;

    private List<PatientSample> patientSamples;

    private List<PatientSample> selectedPatientSamples;

    private Staff sampleTransportedToLabByStaff;

    private List<BillBarcode> billBarcodes;

    private List<BillBarcode> selectedBillBarcodes;

    private Bill currentBill;

    private boolean printIndividualBarcodes;

    private List<Bill> bills = null;

    private List<PatientInvestigation> items;

    private String investigationName;

    private String filteringStatus;

    private String comment;

    private Department sampleSendingDepartment;

    private Department sampleReceiveFromDepartment;

    private List<PatientInvestigation> tempSelectedItems;

    private List<PatientInvestigation> selectedItems;

    private List<PatientInvestigationDTO> tempSelectedDTOItems;

    private List<PatientInvestigationDTO> selectedDTOItems;

    private Priority priority;

    private Staff reportHandoverStaff;

    private List<SampleDTO> sampleDtos;

    private List<SampleDTO> selectedSampleDtos;

    private List<PatientInvestigationDTO> investigationDTO;

    private Staff labReportReceivingStaff;

    public String navigateToLaboratoryManagementDashboard() {
        activeIndex = 1;
        listingEntity = ListingEntity.BILLS;
        if (configOptionApplicationController.getBooleanValueByKey("Only bills that have been sent to the Log department should be displayed.", false)) {
            performingInstitution = sessionController.getInstitution();
            performingDepartment = sessionController.getDepartment();
        }
        patientInvestigationStatus = PatientInvestigationStatus.ORDERED;
        return "/lab/laboratory_management_dashboard?faces-redirect=true";
    }

    public void navigateToLaboratoryBills() {
        activeIndex = 1;
        listingEntity = ListingEntity.BILLS;
        if (configOptionApplicationController.getBooleanValueByKey("Only bills that have been sent to the Log department should be displayed.", false)) {
            performingInstitution = sessionController.getInstitution();
            performingDepartment = sessionController.getDepartment();
        }
        patientInvestigationStatus = PatientInvestigationStatus.ORDERED;
    }

    public void navigateToInvestigation() {
        activeIndex = 2;
        listingEntity = ListingEntity.PATIENT_INVESTIGATIONS;
        performingInstitution = null;
        performingDepartment = null;
        patientInvestigationStatus = null;
    }

    public void navigateToWorkSheet() {
        activeIndex = 6;
        listingEntity = ListingEntity.WORK_SHEET;
        performingInstitution = null;
        performingDepartment = null;
        patientInvestigationStatus = null;
    }

    public void navigateToSamples() {
        activeIndex = 3;
        performingInstitution = null;
        performingDepartment = null;
        patientInvestigationStatus = null;
        selectAll = false;
        listingEntity = ListingEntity.PATIENT_SAMPLES;
    }

    public void navigateToReport() {
        activeIndex = 4;
        listingEntity = ListingEntity.PATIENT_REPORTS;
        performingInstitution = null;
        performingDepartment = null;
        patientInvestigationStatus = null;
    }

    public void navigateToReportPrint() {
        activeIndex = 5;
        listingEntity = ListingEntity.REPORT_PRINT;
        performingInstitution = null;
        performingDepartment = null;
        patientInvestigationStatus = null;
    }

    public String navigateToOtherPatientReport(Bill bill) {
        activeIndex = 4;
        if (sessionController.getLoggedUser().getLoginPage() == null) {
            if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
                listingEntity = ListingEntity.PATIENT_REPORTS;
                return "/lab/laboratory_management_dashboard?faces-redirect=true";
            } else {
                patientInvestigationController.setListingEntity(ListingEntity.PATIENT_REPORTS);
                return "/lab/generate_barcode_p?faces-redirect=true";
            }
        } else if (sessionController.getLoggedUser().getLoginPage() != null && sessionController.getLoggedUser().getLoginPage() == LoginPage.LABORATORY_DOCTER_DASHBOARD) {
            laboratoryDoctorDashboardController.setListingEntity(ListingEntity.PATIENT_REPORTS);
            return "/lab/laboratory_doctor_dashboard?faces-redirect=true";
        } else {
            if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
                listingEntity = ListingEntity.PATIENT_REPORTS;
                navigateToPatientReportsFromSelectedBill(bill);
                return "/lab/laboratory_management_dashboard?faces-redirect=true";
            } else {
                patientInvestigationController.setListingEntity(ListingEntity.PATIENT_REPORTS);
                return "/lab/generate_barcode_p?faces-redirect=true";
            }
        }
    }

    public String navigateToOtherPatientInvestigations(Bill bill) {
        activeIndex = 4;
        if (sessionController.getLoggedUser().getLoginPage() == null) {
            if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
                listingEntity = ListingEntity.PATIENT_INVESTIGATIONS;
                return "/lab/laboratory_management_dashboard?faces-redirect=true";
            } else {
                patientInvestigationController.setListingEntity(ListingEntity.PATIENT_INVESTIGATIONS);
                return "/lab/generate_barcode_p?faces-redirect=true";
            }
        } else if (sessionController.getLoggedUser().getLoginPage() != null && sessionController.getLoggedUser().getLoginPage() == LoginPage.LABORATORY_DOCTER_DASHBOARD) {
            laboratoryDoctorDashboardController.setListingEntity(ListingEntity.PATIENT_REPORTS);
            return "/lab/laboratory_doctor_dashboard?faces-redirect=true";
        } else {
            if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
                listingEntity = ListingEntity.PATIENT_INVESTIGATIONS;
                navigateToInvestigationsFromSelectedBill(bill);
                return "/lab/laboratory_management_dashboard?faces-redirect=true";
            } else {
                patientInvestigationController.setListingEntity(ListingEntity.PATIENT_INVESTIGATIONS);
                return "/lab/generate_barcode_p?faces-redirect=true";
            }
        }
    }

    public String navigateToEditReport(Long patientReportID) {
        PatientReport currentPatientReport = patientReportFacade.find(patientReportID);
        reportHandoverStaff = null;
        if (null == currentPatientReport.getReportType()) {
            patientReportController.setCurrentPatientReport(currentPatientReport);
            addViewReportHistory(currentPatientReport.getId());
            if (currentPatientReport.getPatientInvestigation().getInvestigation().isBypassSampleWorkflow()) {
                return "/lab/patient_report_without_sample_sending_process?faces-redirect=true";
            } else {
                return patientReportController.patientReportPageFor(currentPatientReport) + "?faces-redirect=true";
            }
        } else {
            switch (currentPatientReport.getReportType()) {
                case GENARATE:
                case INTERFACE:
                    patientReportController.setCurrentPatientReport(currentPatientReport);
                    patientReportController.fillReportFormats(currentPatientReport);
                    addViewReportHistory(currentPatientReport.getId());
                    if (currentPatientReport.getPatientInvestigation().getInvestigation().isBypassSampleWorkflow()) {
                        return "/lab/patient_report_without_sample_sending_process?faces-redirect=true";
                    } else {
                        return patientReportController.patientReportPageFor(currentPatientReport) + "?faces-redirect=true";
                    }
                case UPLOAD:

                    Upload u = patientReportController.loadUpload(currentPatientReport);

                    if (u != null) {
                        patientReportUploadController.setReportUpload(u);
                    } else {
                        patientReportUploadController.setReportUpload(null);
                    }

                    patientReportUploadController.setPatientInvestigation(currentPatientReport.getPatientInvestigation());
                    return "/lab/upload_patient_report?faces-redirect=true";
                default:
                    return "";
            }
        }
    }

    public String navigateToPrintReport(Long patientReportID) {
        if (patientReportID == null) {
            JsfUtil.addErrorMessage("No Select Patient Report");
            return "";
        }

        PatientReport currentPatientReport = patientReportFacade.find(patientReportID);

        if (currentPatientReport.getReportType() == null) {
            patientReportController.setCurrentPatientReport(currentPatientReport);
            addViewReportHistory(currentPatientReport.getId());
            return "/lab/patient_report_print?faces-redirect=true";
        } else {
            switch (currentPatientReport.getReportType()) {
                case GENARATE:
                case INTERFACE:
                    patientReportController.setCurrentPatientReport(currentPatientReport);
                    addViewReportHistory(currentPatientReport.getId());
                    return "/lab/patient_report_print?faces-redirect=true";
                case UPLOAD:
                    Upload currentReportUpload = patientReportController.loadUpload(currentPatientReport);
                    patientReportUploadController.setReportUpload(currentReportUpload);
                    return "/lab/upload_patient_report_print?faces-redirect=true";
                default:
                    return "";
            }
        }
    }

    public String navigateToPrintReportfromPrintPanel(Long patientReportID) {
        if (patientReportID == null) {
            JsfUtil.addErrorMessage("No Select Patient Report");
            return "";
        }

        PatientReport currentPatientReport = patientReportFacade.find(patientReportID);
        reportHandoverStaff = null;

        if (currentPatientReport.getReportType() == null) {
            patientReportController.setCurrentPatientReport(currentPatientReport);
            addViewReportHistory(currentPatientReport.getId());
            return "/lab/report_print?faces-redirect=true";
        } else {
            switch (currentPatientReport.getReportType()) {
                case GENARATE:
                case INTERFACE:
                    addViewReportHistory(currentPatientReport.getId());
                    patientReportController.setCurrentPatientReport(currentPatientReport);
                    return "/lab/report_print?faces-redirect=true";
                case UPLOAD:
                    Upload currentReportUpload = patientReportController.loadUpload(currentPatientReport);
                    patientReportUploadController.setReportUpload(currentReportUpload);
                    return "/lab/upload_patient_report_print?faces-redirect=true";
                default:
                    return "";
            }
        }
    }

    public String navigateToLaboratoryAdministration() {
        return "/admin/lims/index?faces-redirect=true";
    }

    public String navigateToBackDashBoardFromWorkSheet() {
        items = new ArrayList<>();
        activeIndex = 6;
        listingEntity = ListingEntity.WORK_SHEET;
        selectedItems = new ArrayList<>();
        tempSelectedItems = new ArrayList<>();
        return "/lab/laboratory_management_dashboard?faces-redirect=true";
    }

    public String navigateToPrintWorkSheetFromSelectedBill(Bill bill) {
        tempSelectedDTOItems = new ArrayList<>();
        navigateToDTOInvestigationsFromSelectedBill(bill);
        return "/lab/print_worksheet?faces-redirect=true";
    }

    public void processWorkSheet() {
        selectedItems = new ArrayList<>();
        for (PatientInvestigationDTO dto : tempSelectedDTOItems) {
            PatientInvestigation pi = patientInvestigationFacade.findWithoutCache(dto.getInvestigationId());
            if (pi == null) {
                JsfUtil.addErrorMessage("Error in PatientInvestigation");
                return;
            } else {
                selectedItems.add(pi);
            }
        }
    }

    public void navigateToInvestigationsFromSelectedBill(Bill bill) {
        items = new ArrayList<>();
        listingEntity = ListingEntity.PATIENT_INVESTIGATIONS;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = ((("SELECT i " + " FROM PatientInvestigation i ") + " WHERE i.retired = :ret ") + " and i.billItem.bill =:bill") + " ORDER BY i.id DESC";
        params.put("ret", false);
        params.put("bill", bill);
        items = patientInvestigationFacade.findByJpqlWithoutCache(jpql, params);
    }

    public void navigateToDTOInvestigationsFromSelectedBill(Bill bill) {
        investigationDTO = new ArrayList<>();
        listingEntity = ListingEntity.PATIENT_INVESTIGATIONS;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = (((((((((((((((((((((("SELECT new com.divudi.core.data.dto.PatientInvestigationDTO( " + " COALESCE(i.id, 0), ") + " COALESCE(i.billItem.item.name, ''), ") + " i.billItem.priority, ") + " COALESCE(i.billItem.bill.deptId, ''), ") + " i.billItem.bill.createdAt, ") + " COALESCE(i.billItem.bill.patient.id, 0 ), ") + " i.billItem.bill.patient.person.title,") + " COALESCE(i.billItem.bill.patient.person.name, ''), ") + " i.billItem.bill.patient.person.dob, ") + " COALESCE(i.billItem.bill.patient.person.sex, ''), ") + " COALESCE(i.billItem.bill.patient.person.mobile, ''), ") + " COALESCE(i.billItem.bill.ipOpOrCc, ''), ") + " i.status, ") + " i.billItem.bill.cancelled, ") + " i.billItem.refunded, ") + " i.sampleAccepted, ") + " COALESCE(i.billItem.bill.institution.name, ''), ") + " COALESCE(i.billItem.bill.department.name, '') ") + " )") + " FROM PatientInvestigation i ") + " WHERE i.retired = :ret ") + " and i.billItem.bill =:bill") + " ORDER BY i.id DESC";
        params.put("ret", false);
        params.put("bill", bill);
        investigationDTO = (List<PatientInvestigationDTO>) (patientInvestigationFacade.findLightsByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP));
    }

    public void navigateToPatientReportsFromSelectedInvestigation(PatientInvestigation patientInvestigation) {
        items = new ArrayList<>();
        if ((patientInvestigation == null) || (patientInvestigation.getId() == null)) {
            return;
        }
        PatientInvestigation pi = patientInvestigationFacade.find(patientInvestigation.getId());
        items.add(pi);
        listingEntity = ListingEntity.REPORT_PRINT;
    }

    public void navigateToPatientReportsFromSelectedInvestigation(Long patientInvestigationId) {
        if (patientInvestigationId == null) {
            JsfUtil.addErrorMessage("Error in PatientInvestigation ID");
            return;
        }
        PatientInvestigation pi = patientInvestigationFacade.findWithoutCache(patientInvestigationId);

        navigateToPatientReportsFromSelectedInvestigation(pi);
        listingEntity = ListingEntity.REPORT_PRINT;
    }

    public void navigateToPatientReportsFromSelectedInvestigation(PatientInvestigationDTO dto) {
        if (dto == null) {
            JsfUtil.addErrorMessage("Error in PatientInvestigation ID");
            return;
        }
        investigationDTO = new ArrayList<>();
        investigationDTO.add(dto);
        listingEntity = ListingEntity.REPORT_PRINT;
    }

    public void navigateToPatientReportsFromSelectedBill(Bill bill) {
        items = new ArrayList<>();
        listingEntity = ListingEntity.PATIENT_REPORTS;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = ((("SELECT i " + " FROM PatientInvestigation i ") + " WHERE i.retired =:ret ") + " and i.billItem.bill =:bill") + " ORDER BY i.id DESC";
        params.put("ret", false);
        params.put("bill", bill);
        items = patientInvestigationFacade.findByJpql(jpql, params);
    }

    public void navigateToPatientReportsFromSelectedPatientInvestigation(PatientInvestigation patientInvestigation) {
        items = new ArrayList<>();
        listingEntity = ListingEntity.PATIENT_REPORTS;
        items.add(patientInvestigation);
    }

    @Deprecated
    public void navigateToPatientReportsPrintFromSelectedBill(Bill bill) {
        items = new ArrayList<>();
        listingEntity = ListingEntity.REPORT_PRINT;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = ((("SELECT i " + " FROM PatientInvestigation i ") + " WHERE i.retired =:ret ") + " and i.billItem.bill =:bill") + " ORDER BY i.id DESC";
        params.put("ret", false);
        params.put("bill", bill);
        items = patientInvestigationFacade.findByJpql(jpql, params);
    }

    public void navigateToPatientReportsPrintDTOFromSelectedBill(Bill bill) {
        investigationDTO = new ArrayList<>();
        listingEntity = ListingEntity.REPORT_PRINT;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = (((((((((((((((((((((("SELECT new com.divudi.core.data.dto.PatientInvestigationDTO( " + " COALESCE(i.id, 0), ") + " COALESCE(i.billItem.item.name, ''), ") + " i.billItem.priority, ") + " COALESCE(i.billItem.bill.deptId, ''), ") + " i.billItem.bill.createdAt, ") + " COALESCE(i.billItem.bill.patient.id, 0 ), ") + " i.billItem.bill.patient.person.title,") + " COALESCE(i.billItem.bill.patient.person.name, ''), ") + " i.billItem.bill.patient.person.dob, ") + " COALESCE(i.billItem.bill.patient.person.sex, ''), ") + " COALESCE(i.billItem.bill.patient.person.mobile, ''), ") + " COALESCE(i.billItem.bill.ipOpOrCc, ''), ") + " i.status, ") + " i.billItem.bill.cancelled, ") + " i.billItem.refunded, ") + " i.sampleAccepted, ") + " COALESCE(i.billItem.bill.institution.name, ''), ") + " COALESCE(i.billItem.bill.department.name, '') ") + " )") + " FROM PatientInvestigation i ") + " WHERE i.retired =:ret ") + " and i.billItem.bill =:bill") + " ORDER BY i.id DESC";
        params.put("ret", false);
        params.put("bill", bill);
        investigationDTO = (List<PatientInvestigationDTO>) (patientInvestigationFacade.findLightsByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP));
    }

    public String navigateToBackFormPatientReportEditingView() {
        if (sessionController.getLoggedUser().getLoginPage() == null) {
            if (configOptionApplicationController.getBooleanValueByKey("The system uses the Old Laboratory Dashboard as its default interface", false)) {
                return "/lab/search_for_reporting_ondemand?faces-redirect=true";
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
                    listingEntity = ListingEntity.PATIENT_REPORTS;
                    return "/lab/laboratory_management_dashboard?faces-redirect=true";
                } else {
                    patientInvestigationController.setListingEntity(ListingEntity.PATIENT_REPORTS);
                    return "/lab/generate_barcode_p?faces-redirect=true";
                }
            }
        } else {
            if ((sessionController.getLoggedUser().getLoginPage() != null) && (sessionController.getLoggedUser().getLoginPage() == LoginPage.LABORATORY_DOCTER_DASHBOARD)) {
                laboratoryDoctorDashboardController.setListingEntity(ListingEntity.PATIENT_REPORTS);
                return "/lab/laboratory_doctor_dashboard?faces-redirect=true";
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
                    listingEntity = ListingEntity.PATIENT_REPORTS;
                    return "/lab/laboratory_management_dashboard?faces-redirect=true";
                } else {
                    patientInvestigationController.setListingEntity(ListingEntity.PATIENT_REPORTS);
                    return "/lab/generate_barcode_p?faces-redirect=true";
                }
            }
        }
    }

    public String navigateToBackFormPatientReportPrintView() {
        if (sessionController.getLoggedUser().getLoginPage() == null) {
            if (configOptionApplicationController.getBooleanValueByKey("The system uses the Old Laboratory Dashboard as its default interface", false)) {
                return "/lab/search_for_reporting_ondemand?faces-redirect=true";
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
                    listingEntity = ListingEntity.PATIENT_REPORTS;
                    return "/lab/laboratory_management_dashboard?faces-redirect=true";
                } else {
                    patientInvestigationController.setListingEntity(ListingEntity.PATIENT_REPORTS);
                    return "/lab/generate_barcode_p?faces-redirect=true";
                }
            }
        } else {
            if ((sessionController.getLoggedUser().getLoginPage() != null) && (sessionController.getLoggedUser().getLoginPage() == LoginPage.LABORATORY_DOCTER_DASHBOARD)) {
                laboratoryDoctorDashboardController.setListingEntity(ListingEntity.PATIENT_REPORTS);
                return "/lab/laboratory_doctor_dashboard?faces-redirect=true";
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
                    listingEntity = ListingEntity.PATIENT_REPORTS;
                    return "/lab/laboratory_management_dashboard?faces-redirect=true";
                } else {
                    patientInvestigationController.setListingEntity(ListingEntity.PATIENT_REPORTS);
                    return "/lab/generate_barcode_p?faces-redirect=true";
                }
            }
        }
    }

    public String navigateToBackFormPatientReportPrintingView() {
        if (configOptionApplicationController.getBooleanValueByKey("The system uses the Laboratory Dashboard as its default interface", false)) {
            listingEntity = ListingEntity.REPORT_PRINT;
            return "/lab/laboratory_management_dashboard?faces-redirect=true";
        } else {
            patientInvestigationController.setListingEntity(ListingEntity.REPORT_PRINT);
            return "/lab/generate_barcode_p?faces-redirect=true";
        }
    }

    public String navigateToTestHistory(Long patientInvestigationId) {
        if (patientInvestigationId == null) {
            JsfUtil.addErrorMessage("Error in PatientInvestigation ID");
            return "";
        }
        PatientInvestigation currentInvestigation = patientInvestigationFacade.findWithoutCache(patientInvestigationId);
        if (currentInvestigation == null) {
            JsfUtil.addErrorMessage("Error in PatientInvestigation");
            return "";
        }
        patientInvestigationController.setCurrent(currentInvestigation);
        return "/lab/lab_test_history?faces-redirect=true";
    }

    public void makeNull() {
        this.bills = null;
        this.items = null;
        this.investigationName = null;
        this.filteringStatus = null;
        this.selectedBillBarcodes = null;
        this.currentBill = null;
        this.availableStatus = null;
        this.selectAll = false;
        this.sampleId = null;
        this.sampleRejectionComment = null;
        this.patientSamples = null;
        this.route = null;
        this.collectionCenter = null;
        this.orderedInstitution = null;
        this.orderedDepartment = null;
        this.performingInstitution = null;
        this.performingDepartment = null;
        this.billNo = null;
        this.bhtNo = null;
        this.patientName = null;
        this.selectedPatientSamples = null;
        this.sampleTransportedToLabByStaff = null;
        this.billBarcodes = null;
        this.type = null;
        this.referringDoctor = null;
        this.sampleSendingDepartment = null;
        this.tempSelectedItems = new ArrayList();
        this.selectedItems = new ArrayList();
        this.sampleDtos = new ArrayList<>();
        this.selectedSampleDtos = new ArrayList<>();
        this.investigationDTO = new ArrayList<>();
        this.tempSelectedDTOItems = new ArrayList<>();
        this.selectedDTOItems = new ArrayList<>();
        this.priority = null;
        this.reportHandoverStaff = null;
    }

    // TODO(body: retention_calls_stubbed_member:searchLabBills)
    public void searchLabBillsForWorkSheet() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchLabBillsForWorkSheet — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchLabBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchLabBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void generateBarcodesForSelectedBill(Bill billForBarcode) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBarcodesForSelectedBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void searchPatientSamples() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchPatientSampleDTOs() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientSampleDTOs — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void fetchSamples(List<PatientInvestigationStatus> availableStatus) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void nonCollectedSampleList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for nonCollectedSampleList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void nonCollectedSampleDTOList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for nonCollectedSampleDTOList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void pendingSendSampleList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pendingSendSampleList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void pendingSendDTOSampleList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pendingSendDTOSampleList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void nonReceivedSampleList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for nonReceivedSampleList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void nonReceivedDTOSampleList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for nonReceivedDTOSampleList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void selectAllSamples() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectAllSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void selectAllDTOSamples() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectAllDTOSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void unSelectAllSamples() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for unSelectAllSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void unSelectAllDTOSamples() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for unSelectAllDTOSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void collectSamples() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for collectSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void collectDTOSamples() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for collectDTOSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void sendSamplesToLab() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendSamplesToLab — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void sendDTOSamplesToLab() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendDTOSamplesToLab — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void receiveSamplesAtLab() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for receiveSamplesAtLab — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void receiveDTOSamplesAtLab() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for receiveDTOSamplesAtLab — see lower::lir's module docs");
    }

    public boolean canCancelSampleCollection(PatientSample ps) {
        return webUserController.hasPrivilege("LabRevertSample") && labSampleLockService.canCancelSampleCollection(ps);
    }

    public boolean canCancelSampleCollectionDto(SampleDTO dto) {
        return dto != null
                && webUserController.hasPrivilege("LabRevertSample")
                && Boolean.TRUE.equals(dto.getSampleCollected())
                && !Boolean.TRUE.equals(dto.getCancelled());
    }

    public void cancelSampleCollection() {
        if (!webUserController.hasPrivilege("LabRevertSample")) {
            JsfUtil.addErrorMessage("You do not have the 'Lab Revert Sample' privilege.");
            return;
        }
        if (selectedSampleDtos == null || selectedSampleDtos.isEmpty()) {
            JsfUtil.addErrorMessage("No samples selected");
            return;
        }
        if (sampleCollectionCancelReason == null || sampleCollectionCancelReason.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a reason for cancelling the sample collection.");
            return;
        }
        int done = 0;
        for (SampleDTO dto : selectedSampleDtos) {
            PatientSample ps = dto.getSampleId() == null ? null : patientSampleFacade.find(dto.getSampleId());
            String error = labSampleLockService.cancelSampleCollection(ps, sessionController.getLoggedUser(), sampleCollectionCancelReason);
            if (error != null) {
                JsfUtil.addErrorMessage(error);
                continue;
            }
            done++;
        }
        listingEntity = ListingEntity.PATIENT_SAMPLES;
        if (done > 0) {
            reloadSampleDTOList();
            selectedSampleDtos = new ArrayList<>();
            sampleCollectionCancelReason = null;
            JsfUtil.addSuccessMessage("Sample collection cancelled for " + done + " sample(s).");
        }
    }

    public String getSampleCollectionCancelReason() {
        return sampleCollectionCancelReason;
    }

    public void setSampleCollectionCancelReason(String sampleCollectionCancelReason) {
        this.sampleCollectionCancelReason = sampleCollectionCancelReason;
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void rejectSamples() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for rejectSamples — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void navigateToSamplesFromSelectedBill(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSamplesFromSelectedBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void navigateToDTOSamplesFromSelectedBill(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDTOSamplesFromSelectedBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void searchPatientInvestigations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientInvestigations — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchDTOPatientInvestigations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchDTOPatientInvestigations — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchPatientInvestigationsWithSampleId(Long sampleID) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientInvestigationsWithSampleId — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void searchPatientInvestigationsWithoutSampleId() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientInvestigationsWithoutSampleId — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchPatientInvestigationsDTOWithoutSampleId() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientInvestigationsDTOWithoutSampleId — see lower::lir's module docs");
    }

    public List<Long> getPatientSampleComponentsByInvestigation(PatientInvestigation patientInvestigation) {
        List<Long> sampleIds = new ArrayList();
        String jpql = (("SELECT psc.patientSample.id " + " FROM PatientSampleComponant psc ") + " WHERE psc.retired=:retired ") + " AND psc.patientInvestigation=:patientInvestigation";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("patientInvestigation", patientInvestigation);
        sampleIds = patientSampleComponantFacade.findLongList(jpql, params);
        return sampleIds;
    }

    public List<Long> getPatientSampleComponentsByInvestigation(Long patientInvestigationId) {
        PatientInvestigation pi = patientInvestigationFacade.findWithoutCache(patientInvestigationId);
        List<Long> sampleIds = new ArrayList();
        if (pi == null) {
            return sampleIds;
        } else {
            sampleIds = getPatientSampleComponentsByInvestigation(pi);
            return sampleIds;
        }
    }

    public List<PatientReportLight> patientReports(Long patientInvestigationId) {
        String jpql = ((("SELECT new com.divudi.core.data.PatientReportLight(" + " r.id, r.approved, r.printComplete, r.handoverComplete, r.sendSMSComplete, r.sendEmailComplete, r.reportType, r.qrCodeContentsLink)") + " from PatientReport r ") + " where r.patientInvestigation.id=:piId") + " and r.retired = :ret ";
        Map params = new HashMap();
        params.put("piId", patientInvestigationId);
        params.put("ret", false);
        return patientReportFacade.findLightsByJpql(jpql, params);
    }

    @Deprecated
    public List<PatientReportLight> patientReports(PatientInvestigation pi) {
        String jpql = ((("SELECT new com.divudi.core.data.PatientReportLight(" + " r.id, r.approved, r.printed, r.reportType, r.qrCodeContentsLink)") + " from PatientReport r ") + " where r.patientInvestigation=:pi") + " and r.retired = :ret ";
        Map params = new HashMap();
        params.put("pi", pi);
        params.put("ret", false);
        return patientReportFacade.findLightsByJpql(jpql, params);
    }

    @Deprecated
    public boolean hasPatientReports(PatientInvestigation pi) {
        String jpql = (("SELECT r" + " from PatientReport r ") + " where r.patientInvestigation=:pi") + " and r.retired = :ret ";
        Map params = new HashMap();
        params.put("pi", pi);
        params.put("ret", false);
        PatientReport pr = patientReportFacade.findFirstByJpql(jpql, params);
        if (pr == null) {
            return false;
        } else {
            return true;
        }
    }

    public boolean hasPatientReports(Long patientInvestigationId) {
        String jpql = (("SELECT r" + " from PatientReport r ") + " where r.patientInvestigation.id=:piId") + " and r.retired = :ret ";
        Map params = new HashMap();
        params.put("piId", patientInvestigationId);
        params.put("ret", false);
        PatientReport pr = patientReportFacade.findFirstByJpql(jpql, params);
        if (pr == null) {
            return false;
        } else {
            return true;
        }
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void removePatientReport(Long patientReportID) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removePatientReport — see lower::lir's module docs");
    }

    public void addViewReportHistory(Long reportID) {
        if (reportID == null) {
            JsfUtil.addErrorMessage("Error in Report ID");
            return;
        }
        PatientReport currenrReport = patientReportFacade.findWithoutCache(reportID);
        if (currenrReport.getApproved()) {
            if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
                if (configOptionApplicationController.getBooleanValueByKey("Need to record the history of viewing lab reports.", false)) {
                    labTestHistoryController.addReportViewHistory(currenrReport.getPatientInvestigation(), currenrReport);
                }
            }
        }
    }

    public void addReportPrintHistory(Long reportID) {
        if (reportID == null) {
            JsfUtil.addErrorMessage("Error in Report ID");
            return;
        }

        PatientReport currentReport = patientReportFacade.findWithoutCache(reportID);

        if (currentReport == null) {
            JsfUtil.addErrorMessage("Report not found");
            return;
        }

        if (!currentReport.getPrintComplete()) {
            currentReport.setPrintComplete(true);
            patientReportFacade.edit(currentReport);
        }

        if (currentReport.getApproved()) {
            if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
                if (configOptionApplicationController.getBooleanValueByKey("Need to record the history of printing lab reports.", false)) {
                    labTestHistoryController.addReportPrintHistory(currentReport.getPatientInvestigation(), currentReport);
                }
            }
        }
    }

    public void addPrintBarcodeHistory() {
        for (BillBarcode bCode : billBarcodes) {
            if(bCode == null || bCode.getBill() == null){
                continue;
            }
            
            List<PatientSampleComponant> list = patientInvestigationController.getPatientSampleComponentsByBill(bCode.getBill());
            
            if(list == null || list.isEmpty()){
                continue;
            }
            
            for (PatientSampleComponant componant : list) {
                if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
                    if (configOptionApplicationController.getBooleanValueByKey("Need to record the history of Barcode Print.", false)) {
                        labTestHistoryController.addPrintBarcodeHistory(componant.getPatientInvestigation(), componant.getPatientSample());
                    }
                }
            }

        }
    }

    public void addIssueHistory() {
        PatientReport pt = patientReportFacade.findWithoutCache(patientReportController.getCurrentPatientReport().getId());
        if (pt == null) {
            JsfUtil.addErrorMessage("Error in Report ID");
            return;
        }

        Staff handedOverTo = reportHandoverStaff;
        boolean inward = pt.getPatientInvestigation() != null
                && pt.getPatientInvestigation().getBillItem() != null
                && pt.getPatientInvestigation().getBillItem().getBill() != null
                && pt.getPatientInvestigation().getBillItem().getBill().getPatientEncounter() != null;
        if (inward && handedOverTo == null) {
            // Validate before marking the handover complete, so a failed handover is not recorded.
            JsfUtil.addErrorMessage("Staff is Missing.");
            return;
        }

        if (!pt.getHandoverComplete()) {
            pt.setHandoverComplete(true);
            patientReportFacade.edit(pt);
        }

        addReportIssueHistory(pt.getId(), handedOverTo);
        reportHandoverStaff = null;
        if (inward) {
            String staffName = handedOverTo.getPerson() != null ? handedOverTo.getPerson().getNameWithTitle() : null;
            JsfUtil.addSuccessMessage(staffName != null && !staffName.trim().isEmpty()
                    ? "Report handed over to " + staffName
                    : "Report handed over to ward staff");
        } else {
            JsfUtil.addSuccessMessage("Report handed over to the patient");
        }
    }

    public void addReportIssueHistory(Long reportID, Staff issueToStaff) {
        if (reportID == null) {
            JsfUtil.addErrorMessage("Error in Report ID");
            return;
        }
        PatientReport currenrReport = patientReportFacade.findWithoutCache(reportID);
        Bill reportBill = currenrReport.getPatientInvestigation().getBillItem().getBill();
        if (reportBill.getPatientEncounter() != null) {
            if (issueToStaff == null) {
                JsfUtil.addErrorMessage("Staff is Missing.");
                return;
            }
        }
        if (currenrReport.getApproved()) {
            if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
                if (configOptionApplicationController.getBooleanValueByKey("Need to record the history of issuing lab reports.", false)) {
                    if (reportBill.getPatientEncounter() != null) {
                        labTestHistoryController.addReportIssuetoStaffHistory(currenrReport.getPatientInvestigation(), currenrReport, issueToStaff);
                    } else {
                        labTestHistoryController.addReportIssueToPatientHistory(currenrReport.getPatientInvestigation(), currenrReport);
                    }
                }
            }
        }
    }

    public void addReportExportHistory(Long reportID) {
        if (reportID == null) {
            JsfUtil.addErrorMessage("Error in Report ID");
            return;
        }
        PatientReport currenrReport = patientReportFacade.findWithoutCache(reportID);
        if (currenrReport.getApproved()) {
            if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
                if (configOptionApplicationController.getBooleanValueByKey("Need to record the history of issuing lab reports.", false)) {
                    labTestHistoryController.addExportPDFReportHistory(currenrReport.getPatientInvestigation(), currenrReport);
                }
            }
        }
    }

    public void addUnapprovedReportPrintHistory(Long reportID) {
        if (reportID == null) {
            JsfUtil.addErrorMessage("Error in Report ID");
            return;
        }
        PatientReport currentReport = patientReportFacade.findWithoutCache(reportID);
        if (currentReport == null) {
            JsfUtil.addErrorMessage("Report not found");
            return;
        }
        if (currentReport.getApproved()) {
            return;
        }
        if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
            if (configOptionApplicationController.getBooleanValueByKey("Need to record the history of printing lab reports.", false)) {
                labTestHistoryController.addUnapprovedReportPrintHistory(currentReport.getPatientInvestigation(), currentReport);
            }
        }
    }

    public void addUnapprovedReportExportHistory(Long reportID) {
        if (reportID == null) {
            JsfUtil.addErrorMessage("Error in Report ID");
            return;
        }
        PatientReport currentReport = patientReportFacade.findWithoutCache(reportID);
        if (currentReport == null) {
            JsfUtil.addErrorMessage("Report not found");
            return;
        }
        if (currentReport.getApproved()) {
            return;
        }
        if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
            if (configOptionApplicationController.getBooleanValueByKey("Need to record the history of issuing lab reports.", false)) {
                labTestHistoryController.addUnapprovedReportExportPDFHistory(currentReport.getPatientInvestigation(), currentReport);
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void searchPatientReports() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientReports — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchPatientReportsDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientReportsDTO — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void searchProcessingPatientReports() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchProcessingPatientReports — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchProcessingPatientReportsDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchProcessingPatientReportsDTO — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchPatientReportPrint() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientReportPrint — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchPatientReportPrintDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientReportPrintDTO — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    @Deprecated
    public void searchPendingAndApprovedPatientReports() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPendingAndApprovedPatientReports — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchPendingAndApprovedPatientReportsDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPendingAndApprovedPatientReportsDTO — see lower::lir's module docs");
    }

    public Department getDefaultSampleSendingDepartment() {
        if (configOptionApplicationController.getBooleanValueByKey("Set the default sample department as the parent department (Super Department) of the current department.", false)) {
            if (sessionController.getDepartment().getSuperDepartment() != null) {
                return sessionController.getDepartment().getSuperDepartment();
            } else {
                return sessionController.getDepartment();
            }
        }
        return sampleSendingDepartment;
    }

    public void reloadSampleDTOList() {
        for (int i = 0; i < sampleDtos.size(); i++) {
            SampleDTO dto = sampleDtos.get(i);
            if (selectedSampleDtos.contains(dto)) {
                SampleDTO updatedDto = laboratoryCommonController.refreshPatientSampleDTO(dto.getSampleId());

                // Replace the original DTO with the updated one
                sampleDtos.set(i, updatedDto);
            }
        }
    }

    public ListingEntity getListingEntity() {
        return listingEntity;
    }

    public void setListingEntity(ListingEntity listingEntity) {
        this.listingEntity = listingEntity;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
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

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Staff getReferringDoctor() {
        return referringDoctor;
    }

    public void setReferringDoctor(Staff referringDoctor) {
        this.referringDoctor = referringDoctor;
    }

    public PatientInvestigationStatus getPatientInvestigationStatus() {
        return patientInvestigationStatus;
    }

    public void setPatientInvestigationStatus(PatientInvestigationStatus patientInvestigationStatus) {
        this.patientInvestigationStatus = patientInvestigationStatus;
    }

    public Route getRoute() {
        return route;
    }

    public void setRoute(Route route) {
        this.route = route;
    }

    public Institution getCollectionCenter() {
        return collectionCenter;
    }

    public void setCollectionCenter(Institution collectionCenter) {
        this.collectionCenter = collectionCenter;
    }

    public Institution getOrderedInstitution() {
        return orderedInstitution;
    }

    public void setOrderedInstitution(Institution orderedInstitution) {
        this.orderedInstitution = orderedInstitution;
    }

    public Department getOrderedDepartment() {
        return orderedDepartment;
    }

    public void setOrderedDepartment(Department orderedDepartment) {
        this.orderedDepartment = orderedDepartment;
    }

    public Institution getPerformingInstitution() {
        return performingInstitution;
    }

    public void setPerformingInstitution(Institution performingInstitution) {
        this.performingInstitution = performingInstitution;
    }

    public Department getPerformingDepartment() {
        return performingDepartment;
    }

    public void setPerformingDepartment(Department performingDepartment) {
        this.performingDepartment = performingDepartment;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public String getBillNo() {
        return billNo;
    }

    public void setBillNo(String billNo) {
        this.billNo = billNo;
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public int getActiveIndex() {
        return activeIndex;
    }

    public void setActiveIndex(int activeIndex) {
        this.activeIndex = activeIndex;
    }

    public List<BillBarcode> getBillBarcodes() {
        return billBarcodes;
    }

    public void setBillBarcodes(List<BillBarcode> billBarcodes) {
        this.billBarcodes = billBarcodes;
    }

    public List<BillBarcode> getSelectedBillBarcodes() {
        return selectedBillBarcodes;
    }

    public void setSelectedBillBarcodes(List<BillBarcode> selectedBillBarcodes) {
        this.selectedBillBarcodes = selectedBillBarcodes;
    }

    public Bill getCurrentBill() {
        return currentBill;
    }

    public void setCurrentBill(Bill currentBill) {
        this.currentBill = currentBill;
    }

    public boolean isPrintIndividualBarcodes() {
        return printIndividualBarcodes;
    }

    public void setPrintIndividualBarcodes(boolean printIndividualBarcodes) {
        this.printIndividualBarcodes = printIndividualBarcodes;
    }

    public String getSampleId() {
        return sampleId;
    }

    public void setSampleId(String sampleId) {
        this.sampleId = sampleId;
    }

    public List<PatientSample> getPatientSamples() {
        return patientSamples;
    }

    public void setPatientSamples(List<PatientSample> patientSamples) {
        this.patientSamples = patientSamples;
    }

    public List<PatientInvestigationStatus> getAvailableStatus() {
        return availableStatus;
    }

    public void setAvailableStatus(List<PatientInvestigationStatus> availableStatus) {
        this.availableStatus = availableStatus;
    }

    public List<PatientSample> getSelectedPatientSamples() {
        return selectedPatientSamples;
    }

    public void setSelectedPatientSamples(List<PatientSample> selectedPatientSamples) {
        this.selectedPatientSamples = selectedPatientSamples;
    }

    public boolean isSelectAll() {
        return selectAll;
    }

    public void setSelectAll(boolean selectAll) {
        this.selectAll = selectAll;
    }

    public String getSampleRejectionComment() {
        return sampleRejectionComment;
    }

    public void setSampleRejectionComment(String sampleRejectionComment) {
        this.sampleRejectionComment = sampleRejectionComment;
    }

    public Staff getSampleTransportedToLabByStaff() {
        return sampleTransportedToLabByStaff;
    }

    public void setSampleTransportedToLabByStaff(Staff sampleTransportedToLabByStaff) {
        this.sampleTransportedToLabByStaff = sampleTransportedToLabByStaff;
    }

    public List<PatientInvestigation> getItems() {
        return items;
    }

    public void setItems(List<PatientInvestigation> items) {
        this.items = items;
    }

    public String getInvestigationName() {
        return investigationName;
    }

    public void setInvestigationName(String investigationName) {
        this.investigationName = investigationName;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public String getFilteringStatus() {
        return filteringStatus;
    }

    public void setFilteringStatus(String filteringStatus) {
        this.filteringStatus = filteringStatus;
    }

    public Department getSampleSendingDepartment() {
        return getDefaultSampleSendingDepartment();
    }

    public void setSampleSendingDepartment(Department sampleSendingDepartment) {
        this.sampleSendingDepartment = sampleSendingDepartment;
    }

    public Department getSampleReceiveFromDepartment() {
        return sampleReceiveFromDepartment;
    }

    public void setSampleReceiveFromDepartment(Department sampleReceiveFromDepartment) {
        this.sampleReceiveFromDepartment = sampleReceiveFromDepartment;
    }

    public List<PatientInvestigation> getSelectedItems() {
        return selectedItems;
    }

    public void setSelectedItems(List<PatientInvestigation> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public List<PatientInvestigation> getTempSelectedItems() {
        return tempSelectedItems;
    }

    public void setTempSelectedItems(List<PatientInvestigation> tempSelectedItems) {
        this.tempSelectedItems = tempSelectedItems;
    }

    public List<SampleDTO> getSampleDtos() {
        return sampleDtos;
    }

    public void setSampleDtos(List<SampleDTO> sampleDtos) {
        this.sampleDtos = sampleDtos;
    }

    public List<SampleDTO> getSelectedSampleDtos() {
        return selectedSampleDtos;
    }

    public void setSelectedSampleDtos(List<SampleDTO> selectedSampleDtos) {
        this.selectedSampleDtos = selectedSampleDtos;
    }

    public List<PatientInvestigationDTO> getInvestigationDTO() {
        return investigationDTO;
    }

    public void setInvestigationDTO(List<PatientInvestigationDTO> investigationDTO) {
        this.investigationDTO = investigationDTO;
    }

    public List<PatientInvestigationDTO> getTempSelectedDTOItems() {
        return tempSelectedDTOItems;
    }

    public void setTempSelectedDTOItems(List<PatientInvestigationDTO> tempSelectedDTOItems) {
        this.tempSelectedDTOItems = tempSelectedDTOItems;
    }

    public List<PatientInvestigationDTO> getSelectedDTOItems() {
        return selectedDTOItems;
    }

    public void setSelectedDTOItems(List<PatientInvestigationDTO> selectedDTOItems) {
        this.selectedDTOItems = selectedDTOItems;
    }

    public Priority getPriority() {
        return priority;
    }

    public void setPriority(Priority priority) {
        this.priority = priority;
    }

    public Staff getLabReportReceivingStaff() {
        return labReportReceivingStaff;
    }

    public void setLabReportReceivingStaff(Staff labReportReceivingStaff) {
        this.labReportReceivingStaff = labReportReceivingStaff;
    }

    public Staff getReportHandoverStaff() {
        return reportHandoverStaff;
    }

    public void setReportHandoverStaff(Staff reportHandoverStaff) {
        this.reportHandoverStaff = reportHandoverStaff;
    }
}
