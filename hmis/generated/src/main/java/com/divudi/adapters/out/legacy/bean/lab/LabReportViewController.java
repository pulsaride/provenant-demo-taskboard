package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.RequestScope;

import jakarta.inject.Inject;
import jakarta.inject.Named;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@RequestScope
public class LabReportViewController {

    public LabReportViewController() {
    }

    @Inject
    PatientReportUploadController patientReportUploadController;
    // TODO(methods_dropped_legacy_signature: getPdfReportStream, getImageReportStream)

    public boolean isPdf() {
        System.out.println("isPdf");
        if ((patientReportUploadController.getReportUpload() == null) || (patientReportUploadController.getReportUpload().getFileType() == null)) {
            return false;
        }
        System.out.println("patientReportUploadController.getReportUpload() = " + patientReportUploadController.getReportUpload().getId());
        return "application/pdf".equalsIgnoreCase(patientReportUploadController.getReportUpload().getFileType());
    }

    public boolean isImage() {
        if ((patientReportUploadController.getReportUpload() == null) || (patientReportUploadController.getReportUpload().getFileType() == null)) {
            return false;
        }
        return patientReportUploadController.getReportUpload().getFileType().toLowerCase().startsWith("image/");
    }

    // getPdfReportStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getImageReportStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.
}
