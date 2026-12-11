package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyUpdateBulkController;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.pharmacy.Amp;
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
public class RhPharmacyUpdateBulkControllerEndpoints {

    private final ObjectProvider<PharmacyUpdateBulkController> pharmacyUpdateBulkControllerProvider;

    public RhPharmacyUpdateBulkControllerEndpoints(ObjectProvider<PharmacyUpdateBulkController> pharmacyUpdateBulkControllerProvider) {
        this.pharmacyUpdateBulkControllerProvider = pharmacyUpdateBulkControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyUpdateBulkController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyUpdateBulkController/fillPharmacyDiscountDisAllowedItems")
    public ResponseEntity<Void> apiPharmacyupdatebulkcontrollerFillpharmacydiscountdisalloweditems() {
        PharmacyUpdateBulkController bean = pharmacyUpdateBulkControllerProvider.getObject();
        bean.fillPharmacyDiscountDisAllowedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyUpdateBulkController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyUpdateBulkController/updatePharmacyItemDiscountAllowed")
    public ResponseEntity<Void> apiPharmacyupdatebulkcontrollerUpdatepharmacyitemdiscountallowed() {
        PharmacyUpdateBulkController bean = pharmacyUpdateBulkControllerProvider.getObject();
        bean.updatePharmacyItemDiscountAllowed();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyUpdateBulkController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyUpdateBulkController/calerAll")
    public ResponseEntity<Void> apiPharmacyupdatebulkcontrollerCalerall() {
        PharmacyUpdateBulkController bean = pharmacyUpdateBulkControllerProvider.getObject();
        bean.calerAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyUpdateBulkController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:property_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyUpdateBulkController/amps")
    public ResponseEntity<List<PharmacyUpdateBulkControllerAmpsView>> apiPharmacyupdatebulkcontrollerAmps() {
        PharmacyUpdateBulkController bean = pharmacyUpdateBulkControllerProvider.getObject();
        List<Amp> legacyItems = bean.getAmps();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyUpdateBulkControllerAmpsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyUpdateBulkControllerAmpsView(PharmacyUpdateBulkControllerAmpsCategoryView category, String code, Boolean discountAllowed, String name) {}

    private static PharmacyUpdateBulkControllerAmpsView toPharmacyUpdateBulkControllerAmpsView(Amp source) {
        return source == null ? null : new PharmacyUpdateBulkControllerAmpsView(source.getCategory() == null ? null : toPharmacyUpdateBulkControllerAmpsCategoryView(source.getCategory()), source.getCode(), source.getDiscountAllowed(), source.getName());
    }

    public record PharmacyUpdateBulkControllerAmpsCategoryView(String name) {}

    private static PharmacyUpdateBulkControllerAmpsCategoryView toPharmacyUpdateBulkControllerAmpsCategoryView(Category source) {
        return source == null ? null : new PharmacyUpdateBulkControllerAmpsCategoryView(source.getName());
    }
}
