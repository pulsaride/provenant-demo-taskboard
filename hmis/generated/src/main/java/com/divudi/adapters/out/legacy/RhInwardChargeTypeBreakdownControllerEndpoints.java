package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardChargeTypeBreakdownController;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.data.inward.InwardChargeType;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardChargeTypeBreakdownControllerEndpoints {

    private final ObjectProvider<InwardChargeTypeBreakdownController> inwardChargeTypeBreakdownControllerProvider;

    public RhInwardChargeTypeBreakdownControllerEndpoints(ObjectProvider<InwardChargeTypeBreakdownController> inwardChargeTypeBreakdownControllerProvider) {
        this.inwardChargeTypeBreakdownControllerProvider = inwardChargeTypeBreakdownControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeBreakdownController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiInwardchargetypebreakdowncontrollerAdmissionstatus() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeBreakdownController/errorMessage")
    public ResponseEntity<String> apiInwardchargetypebreakdowncontrollerErrormessage() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        return ResponseEntity.ok(bean.getErrorMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeBreakdownController/fromDate")
    public ResponseEntity<Date> apiInwardchargetypebreakdowncontrollerFromdate() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeBreakdownController/toDate")
    public ResponseEntity<Date> apiInwardchargetypebreakdowncontrollerTodate() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeBreakdownController/grandTotal")
    public ResponseEntity<Double> apiInwardchargetypebreakdowncontrollerGrandtotal() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeBreakdownController/allChargeTypes")
    public ResponseEntity<List<InwardChargeType>> apiInwardchargetypebreakdowncontrollerAllchargetypes() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAllChargeTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardChargeTypeBreakdownController/makeNull")
    public ResponseEntity<Void> apiInwardchargetypebreakdowncontrollerMakenull() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeBreakdownController/dateBasis")
    public ResponseEntity<String> apiInwardchargetypebreakdowncontrollerDatebasis() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeBreakdownController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeBreakdownController/selectedChargeType")
    public ResponseEntity<InwardChargeType> apiInwardchargetypebreakdowncontrollerSelectedchargetype() {
        InwardChargeTypeBreakdownController bean = inwardChargeTypeBreakdownControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedChargeType());
    }
}
