package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.common.RequestController;
import com.divudi.adapters.out.legacy.bean.lab.PatientReportController;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.Serializable;
import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: scCircular: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: scCircularById: StreamedContent)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@RequestScope
public class StaffImageController implements Serializable {

    @Autowired
    @Lazy
    StaffFacade staffFacade;

    @Inject
    StaffController staffController;

    @Inject
    private PatientReportController patientReportController;

    private static final long serialVersionUID = 1L;

    private String viewImageType;

    @Inject
    RequestController requestController;
    // TODO(methods_dropped_legacy_signature: getFile, setFile, getSignatureById, getSignatureFromStaffController, getSignatureFromPatientReport, getSignatureFromRequestApproval, getSignatureForPatientReport, displaySignature)

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public StaffController getStaffController() {
        return staffController;
    }

    public void setStaffController(StaffController staffController) {
        this.staffController = staffController;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String uploadSignature() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadSignature — see lower::lir's module docs");
    }

    public void removeSignature() {
        getStaffController().getCurrent().setRetireComments(null);
        getStaffController().getCurrent().setFileName(null);
        getStaffController().getCurrent().setFileType(null);
        getStaffController().getCurrent().setBaImage(null);
        getStaffFacade().edit(getStaffController().getCurrent());
    }

    // getSignatureById() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getSignatureFromStaffController() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getSignatureFromPatientReport() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getSignatureFromRequestApproval() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getSignatureForPatientReport() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // displaySignature() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public PatientReportController getPatientReportController() {
        return patientReportController;
    }

    public String getViewImageType() {
        return viewImageType;
    }

    public void setViewImageType(String viewImageType) {
        this.viewImageType = viewImageType;
    }
}
