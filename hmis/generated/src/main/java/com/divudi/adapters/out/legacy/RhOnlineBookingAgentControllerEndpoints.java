package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.OnlineBookingAgentController;
import com.divudi.adapters.out.legacy.bean.channel.OnlineBookingAgentController.ChannelAnalyticDto;
import com.divudi.bean.common.EnumController;
import com.divudi.domain.core.data.OnlineBookingStatus;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.OnlineBooking;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOnlineBookingAgentControllerEndpoints {

    private final ObjectProvider<OnlineBookingAgentController> onlineBookingAgentControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;

    public RhOnlineBookingAgentControllerEndpoints(ObjectProvider<OnlineBookingAgentController> onlineBookingAgentControllerProvider, ObjectProvider<EnumController> enumControllerProvider) {
        this.onlineBookingAgentControllerProvider = onlineBookingAgentControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/comment")
    public ResponseEntity<String> apiOnlinebookingagentcontrollerComment() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/cancelBill")
    public ResponseEntity<OnlineBookingAgentControllerCancelBillView> apiOnlinebookingagentcontrollerCancelbill() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(toOnlineBookingAgentControllerCancelBillView(bean.getCancelBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OnlineBookingAgentControllerCancelBillView(String comments, double netTotal) {}

    private static OnlineBookingAgentControllerCancelBillView toOnlineBookingAgentControllerCancelBillView(Bill source) {
        return source == null ? null : new OnlineBookingAgentControllerCancelBillView(source.getComments(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/paidToHospitalDirectFundBill")
    public ResponseEntity<OnlineBookingAgentControllerPaidToHospitalDirectFundBillView> apiOnlinebookingagentcontrollerPaidtohospitaldirectfundbill() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(toOnlineBookingAgentControllerPaidToHospitalDirectFundBillView(bean.getPaidToHospitalDirectFundBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OnlineBookingAgentControllerPaidToHospitalDirectFundBillView(String comments, @JsonInclude(JsonInclude.Include.NON_NULL) Double netTotal) {}

    private static OnlineBookingAgentControllerPaidToHospitalDirectFundBillView toOnlineBookingAgentControllerPaidToHospitalDirectFundBillView(Bill source) {
        return source == null ? null : new OnlineBookingAgentControllerPaidToHospitalDirectFundBillView(source.getComments(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/paidToHospitalBill")
    public ResponseEntity<OnlineBookingAgentControllerPaidToHospitalBillView> apiOnlinebookingagentcontrollerPaidtohospitalbill() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(toOnlineBookingAgentControllerPaidToHospitalBillView(bean.getPaidToHospitalBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OnlineBookingAgentControllerPaidToHospitalBillView(String comments, double netTotal) {}

    private static OnlineBookingAgentControllerPaidToHospitalBillView toOnlineBookingAgentControllerPaidToHospitalBillView(Bill source) {
        return source == null ? null : new OnlineBookingAgentControllerPaidToHospitalBillView(source.getComments(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/cancelPaymentMethod")
    public ResponseEntity<PaymentMethod> apiOnlinebookingagentcontrollerCancelpaymentmethod() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/paidToHospitalPaymentMethod")
    public ResponseEntity<PaymentMethod> apiOnlinebookingagentcontrollerPaidtohospitalpaymentmethod() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidToHospitalPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/onlineBookingAgentController/cancelAgentDirectFundBill")
    public ResponseEntity<Void> apiOnlinebookingagentcontrollerCancelagentdirectfundbill(@RequestBody OnlineBookingAgentControllerCancelAgentDirectFundBillRequest body) {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.paidToHospitalPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paidToHospitalPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setComment(body.comment());
        bean.setPaidToHospitalPaymentMethod(body.paidToHospitalPaymentMethod());
        bean.cancelAgentDirectFundBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OnlineBookingAgentControllerCancelAgentDirectFundBillRequest(String comment, PaymentMethod paidToHospitalPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/toDate")
    public ResponseEntity<Date> apiOnlinebookingagentcontrollerTodate() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/onlineBookingAgentController/delete")
    public ResponseEntity<Void> apiOnlinebookingagentcontrollerDelete() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/onlineBookingStatus")
    public ResponseEntity<OnlineBookingStatus> apiOnlinebookingagentcontrollerOnlinebookingstatus() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOnlineBookingStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/analyticDto")
    public ResponseEntity<OnlineBookingAgentControllerAnalyticDtoView> apiOnlinebookingagentcontrollerAnalyticdto() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(toOnlineBookingAgentControllerAnalyticDtoView(bean.getAnalyticDto()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OnlineBookingAgentControllerAnalyticDtoView(double absentBookingPaymentTotal, double absentPatientBookings, double activeBookingEarning, double activeBookings, double agentCancelBookings, double bookingsCancelByagentThroughHospital, double completedBookings, double hospitalCancelBookings, String lastPaidToHospitalDate, double remainAmountNeedForHospitalCancelAndRepaidBills, double totalAgencyDeposits, double totalBookings, double totalEarningForOnlineBooking) {}

    private static OnlineBookingAgentControllerAnalyticDtoView toOnlineBookingAgentControllerAnalyticDtoView(ChannelAnalyticDto source) {
        return source == null ? null : new OnlineBookingAgentControllerAnalyticDtoView(source.getAbsentBookingPaymentTotal(), source.getAbsentPatientBookings(), source.getActiveBookingEarning(), source.getActiveBookings(), source.getAgentCancelBookings(), source.getBookingsCancelByagentThroughHospital(), source.getCompletedBookings(), source.getHospitalCancelBookings(), source.getLastPaidToHospitalDate() == null ? "" : String.valueOf(source.getLastPaidToHospitalDate()), source.getRemainAmountNeedForHospitalCancelAndRepaidBills(), source.getTotalAgencyDeposits(), source.getTotalBookings(), source.getTotalEarningForOnlineBooking());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/paidStatus")
    public ResponseEntity<Boolean> apiOnlinebookingagentcontrollerPaidstatus() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/paidToHospitalTotal")
    public ResponseEntity<Double> apiOnlinebookingagentcontrollerPaidtohospitaltotal() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidToHospitalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/onlineBookingStatusList")
    public ResponseEntity<List<Map<String, String>>> apiOnlinebookingagentcontrollerOnlinebookingstatuslist() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        var optionSource = bean.getOnlineBookingStatusList();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/paidToHospitalList")
    public ResponseEntity<List<OnlineBookingAgentControllerPaidToHospitalListView>> apiOnlinebookingagentcontrollerPaidtohospitallist() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        List<OnlineBooking> legacyItems = bean.getPaidToHospitalList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toOnlineBookingAgentControllerPaidToHospitalListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OnlineBookingAgentControllerPaidToHospitalListView(OnlineBookingAgentControllerPaidToHospitalListAgencyView agency, double appoinmentTotalAmount, String createdAt, Long id, String patientName, String referenceNo, String title) {}

    private static OnlineBookingAgentControllerPaidToHospitalListView toOnlineBookingAgentControllerPaidToHospitalListView(OnlineBooking source) {
        return source == null ? null : new OnlineBookingAgentControllerPaidToHospitalListView(source.getAgency() == null ? null : toOnlineBookingAgentControllerPaidToHospitalListAgencyView(source.getAgency()), source.getAppoinmentTotalAmount(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getId(), source.getPatientName(), source.getReferenceNo(), source.getTitle());
    }

    public record OnlineBookingAgentControllerPaidToHospitalListAgencyView(String name) {}

    private static OnlineBookingAgentControllerPaidToHospitalListAgencyView toOnlineBookingAgentControllerPaidToHospitalListAgencyView(Institution source) {
        return source == null ? null : new OnlineBookingAgentControllerPaidToHospitalListAgencyView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/fromDate")
    public ResponseEntity<Date> apiOnlinebookingagentcontrollerFromdate() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.OnlineBookingAgentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/onlineBookingAgentController/billStatus")
    public ResponseEntity<String> apiOnlinebookingagentcontrollerBillstatus() {
        OnlineBookingAgentController bean = onlineBookingAgentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillStatus());
    }
}
