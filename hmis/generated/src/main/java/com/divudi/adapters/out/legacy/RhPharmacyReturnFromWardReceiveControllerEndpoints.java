package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyReturnFromWardReceiveController;
import com.divudi.core.data.dto.PharmacyReturnFromWardPendingReturnDTO;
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
public class RhPharmacyReturnFromWardReceiveControllerEndpoints {

    private final ObjectProvider<PharmacyReturnFromWardReceiveController> pharmacyReturnFromWardReceiveControllerProvider;

    public RhPharmacyReturnFromWardReceiveControllerEndpoints(ObjectProvider<PharmacyReturnFromWardReceiveController> pharmacyReturnFromWardReceiveControllerProvider) {
        this.pharmacyReturnFromWardReceiveControllerProvider = pharmacyReturnFromWardReceiveControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnFromWardReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReturnFromWardReceiveController/pendingReturnBills")
    public ResponseEntity<List<PharmacyReturnFromWardReceiveControllerPendingReturnBillsView>> apiPharmacyreturnfromwardreceivecontrollerPendingreturnbills() {
        PharmacyReturnFromWardReceiveController bean = pharmacyReturnFromWardReceiveControllerProvider.getObject();
        List<PharmacyReturnFromWardPendingReturnDTO> legacyItems = bean.getPendingReturnBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyReturnFromWardReceiveControllerPendingReturnBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyReturnFromWardReceiveControllerPendingReturnBillsView(String createdAt, String createrPersonName, String deptId, String fromDepartmentName, Long id, String toStaffNameWithTitle) {}

    private static PharmacyReturnFromWardReceiveControllerPendingReturnBillsView toPharmacyReturnFromWardReceiveControllerPendingReturnBillsView(PharmacyReturnFromWardPendingReturnDTO source) {
        return source == null ? null : new PharmacyReturnFromWardReceiveControllerPendingReturnBillsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreaterPersonName(), source.getDeptId(), source.getFromDepartmentName(), source.getId(), source.getToStaffNameWithTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnFromWardReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReturnFromWardReceiveController/completed")
    public ResponseEntity<Boolean> apiPharmacyreturnfromwardreceivecontrollerCompleted() {
        PharmacyReturnFromWardReceiveController bean = pharmacyReturnFromWardReceiveControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCompleted());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnFromWardReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyReturnFromWardReceiveController/navigateToReceive")
    public ResponseEntity<Void> apiPharmacyreturnfromwardreceivecontrollerNavigatetoreceive() {
        PharmacyReturnFromWardReceiveController bean = pharmacyReturnFromWardReceiveControllerProvider.getObject();
        bean.navigateToReceive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnFromWardReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyReturnFromWardReceiveController/navigateToPendingList")
    public ResponseEntity<Void> apiPharmacyreturnfromwardreceivecontrollerNavigatetopendinglist() {
        PharmacyReturnFromWardReceiveController bean = pharmacyReturnFromWardReceiveControllerProvider.getObject();
        bean.navigateToPendingList();
        return ResponseEntity.noContent().build();
    }
}
