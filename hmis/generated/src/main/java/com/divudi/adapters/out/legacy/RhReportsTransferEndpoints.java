package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.ReportsTransfer;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.PharmacyItemPurchaseDTO;
import com.divudi.core.data.dto.PharmacyTransferIssueBillItemDTO;
import com.divudi.core.data.dto.PharmacyTransferReceiveBillItemDTO;
import com.divudi.adapters.out.legacy.core.data.table.String1Value3;
import com.divudi.domain.core.data.table.String2Value4Transfer;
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
public class RhReportsTransferEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;
    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<ReportsTransfer> reportsTransferProvider;
    private final ApplicationGates gates;

    public RhReportsTransferEndpoints(ObjectProvider<CategoryController> categoryControllerProvider, ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<ReportsTransfer> reportsTransferProvider, ApplicationGates gates) {
        this.categoryControllerProvider = categoryControllerProvider;
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.reportsTransferProvider = reportsTransferProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/purchaseValue")
    public ResponseEntity<Double> apiReportstransferPurchasevalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/netTotalCostValues")
    public ResponseEntity<Double> apiReportstransferNettotalcostvalues() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotalCostValues());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportsTransfer/navigateToPharmacyTransferReports")
    public ResponseEntity<Void> apiReportstransferNavigatetopharmacytransferreports() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        bean.navigateToPharmacyTransferReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/transferReceiveBillItemDtos")
    public ResponseEntity<List<ReportsTransferTransferReceiveBillItemDtosView>> apiReportstransferTransferreceivebillitemdtos() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        List<PharmacyTransferReceiveBillItemDTO> legacyItems = bean.getTransferReceiveBillItemDtos();
        boolean g561 = gates.g561();
        boolean g562 = gates.g562();
        boolean g566 = gates.g566();
        boolean g567 = gates.g567();
        boolean g572 = gates.g572();
        boolean g573 = gates.g573();
        boolean g575 = gates.g575();
        boolean g578 = gates.g578();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsTransferTransferReceiveBillItemDtosView(legacyItem, g561, g562, g566, g567, g572, g573, g575, g578)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsTransferTransferReceiveBillItemDtosView(Long billId, @JsonInclude(JsonInclude.Include.NON_NULL) Double costRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double costValue, String createdAt, String deptId, String itemCode, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseValue, Double qty, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double signedCostValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double signedPurchaseValue, Double signedQty, @JsonInclude(JsonInclude.Include.NON_NULL) Double signedRetailValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double signedTransferValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double transferRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double transferValue) {}

    private static ReportsTransferTransferReceiveBillItemDtosView toReportsTransferTransferReceiveBillItemDtosView(PharmacyTransferReceiveBillItemDTO source, boolean g561, boolean g562, boolean g566, boolean g567, boolean g572, boolean g573, boolean g575, boolean g578) {
        return source == null ? null : new ReportsTransferTransferReceiveBillItemDtosView(source.getBillId(), g561 ? (source.getCostRate()) : null, g562 ? (source.getCostValue()) : null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getItemCode(), source.getItemName(), g566 ? (source.getPurchaseRate()) : null, g567 ? (source.getPurchaseValue()) : null, source.getQty(), g572 ? (source.getRetailRate()) : null, g573 ? (source.getRetailValue()) : null, g562 ? (source.getSignedCostValue()) : null, g567 ? (source.getSignedPurchaseValue()) : null, source.getSignedQty(), g573 ? (source.getSignedRetailValue()) : null, g578 ? (source.getSignedTransferValue()) : null, g575 ? (source.getTransferRate()) : null, g578 ? (source.getTransferValue()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/navigateToTransferIssueByBillItem")
    public ResponseEntity<Void> apiReportstransferNavigatetotransferissuebybillitem() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        bean.navigateToTransferIssueByBillItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/netTotalSaleValues")
    public ResponseEntity<Double> apiReportstransferNettotalsalevalues() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotalSaleValues());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/billTypes")
    public ResponseEntity<BillType[]> apiReportstransferBilltypes() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/navigateBackFromBillPreview")
    public ResponseEntity<Void> apiReportstransferNavigatebackfrombillpreview() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        bean.navigateBackFromBillPreview();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/saleValue")
    public ResponseEntity<Double> apiReportstransferSalevalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/stockSaleValue")
    public ResponseEntity<Double> apiReportstransferStocksalevalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getStockSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/fillItemCountsBhtStore")
    public ResponseEntity<Void> apiReportstransferFillitemcountsbhtstore(@RequestBody ReportsTransferFillItemCountsBhtStoreRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.fillItemCountsBhtStore();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferFillItemCountsBhtStoreRequest(String fromDate, String fromDepartment, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/discountsValue")
    public ResponseEntity<Double> apiReportstransferDiscountsvalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountsValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/netTotalPurchaseValues")
    public ResponseEntity<Double> apiReportstransferNettotalpurchasevalues() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotalPurchaseValues());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/listz")
    public ResponseEntity<List<ReportsTransferListzView>> apiReportstransferListz() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        List<String1Value3> legacyItems = bean.getListz();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsTransferListzView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsTransferListzView(String string, Double value1, Double value2, Double value3) {}

    private static ReportsTransferListzView toReportsTransferListzView(String1Value3 source) {
        return source == null ? null : new ReportsTransferListzView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/disposalIssueBillDtos")
    public ResponseEntity<List<ReportsTransferDisposalIssueBillDtosView>> apiReportstransferDisposalissuebilldtos() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        List<PharmacyItemPurchaseDTO> legacyItems = bean.getDisposalIssueBillDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsTransferDisposalIssueBillDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsTransferDisposalIssueBillDtosView(String billCreatedAt, String billDeptId, Double billNetTotal, Double billTotal) {}

    private static ReportsTransferDisposalIssueBillDtosView toReportsTransferDisposalIssueBillDtosView(PharmacyItemPurchaseDTO source) {
        return source == null ? null : new ReportsTransferDisposalIssueBillDtosView(source.getBillCreatedAt() == null ? "" : String.valueOf(source.getBillCreatedAt()), source.getBillDeptId(), source.getBillNetTotal(), source.getBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/navigateToTransferReceiveByBillItem")
    public ResponseEntity<Void> apiReportstransferNavigatetotransferreceivebybillitem() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        bean.navigateToTransferReceiveByBillItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/disposalIssueBillItemDtos")
    public ResponseEntity<List<ReportsTransferDisposalIssueBillItemDtosView>> apiReportstransferDisposalissuebillitemdtos() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        List<PharmacyItemPurchaseDTO> legacyItems = bean.getDisposalIssueBillItemDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsTransferDisposalIssueBillItemDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsTransferDisposalIssueBillItemDtosView(String batchNo, Double billNetTotal, Double billTotal, String itemName, Double marginValue, Double purchaseRate, Double qty, Double retailRate) {}

    private static ReportsTransferDisposalIssueBillItemDtosView toReportsTransferDisposalIssueBillItemDtosView(PharmacyItemPurchaseDTO source) {
        return source == null ? null : new ReportsTransferDisposalIssueBillItemDtosView(source.getBatchNo(), source.getBillNetTotal(), source.getBillTotal(), source.getItemName(), source.getMarginValue(), source.getPurchaseRate(), source.getQty(), source.getRetailRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportsTransfer/navigateBackToTransferIssueByBill")
    public ResponseEntity<Void> apiReportstransferNavigatebacktotransferissuebybill() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        bean.navigateBackToTransferIssueByBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/navigateToTransferIssueByBillSummary")
    public ResponseEntity<Void> apiReportstransferNavigatetotransferissuebybillsummary() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        bean.navigateToTransferIssueByBillSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/totalsValue")
    public ResponseEntity<Double> apiReportstransferTotalsvalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getTotalsValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/qoh")
    public ResponseEntity<Double> apiReportstransferQoh() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getQoh());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/fillDepartmentTransfersReceive")
    public ResponseEntity<Void> apiReportstransferFilldepartmenttransfersreceive(@RequestBody ReportsTransferFillDepartmentTransfersReceiveRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentTransfersReceive();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferFillDepartmentTransfersReceiveRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/fillTheaterTransfersReceiveWithBHTIssue")
    public ResponseEntity<Void> apiReportstransferFilltheatertransfersreceivewithbhtissue(@RequestBody ReportsTransferFillTheaterTransfersReceiveWithBHTIssueRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillTheaterTransfersReceiveWithBHTIssue();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferFillTheaterTransfersReceiveWithBHTIssueRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/totalIssueValue")
    public ResponseEntity<Double> apiReportstransferTotalissuevalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getTotalIssueValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/fillSlowMoving")
    public ResponseEntity<Void> apiReportstransferFillslowmoving(@RequestBody ReportsTransferFillSlowMovingRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillSlowMoving();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferFillSlowMovingRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/fillFastMoving")
    public ResponseEntity<Void> apiReportstransferFillfastmoving(@RequestBody ReportsTransferFillFastMovingRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillFastMoving();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferFillFastMovingRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/totalBHTIssueValue")
    public ResponseEntity<Double> apiReportstransferTotalbhtissuevalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssueValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/toDate")
    public ResponseEntity<Date> apiReportstransferTodate() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/createDepartmentIssue")
    public ResponseEntity<Void> apiReportstransferCreatedepartmentissue(@RequestBody ReportsTransferCreateDepartmentIssueRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.createDepartmentIssue();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferCreateDepartmentIssueRequest(String fromDate, String fromDepartment, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/dateBasis")
    public ResponseEntity<String> apiReportstransferDatebasis() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/netTotalValues")
    public ResponseEntity<Double> apiReportstransferNettotalvalues() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotalValues());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/retailValue")
    public ResponseEntity<Double> apiReportstransferRetailvalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getRetailValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/totalIssueQty")
    public ResponseEntity<Double> apiReportstransferTotalissueqty() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getTotalIssueQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/paymentMethod")
    public ResponseEntity<PaymentMethod> apiReportstransferPaymentmethod() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/fromDate")
    public ResponseEntity<Date> apiReportstransferFromdate() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/stockPurchaseValue")
    public ResponseEntity<Double> apiReportstransferStockpurchasevalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getStockPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/fillDepartmentUnitIssueByBill")
    public ResponseEntity<Void> apiReportstransferFilldepartmentunitissuebybill(@RequestBody ReportsTransferFillDepartmentUnitIssueByBillRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentUnitIssueByBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferFillDepartmentUnitIssueByBillRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/transferList")
    public ResponseEntity<List<ReportsTransferTransferListView>> apiReportstransferTransferlist() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        List<String2Value4Transfer> legacyItems = bean.getTransferList();
        boolean g559 = gates.g559();
        boolean g565 = gates.g565();
        boolean g570 = gates.g570();
        boolean g577 = gates.g577();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsTransferTransferListView(legacyItem, g559, g565, g570, g577)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsTransferTransferListView(@JsonInclude(JsonInclude.Include.NON_NULL) Double costValue, String fromDepartment, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailValue, String toDepartment, @JsonInclude(JsonInclude.Include.NON_NULL) Double transferValue) {}

    private static ReportsTransferTransferListView toReportsTransferTransferListView(String2Value4Transfer source, boolean g559, boolean g565, boolean g570, boolean g577) {
        return source == null ? null : new ReportsTransferTransferListView(g559 ? (source.getCostValue()) : null, source.getFromDepartment(), g565 ? (source.getPurchaseValue()) : null, g570 ? (source.getRetailValue()) : null, source.getToDepartment(), g577 ? (source.getTransferValue()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/marginValue")
    public ResponseEntity<Double> apiReportstransferMarginvalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getMarginValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/valueOfQOH")
    public ResponseEntity<Double> apiReportstransferValueofqoh() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getValueOfQOH());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/costValue")
    public ResponseEntity<Double> apiReportstransferCostvalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getCostValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/fillItemCountsStore")
    public ResponseEntity<Void> apiReportstransferFillitemcountsstore(@RequestBody ReportsTransferFillItemCountsStoreRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedCategory = CategoryEntityConverter.asObject(body.category(), categoryControllerBean);
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern3PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern3 = datePattern3PH0 == null ? null : datePattern3PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern3);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setCategory(convertedCategory);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillItemCountsStore();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferFillItemCountsStoreRequest(String category, String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/transferIssueBillItemDtos")
    public ResponseEntity<List<ReportsTransferTransferIssueBillItemDtosView>> apiReportstransferTransferissuebillitemdtos() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        List<PharmacyTransferIssueBillItemDTO> legacyItems = bean.getTransferIssueBillItemDtos();
        boolean g557 = gates.g557();
        boolean g558 = gates.g558();
        boolean g563 = gates.g563();
        boolean g564 = gates.g564();
        boolean g568 = gates.g568();
        boolean g569 = gates.g569();
        boolean g574 = gates.g574();
        boolean g576 = gates.g576();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportsTransferTransferIssueBillItemDtosView(legacyItem, g557, g558, g563, g564, g568, g569, g574, g576)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportsTransferTransferIssueBillItemDtosView(String billClassSimpleName, Long billId, @JsonInclude(JsonInclude.Include.NON_NULL) Double costRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double costValue, String createdAt, String deptId, String itemCode, String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseValue, Double qty, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double transferRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double transferValue) {}

    private static ReportsTransferTransferIssueBillItemDtosView toReportsTransferTransferIssueBillItemDtosView(PharmacyTransferIssueBillItemDTO source, boolean g557, boolean g558, boolean g563, boolean g564, boolean g568, boolean g569, boolean g574, boolean g576) {
        return source == null ? null : new ReportsTransferTransferIssueBillItemDtosView(source.getBillClassSimpleName(), source.getBillId(), g557 ? (source.getCostRate()) : null, g558 ? (source.getCostValue()) : null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getItemCode(), source.getItemName(), g563 ? (source.getPurchaseRate()) : null, g564 ? (source.getPurchaseValue()) : null, source.getQty(), g568 ? (source.getRetailRate()) : null, g569 ? (source.getRetailValue()) : null, g574 ? (source.getTransferRate()) : null, g576 ? (source.getTransferValue()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/totalBHTIssueQty")
    public ResponseEntity<Double> apiReportstransferTotalbhtissueqty() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBHTIssueQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/navigateToTransferReceiveByBill")
    public ResponseEntity<Void> apiReportstransferNavigatetotransferreceivebybill() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        bean.navigateToTransferReceiveByBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/navigateToTransferIssueByBill")
    public ResponseEntity<Void> apiReportstransferNavigatetotransferissuebybill() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        bean.navigateToTransferIssueByBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportsTransfer/fillDepartmentTransfersIssueByBillEntity")
    public ResponseEntity<Void> apiReportstransferFilldepartmenttransfersissuebybillentity(@RequestBody ReportsTransferFillDepartmentTransfersIssueByBillEntityRequest body) {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentTransfersIssueByBillEntity();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReportsTransferFillDepartmentTransfersIssueByBillEntityRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportsTransfer/transferValue")
    public ResponseEntity<Double> apiReportstransferTransfervalue() {
        ReportsTransfer bean = reportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getTransferValue());
    }
}
