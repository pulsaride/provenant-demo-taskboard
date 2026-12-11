package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyDailyStockDrillDownLevel1Controller.TransactionType;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.light.common.BillLight;
import java.math.BigDecimal;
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
public class RhPharmacyDailyStockDrillDownLevel2ControllerEndpoints {

    private final ObjectProvider<PharmacyDailyStockDrillDownLevel2Controller> pharmacyDailyStockDrillDownLevel2ControllerProvider;

    public RhPharmacyDailyStockDrillDownLevel2ControllerEndpoints(ObjectProvider<PharmacyDailyStockDrillDownLevel2Controller> pharmacyDailyStockDrillDownLevel2ControllerProvider) {
        this.pharmacyDailyStockDrillDownLevel2ControllerProvider = pharmacyDailyStockDrillDownLevel2ControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/transactionType")
    public ResponseEntity<TransactionType> apiPharmacydailystockdrilldownlevel2controllerTransactiontype() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransactionType());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/billTypeAtomic")
    public ResponseEntity<BillTypeAtomic> apiPharmacydailystockdrilldownlevel2controllerBilltypeatomic() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypeAtomic());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/totalNet")
    public ResponseEntity<Double> apiPharmacydailystockdrilldownlevel2controllerTotalnet() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNet());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/bills")
    public ResponseEntity<List<PharmacyDailyStockDrillDownLevel2ControllerBillsView>> apiPharmacydailystockdrilldownlevel2controllerBills() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        List<BillLight> legacyItems = bean.getBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyDailyStockDrillDownLevel2ControllerBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyDailyStockDrillDownLevel2ControllerBillsView(String billDate, BillTypeAtomic billTypeAtomic, Double discount, Double netTotal, Double serviceCharge, Double total, BigDecimal totalCostValue, BigDecimal totalPurchaseValue, BigDecimal totalRetailSaleValue) {}

    private static PharmacyDailyStockDrillDownLevel2ControllerBillsView toPharmacyDailyStockDrillDownLevel2ControllerBillsView(BillLight source) {
        return source == null ? null : new PharmacyDailyStockDrillDownLevel2ControllerBillsView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getBillTypeAtomic(), source.getDiscount(), source.getNetTotal(), source.getServiceCharge(), source.getTotal(), source.getTotalCostValue(), source.getTotalPurchaseValue(), source.getTotalRetailSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/totalGross")
    public ResponseEntity<Double> apiPharmacydailystockdrilldownlevel2controllerTotalgross() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalGross());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/navigateToPrintPage")
    public ResponseEntity<Void> apiPharmacydailystockdrilldownlevel2controllerNavigatetoprintpage() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        bean.navigateToPrintPage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/totalPurchase")
    public ResponseEntity<BigDecimal> apiPharmacydailystockdrilldownlevel2controllerTotalpurchase() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPurchase());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/navigateBackToLevel1")
    public ResponseEntity<Void> apiPharmacydailystockdrilldownlevel2controllerNavigatebacktolevel1() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        bean.navigateBackToLevel1();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/totalRetail")
    public ResponseEntity<BigDecimal> apiPharmacydailystockdrilldownlevel2controllerTotalretail() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRetail());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/totalServiceCharge")
    public ResponseEntity<Double> apiPharmacydailystockdrilldownlevel2controllerTotalservicecharge() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalServiceCharge());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/institution")
    public ResponseEntity<PharmacyDailyStockDrillDownLevel2ControllerInstitutionView> apiPharmacydailystockdrilldownlevel2controllerInstitution() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyDailyStockDrillDownLevel2ControllerInstitutionView(bean.getInstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyDailyStockDrillDownLevel2ControllerInstitutionView(String name) {}

    private static PharmacyDailyStockDrillDownLevel2ControllerInstitutionView toPharmacyDailyStockDrillDownLevel2ControllerInstitutionView(Institution source) {
        return source == null ? null : new PharmacyDailyStockDrillDownLevel2ControllerInstitutionView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/department")
    public ResponseEntity<PharmacyDailyStockDrillDownLevel2ControllerDepartmentView> apiPharmacydailystockdrilldownlevel2controllerDepartment() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyDailyStockDrillDownLevel2ControllerDepartmentView(bean.getDepartment()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyDailyStockDrillDownLevel2ControllerDepartmentView(String name) {}

    private static PharmacyDailyStockDrillDownLevel2ControllerDepartmentView toPharmacyDailyStockDrillDownLevel2ControllerDepartmentView(Department source) {
        return source == null ? null : new PharmacyDailyStockDrillDownLevel2ControllerDepartmentView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/site")
    public ResponseEntity<PharmacyDailyStockDrillDownLevel2ControllerSiteView> apiPharmacydailystockdrilldownlevel2controllerSite() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyDailyStockDrillDownLevel2ControllerSiteView(bean.getSite()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyDailyStockDrillDownLevel2ControllerSiteView(String name) {}

    private static PharmacyDailyStockDrillDownLevel2ControllerSiteView toPharmacyDailyStockDrillDownLevel2ControllerSiteView(Institution source) {
        return source == null ? null : new PharmacyDailyStockDrillDownLevel2ControllerSiteView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/fromDate")
    public ResponseEntity<Date> apiPharmacydailystockdrilldownlevel2controllerFromdate() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/totalCost")
    public ResponseEntity<BigDecimal> apiPharmacydailystockdrilldownlevel2controllerTotalcost() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCost());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/downloadExcel")
    public ResponseEntity<Void> apiPharmacydailystockdrilldownlevel2controllerDownloadexcel() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        bean.downloadExcel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/totalDiscount")
    public ResponseEntity<Double> apiPharmacydailystockdrilldownlevel2controllerTotaldiscount() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel2Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel2Controller/toDate")
    public ResponseEntity<Date> apiPharmacydailystockdrilldownlevel2controllerTodate() {
        PharmacyDailyStockDrillDownLevel2Controller bean = pharmacyDailyStockDrillDownLevel2ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
