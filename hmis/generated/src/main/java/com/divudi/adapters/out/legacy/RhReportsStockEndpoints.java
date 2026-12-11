package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.ReportsStock;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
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
public class RhReportsStockEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<ReportsStock> reportsStockProvider;
    private final ApplicationGates gates;

    public RhReportsStockEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<ReportsStock> reportsStockProvider, ApplicationGates gates) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.reportsStockProvider = reportsStockProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/purchaseValueAfterGrnReturnAndFreeQty")
    public ResponseEntity<Double> apiReportsstockPurchasevalueaftergrnreturnandfreeqty() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getPurchaseValueAfterGrnReturnAndFreeQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/billTypes")
    public ResponseEntity<BillType[]> apiReportsstockBilltypes() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToPharmacyReportDepartmentStockByItem")
    public ResponseEntity<Void> apiReportsstockNavigatetopharmacyreportdepartmentstockbyitem() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToPharmacyReportDepartmentStockByItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/purchaseValueAfterGrn")
    public ResponseEntity<Double> apiReportsstockPurchasevalueaftergrn() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getPurchaseValueAfterGrn());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/fromDate")
    public ResponseEntity<Date> apiReportsstockFromdate() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentNonEmptyProductStocks")
    public ResponseEntity<Void> apiReportsstockFilldepartmentnonemptyproductstocks(@RequestBody ReportsStockFillDepartmentNonEmptyProductStocksRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentNonEmptyProductStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDepartmentNonEmptyProductStocksRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToVmpStockReport")
    public ResponseEntity<Void> apiReportsstockNavigatetovmpstockreport() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToVmpStockReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToPharmacyReportDepartmentStockByItemOrderByVmp")
    public ResponseEntity<Void> apiReportsstockNavigatetopharmacyreportdepartmentstockbyitemorderbyvmp() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToPharmacyReportDepartmentStockByItemOrderByVmp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/totalDepartmentViceStockPurchaseValue")
    public ResponseEntity<Double> apiReportsstockTotaldepartmentvicestockpurchasevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDepartmentViceStockPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/stockDtos")
    public ResponseEntity<List<ReportsStockStockDtosView>> apiReportsstockStockdtos() {
        ReportsStock bean = reportsStockProvider.getObject();
        List<StockDTO> legacyItems = bean.getStockDtos();
        boolean g842 = gates.g842();
        boolean g843 = gates.g843();
        boolean g844 = gates.g844();
        boolean g845 = gates.g845();
        boolean g846 = gates.g846();
        boolean g847 = gates.g847();
        boolean g848 = gates.g848();
        boolean g849 = gates.g849();
        boolean g1450 = gates.g1450();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsStockStockDtosView(legacyItem, g842, g843, g844, g845, g846, g847, g848, g849, g1450)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsStockStockDtosView(@JsonInclude(JsonInclude.Include.NON_NULL) String batchNo, @JsonInclude(JsonInclude.Include.NON_NULL) String categoryName, @JsonInclude(JsonInclude.Include.NON_NULL) String code, @JsonInclude(JsonInclude.Include.NON_NULL) Double costRate, @JsonInclude(JsonInclude.Include.NON_NULL) String dateOfExpire, @JsonInclude(JsonInclude.Include.NON_NULL) DepartmentType departmentType, String dosageFormName, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double stockQty) {}

    private static ReportsStockStockDtosView toReportsStockStockDtosView(StockDTO source, boolean g842, boolean g843, boolean g844, boolean g845, boolean g846, boolean g847, boolean g848, boolean g849, boolean g1450) {
        return source == null ? null : new ReportsStockStockDtosView(g842 ? (source.getBatchNo()) : null, g843 ? (source.getCategoryName()) : null, g844 ? (source.getCode()) : null, g845 ? (source.getCostRate()) : null, g846 ? (source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire())) : null, g849 ? (source.getDepartmentType()) : null, source.getDosageFormName(), source.getItemName(), g847 ? (source.getPurchaseRate()) : null, g848 ? (source.getRetailRate()) : null, g1450 ? (source.getStockQty()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/saleValueAfterDisbursement")
    public ResponseEntity<Double> apiReportsstockSalevalueafterdisbursement() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getSaleValueAfterDisbursement());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/totalDepartmentViceStockRetailValue")
    public ResponseEntity<Double> apiReportsstockTotaldepartmentvicestockretailvalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDepartmentViceStockRetailValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentStocksError2")
    public ResponseEntity<Void> apiReportsstockFilldepartmentstockserror2(@RequestBody ReportsStockFillDepartmentStocksError2Request body) {
        ReportsStock bean = reportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueDate = LegacyCalendarDates.parsePattern(body.date(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueDate, null, null);
        bean.setDate(dateValueDate);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentStocksError2();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDepartmentStocksError2Request(String date, String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentViceStockDtos")
    public ResponseEntity<Void> apiReportsstockFilldepartmentvicestockdtos() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.fillDepartmentViceStockDtos();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/toDateE")
    public ResponseEntity<Date> apiReportsstockTodatee() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getToDateE());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/stockPurchaseValue")
    public ResponseEntity<Double> apiReportsstockStockpurchasevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getStockPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/reportKeyWord")
    public ResponseEntity<ReportsStockReportKeyWordView> apiReportsstockReportkeyword() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(toReportsStockReportKeyWordView(bean.getReportKeyWord()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsStockReportKeyWordView(String string) {}

    private static ReportsStockReportKeyWordView toReportsStockReportKeyWordView(ReportKeyWord source) {
        return source == null ? null : new ReportsStockReportKeyWordView(source.getString());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/zeroStockReportDepartment")
    public ResponseEntity<ReportsStockZeroStockReportDepartmentView> apiReportsstockZerostockreportdepartment() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(toReportsStockZeroStockReportDepartmentView(bean.getZeroStockReportDepartment()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsStockZeroStockReportDepartmentView(String name) {}

    private static ReportsStockZeroStockReportDepartmentView toReportsStockZeroStockReportDepartmentView(Department source) {
        return source == null ? null : new ReportsStockZeroStockReportDepartmentView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportsStock/fillAllStaffStockItems")
    public ResponseEntity<Void> apiReportsstockFillallstaffstockitems() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.fillAllStaffStockItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentZeroItemStocks")
    public ResponseEntity<Void> apiReportsstockFilldepartmentzeroitemstocks() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.fillDepartmentZeroItemStocks();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/fromDateE")
    public ResponseEntity<Date> apiReportsstockFromdatee() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getFromDateE());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/site")
    public ResponseEntity<ReportsStockSiteView> apiReportsstockSite() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(toReportsStockSiteView(bean.getSite()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsStockSiteView(String name) {}

    private static ReportsStockSiteView toReportsStockSiteView(Institution source) {
        return source == null ? null : new ReportsStockSiteView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentStocksMinus")
    public ResponseEntity<Void> apiReportsstockFilldepartmentstocksminus(@RequestBody ReportsStockFillDepartmentStocksMinusRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentStocksMinus();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDepartmentStocksMinusRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/selectedDepartmentTypes")
    public ResponseEntity<List<DepartmentType>> apiReportsstockSelecteddepartmenttypes() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedDepartmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/availableDepartmentTypes")
    public ResponseEntity<List<DepartmentType>> apiReportsstockAvailabledepartmenttypes() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getAvailableDepartmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/startingPurchaseValue")
    public ResponseEntity<Double> apiReportsstockStartingpurchasevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getStartingPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToPharmacyStockOverviewReport")
    public ResponseEntity<Void> apiReportsstockNavigatetopharmacystockoverviewreport() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToPharmacyStockOverviewReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/totalGrnFreeQtyRetailValue")
    public ResponseEntity<Double> apiReportsstockTotalgrnfreeqtyretailvalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getTotalGrnFreeQtyRetailValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentStocksForDownload")
    public ResponseEntity<Void> apiReportsstockFilldepartmentstocksfordownload(@RequestBody ReportsStockFillDepartmentStocksForDownloadRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentStocksForDownload();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDepartmentStocksForDownloadRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/saleValueAfterGrn")
    public ResponseEntity<Double> apiReportsstockSalevalueaftergrn() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getSaleValueAfterGrn());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/totalPurchaseValue")
    public ResponseEntity<Double> apiReportsstockTotalpurchasevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/stockSaleValue")
    public ResponseEntity<Double> apiReportsstockStocksalevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getStockSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToStockReportByBatch")
    public ResponseEntity<Void> apiReportsstockNavigatetostockreportbybatch() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToStockReportByBatch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToPharmacyReportDepartmentStockByZeroItem")
    public ResponseEntity<Void> apiReportsstockNavigatetopharmacyreportdepartmentstockbyzeroitem() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToPharmacyReportDepartmentStockByZeroItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/date")
    public ResponseEntity<Date> apiReportsstockDate() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentNonEmptyItemStocks")
    public ResponseEntity<Void> apiReportsstockFilldepartmentnonemptyitemstocks(@RequestBody ReportsStockFillDepartmentNonEmptyItemStocksRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentNonEmptyItemStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDepartmentNonEmptyItemStocksRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/totalGrnFreeQtyPurchaseValue")
    public ResponseEntity<Double> apiReportsstockTotalgrnfreeqtypurchasevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getTotalGrnFreeQtyPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/totalQty")
    public ResponseEntity<Double> apiReportsstockTotalqty() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getTotalQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentStockByItemOrderByVmp")
    public ResponseEntity<Void> apiReportsstockFilldepartmentstockbyitemorderbyvmp(@RequestBody ReportsStockFillDepartmentStockByItemOrderByVmpRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentStockByItemOrderByVmp();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDepartmentStockByItemOrderByVmpRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/selectedDepartmentTypesPrintDisplay")
    public ResponseEntity<String> apiReportsstockSelecteddepartmenttypesprintdisplay() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedDepartmentTypesPrintDisplay());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/prepareForPrint")
    public ResponseEntity<Void> apiReportsstockPrepareforprint(@RequestBody ReportsStockPrepareForPrintRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.prepareForPrint();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockPrepareForPrintRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/stockCostValue")
    public ResponseEntity<Double> apiReportsstockStockcostvalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getStockCostValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToStockReportByBatchDto")
    public ResponseEntity<Void> apiReportsstockNavigatetostockreportbybatchdto() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToStockReportByBatchDto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDepartmentStocks")
    public ResponseEntity<Void> apiReportsstockFilldepartmentstocks(@RequestBody ReportsStockFillDepartmentStocksRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDepartmentStocksRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToShortExpiryByAmpPeriod")
    public ResponseEntity<Void> apiReportsstockNavigatetoshortexpirybyampperiod() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToShortExpiryByAmpPeriod();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillDistributorStocks")
    public ResponseEntity<Void> apiReportsstockFilldistributorstocks(@RequestBody ReportsStockFillDistributorStocksRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDistributorStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDistributorStocksRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/prepareForView")
    public ResponseEntity<Void> apiReportsstockPrepareforview(@RequestBody ReportsStockPrepareForViewRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.prepareForView();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockPrepareForViewRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/toDate")
    public ResponseEntity<Date> apiReportsstockTodate() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/saleValueAfterSale")
    public ResponseEntity<Double> apiReportsstockSalevalueaftersale() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getSaleValueAfterSale());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillAllDistributorStocks")
    public ResponseEntity<Void> apiReportsstockFillalldistributorstocks(@RequestBody ReportsStockFillAllDistributorStocksRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillAllDistributorStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillAllDistributorStocksRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/totalDepartmentViceStockQuantity")
    public ResponseEntity<Double> apiReportsstockTotaldepartmentvicestockquantity() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDepartmentViceStockQuantity());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/purchaseValueAfterSale")
    public ResponseEntity<Double> apiReportsstockPurchasevalueaftersale() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getPurchaseValueAfterSale());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/finalTotalSaleValue")
    public ResponseEntity<Double> apiReportsstockFinaltotalsalevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getFinalTotalSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/startingSaleValue")
    public ResponseEntity<Double> apiReportsstockStartingsalevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getStartingSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/reportKeyWordFilterTypeLabel")
    public ResponseEntity<String> apiReportsstockReportkeywordfiltertypelabel() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getReportKeyWordFilterTypeLabel());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/totalDepartmentViceStockCostValue")
    public ResponseEntity<Double> apiReportsstockTotaldepartmentvicestockcostvalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDepartmentViceStockCostValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToDepartmentViceStockReport")
    public ResponseEntity<Void> apiReportsstockNavigatetodepartmentvicestockreport() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToDepartmentViceStockReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/includeZeroStock")
    public ResponseEntity<Boolean> apiReportsstockIncludezerostock() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeZeroStock());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToStockReportByBatchForExport")
    public ResponseEntity<Void> apiReportsstockNavigatetostockreportbybatchforexport() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToStockReportByBatchForExport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/purchaseValueAfterDisbursement")
    public ResponseEntity<Double> apiReportsstockPurchasevalueafterdisbursement() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getPurchaseValueAfterDisbursement());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/saleValueAfterGrnReturnAndFreeQty")
    public ResponseEntity<Double> apiReportsstockSalevalueaftergrnreturnandfreeqty() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getSaleValueAfterGrnReturnAndFreeQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/fillCategoryStocksByCatagory")
    public ResponseEntity<Void> apiReportsstockFillcategorystocksbycatagory(@RequestBody ReportsStockFillCategoryStocksByCatagoryRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillCategoryStocksByCatagory();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillCategoryStocksByCatagoryRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsStock/navigateToPharmacyReportDepartmentStockByItemDTO")
    public ResponseEntity<Void> apiReportsstockNavigatetopharmacyreportdepartmentstockbyitemdto() {
        ReportsStock bean = reportsStockProvider.getObject();
        bean.navigateToPharmacyReportDepartmentStockByItemDTO();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportsStock/fillDepartmentNonEmptyStocksByVmp")
    public ResponseEntity<Void> apiReportsstockFilldepartmentnonemptystocksbyvmp(@RequestBody ReportsStockFillDepartmentNonEmptyStocksByVmpRequest body) {
        ReportsStock bean = reportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentNonEmptyStocksByVmp();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsStockFillDepartmentNonEmptyStocksByVmpRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsStock/finalTotalPurchaseValue")
    public ResponseEntity<Double> apiReportsstockFinaltotalpurchasevalue() {
        ReportsStock bean = reportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getFinalTotalPurchaseValue());
    }
}
