package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.VariantAdjustment;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhVariantAdjustmentEndpoints {

    private final ObjectProvider<VariantAdjustment> variantAdjustmentProvider;

    public RhVariantAdjustmentEndpoints(ObjectProvider<VariantAdjustment> variantAdjustmentProvider) {
        this.variantAdjustmentProvider = variantAdjustmentProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VariantAdjustment (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/variantAdjustment/onlyVariantItemBySystemStock")
    public ResponseEntity<Void> apiVariantadjustmentOnlyvariantitembysystemstock() {
        VariantAdjustment bean = variantAdjustmentProvider.getObject();
        bean.onlyVariantItemBySystemStock();
        return ResponseEntity.noContent().build();
    }
}
