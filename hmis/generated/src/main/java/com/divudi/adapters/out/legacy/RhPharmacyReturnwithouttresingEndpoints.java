package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyReturnwithouttresing;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyReturnwithouttresingEndpoints {

    private final ObjectProvider<PharmacyReturnwithouttresing> pharmacyReturnwithouttresingProvider;

    public RhPharmacyReturnwithouttresingEndpoints(ObjectProvider<PharmacyReturnwithouttresing> pharmacyReturnwithouttresingProvider) {
        this.pharmacyReturnwithouttresingProvider = pharmacyReturnwithouttresingProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyReturnwithouttresing (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyReturnwithouttresing/qty")
    public ResponseEntity<Double> apiPharmacyreturnwithouttresingQty() {
        PharmacyReturnwithouttresing bean = pharmacyReturnwithouttresingProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }
}
