package com.divudi.adapters.out.legacy;

import com.divudi.bean.channel.ChannelStaffPaymentBillController;
import com.divudi.bean.common.EnumController;
import com.divudi.core.data.PaymentMethod;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhChannelStaffPaymentBillControllerEndpoints {

    private final ObjectProvider<ChannelStaffPaymentBillController> channelStaffPaymentBillControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;

    public RhChannelStaffPaymentBillControllerEndpoints(ObjectProvider<ChannelStaffPaymentBillController> channelStaffPaymentBillControllerProvider, ObjectProvider<EnumController> enumControllerProvider) {
        this.channelStaffPaymentBillControllerProvider = channelStaffPaymentBillControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelStaffPaymentBillController/fromDate")
    public ResponseEntity<Date> apiChannelstaffpaymentbillcontrollerFromdate() {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelStaffPaymentBillController/newPayment")
    public ResponseEntity<Void> apiChannelstaffpaymentbillcontrollerNewpayment() {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        bean.newPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelStaffPaymentBillController/settleSessionPaymentBill")
    public ResponseEntity<Void> apiChannelstaffpaymentbillcontrollerSettlesessionpaymentbill(@RequestBody PaymentMethod body) {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentMethod(body);
        bean.settleSessionPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelStaffPaymentBillController/calculateSessionDoneFees")
    public ResponseEntity<Void> apiChannelstaffpaymentbillcontrollerCalculatesessiondonefees(@RequestBody PaymentMethod body) {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentMethod(body);
        bean.calculateSessionDoneFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelStaffPaymentBillController/calculateSessionAllFees")
    public ResponseEntity<Void> apiChannelstaffpaymentbillcontrollerCalculatesessionallfees(@RequestBody PaymentMethod body) {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentMethod(body);
        bean.calculateSessionAllFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelStaffPaymentBillController/calculateSessionDueFees")
    public ResponseEntity<Void> apiChannelstaffpaymentbillcontrollerCalculatesessionduefees(@RequestBody PaymentMethod body) {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentMethod(body);
        bean.calculateSessionDueFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelStaffPaymentBillController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiChannelstaffpaymentbillcontrollerPaymentmethod() {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelStaffPaymentBillController/totalDue")
    public ResponseEntity<Double> apiChannelstaffpaymentbillcontrollerTotaldue() {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDue());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelStaffPaymentBillController/toDate")
    public ResponseEntity<Date> apiChannelstaffpaymentbillcontrollerTodate() {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelStaffPaymentBillController/considerDate")
    public ResponseEntity<Boolean> apiChannelstaffpaymentbillcontrollerConsiderdate() {
        ChannelStaffPaymentBillController bean = channelStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isConsiderDate());
    }
}
