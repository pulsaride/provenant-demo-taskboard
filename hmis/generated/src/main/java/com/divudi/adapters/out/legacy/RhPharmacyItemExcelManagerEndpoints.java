package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyItemExcelManager;
import com.divudi.domain.core.data.dataStructure.PharmacyImportCol;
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
public class RhPharmacyItemExcelManagerEndpoints {

    private final ObjectProvider<PharmacyItemExcelManager> pharmacyItemExcelManagerProvider;

    public RhPharmacyItemExcelManagerEndpoints(ObjectProvider<PharmacyItemExcelManager> pharmacyItemExcelManagerProvider) {
        this.pharmacyItemExcelManagerProvider = pharmacyItemExcelManagerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/importFromExcelByBarcode")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerImportfromexcelbybarcode() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.importFromExcelByBarcode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/importToExcelBarcode")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerImporttoexcelbarcode() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.importToExcelBarcode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/tnametoName")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerTnametoname() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.tnametoName();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/importItemDistributors")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerImportitemdistributors() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.importItemDistributors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyItemExcelManager/resetFinalBillPaidValue")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerResetfinalbillpaidvalue() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.resetFinalBillPaidValue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/importFindMissingNames")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerImportfindmissingnames(@RequestBody String body) {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.setMessage(body);
        bean.importFindMissingNames();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/importToExcel")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerImporttoexcel() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.importToExcel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyItemExcelManager/restCreditUsedAmount")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerRestcreditusedamount() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.restCreditUsedAmount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/importToExcelCategoriOnly")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerImporttoexcelcategorionly() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.importToExcelCategoriOnly();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/resetSessionBillNumberType")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerResetsessionbillnumbertype() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.resetSessionBillNumberType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/updateBillDeptID")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerUpdatebilldeptid() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.updateBillDeptID();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyItemExcelManager/itemNotPresent")
    public ResponseEntity<List<PharmacyItemExcelManagerItemNotPresentView>> apiPharmacyitemexcelmanagerItemnotpresent() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        List<PharmacyImportCol> legacyItems = bean.getItemNotPresent();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyItemExcelManagerItemNotPresentView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyItemExcelManagerItemNotPresentView(String item10_PackUnit, String item1_itemCatName, String item2_ampName, String item3_code, String item4_barcode, String item5_genericName, double item6_StrengthOfIssueUnit, String item7_StrengthUnit, double item8_IssueUnitsPerPack, String item9_IssueUnit) {}

    private static PharmacyItemExcelManagerItemNotPresentView toPharmacyItemExcelManagerItemNotPresentView(PharmacyImportCol source) {
        return source == null ? null : new PharmacyItemExcelManagerItemNotPresentView(source.getItem10_PackUnit(), source.getItem1_itemCatName(), source.getItem2_ampName(), source.getItem3_code(), source.getItem4_barcode(), source.getItem5_genericName(), source.getItem6_StrengthOfIssueUnit(), source.getItem7_StrengthUnit(), source.getItem8_IssueUnitsPerPack(), source.getItem9_IssueUnit());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/importCorrectNameByBarcode")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerImportcorrectnamebybarcode() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.importCorrectNameByBarcode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyItemExcelManager/resetMarginAndDiscountAndNetTotal")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerResetmarginanddiscountandnettotal() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.resetMarginAndDiscountAndNetTotal();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyItemExcelManager/removeStoreItem")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerRemovestoreitem() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.removeStoreItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/importFromExcelByName")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerImportfromexcelbyname() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.importFromExcelByName();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/updateCancelGRN")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerUpdatecancelgrn() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.updateCancelGRN();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/detectMismatch")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerDetectmismatch() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.detectMismatch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/updateStaffShiftWithRoster")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerUpdatestaffshiftwithroster() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.updateStaffShiftWithRoster();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyItemExcelManager/removeDuplicateAmpps")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerRemoveduplicateampps() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.removeDuplicateAmpps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyItemExcelManager (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyItemExcelManager/resetInwardChargeType")
    public ResponseEntity<Void> apiPharmacyitemexcelmanagerResetinwardchargetype() {
        PharmacyItemExcelManager bean = pharmacyItemExcelManagerProvider.getObject();
        bean.resetInwardChargeType();
        return ResponseEntity.noContent().build();
    }
}
