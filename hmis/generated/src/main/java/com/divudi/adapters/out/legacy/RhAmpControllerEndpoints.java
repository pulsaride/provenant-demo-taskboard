package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.AmpController;
import com.divudi.core.data.dto.AmpDto;
import com.divudi.core.entity.AuditEvent;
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
public class RhAmpControllerEndpoints {

    private final ObjectProvider<AmpController> ampControllerProvider;

    public RhAmpControllerEndpoints(ObjectProvider<AmpController> ampControllerProvider) {
        this.ampControllerProvider = ampControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/ampController/edit")
    public ResponseEntity<Void> apiAmpcontrollerEdit() {
        AmpController bean = ampControllerProvider.getObject();
        bean.edit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/storeNoDeleteItem")
    public ResponseEntity<Void> apiAmpcontrollerStorenodeleteitem() {
        AmpController bean = ampControllerProvider.getObject();
        bean.storeNoDeleteItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/ampController/setFilterToAll")
    public ResponseEntity<Void> apiAmpcontrollerSetfiltertoall() {
        AmpController bean = ampControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/createItemList")
    public ResponseEntity<Void> apiAmpcontrollerCreateitemlist() {
        AmpController bean = ampControllerProvider.getObject();
        bean.createItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/fillItemsForItemSupplierPrices")
    public ResponseEntity<Void> apiAmpcontrollerFillitemsforitemsupplierprices() {
        AmpController bean = ampControllerProvider.getObject();
        bean.fillItemsForItemSupplierPrices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/ampController/pharmacyAmpListDtos")
    public ResponseEntity<List<AmpControllerPharmacyAmpListDtosView>> apiAmpcontrollerPharmacyamplistdtos() {
        AmpController bean = ampControllerProvider.getObject();
        List<AmpDto> legacyItems = bean.getPharmacyAmpListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAmpControllerPharmacyAmpListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AmpControllerPharmacyAmpListDtosView(Boolean allowFractions, String barcode, String categoryName, String code, Boolean consumptionAllowed, Boolean discountAllowed, String dosageFormName, Boolean inactive, String name, int numberOfDaysToMarkAsShortExpiary, Boolean refundsAllowed, String vmpName) {}

    private static AmpControllerPharmacyAmpListDtosView toAmpControllerPharmacyAmpListDtosView(AmpDto source) {
        return source == null ? null : new AmpControllerPharmacyAmpListDtosView(source.getAllowFractions(), source.getBarcode(), source.getCategoryName(), source.getCode(), source.getConsumptionAllowed(), source.getDiscountAllowed(), source.getDosageFormName(), source.getInactive(), source.getName(), source.getNumberOfDaysToMarkAsShortExpiary(), source.getRefundsAllowed(), source.getVmpName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/ampController/setFilterToInactive")
    public ResponseEntity<Void> apiAmpcontrollerSetfiltertoinactive() {
        AmpController bean = ampControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/navigateToCreateMedicineList")
    public ResponseEntity<Void> apiAmpcontrollerNavigatetocreatemedicinelist() {
        AmpController bean = ampControllerProvider.getObject();
        bean.navigateToCreateMedicineList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/ampController/refreshAuditEvents")
    public ResponseEntity<Void> apiAmpcontrollerRefreshauditevents() {
        AmpController bean = ampControllerProvider.getObject();
        bean.refreshAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/storeDeleteItem")
    public ResponseEntity<Void> apiAmpcontrollerStoredeleteitem() {
        AmpController bean = ampControllerProvider.getObject();
        bean.storeDeleteItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/generateCode")
    public ResponseEntity<Void> apiAmpcontrollerGeneratecode() {
        AmpController bean = ampControllerProvider.getObject();
        bean.generateCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/uploadAmps")
    public ResponseEntity<Void> apiAmpcontrollerUploadamps() {
        AmpController bean = ampControllerProvider.getObject();
        bean.uploadAmps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/pharmacyNoDeleteItem")
    public ResponseEntity<Void> apiAmpcontrollerPharmacynodeleteitem() {
        AmpController bean = ampControllerProvider.getObject();
        bean.pharmacyNoDeleteItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/removeSelectedItems")
    public ResponseEntity<Void> apiAmpcontrollerRemoveselecteditems() {
        AmpController bean = ampControllerProvider.getObject();
        bean.removeSelectedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/ampController/toggleAmpStatus")
    public ResponseEntity<Void> apiAmpcontrollerToggleampstatus() {
        AmpController bean = ampControllerProvider.getObject();
        bean.toggleAmpStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/ampController/ampAuditEvents")
    public ResponseEntity<List<AmpControllerAmpAuditEventsView>> apiAmpcontrollerAmpauditevents() {
        AmpController bean = ampControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getAmpAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAmpControllerAmpAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AmpControllerAmpAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, String ipAddress, Long webUserId) {}

    private static AmpControllerAmpAuditEventsView toAmpControllerAmpAuditEventsView(AuditEvent source) {
        return source == null ? null : new AmpControllerAmpAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/ampController/cancel")
    public ResponseEntity<Void> apiAmpcontrollerCancel() {
        AmpController bean = ampControllerProvider.getObject();
        bean.cancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/ampController/setFilterToActive")
    public ResponseEntity<Void> apiAmpcontrollerSetfiltertoactive() {
        AmpController bean = ampControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/navigateToListAllAmps")
    public ResponseEntity<Void> apiAmpcontrollerNavigatetolistallamps() {
        AmpController bean = ampControllerProvider.getObject();
        bean.navigateToListAllAmps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/pharmacyDeleteItem")
    public ResponseEntity<Void> apiAmpcontrollerPharmacydeleteitem() {
        AmpController bean = ampControllerProvider.getObject();
        bean.pharmacyDeleteItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/navigateToCreateItemList")
    public ResponseEntity<Void> apiAmpcontrollerNavigatetocreateitemlist() {
        AmpController bean = ampControllerProvider.getObject();
        bean.navigateToCreateItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/fillPricesForItemSupplierPrices")
    public ResponseEntity<Void> apiAmpcontrollerFillpricesforitemsupplierprices() {
        AmpController bean = ampControllerProvider.getObject();
        bean.fillPricesForItemSupplierPrices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/createMedicineList")
    public ResponseEntity<Void> apiAmpcontrollerCreatemedicinelist() {
        AmpController bean = ampControllerProvider.getObject();
        bean.createMedicineList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/ampController/fillSuppliersForItemSupplierPrices")
    public ResponseEntity<Void> apiAmpcontrollerFillsuppliersforitemsupplierprices() {
        AmpController bean = ampControllerProvider.getObject();
        bean.fillSuppliersForItemSupplierPrices();
        return ResponseEntity.noContent().build();
    }
}
