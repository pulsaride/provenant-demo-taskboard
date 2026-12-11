package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.PatientHistoryController;
import com.divudi.core.entity.BillItem;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientHistoryControllerEndpoints {

    private final ObjectProvider<PatientHistoryController> patientHistoryControllerProvider;

    public RhPatientHistoryControllerEndpoints(ObjectProvider<PatientHistoryController> patientHistoryControllerProvider) {
        this.patientHistoryControllerProvider = patientHistoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientHistoryController/investigations")
    public ResponseEntity<List<PatientHistoryControllerInvestigationsView>> apiPatienthistorycontrollerInvestigations() {
        PatientHistoryController bean = patientHistoryControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getInvestigations();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientHistoryControllerInvestigationsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientHistoryControllerInvestigationsView(String createdAt) {}

    private static PatientHistoryControllerInvestigationsView toPatientHistoryControllerInvestigationsView(BillItem source) {
        return source == null ? null : new PatientHistoryControllerInvestigationsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()));
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientHistoryController/timedItems")
    public ResponseEntity<List<PatientHistoryControllerTimedItemsView>> apiPatienthistorycontrollerTimeditems() {
        PatientHistoryController bean = patientHistoryControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getTimedItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientHistoryControllerTimedItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientHistoryControllerTimedItemsView(String createdAt) {}

    private static PatientHistoryControllerTimedItemsView toPatientHistoryControllerTimedItemsView(BillItem source) {
        return source == null ? null : new PatientHistoryControllerTimedItemsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()));
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PatientHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientHistoryController/service")
    public ResponseEntity<List<PatientHistoryControllerServiceView>> apiPatienthistorycontrollerService() {
        PatientHistoryController bean = patientHistoryControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getService();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientHistoryControllerServiceView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientHistoryControllerServiceView(String createdAt) {}

    private static PatientHistoryControllerServiceView toPatientHistoryControllerServiceView(BillItem source) {
        return source == null ? null : new PatientHistoryControllerServiceView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()));
    }
}
