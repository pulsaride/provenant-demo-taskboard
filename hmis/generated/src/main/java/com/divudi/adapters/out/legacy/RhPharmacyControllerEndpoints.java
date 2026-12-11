package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyController;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyControllerEndpoints {

    private final ObjectProvider<PharmacyController> pharmacyControllerProvider;

    public RhPharmacyControllerEndpoints(ObjectProvider<PharmacyController> pharmacyControllerProvider) {
        this.pharmacyControllerProvider = pharmacyControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAmp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoamp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAmp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToLabAtm")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetolabatm() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToLabAtm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/grantBhtIssueQty")
    public ResponseEntity<Double> apiPharmacycontrollerGrantbhtissueqty() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantBhtIssueQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalCashPurchaseValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalcashpurchasevalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCashPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToManagePharmaceuticals")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetomanagepharmaceuticals() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToManagePharmaceuticals();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToDosageFormsMultiple")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetodosageformsmultiple() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToDosageFormsMultiple();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToVmpMultiple")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetovmpmultiple() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToVmpMultiple();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAtm")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoatm() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAtm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalActualNetValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalactualnetvalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalActualNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/grantStock")
    public ResponseEntity<Double> apiPharmacycontrollerGrantstock() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantStock());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToVtmMultiple")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetovtmmultiple() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToVtmMultiple();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteMultipleAmpps")
    public ResponseEntity<Void> apiPharmacycontrollerDeletemultipleampps() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteMultipleAmpps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToVtmDto")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetovtmdto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToVtmDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyController/navigateToPharmacyAnalytics")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetopharmacyanalytics() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToPharmacyAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/bulkUpdateRefundsAllowedDto")
    public ResponseEntity<Void> apiPharmacycontrollerBulkupdaterefundsalloweddto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.bulkUpdateRefundsAllowedDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteSingleAmpp")
    public ResponseEntity<Void> apiPharmacycontrollerDeletesingleampp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteSingleAmpp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/bulkUpdateFractionsAllowedDto")
    public ResponseEntity<Void> apiPharmacycontrollerBulkupdatefractionsalloweddto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.bulkUpdateFractionsAllowedDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/bulkUpdateDiscountAllowedDto")
    public ResponseEntity<Void> apiPharmacycontrollerBulkupdatediscountalloweddto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.bulkUpdateDiscountAllowedDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemDistributorImport")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemdistributorimport() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemDistributorImport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteMultipleAtms")
    public ResponseEntity<Void> apiPharmacycontrollerDeletemultipleatms() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteMultipleAtms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAtcMultiple")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoatcmultiple() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAtcMultiple();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalSaleValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalsalevalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalPurchase")
    public ResponseEntity<Double> apiPharmacycontrollerTotalpurchase() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPurchase());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemBinCard")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitembincard() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemBinCard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/bulkUpdateFractionsNotAllowedDto")
    public ResponseEntity<Void> apiPharmacycontrollerBulkupdatefractionsnotalloweddto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.bulkUpdateFractionsNotAllowedDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteMultipleVtms")
    public ResponseEntity<Void> apiPharmacycontrollerDeletemultiplevtms() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteMultipleVtms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToDosageForms")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetodosageforms() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToDosageForms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToDepartmentStockByBatchMinus")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetodepartmentstockbybatchminus() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToDepartmentStockByBatchMinus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToBinCard")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetobincard() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToBinCard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/reportType")
    public ResponseEntity<String> apiPharmacycontrollerReporttype() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/grantBhtValue")
    public ResponseEntity<Double> apiPharmacycontrollerGrantbhtvalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantBhtValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToReorderAnalysis")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoreorderanalysis() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToReorderAnalysis();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToImporterCategory")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoimportercategory() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToImporterCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToStoreVmpp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetostorevmpp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToStoreVmpp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/bulkUpdateRefundsNotAllowedDto")
    public ResponseEntity<Void> apiPharmacycontrollerBulkupdaterefundsnotalloweddto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.bulkUpdateRefundsNotAllowedDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteMultipleVmpps")
    public ResponseEntity<Void> apiPharmacycontrollerDeletemultiplevmpps() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteMultipleVmpps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/transferType")
    public ResponseEntity<String> apiPharmacycontrollerTransfertype() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransferType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToSuppliers")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetosuppliers() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToSuppliers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteSingleVtm")
    public ResponseEntity<Void> apiPharmacycontrollerDeletesinglevtm() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteSingleVtm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToErrorChecking")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoerrorchecking() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToErrorChecking();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/persentage")
    public ResponseEntity<Double> apiPharmacycontrollerPersentage() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPersentage());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToVmp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetovmp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToVmp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAmpp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoampp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAmpp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/toDate")
    public ResponseEntity<Date> apiPharmacycontrollerTodate() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.loadItemFromUrlParameter();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToBatchBinCard")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetobatchbincard() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToBatchBinCard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToTransferRequestAll")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetotransferrequestall() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToTransferRequestAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToDepartmentErrorReport")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetodepartmenterrorreport() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToDepartmentErrorReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToStoreAmpp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetostoreampp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToStoreAmpp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/completeAllStockItems")
    public ResponseEntity<List<Map<String, String>>> apiPharmacycontrollerCompleteallstockitems(@RequestParam(name = "query", required = false) String query) {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        var optionSource = bean.completeAllStockItems(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToReorderManagement")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoreordermanagement() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToReorderManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/totalCreditCostValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalcreditcostvalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCreditCostValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateBackToGeneratedGrnDetailedRportTable")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatebacktogeneratedgrndetailedrporttable() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateBackToGeneratedGrnDetailedRportTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemNamesMissing")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemnamesmissing() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemNamesMissing();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAtmMultiple")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoatmmultiple() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAtmMultiple();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemByDistributor")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitembydistributor() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemByDistributor();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteSingleVmpp")
    public ResponseEntity<Void> apiPharmacycontrollerDeletesinglevmpp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteSingleVmpp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToLabAmp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetolabamp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToLabAmp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAmppMultiple")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoamppmultiple() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAmppMultiple();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemMismatchReport")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemmismatchreport() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemMismatchReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/grantSaleQty")
    public ResponseEntity<Double> apiPharmacycontrollerGrantsaleqty() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantSaleQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/bulkUpdateConsumptionAllowedDto")
    public ResponseEntity<Void> apiPharmacycontrollerBulkupdateconsumptionalloweddto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.bulkUpdateConsumptionAllowedDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToPharmaceuticalItemCategories")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetopharmaceuticalitemcategories() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToPharmaceuticalItemCategories();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToLabVmp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetolabvmp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToLabVmp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAllItemsTransactionSummary")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoallitemstransactionsummary() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAllItemsTransactionSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/grantSaleValue")
    public ResponseEntity<Double> apiPharmacycontrollerGrantsalevalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemImport")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemimport() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemImport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/billTablePurchaseTotal")
    public ResponseEntity<Double> apiPharmacycontrollerBilltablepurchasetotal() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTablePurchaseTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteSelectedPharmaceuticalLight")
    public ResponseEntity<Void> apiPharmacycontrollerDeleteselectedpharmaceuticallight() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteSelectedPharmaceuticalLight();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemImportBarcode")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemimportbarcode() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemImportBarcode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToPurchaseOpeningStock")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetopurchaseopeningstock() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToPurchaseOpeningStock();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAmpMultiple")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoampmultiple() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAmpMultiple();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/bulkUpdateConsumptionNotAllowedDto")
    public ResponseEntity<Void> apiPharmacycontrollerBulkupdateconsumptionnotalloweddto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.bulkUpdateConsumptionNotAllowedDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/qty")
    public ResponseEntity<Double> apiPharmacycontrollerQty() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToManufacturers")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetomanufacturers() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToManufacturers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalNetValueAdjustment")
    public ResponseEntity<Double> apiPharmacycontrollerTotalnetvalueadjustment() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNetValueAdjustment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/totalCashCostValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalcashcostvalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCashCostValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToLabAmpp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetolabampp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToLabAmpp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemImportStocksByName")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemimportstocksbyname() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemImportStocksByName();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemNameFromBarcode")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemnamefrombarcode() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemNameFromBarcode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToDiscardCategory")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetodiscardcategory() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToDiscardCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/totalRetailValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalretailvalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRetailValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToErrorCheckingByDate")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoerrorcheckingbydate() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToErrorCheckingByDate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToLabVmpp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetolabvmpp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToLabVmpp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/fromDate")
    public ResponseEntity<Date> apiPharmacycontrollerFromdate() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.loadItemFromUrlParameter();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deleteSingleAtm")
    public ResponseEntity<Void> apiPharmacycontrollerDeletesingleatm() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deleteSingleAtm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToStoreVmp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetostorevmp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToStoreVmp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToLabVtm")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetolabvtm() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToLabVtm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemImportWithoutStock")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemimportwithoutstock() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemImportWithoutStock();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToStoreAtm")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetostoreatm() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToStoreAtm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemImportWithStock")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemimportwithstock() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemImportWithStock();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/purchaseType")
    public ResponseEntity<String> apiPharmacycontrollerPurchasetype() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPurchaseType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/totalCostValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalcostvalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCostValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/deselectAllAmpDtos")
    public ResponseEntity<Void> apiPharmacycontrollerDeselectallampdtos() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.deselectAllAmpDtos();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalGrnNetTotalAbsolute")
    public ResponseEntity<Double> apiPharmacycontrollerTotalgrnnettotalabsolute() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalGrnNetTotalAbsolute());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToAtc")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoatc() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToAtc();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/billTableRetailTotal")
    public ResponseEntity<Double> apiPharmacycontrollerBilltableretailtotal() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTableRetailTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalReturnAmount")
    public ResponseEntity<Double> apiPharmacycontrollerTotalreturnamount() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalReturnAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemsWithSuppliersAndPrices")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemswithsuppliersandprices() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemsWithSuppliersAndPrices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemImportByBarcode")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemimportbybarcode() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemImportByBarcode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalCreditPurchaseValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalcreditpurchasevalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCreditPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/grantDepartmentSaleIssueTotalQty")
    public ResponseEntity<Double> apiPharmacycontrollerGrantdepartmentsaleissuetotalqty() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantDepartmentSaleIssueTotalQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToVmppMultiple")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetovmppmultiple() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToVmppMultiple();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToStoreAmp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetostoreamp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToStoreAmp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemNamesCorrectionBySnapshot")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemnamescorrectionbysnapshot() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemNamesCorrectionBySnapshot();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalCreditSaleValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalcreditsalevalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCreditSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToStoreVtm")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetostorevtm() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToStoreVtm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToVmpp")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetovmpp() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToVmpp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemTransactionDetails")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemtransactiondetails() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemTransactionDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/bulkUpdateDiscountNotAllowedDto")
    public ResponseEntity<Void> apiPharmacycontrollerBulkupdatediscountnotalloweddto() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.bulkUpdateDiscountNotAllowedDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToErrorCorrection")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoerrorcorrection() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToErrorCorrection();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToImporters")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoimporters() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToImporters();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/fillPharmaceuticalLights")
    public ResponseEntity<Void> apiPharmacycontrollerFillpharmaceuticallights() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.fillPharmaceuticalLights();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/navigateToItemSuppliers")
    public ResponseEntity<Void> apiPharmacycontrollerNavigatetoitemsuppliers() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.navigateToItemSuppliers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyController/totalCashSaleValue")
    public ResponseEntity<Double> apiPharmacycontrollerTotalcashsalevalue() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCashSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/totalNetTotal")
    public ResponseEntity<Double> apiPharmacycontrollerTotalnettotal() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyController/billTableCostTotal")
    public ResponseEntity<Double> apiPharmacycontrollerBilltablecosttotal() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTableCostTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyController/selectAllAmpDtos")
    public ResponseEntity<Void> apiPharmacycontrollerSelectallampdtos() {
        PharmacyController bean = pharmacyControllerProvider.getObject();
        bean.selectAllAmpDtos();
        return ResponseEntity.noContent().build();
    }
}
