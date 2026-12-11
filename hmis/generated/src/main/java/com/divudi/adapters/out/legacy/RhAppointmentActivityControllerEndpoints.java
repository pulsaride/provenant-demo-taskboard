package com.divudi.adapters.out.legacy;

import com.divudi.bean.channel.AppointmentActivityController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAppointmentActivityControllerEndpoints {

    private final ObjectProvider<AppointmentActivityController> appointmentActivityControllerProvider;

    public RhAppointmentActivityControllerEndpoints(ObjectProvider<AppointmentActivityController> appointmentActivityControllerProvider) {
        this.appointmentActivityControllerProvider = appointmentActivityControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.AppointmentActivityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/appointmentActivityController/addAppointmentActivity")
    public ResponseEntity<Void> apiAppointmentactivitycontrollerAddappointmentactivity(@RequestBody AppointmentActivityControllerAddAppointmentActivityRequest body) {
        AppointmentActivityController bean = appointmentActivityControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDiscription(body.currentDiscription());
        bean.getCurrent().setImageLink(body.currentImageLink());
        bean.getCurrent().setName(body.currentName());
        bean.addAppointmentActivity();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AppointmentActivityControllerAddAppointmentActivityRequest(String currentCode, String currentDiscription, String currentImageLink, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.channel.AppointmentActivityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/appointmentActivityController/saveCurrent")
    public ResponseEntity<Void> apiAppointmentactivitycontrollerSavecurrent(@RequestBody AppointmentActivityControllerSaveCurrentRequest body) {
        AppointmentActivityController bean = appointmentActivityControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDiscription(body.currentDiscription());
        bean.getCurrent().setImageLink(body.currentImageLink());
        bean.getCurrent().setName(body.currentName());
        bean.saveCurrent();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AppointmentActivityControllerSaveCurrentRequest(String currentCode, String currentDiscription, String currentImageLink, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.channel.AppointmentActivityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/appointmentActivityController/navigateToManageAppointmentActivities")
    public ResponseEntity<Void> apiAppointmentactivitycontrollerNavigatetomanageappointmentactivities() {
        AppointmentActivityController bean = appointmentActivityControllerProvider.getObject();
        bean.navigateToManageAppointmentActivities();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.AppointmentActivityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/appointmentActivityController/deleteAppointMentActivity")
    public ResponseEntity<Void> apiAppointmentactivitycontrollerDeleteappointmentactivity(@RequestBody AppointmentActivityControllerDeleteAppointMentActivityRequest body) {
        AppointmentActivityController bean = appointmentActivityControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDiscription(body.currentDiscription());
        bean.getCurrent().setImageLink(body.currentImageLink());
        bean.getCurrent().setName(body.currentName());
        bean.deleteAppointMentActivity();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AppointmentActivityControllerDeleteAppointMentActivityRequest(String currentCode, String currentDiscription, String currentImageLink, String currentName) {}
}
