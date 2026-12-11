package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.lab.PatientSampleController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientSampleControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<PatientSampleController> patientSampleControllerProvider;

    public RhPatientSampleControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<PatientSampleController> patientSampleControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.patientSampleControllerProvider = patientSampleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientSampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientSampleController/saveSelected")
    public ResponseEntity<Void> apiPatientsamplecontrollerSaveselected(@RequestBody PatientSampleControllerSaveSelectedRequest body) {
        PatientSampleController bean = patientSampleControllerProvider.getObject();
        bean.getCurrent().setSampleId(body.currentSampleId());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientSampleControllerSaveSelectedRequest(Long currentSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientSampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientSampleController/listPatientSamples")
    public ResponseEntity<Void> apiPatientsamplecontrollerListpatientsamples(@RequestBody PatientSampleControllerListPatientSamplesRequest body) {
        PatientSampleController bean = patientSampleControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.listPatientSamples();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientSampleControllerListPatientSamplesRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientSampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSampleController/fromDate")
    public ResponseEntity<Date> apiPatientsamplecontrollerFromdate() {
        PatientSampleController bean = patientSampleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientSampleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSampleController/toDate")
    public ResponseEntity<Date> apiPatientsamplecontrollerTodate() {
        PatientSampleController bean = patientSampleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
