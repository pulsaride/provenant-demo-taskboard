package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.UploadType;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.InputStream;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PatientReportUploadController implements Serializable {

    @Autowired
    @Lazy
    private UploadFacade facade;

    @Autowired
    @Lazy
    private PatientReportFacade patientReportFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Inject
    private PatientReportController patientReportController;

    @Inject
    SessionController sessionController;

    private PatientInvestigation patientInvestigation;

    private UploadType uploadType;

    private static final long SIZE_LIMIT = 10240000;

    private static final String ALLOWED_FILE_TYPES_REGEX = "(?i)\\.(pdf|jpeg|jpg|png)$";

    private Upload reportUpload;
    // TODO(methods_dropped_legacy_signature: getPdfReportStream, getImageReportStream, getFile, setFile)

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void makeNull() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeNull — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String uploadReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadReport — see lower::lir's module docs");
    }

    public void reportApproval() {
        System.out.println("reportApproval");
        if (patientReportController.getCurrentPatientReport() == null) {
            JsfUtil.addErrorMessage("Please select a patient report.");
            return;
        }
        if (reportUpload.getBaImage() == null) {
            JsfUtil.addErrorMessage("Please select a patient report.");
            return;
        }
        patientReportController.getCurrentPatientReport().setApproveAt(new Date());
        patientReportController.getCurrentPatientReport().setApproveUser(sessionController.getLoggedUser());
        patientReportController.getCurrentPatientReport().setApproved(Boolean.TRUE);
        patientReportFacade.edit(patientReportController.getCurrentPatientReport());
        System.out.println("Report Approved.");

        patientReportController.getCurrentPatientReport().getPatientInvestigation().setApproveAt(new Date());
        patientReportController.getCurrentPatientReport().getPatientInvestigation().setApproveUser(sessionController.getLoggedUser());
        patientReportController.getCurrentPatientReport().getPatientInvestigation().setApproved(Boolean.TRUE);
        patientInvestigationFacade.edit(patientReportController.getCurrentPatientReport().getPatientInvestigation());

        JsfUtil.addSuccessMessage("Report Approved.");
    }

    public void reportApprovalCancel() {
        System.out.println("reportApprovalCancel");
        if (patientReportController.getCurrentPatientReport() == null) {
            JsfUtil.addErrorMessage("Please select a patient report.");
            return;
        }
        patientReportController.getCurrentPatientReport().setApproveAt(null);
        patientReportController.getCurrentPatientReport().setApproveUser(null);
        patientReportController.getCurrentPatientReport().setApproved(null);
        patientReportFacade.edit(patientReportController.getCurrentPatientReport());
        System.out.println("Cancel Approved.");

        patientReportController.getCurrentPatientReport().getPatientInvestigation().setApproveAt(null);
        patientReportController.getCurrentPatientReport().getPatientInvestigation().setApproveUser(null);
        patientReportController.getCurrentPatientReport().getPatientInvestigation().setApproved(null);
        patientInvestigationFacade.edit(patientReportController.getCurrentPatientReport().getPatientInvestigation());

        JsfUtil.addSuccessMessage("Cancel Approved.");
    }

    public void removeUploadedFile() {
        System.out.println("removeUploadedFile");
        if (reportUpload.getBaImage() == null) {
            JsfUtil.addErrorMessage("Please select a patient report.");
            return;
        }
        reportUpload.setBaImage(null);
        reportUpload.setFileName(null);
        reportUpload.setFileType(null);
        facade.edit(reportUpload);

        // Update current Report entity
        patientReportController.getCurrentPatientReport().setDataEntryAt(null);
        patientReportController.getCurrentPatientReport().setDataEntryUser(null);
        patientReportController.getCurrentPatientReport().setDataEntered(null);
        patientReportController.getCurrentPatientReport().setDataEntryDepartment(null);
        patientReportController.getCurrentPatientReport().setDataEntryInstitution(null);
        patientReportFacade.edit(patientReportController.getCurrentPatientReport());
        System.out.println("Report Data Removed.");

        patientReportController.getCurrentPatientReport().getPatientInvestigation().setDataEntryAt(null);
        patientReportController.getCurrentPatientReport().getPatientInvestigation().setDataEntryUser(null);
        patientReportController.getCurrentPatientReport().getPatientInvestigation().setDataEntered(null);
        patientReportController.getCurrentPatientReport().getPatientInvestigation().setDataEntryDepartment(null);
        patientReportController.getCurrentPatientReport().getPatientInvestigation().setDataEntryInstitution(null);
        patientInvestigationFacade.edit(patientReportController.getCurrentPatientReport().getPatientInvestigation());
        System.out.println("Investigation Data Removed.");

        JsfUtil.addSuccessMessage("Remove Successfully.");
    }

    public Upload loadUploads(PatientReport pr) {
        String jpql = (((("select u " + " from Upload u ") + " where u.retired=:ret") + " and u.patientReport=:pr") + " and u.patientReport.retired=:prr") + " and u.uploadType=:ut";
        Map params = new HashMap<>();
        params.put("ret", false);
        params.put("pr", pr);
        params.put("ut", UploadType.Lab_Report);
        params.put("prr", false);
        return facade.findFirstByJpql(jpql, params);
    }

    public Upload loadUploads(PatientInvestigation pi) {
        String jpql = (((("select u " + " from Upload u ") + " where u.retired=:ret") + " and u.patientInvestigation=:pi") + " and u.patientReport.retired=:prr") + " and u.uploadType=:ut";
        Map params = new HashMap<>();
        params.put("ret", false);
        params.put("pi", pi);
        params.put("ut", UploadType.Lab_Report);
        params.put("prr", false);
        return facade.findFirstByJpql(jpql, params);
    }

    public boolean isPdf() {
        if ((reportUpload == null) || (reportUpload.getFileType() == null)) {
            return false;
        }
        return "application/pdf".equalsIgnoreCase(reportUpload.getFileType());
    }

    public boolean isImage() {
        if ((reportUpload == null) || (reportUpload.getFileType() == null)) {
            return false;
        }
        return reportUpload.getFileType().toLowerCase().startsWith("image/");
    }

    // getPdfReportStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getImageReportStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public UploadFacade getFacade() {
        return facade;
    }

    public PatientInvestigation getPatientInvestigation() {
        return patientInvestigation;
    }

    public void setPatientInvestigation(PatientInvestigation patientInvestigation) {
        this.patientInvestigation = patientInvestigation;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public Upload getReportUpload() {
        return reportUpload;
    }

    public void setReportUpload(Upload reportUpload) {
        this.reportUpload = reportUpload;
    }

    public PatientReportController getPatientReportController() {
        return patientReportController;
    }

    public void setPatientReportController(PatientReportController patientReportController) {
        this.patientReportController = patientReportController;
    }
}
