package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InpatientPharmacyItemMovementController;
import com.divudi.domain.core.data.dto.InpatientPharmacyItemMovementDTO;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInpatientPharmacyItemMovementControllerEndpoints {

    private final ObjectProvider<InpatientPharmacyItemMovementController> inpatientPharmacyItemMovementControllerProvider;

    public RhInpatientPharmacyItemMovementControllerEndpoints(ObjectProvider<InpatientPharmacyItemMovementController> inpatientPharmacyItemMovementControllerProvider) {
        this.inpatientPharmacyItemMovementControllerProvider = inpatientPharmacyItemMovementControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPharmacyItemMovementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientPharmacyItemMovementController/returnValueTotal")
    public ResponseEntity<Double> apiInpatientpharmacyitemmovementcontrollerReturnvaluetotal() {
        InpatientPharmacyItemMovementController bean = inpatientPharmacyItemMovementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReturnValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPharmacyItemMovementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientPharmacyItemMovementController/items")
    public ResponseEntity<List<InpatientPharmacyItemMovementControllerItemsView>> apiInpatientpharmacyitemmovementcontrollerItems() {
        InpatientPharmacyItemMovementController bean = inpatientPharmacyItemMovementControllerProvider.getObject();
        List<InpatientPharmacyItemMovementDTO> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInpatientPharmacyItemMovementControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientPharmacyItemMovementControllerItemsView(double cancelledQty, double cancelledValue, double directIssueQty, double directIssueValue, String itemName, double netQty, double netValue, double requestIssueQty, double requestIssueValue, double returnQty, double returnValue) {}

    private static InpatientPharmacyItemMovementControllerItemsView toInpatientPharmacyItemMovementControllerItemsView(InpatientPharmacyItemMovementDTO source) {
        return source == null ? null : new InpatientPharmacyItemMovementControllerItemsView(source.getCancelledQty(), source.getCancelledValue(), source.getDirectIssueQty(), source.getDirectIssueValue(), source.getItemName(), source.getNetQty(), source.getNetValue(), source.getRequestIssueQty(), source.getRequestIssueValue(), source.getReturnQty(), source.getReturnValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPharmacyItemMovementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientPharmacyItemMovementController/netValueTotal")
    public ResponseEntity<Double> apiInpatientpharmacyitemmovementcontrollerNetvaluetotal() {
        InpatientPharmacyItemMovementController bean = inpatientPharmacyItemMovementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPharmacyItemMovementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientPharmacyItemMovementController/requestIssueValueTotal")
    public ResponseEntity<Double> apiInpatientpharmacyitemmovementcontrollerRequestissuevaluetotal() {
        InpatientPharmacyItemMovementController bean = inpatientPharmacyItemMovementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRequestIssueValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPharmacyItemMovementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientPharmacyItemMovementController/navigateToItemMovementSummaryFromPharmacy")
    public ResponseEntity<Void> apiInpatientpharmacyitemmovementcontrollerNavigatetoitemmovementsummaryfrompharmacy() {
        InpatientPharmacyItemMovementController bean = inpatientPharmacyItemMovementControllerProvider.getObject();
        bean.navigateToItemMovementSummaryFromPharmacy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPharmacyItemMovementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientPharmacyItemMovementController/cancelledValueTotal")
    public ResponseEntity<Double> apiInpatientpharmacyitemmovementcontrollerCancelledvaluetotal() {
        InpatientPharmacyItemMovementController bean = inpatientPharmacyItemMovementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPharmacyItemMovementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientPharmacyItemMovementController/navigateToItemMovementSummaryForAdmission")
    public ResponseEntity<Void> apiInpatientpharmacyitemmovementcontrollerNavigatetoitemmovementsummaryforadmission() {
        InpatientPharmacyItemMovementController bean = inpatientPharmacyItemMovementControllerProvider.getObject();
        bean.navigateToItemMovementSummaryForAdmission();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientPharmacyItemMovementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientPharmacyItemMovementController/directIssueValueTotal")
    public ResponseEntity<Double> apiInpatientpharmacyitemmovementcontrollerDirectissuevaluetotal() {
        InpatientPharmacyItemMovementController bean = inpatientPharmacyItemMovementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDirectIssueValueTotal());
    }
}
