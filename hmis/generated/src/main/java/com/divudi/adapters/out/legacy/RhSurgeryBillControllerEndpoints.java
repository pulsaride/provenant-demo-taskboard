package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.SurgeryBillController;
import com.divudi.domain.core.data.BillType;
import com.divudi.domain.core.data.inward.SurgeryBillType;
import com.divudi.core.entity.Bill;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSurgeryBillControllerEndpoints {

    private final ObjectProvider<SurgeryBillController> surgeryBillControllerProvider;

    public RhSurgeryBillControllerEndpoints(ObjectProvider<SurgeryBillController> surgeryBillControllerProvider) {
        this.surgeryBillControllerProvider = surgeryBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryBillController/blockingBillsForDelete")
    public ResponseEntity<List<SurgeryBillControllerBlockingBillsForDeleteView>> apiSurgerybillcontrollerBlockingbillsfordelete() {
        SurgeryBillController bean = surgeryBillControllerProvider.getObject();
        List<Bill> legacyItems = bean.getBlockingBillsForDelete();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSurgeryBillControllerBlockingBillsForDeleteView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SurgeryBillControllerBlockingBillsForDeleteView(BillType billType, String createdAt, String deptId, SurgeryBillType surgeryBillType, double total) {}

    private static SurgeryBillControllerBlockingBillsForDeleteView toSurgeryBillControllerBlockingBillsForDeleteView(Bill source) {
        return source == null ? null : new SurgeryBillControllerBlockingBillsForDeleteView(source.getBillType(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getSurgeryBillType(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/surgeryBillController/navigateToAddSurgeriesFromMenu")
    public ResponseEntity<Void> apiSurgerybillcontrollerNavigatetoaddsurgeriesfrommenu() {
        SurgeryBillController bean = surgeryBillControllerProvider.getObject();
        bean.navigateToAddSurgeriesFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/surgeryBillController/navigateToAddSurgeriesFromAdmissionProfile")
    public ResponseEntity<Void> apiSurgerybillcontrollerNavigatetoaddsurgeriesfromadmissionprofile() {
        SurgeryBillController bean = surgeryBillControllerProvider.getObject();
        bean.navigateToAddSurgeriesFromAdmissionProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryBillController/revertReason")
    public ResponseEntity<String> apiSurgerybillcontrollerRevertreason() {
        SurgeryBillController bean = surgeryBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRevertReason());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/surgeryBillController/validateSurgery")
    public ResponseEntity<Void> apiSurgerybillcontrollerValidatesurgery(@RequestBody String body) {
        SurgeryBillController bean = surgeryBillControllerProvider.getObject();
        bean.setRevertReason(body);
        bean.validateSurgery();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/surgeryBillController/navigateToSurgeryListFromAdmissionProfile")
    public ResponseEntity<Void> apiSurgerybillcontrollerNavigatetosurgerylistfromadmissionprofile() {
        SurgeryBillController bean = surgeryBillControllerProvider.getObject();
        bean.navigateToSurgeryListFromAdmissionProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/surgeryBillController/revertSurgeryValidation")
    public ResponseEntity<Void> apiSurgerybillcontrollerRevertsurgeryvalidation(@RequestBody String body) {
        SurgeryBillController bean = surgeryBillControllerProvider.getObject();
        bean.setRevertReason(body);
        bean.revertSurgeryValidation();
        return ResponseEntity.noContent().build();
    }
}
