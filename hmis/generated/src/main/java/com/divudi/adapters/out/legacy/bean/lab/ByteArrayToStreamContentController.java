package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.core.entity.lab.PatientReportItemValue;
import com.divudi.adapters.out.legacy.core.facade.PatientReportItemValueFacade;
import jakarta.inject.Named;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "byteArrayToStreamContentController")
@RequestScope
public class ByteArrayToStreamContentController {

    private byte[] currentImage;

    @Autowired
    @Lazy
    PatientReportItemValueFacade patientReportItemValueFacade;
    // TODO(methods_dropped_legacy_signature: getStreamedImage, getImageById)

    public void setCurrentImage(byte[] imageData) {
        this.currentImage = imageData;
    }

    // getStreamedImage() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getImageById() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private PatientReportItemValue findPatientReportItemValueFromId(Long id) {
        return patientReportItemValueFacade.find(id);
    }
}
