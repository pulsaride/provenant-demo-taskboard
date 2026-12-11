package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.cashTransaction.Denomination;
import com.divudi.core.entity.cashTransaction.DenominationTransaction;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhFinancialTransactionControllerEndpoints {

    private final ObjectProvider<FinancialTransactionController> financialTransactionControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ApplicationGates gates;

    public RhFinancialTransactionControllerEndpoints(ObjectProvider<FinancialTransactionController> financialTransactionControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ApplicationGates gates) {
        this.financialTransactionControllerProvider = financialTransactionControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToNewExpenseBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetonewexpensebill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToNewExpenseBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToCreateNewInitialFundBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetocreatenewinitialfundbill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToCreateNewInitialFundBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/cashbookDates")
    public ResponseEntity<List<Date>> apiFinancialtransactioncontrollerCashbookdates() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashbookDates());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/financialTransactionController/shortageCancellationComment")
    public ResponseEntity<String> apiFinancialtransactioncontrollerShortagecancellationcomment() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getShortageCancellationComment());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToReceiveNewHandoverBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetoreceivenewhandoverbill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToReceiveNewHandoverBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/cancelFundTransferBill")
    public ResponseEntity<?> apiFinancialtransactioncontrollerCancelfundtransferbill(@RequestBody String body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body == null || body.isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setFundTransferCancellationReason(body);
        bean.cancelFundTransferBill();
        return ResponseEntity.noContent().build();
    }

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

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/navigateToListShiftEndSummaries")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetolistshiftendsummaries() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToListShiftEndSummaries();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/cashbookDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerCashbookdate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashbookDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToDayEndReport")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetodayendreport() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToDayEndReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToRecordShiftExcess")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetorecordshiftexcess() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToRecordShiftExcess();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToFundTransferRequestsForMe")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetofundtransferrequestsforme() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToFundTransferRequestsForMe();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/cashbookDepartments")
    public ResponseEntity<List<Map<String, String>>> apiFinancialtransactioncontrollerCashbookdepartments() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        var optionSource = bean.getCashbookDepartments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToHandoverCreationPrintDetails")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandovercreationprintdetails() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverCreationPrintDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/navigateToMyDrawer")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomydrawer() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyDrawer();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToMyFundTransferRequests")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomyfundtransferrequests() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyFundTransferRequests();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/processMyServiceDepartmentRevenueReportByPeriod")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerProcessmyservicedepartmentrevenuereportbyperiod(@RequestBody FinancialTransactionControllerProcessMyServiceDepartmentRevenueReportByPeriodRequest body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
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
        bean.processMyServiceDepartmentRevenueReportByPeriod();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FinancialTransactionControllerProcessMyServiceDepartmentRevenueReportByPeriodRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/addMissingBackwordReferancesForShiftStartBills")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerAddmissingbackwordreferancesforshiftstartbills() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.addMissingBackwordReferancesForShiftStartBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/addMissingBillTimeData")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerAddmissingbilltimedata() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.addMissingBillTimeData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToActiveShiftsReport")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetoactiveshiftsreport() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToActiveShiftsReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/loggedUserDrawer")
    public ResponseEntity<FinancialTransactionControllerLoggedUserDrawerView> apiFinancialtransactioncontrollerLoggeduserdrawer() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(toFinancialTransactionControllerLoggedUserDrawerView(bean.getLoggedUserDrawer(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record FinancialTransactionControllerLoggedUserDrawerView(@JsonInclude(JsonInclude.Include.NON_NULL) Double agentInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double cardInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double cashInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double chequeInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double creditInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double ewalletInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double iouInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double multiplePaymentMethodsInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double noneInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double onlineSettlementInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double patientDepositInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double patientPointsInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double slipInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double staffInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double staffWelfareInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalInHand, @JsonInclude(JsonInclude.Include.NON_NULL) Double voucherInHandValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double youOweMeInHandValue) {}

    private static FinancialTransactionControllerLoggedUserDrawerView toFinancialTransactionControllerLoggedUserDrawerView(Drawer source, ApplicationGates gates) {
        return source == null ? null : new FinancialTransactionControllerLoggedUserDrawerView(gates.g616() ? (source.getAgentInHandValue()) : null, gates.g617() ? (source.getCardInHandValue()) : null, gates.g618() ? (source.getCashInHandValue()) : null, gates.g620() ? (source.getChequeInHandValue()) : null, gates.g621() ? (source.getCreditInHandValue()) : null, gates.g622() ? (source.getEwalletInHandValue()) : null, gates.g623() ? (source.getIouInHandValue()) : null, gates.g624() ? (source.getMultiplePaymentMethodsInHandValue()) : null, gates.g625() ? (source.getNoneInHandValue()) : null, gates.g626() ? (source.getOnlineSettlementInHandValue()) : null, gates.g627() ? (source.getPatientDepositInHandValue()) : null, gates.g628() ? (source.getPatientPointsInHandValue()) : null, gates.g629() ? (source.getSlipInHandValue()) : null, gates.g630() ? (source.getStaffInHandValue()) : null, gates.g631() ? (source.getStaffWelfareInHandValue()) : null, gates.g184() ? (source.getTotalInHand()) : null, gates.g632() ? (source.getVoucherInHandValue()) : null, gates.g633() ? (source.getYouOweMeInHandValue()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/acceptHandoverBillAndWriteToCashbook")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerAccepthandoverbillandwritetocashbook() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.acceptHandoverBillAndWriteToCashbook();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToMyServiceDepartmentRevenueReportByPeriod")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomyservicedepartmentrevenuereportbyperiod() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyServiceDepartmentRevenueReportByPeriod();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/shortageSettledSoFar")
    public ResponseEntity<Double> apiFinancialtransactioncontrollerShortagesettledsofar() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getShortageSettledSoFar());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/navigateToCashierSummary")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetocashiersummary() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToFundDepositBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetofunddepositbill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToFundDepositBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateBackToMyFloatIns")
    public ResponseEntity<?> apiFinancialtransactioncontrollerNavigatebacktomyfloatins(@RequestBody String body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body == null || body.isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setFundTransferDeclineReason(body);
        bean.navigateBackToMyFloatIns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/fillAllActiveShifts")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerFillallactiveshifts() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.fillAllActiveShifts();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToHandoverCreationPrintSummary")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandovercreationprintsummary() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverCreationPrintSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/fillMyCompletedShifts")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerFillmycompletedshifts(@RequestBody FinancialTransactionControllerFillMyCompletedShiftsRequest body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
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
        bean.fillMyCompletedShifts();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FinancialTransactionControllerFillMyCompletedShiftsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToMyCashierSummary")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomycashiersummary() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToHandoverViewPrintSummary")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandoverviewprintsummary() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverViewPrintSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/handoverAcceptSelectTotalValue")
    public ResponseEntity<Double> apiFinancialtransactioncontrollerHandoveracceptselecttotalvalue() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHandoverAcceptSelectTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/fundTransferDenominationTotal")
    public ResponseEntity<Double> apiFinancialtransactioncontrollerFundtransferdenominationtotal() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFundTransferDenominationTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToHandoverCreateBillForCurrentShift")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandovercreatebillforcurrentshift() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverCreateBillForCurrentShift();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/processShiftEndReport")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerProcessshiftendreport() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.processShiftEndReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateBackToMyFloatOuts")
    public ResponseEntity<?> apiFinancialtransactioncontrollerNavigatebacktomyfloatouts(@RequestBody String body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body == null || body.isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setFundTransferCancellationReason(body);
        bean.navigateBackToMyFloatOuts();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/processShiftEndReportOpdItem")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerProcessshiftendreportopditem() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.processShiftEndReportOpdItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/navigateToHandoverAcceptBillReprintFromReport")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandoveracceptbillreprintfromreport() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverAcceptBillReprintFromReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/settleShiftShortageBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerSettleshiftshortagebill(@RequestBody FinancialTransactionControllerSettleShiftShortageBillRequest body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.getCurrentBill().setComments(body.currentBillComments());
        bean.getCurrentPayment().setPaidValue(body.currentPaymentPaidValue());
        bean.settleShiftShortageBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FinancialTransactionControllerSettleShiftShortageBillRequest(String currentBillComments, double currentPaymentPaidValue) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/myFloatOutsFromDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerMyfloatoutsfromdate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMyFloatOutsFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToPaymentManagement")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetopaymentmanagement() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToPaymentManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/fundTransferCancellationReason")
    public ResponseEntity<String> apiFinancialtransactioncontrollerFundtransfercancellationreason() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFundTransferCancellationReason());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/declineFundTransferBill")
    public ResponseEntity<?> apiFinancialtransactioncontrollerDeclinefundtransferbill(@RequestBody String body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body == null || body.isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setFundTransferDeclineReason(body);
        bean.declineFundTransferBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/fillMyUncompletedShifts")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerFillmyuncompletedshifts(@RequestBody FinancialTransactionControllerFillMyUncompletedShiftsRequest body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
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
        bean.fillMyUncompletedShifts();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FinancialTransactionControllerFillMyUncompletedShiftsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/navigateToCashierShiftBillSearchWithTodayResults")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetocashiershiftbillsearchwithtodayresults() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToCashierShiftBillSearchWithTodayResults();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToMyFundTransferReport")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomyfundtransferreport() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyFundTransferReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToMyFundTransferBillsOut")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomyfundtransferbillsout() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyFundTransferBillsOut();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToTransferPaymentMethod")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetotransferpaymentmethod() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToTransferPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/myFloatInsToDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerMyfloatinstodate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMyFloatInsToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/handoverAcceptSelectSelectedTotal")
    public ResponseEntity<Double> apiFinancialtransactioncontrollerHandoveracceptselectselectedtotal() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHandoverAcceptSelectSelectedTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/navigateToSettleShiftShortageBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetosettleshiftshortagebill(@RequestBody String body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.setShortageCancellationComment(body);
        bean.navigateToSettleShiftShortageBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/myFloatRequestsToDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerMyfloatrequeststodate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMyFloatRequestsToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/toDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerTodate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToCreateNewFundWithdrawalBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetocreatenewfundwithdrawalbill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToCreateNewFundWithdrawalBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/fundTransferDenominationTransactions")
    public ResponseEntity<List<FinancialTransactionControllerFundTransferDenominationTransactionsView>> apiFinancialtransactioncontrollerFundtransferdenominationtransactions() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        List<DenominationTransaction> legacyItems = bean.getFundTransferDenominationTransactions();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toFinancialTransactionControllerFundTransferDenominationTransactionsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record FinancialTransactionControllerFundTransferDenominationTransactionsView(FinancialTransactionControllerFundTransferDenominationTransactionsDenominationView denomination, Long denominationQty, Double denominationValue) {}

    private static FinancialTransactionControllerFundTransferDenominationTransactionsView toFinancialTransactionControllerFundTransferDenominationTransactionsView(DenominationTransaction source) {
        return source == null ? null : new FinancialTransactionControllerFundTransferDenominationTransactionsView(source.getDenomination() == null ? null : toFinancialTransactionControllerFundTransferDenominationTransactionsDenominationView(source.getDenomination()), source.getDenominationQty(), source.getDenominationValue());
    }

    public record FinancialTransactionControllerFundTransferDenominationTransactionsDenominationView(String displayName) {}

    private static FinancialTransactionControllerFundTransferDenominationTransactionsDenominationView toFinancialTransactionControllerFundTransferDenominationTransactionsDenominationView(Denomination source) {
        return source == null ? null : new FinancialTransactionControllerFundTransferDenominationTransactionsDenominationView(source.getDisplayName());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/shortageOutstanding")
    public ResponseEntity<Double> apiFinancialtransactioncontrollerShortageoutstanding() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getShortageOutstanding());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/financialTransactionController/totalCashFund")
    public ResponseEntity<Double> apiFinancialtransactioncontrollerTotalcashfund() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCashFund());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateBackToPaymentHandoverAccept")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatebacktopaymenthandoveraccept() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateBackToPaymentHandoverAccept();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToMyShifts")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomyshifts() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyShifts();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/myFloatInsFromDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerMyfloatinsfromdate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMyFloatInsFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/listShiftStartBills")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerListshiftstartbills(@RequestBody FinancialTransactionControllerListShiftStartBillsRequest body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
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
        bean.listShiftStartBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FinancialTransactionControllerListShiftStartBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToTraceIncomeExpenseBills")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetotraceincomeexpensebills() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToTraceIncomeExpenseBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/processShiftEndReportOpdCategory")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerProcessshiftendreportopdcategory() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.processShiftEndReportOpdCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/calculateHandoverAcceptSelectSelectedTotal")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerCalculatehandoveracceptselectselectedtotal() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.calculateHandoverAcceptSelectSelectedTotal();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/rejectToReceiveHandoverBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerRejecttoreceivehandoverbill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.rejectToReceiveHandoverBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToCreateShiftEndSummaryBillForHandover")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetocreateshiftendsummarybillforhandover() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToCreateShiftEndSummaryBillForHandover();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToHandoverCreateBillForSelectedPeriod")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandovercreatebillforselectedperiod() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverCreateBillForSelectedPeriod();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateBackToPaymentHandoverCreate")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatebacktopaymenthandovercreate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateBackToPaymentHandoverCreate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToDayEndSummary")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetodayendsummary() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToDayEndSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/navigateToFinancialTransactionIndex")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetofinancialtransactionindex() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToFinancialTransactionIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToRecordShiftShortage")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetorecordshiftshortage() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToRecordShiftShortage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToReceiveHandoverBillsForMe")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetoreceivehandoverbillsforme() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToReceiveHandoverBillsForMe();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/selectedPaymentMethod")
    public ResponseEntity<PaymentMethod> apiFinancialtransactioncontrollerSelectedpaymentmethod() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToFundTransferRequestBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetofundtransferrequestbill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToFundTransferRequestBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToCashierSummaryBreakdown")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetocashiersummarybreakdown() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToCashierSummaryBreakdown();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/settleHandoverProofMissingBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerSettlehandoverproofmissingbill(@RequestBody FinancialTransactionControllerSettleHandoverProofMissingBillRequest body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.getCurrentBill().setComments(body.currentBillComments());
        bean.getCurrentPayment().setPaidValue(body.currentPaymentPaidValue());
        bean.settleHandoverProofMissingBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FinancialTransactionControllerSettleHandoverProofMissingBillRequest(String currentBillComments, double currentPaymentPaidValue) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToMyHandovers")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomyhandovers() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyHandovers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/fillMyShifts")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerFillmyshifts(@RequestBody FinancialTransactionControllerFillMyShiftsRequest body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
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
        bean.fillMyShifts();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FinancialTransactionControllerFillMyShiftsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToPaymentRecording")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetopaymentrecording() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToPaymentRecording();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToHandoverView")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandoverview() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/recordAndSettleShiftShortage")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerRecordandsettleshiftshortage(@RequestBody FinancialTransactionControllerRecordAndSettleShiftShortageRequest body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.getCurrentBill().setComments(body.currentBillComments());
        bean.getCurrentPayment().setPaidValue(body.currentPaymentPaidValue());
        bean.recordAndSettleShiftShortage();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FinancialTransactionControllerRecordAndSettleShiftShortageRequest(String currentBillComments, double currentPaymentPaidValue) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToHandoverCreateBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandovercreatebill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverCreateBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/fromDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerFromdate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/refreshCashNetTotalForMenu")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerRefreshcashnettotalformenu() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.refreshCashNetTotalForMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/fillFundTransferRequestsForMe")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerFillfundtransferrequestsforme() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.fillFundTransferRequestsForMe();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToFundTransferReport")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetofundtransferreport() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToFundTransferReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToNewIncomeBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetonewincomebill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToNewIncomeBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToFundTransferBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetofundtransferbill() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToFundTransferBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/financialTransactionController/cancelShiftShortageBill")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerCancelshiftshortagebill(@RequestBody String body) {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.setShortageCancellationComment(body);
        bean.cancelShiftShortageBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/fundTransferDeclineReason")
    public ResponseEntity<String> apiFinancialtransactioncontrollerFundtransferdeclinereason() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFundTransferDeclineReason());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToCashierShiftBillSearch")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetocashiershiftbillsearch() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToCashierShiftBillSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToHandoverViewPrintDetails")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetohandoverviewprintdetails() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToHandoverViewPrintDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToMyFundTransferBillsIn")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetomyfundtransferbillsin() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToMyFundTransferBillsIn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/financialTransactionController/navigateToRecordShiftEndCash")
    public ResponseEntity<Void> apiFinancialtransactioncontrollerNavigatetorecordshiftendcash() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        bean.navigateToRecordShiftEndCash();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/myFloatRequestsFromDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerMyfloatrequestsfromdate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMyFloatRequestsFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.FinancialTransactionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/financialTransactionController/myFloatOutsToDate")
    public ResponseEntity<Date> apiFinancialtransactioncontrollerMyfloatoutstodate() {
        FinancialTransactionController bean = financialTransactionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMyFloatOutsToDate());
    }
}
