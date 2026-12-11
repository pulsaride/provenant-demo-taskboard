package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.CommonReport;
import com.divudi.domain.core.data.BillType;
import com.divudi.domain.core.data.table.String1Value1;
import com.divudi.core.entity.Bill;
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
public class RhCommonReportEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<CommonReport> commonReportProvider;

    public RhCommonReportEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<CommonReport> commonReportProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.commonReportProvider = commonReportProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyReportSaleByDateDetail")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsalebydatedetail() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSaleByDateDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCreditBilledBills")
    public ResponseEntity<List<CommonReportPharmacyCreditBilledBillsView>> apiCommonreportPharmacycreditbilledbills() {
        CommonReport bean = commonReportProvider.getObject();
        List<Bill> legacyItems = bean.getPharmacyCreditBilledBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportPharmacyCreditBilledBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportPharmacyCreditBilledBillsView(String createdAt, String deptId, double netTotal) {}

    private static CommonReportPharmacyCreditBilledBillsView toCommonReportPharmacyCreditBilledBillsView(Bill source) {
        return source == null ? null : new CommonReportPharmacyCreditBilledBillsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToReportCashierSummeryByDepartmentwise")
    public ResponseEntity<Void> apiCommonreportNavigatetoreportcashiersummerybydepartmentwise() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToReportCashierSummeryByDepartmentwise();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/invoceNo")
    public ResponseEntity<String> apiCommonreportInvoceno() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getInvoceNo());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToReportCashierSummaryByUser")
    public ResponseEntity<Void> apiCommonreportNavigatetoreportcashiersummarybyuser() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToReportCashierSummaryByUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/grnTotal")
    public ResponseEntity<List<CommonReportGrnTotalView>> apiCommonreportGrntotal() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getGrnTotal();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportGrnTotalView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportGrnTotalView(String string, @JsonInclude(JsonInclude.Include.NON_NULL) Double value, @JsonInclude(JsonInclude.Include.NON_NULL) Double value2) {}

    private static CommonReportGrnTotalView toCommonReportGrnTotalView(String1Value1 source) {
        return source == null ? null : new CommonReportGrnTotalView(source.getString(), null, null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billType")
    public ResponseEntity<BillType> apiCommonreportBilltype() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/fillInstitutionReferralBills")
    public ResponseEntity<Void> apiCommonreportFillinstitutionreferralbills(@RequestBody CommonReportFillInstitutionReferralBillsRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillInstitutionReferralBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportFillInstitutionReferralBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/createGRNBillItemForStore")
    public ResponseEntity<Void> apiCommonreportCreategrnbillitemforstore(@RequestBody CommonReportCreateGRNBillItemForStoreRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createGRNBillItemForStore();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportCreateGRNBillItemForStoreRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/totalFee")
    public ResponseEntity<Double> apiCommonreportTotalfee() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getTotalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCreditReturnbill")
    public ResponseEntity<List<CommonReportPharmacyCreditReturnbillView>> apiCommonreportPharmacycreditreturnbill() {
        CommonReport bean = commonReportProvider.getObject();
        List<Bill> legacyItems = bean.getPharmacyCreditReturnbill();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportPharmacyCreditReturnbillView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportPharmacyCreditReturnbillView(String createdAt, String deptId, double netTotal) {}

    private static CommonReportPharmacyCreditReturnbillView toCommonReportPharmacyCreditReturnbillView(Bill source) {
        return source == null ? null : new CommonReportPharmacyCreditReturnbillView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/fillInpatientReferralBillSummary")
    public ResponseEntity<Void> apiCommonreportFillinpatientreferralbillsummary(@RequestBody CommonReportFillInpatientReferralBillSummaryRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillInpatientReferralBillSummary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportFillInpatientReferralBillSummaryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentMethod")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsalebydatedetailbypaymentmethod() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSaleByDateDetailByPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCreditCancelBillTotals")
    public ResponseEntity<Double> apiCommonreportPharmacycreditcancelbilltotals() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyCreditCancelBillTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/purchaseTotal")
    public ResponseEntity<List<CommonReportPurchaseTotalView>> apiCommonreportPurchasetotal() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getPurchaseTotal();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportPurchaseTotalView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportPurchaseTotalView(String string, double value, double value2) {}

    private static CommonReportPurchaseTotalView toCommonReportPurchaseTotalView(String1Value1 source) {
        return source == null ? null : new CommonReportPurchaseTotalView(source.getString(), source.getValue(), source.getValue2());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/recreteModal2")
    public ResponseEntity<Void> apiCommonreportRecretemodal2() {
        CommonReport bean = commonReportProvider.getObject();
        bean.recreteModal2();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/onlyStaffFee")
    public ResponseEntity<Boolean> apiCommonreportOnlystafffee() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.isOnlyStaffFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotalRefundHos")
    public ResponseEntity<Double> apiCommonreportBilltotalrefundhos() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalRefundHos());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyTransferReportSummary")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacytransferreportsummary() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyTransferReportSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotalRefund")
    public ResponseEntity<Double> apiCommonreportBilltotalrefund() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalRefund());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCashCancelBills")
    public ResponseEntity<List<CommonReportPharmacyCashCancelBillsView>> apiCommonreportPharmacycashcancelbills() {
        CommonReport bean = commonReportProvider.getObject();
        List<Bill> legacyItems = bean.getPharmacyCashCancelBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportPharmacyCashCancelBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportPharmacyCashCancelBillsView(String createdAt, String deptId, double netTotal) {}

    private static CommonReportPharmacyCashCancelBillsView toCommonReportPharmacyCashCancelBillsView(Bill source) {
        return source == null ? null : new CommonReportPharmacyCashCancelBillsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/toReciptNo")
    public ResponseEntity<String> apiCommonreportToreciptno() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getToReciptNo());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotalStaff")
    public ResponseEntity<Double> apiCommonreportBilltotalstaff() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalStaff());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyUnitIssueBilledBillTotals")
    public ResponseEntity<Double> apiCommonreportPharmacyunitissuebilledbilltotals() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyUnitIssueBilledBillTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotalRefundStaff")
    public ResponseEntity<Double> apiCommonreportBilltotalrefundstaff() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalRefundStaff());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/fromReciptNo")
    public ResponseEntity<String> apiCommonreportFromreciptno() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getFromReciptNo());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/recreteModal")
    public ResponseEntity<Void> apiCommonreportRecretemodal() {
        CommonReport bean = commonReportProvider.getObject();
        bean.recreteModal();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCashBilledBillTotals")
    public ResponseEntity<Double> apiCommonreportPharmacycashbilledbilltotals() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyCashBilledBillTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/totalVat")
    public ResponseEntity<Double> apiCommonreportTotalvat() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getTotalVat());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCashBilledBills")
    public ResponseEntity<List<CommonReportPharmacyCashBilledBillsView>> apiCommonreportPharmacycashbilledbills() {
        CommonReport bean = commonReportProvider.getObject();
        List<Bill> legacyItems = bean.getPharmacyCashBilledBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportPharmacyCashBilledBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportPharmacyCashBilledBillsView(String createdAt, String deptId, double netTotal) {}

    private static CommonReportPharmacyCashBilledBillsView toCommonReportPharmacyCashBilledBillsView(Bill source) {
        return source == null ? null : new CommonReportPharmacyCashBilledBillsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/creditSlipSumAfter")
    public ResponseEntity<List<CommonReportCreditSlipSumAfterView>> apiCommonreportCreditslipsumafter() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getCreditSlipSumAfter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportCreditSlipSumAfterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportCreditSlipSumAfterView(String string, double value) {}

    private static CommonReportCreditSlipSumAfterView toCommonReportCreditSlipSumAfterView(String1Value1 source) {
        return source == null ? null : new CommonReportCreditSlipSumAfterView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToReportCashierSummaryAll")
    public ResponseEntity<Void> apiCommonreportNavigatetoreportcashiersummaryall() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToReportCashierSummaryAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/onlyHosFee")
    public ResponseEntity<Boolean> apiCommonreportOnlyhosfee() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.isOnlyHosFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/createTableByBillType")
    public ResponseEntity<Void> apiCommonreportCreatetablebybilltype(@RequestBody CommonReportCreateTableByBillTypeRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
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
        {
            var allowedOptions = enumControllerBean.getCashFlowBillTypes();
            if (body.billType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.billType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setBillType(body.billType());
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createTableByBillType();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportCreateTableByBillTypeRequest(BillType billType, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/fillOpdReferralBillSummary")
    public ResponseEntity<Void> apiCommonreportFillopdreferralbillsummary(@RequestBody CommonReportFillOpdReferralBillSummaryRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillOpdReferralBillSummary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportFillOpdReferralBillSummaryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCashReturnbillTotals")
    public ResponseEntity<Double> apiCommonreportPharmacycashreturnbilltotals() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyCashReturnbillTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotalCancelHos")
    public ResponseEntity<Double> apiCommonreportBilltotalcancelhos() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalCancelHos());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentScheme")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsalebydatedetailbypaymentscheme() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSaleByDateDetailByPaymentScheme();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotal")
    public ResponseEntity<Double> apiCommonreportBilltotal() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToReportCashierDetailedByUser")
    public ResponseEntity<Void> apiCommonreportNavigatetoreportcashierdetailedbyuser() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToReportCashierDetailedByUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/cashChequeSumAfter")
    public ResponseEntity<List<CommonReportCashChequeSumAfterView>> apiCommonreportCashchequesumafter() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getCashChequeSumAfter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportCashChequeSumAfterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportCashChequeSumAfterView(String string, double value) {}

    private static CommonReportCashChequeSumAfterView toCommonReportCashChequeSumAfterView(String1Value1 source) {
        return source == null ? null : new CommonReportCashChequeSumAfterView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotalCancel")
    public ResponseEntity<Double> apiCommonreportBilltotalcancel() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalCancel());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/dataTableData")
    public ResponseEntity<List<CommonReportDataTableDataView>> apiCommonreportDatatabledata() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getDataTableData();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportDataTableDataView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportDataTableDataView(String string, double value) {}

    private static CommonReportDataTableDataView toCommonReportDataTableDataView(String1Value1 source) {
        return source == null ? null : new CommonReportDataTableDataView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/commonReport/navigateToPharmacyReportSaleByDateSummary")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsalebydatesummary() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSaleByDateSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToReportCashierDetailedByDepartment")
    public ResponseEntity<Void> apiCommonreportNavigatetoreportcashierdetailedbydepartment() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToReportCashierDetailedByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/toDate")
    public ResponseEntity<Date> apiCommonreportTodate() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacySaleSummery")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacysalesummery() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacySaleSummery();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCreditCancelBills")
    public ResponseEntity<List<CommonReportPharmacyCreditCancelBillsView>> apiCommonreportPharmacycreditcancelbills() {
        CommonReport bean = commonReportProvider.getObject();
        List<Bill> legacyItems = bean.getPharmacyCreditCancelBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportPharmacyCreditCancelBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportPharmacyCreditCancelBillsView(String createdAt, String deptId, double netTotal) {}

    private static CommonReportPharmacyCreditCancelBillsView toCommonReportPharmacyCreditCancelBillsView(Bill source) {
        return source == null ? null : new CommonReportPharmacyCreditCancelBillsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/commonReport/blankBills")
    public ResponseEntity<List<CommonReportBlankBillsView>> apiCommonreportBlankbills() {
        CommonReport bean = commonReportProvider.getObject();
        List<Bill> legacyItems = bean.getBlankBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportBlankBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportBlankBillsView() {}

    private static CommonReportBlankBillsView toCommonReportBlankBillsView(Bill source) {
        return source == null ? null : new CommonReportBlankBillsView();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyReportSaleByDateSummaryPaymentMethod")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsalebydatesummarypaymentmethod() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSaleByDateSummaryPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/createCollectingCenterSummeryTable")
    public ResponseEntity<Void> apiCommonreportCreatecollectingcentersummerytable(@RequestBody CommonReportCreateCollectingCenterSummeryTableRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createCollectingCenterSummeryTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportCreateCollectingCenterSummeryTableRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/commonReport/navigateToViewGrnBillFromGRNBillItemReport")
    public ResponseEntity<Void> apiCommonreportNavigatetoviewgrnbillfromgrnbillitemreport(@RequestParam(name = "billId", required = true) Long billId) {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToViewGrnBillFromGRNBillItemReport(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/makeNull")
    public ResponseEntity<Void> apiCommonreportMakenull() {
        CommonReport bean = commonReportProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/total")
    public ResponseEntity<Double> apiCommonreportTotal() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/commonReport/navigateToViewPOBillFromGRNBillItemReport")
    public ResponseEntity<Void> apiCommonreportNavigatetoviewpobillfromgrnbillitemreport(@RequestParam(name = "billId", required = true) Long billId) {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToViewPOBillFromGRNBillItemReport(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/totalCC")
    public ResponseEntity<Double> apiCommonreportTotalcc() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/GRNPaymentTotal")
    public ResponseEntity<List<CommonReportGRNPaymentTotalView>> apiCommonreportGrnpaymenttotal() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getGRNPaymentTotal();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportGRNPaymentTotalView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportGRNPaymentTotalView(String string, double value) {}

    private static CommonReportGRNPaymentTotalView toCommonReportGRNPaymentTotalView(String1Value1 source) {
        return source == null ? null : new CommonReportGRNPaymentTotalView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToCashierDetailedReport")
    public ResponseEntity<Void> apiCommonreportNavigatetocashierdetailedreport() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToCashierDetailedReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCashCancelBillTotals")
    public ResponseEntity<Double> apiCommonreportPharmacycashcancelbilltotals() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyCashCancelBillTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/dataTableDataByType2")
    public ResponseEntity<List<CommonReportDataTableDataByType2View>> apiCommonreportDatatabledatabytype2() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getDataTableDataByType2();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportDataTableDataByType2View(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportDataTableDataByType2View(String string, double value) {}

    private static CommonReportDataTableDataByType2View toCommonReportDataTableDataByType2View(String1Value1 source) {
        return source == null ? null : new CommonReportDataTableDataByType2View(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/creditSlipSum")
    public ResponseEntity<List<CommonReportCreditSlipSumView>> apiCommonreportCreditslipsum() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getCreditSlipSum();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportCreditSlipSumView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportCreditSlipSumView(String string, double value) {}

    private static CommonReportCreditSlipSumView toCommonReportCreditSlipSumView(String1Value1 source) {
        return source == null ? null : new CommonReportCreditSlipSumView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/cashChequeCreditSummery")
    public ResponseEntity<List<CommonReportCashChequeCreditSummeryView>> apiCommonreportCashchequecreditsummery() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getCashChequeCreditSummery();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportCashChequeCreditSummeryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportCashChequeCreditSummeryView(String string, double value) {}

    private static CommonReportCashChequeCreditSummeryView toCommonReportCashChequeCreditSummeryView(String1Value1 source) {
        return source == null ? null : new CommonReportCashChequeCreditSummeryView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyBhtIssueBilledBillTotals")
    public ResponseEntity<Double> apiCommonreportPharmacybhtissuebilledbilltotals() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyBhtIssueBilledBillTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/fromDate")
    public ResponseEntity<Date> apiCommonreportFromdate() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateBackToGRNSummary")
    public ResponseEntity<Void> apiCommonreportNavigatebacktogrnsummary() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateBackToGRNSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacySaleSummeryByDate")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacysalesummerybydate() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacySaleSummeryByDate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentScheme1")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsalebydatedetailbypaymentscheme1() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSaleByDateDetailByPaymentScheme1();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyReportSaleByBillItems")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsalebybillitems() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSaleByBillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsalebydatesummarypaymentmethodbybill() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotalHos")
    public ResponseEntity<Double> apiCommonreportBilltotalhos() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalHos());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/grnTotalExpenses")
    public ResponseEntity<List<CommonReportGrnTotalExpensesView>> apiCommonreportGrntotalexpenses() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getGrnTotalExpenses();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportGrnTotalExpensesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportGrnTotalExpensesView(String string, double value) {}

    private static CommonReportGrnTotalExpensesView toCommonReportGrnTotalExpensesView(String1Value1 source) {
        return source == null ? null : new CommonReportGrnTotalExpensesView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/fillBillTypeBills")
    public ResponseEntity<?> apiCommonreportFillbilltypebills(@RequestBody CommonReportFillBillTypeBillsRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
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
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.billType() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setBillType(body.billType());
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillBillTypeBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportFillBillTypeBillsRequest(BillType billType, String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {}
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToReportCashierSummaryAllTotalOnly")
    public ResponseEntity<Void> apiCommonreportNavigatetoreportcashiersummaryalltotalonly() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToReportCashierSummaryAllTotalOnly();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/fillChannellingReferralBillSummary")
    public ResponseEntity<Void> apiCommonreportFillchannellingreferralbillsummary(@RequestBody CommonReportFillChannellingReferralBillSummaryRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillChannellingReferralBillSummary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportFillChannellingReferralBillSummaryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyReportSummary")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacyreportsummary() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyReportSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToReportCashierDetailedByUser1")
    public ResponseEntity<Void> apiCommonreportNavigatetoreportcashierdetailedbyuser1() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToReportCashierDetailedByUser1();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/billTotalCancelStaff")
    public ResponseEntity<Double> apiCommonreportBilltotalcancelstaff() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getBillTotalCancelStaff());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToPharmacyPurchaseOrderReportDetail")
    public ResponseEntity<Void> apiCommonreportNavigatetopharmacypurchaseorderreportdetail() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToPharmacyPurchaseOrderReportDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/departmentId")
    public ResponseEntity<String> apiCommonreportDepartmentid() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getDepartmentId());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCreditReturnbillTotals")
    public ResponseEntity<Double> apiCommonreportPharmacycreditreturnbilltotals() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyCreditReturnbillTotals());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCashReturnbill")
    public ResponseEntity<List<CommonReportPharmacyCashReturnbillView>> apiCommonreportPharmacycashreturnbill() {
        CommonReport bean = commonReportProvider.getObject();
        List<Bill> legacyItems = bean.getPharmacyCashReturnbill();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportPharmacyCashReturnbillView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportPharmacyCashReturnbillView(String createdAt, String deptId, double netTotal) {}

    private static CommonReportPharmacyCashReturnbillView toCommonReportPharmacyCashReturnbillView(Bill source) {
        return source == null ? null : new CommonReportPharmacyCashReturnbillView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/navigateToReportCashierSummeryByUser")
    public ResponseEntity<Void> apiCommonreportNavigatetoreportcashiersummerybyuser() {
        CommonReport bean = commonReportProvider.getObject();
        bean.navigateToReportCashierSummeryByUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport/fillDoctorReferralBills")
    public ResponseEntity<Void> apiCommonreportFilldoctorreferralbills(@RequestBody CommonReportFillDoctorReferralBillsRequest body) {
        CommonReport bean = commonReportProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillDoctorReferralBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReportFillDoctorReferralBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/cashChequeSum")
    public ResponseEntity<List<CommonReportCashChequeSumView>> apiCommonreportCashchequesum() {
        CommonReport bean = commonReportProvider.getObject();
        List<String1Value1> legacyItems = bean.getCashChequeSum();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCommonReportCashChequeSumView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CommonReportCashChequeSumView(String string, double value) {}

    private static CommonReportCashChequeSumView toCommonReportCashChequeSumView(String1Value1 source) {
        return source == null ? null : new CommonReportCashChequeSumView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/totalHos")
    public ResponseEntity<Double> apiCommonreportTotalhos() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getTotalHos());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport/pharmacyCreditBilledBillTotals")
    public ResponseEntity<Double> apiCommonreportPharmacycreditbilledbilltotals() {
        CommonReport bean = commonReportProvider.getObject();
        return ResponseEntity.ok(bean.getPharmacyCreditBilledBillTotals());
    }
}
