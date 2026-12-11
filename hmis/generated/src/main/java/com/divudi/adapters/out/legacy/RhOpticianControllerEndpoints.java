package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.optician.OpticianController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpticianControllerEndpoints {

    private final ObjectProvider<OpticianController> opticianControllerProvider;

    public RhOpticianControllerEndpoints(ObjectProvider<OpticianController> opticianControllerProvider) {
        this.opticianControllerProvider = opticianControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToSuppliers")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetosuppliers() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToSuppliers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToOpticianAppointmentManagement")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetoopticianappointmentmanagement() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToOpticianAppointmentManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToManufacturer")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetomanufacturer() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToManufacturer();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToOpticianStockManagement")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetoopticianstockmanagement() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToOpticianStockManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToStockReport")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetostockreport() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToStockReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToOpticianProductCatalog")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetoopticianproductcatalog() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToOpticianProductCatalog();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToOpticianPatientManagement")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetoopticianpatientmanagement() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToOpticianPatientManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToPurchase")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetopurchase() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToPurchase();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToItemMaster")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetoitemmaster() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToItemMaster();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.optician.OpticianController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opticianController/navigateToImporter")
    public ResponseEntity<Void> apiOpticiancontrollerNavigatetoimporter() {
        OpticianController bean = opticianControllerProvider.getObject();
        bean.navigateToImporter();
        return ResponseEntity.noContent().build();
    }
}
