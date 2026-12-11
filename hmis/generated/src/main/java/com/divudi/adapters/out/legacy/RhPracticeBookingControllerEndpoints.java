package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.PracticeBookingController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPracticeBookingControllerEndpoints {

    private final ObjectProvider<PracticeBookingController> practiceBookingControllerProvider;

    public RhPracticeBookingControllerEndpoints(ObjectProvider<PracticeBookingController> practiceBookingControllerProvider) {
        this.practiceBookingControllerProvider = practiceBookingControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PracticeBookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/practiceBookingController/sessionDate")
    public ResponseEntity<Date> apiPracticebookingcontrollerSessiondate() {
        PracticeBookingController bean = practiceBookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSessionDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PracticeBookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/practiceBookingController/issueServices")
    public ResponseEntity<Void> apiPracticebookingcontrollerIssueservices() {
        PracticeBookingController bean = practiceBookingControllerProvider.getObject();
        bean.issueServices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PracticeBookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/practiceBookingController/markAsPresent")
    public ResponseEntity<Void> apiPracticebookingcontrollerMarkaspresent() {
        PracticeBookingController bean = practiceBookingControllerProvider.getObject();
        bean.markAsPresent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PracticeBookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/practiceBookingController/markAsAbent")
    public ResponseEntity<Void> apiPracticebookingcontrollerMarkasabent() {
        PracticeBookingController bean = practiceBookingControllerProvider.getObject();
        bean.markAsAbent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PracticeBookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/practiceBookingController/issuePharmacyBill")
    public ResponseEntity<Void> apiPracticebookingcontrollerIssuepharmacybill() {
        PracticeBookingController bean = practiceBookingControllerProvider.getObject();
        bean.issuePharmacyBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PracticeBookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/practiceBookingController/opdVisitFromQueue")
    public ResponseEntity<Void> apiPracticebookingcontrollerOpdvisitfromqueue() {
        PracticeBookingController bean = practiceBookingControllerProvider.getObject();
        bean.opdVisitFromQueue();
        return ResponseEntity.noContent().build();
    }
}
