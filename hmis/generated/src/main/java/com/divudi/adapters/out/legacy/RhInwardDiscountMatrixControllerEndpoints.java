package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardDiscountMatrixController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.service.inward.DiscountSetupService.ItemScope;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardDiscountMatrixControllerEndpoints {

    private final ObjectProvider<InwardDiscountMatrixController> inwardDiscountMatrixControllerProvider;

    public RhInwardDiscountMatrixControllerEndpoints(ObjectProvider<InwardDiscountMatrixController> inwardDiscountMatrixControllerProvider) {
        this.inwardDiscountMatrixControllerProvider = inwardDiscountMatrixControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDiscountMatrixController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwarddiscountmatrixcontrollerPaymentmethod() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDiscountMatrixController/legacyCategoryCount")
    public ResponseEntity<Long> apiInwarddiscountmatrixcontrollerLegacycategorycount() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLegacyCategoryCount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardDiscountMatrixController/navigateToDiscountMatrixRoomCharges")
    public ResponseEntity<Void> apiInwarddiscountmatrixcontrollerNavigatetodiscountmatrixroomcharges() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        bean.navigateToDiscountMatrixRoomCharges();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDiscountMatrixController/allSetupScopes")
    public ResponseEntity<ItemScope[]> apiInwarddiscountmatrixcontrollerAllsetupscopes() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAllSetupScopes());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDiscountMatrixController/setupScopeNames")
    public ResponseEntity<List<String>> apiInwarddiscountmatrixcontrollerSetupscopenames() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSetupScopeNames());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardDiscountMatrixController/navigateToDiscountMatrixServiceInvestigation")
    public ResponseEntity<Void> apiInwarddiscountmatrixcontrollerNavigatetodiscountmatrixserviceinvestigation() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        bean.navigateToDiscountMatrixServiceInvestigation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDiscountMatrixController/discountPercent")
    public ResponseEntity<Double> apiInwarddiscountmatrixcontrollerDiscountpercent() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountPercent());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardDiscountMatrixController/navigateToDiscountMatrixPharmacy")
    public ResponseEntity<Void> apiInwarddiscountmatrixcontrollerNavigatetodiscountmatrixpharmacy() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        bean.navigateToDiscountMatrixPharmacy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDiscountMatrixController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardDiscountMatrixController/roomChargeTypeNames")
    public ResponseEntity<List<String>> apiInwarddiscountmatrixcontrollerRoomchargetypenames() {
        InwardDiscountMatrixController bean = inwardDiscountMatrixControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRoomChargeTypeNames());
    }
}
