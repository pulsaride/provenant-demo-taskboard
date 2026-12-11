package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.RequestScope;

import jakarta.inject.Inject;
import jakarta.inject.Named;
import com.divudi.bean.common.PatientController;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@RequestScope
public class BarcodeController {

    public BarcodeController() {
    }

    @Inject
    PatientController patientController;
    // TODO(methods_dropped_legacy_signature: getCreateBarcodeCode128, getCreatePatientBarcode, getCreateBarcode)

    public PatientController getPatientController() {
        return patientController;
    }

    // getCreateBarcodeCode128() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public void setPatientController(PatientController patientController) {
        this.patientController = patientController;
    }

    // getCreatePatientBarcode() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getCreateBarcode() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.
}
