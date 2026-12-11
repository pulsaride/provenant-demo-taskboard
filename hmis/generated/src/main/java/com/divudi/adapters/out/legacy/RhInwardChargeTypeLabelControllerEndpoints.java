package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardChargeTypeLabelController;
import com.divudi.core.data.inward.InwardChargeType;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardChargeTypeLabelControllerEndpoints {

    private final ObjectProvider<InwardChargeTypeLabelController> inwardChargeTypeLabelControllerProvider;

    public RhInwardChargeTypeLabelControllerEndpoints(ObjectProvider<InwardChargeTypeLabelController> inwardChargeTypeLabelControllerProvider) {
        this.inwardChargeTypeLabelControllerProvider = inwardChargeTypeLabelControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeLabelController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/inwardChargeTypeLabelController/chargeTypes")
    public ResponseEntity<List<InwardChargeType>> apiInwardchargetypelabelcontrollerChargetypes() {
        InwardChargeTypeLabelController bean = inwardChargeTypeLabelControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChargeTypes());
    }
}
