package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.PatientController;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PhotoCamBean implements Serializable {

    public PhotoCamBean() {
    }

    @Inject
    PatientController patientController;

    @Inject
    private PatientEncounterController patientEncounterController;

    @Autowired
    @Lazy
    private ClinicalFindingValueFacade clinicalFindingValueFacade;

    private List<String> photos = new ArrayList<>();
    // TODO(methods_dropped_legacy_signature: oncapturePatientPhoto, uploadPhoto, oncapture, getUploadedFile, setUploadedFile)

    private String getRandomImageName() {
        int i = (int) (Math.random() * 10000000);
        return String.valueOf(i);
    }

    public List<String> getPhotos() {
        return photos;
    }

    public PatientController getPatientController() {
        return patientController;
    }

    public void setPatientController(PatientController patientController) {
        this.patientController = patientController;
    }

    // oncapturePatientPhoto() not reproduced: its real signature needs org.primefaces.event.CaptureEvent — no equivalent in the target stack.

    // uploadPhoto() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    // oncapture() not reproduced: its real signature needs org.primefaces.event.CaptureEvent — no equivalent in the target stack.

    public PatientEncounterController getPatientEncounterController() {
        return patientEncounterController;
    }

    // getUploadedFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setUploadedFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.
}
