package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.ChannelBillController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhChannelBillControllerEndpoints {

    private final ObjectProvider<ChannelBillController> channelBillControllerProvider;

    public RhChannelBillControllerEndpoints(ObjectProvider<ChannelBillController> channelBillControllerProvider) {
        this.channelBillControllerProvider = channelBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBillController/settlePaymentMethod")
    public ResponseEntity<PaymentMethod> apiChannelbillcontrollerSettlepaymentmethod() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSettlePaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBillController/settleAgentRefNo")
    public ResponseEntity<String> apiChannelbillcontrollerSettleagentrefno() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSettleAgentRefNo());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/channelBillController/cancelPaymentMethod")
    public ResponseEntity<PaymentMethod> apiChannelbillcontrollerCancelpaymentmethod() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBillController/commentR")
    public ResponseEntity<String> apiChannelbillcontrollerCommentr() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCommentR());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBillController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiChannelbillcontrollerPaymentmethod() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBillController/newPatient")
    public ResponseEntity<ChannelBillControllerNewPatientView> apiChannelbillcontrollerNewpatient() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(toChannelBillControllerNewPatientView(bean.getNewPatient()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ChannelBillControllerNewPatientView(ChannelBillControllerNewPatientPersonView person) {}

    private static ChannelBillControllerNewPatientView toChannelBillControllerNewPatientView(Patient source) {
        return source == null ? null : new ChannelBillControllerNewPatientView(source.getPerson() == null ? null : toChannelBillControllerNewPatientPersonView(source.getPerson()));
    }

    public record ChannelBillControllerNewPatientPersonView(String name, String phone, Sex sex, Title title) {}

    private static ChannelBillControllerNewPatientPersonView toChannelBillControllerNewPatientPersonView(Person source) {
        return source == null ? null : new ChannelBillControllerNewPatientPersonView(source.getName(), source.getPhone(), source.getSex(), source.getTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBillController/comment")
    public ResponseEntity<String> apiChannelbillcontrollerComment() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBillController/refundableTotal")
    public ResponseEntity<Double> apiChannelbillcontrollerRefundabletotal() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundableTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBillController/institution")
    public ResponseEntity<ChannelBillControllerInstitutionView> apiChannelbillcontrollerInstitution() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(toChannelBillControllerInstitutionView(bean.getInstitution()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ChannelBillControllerInstitutionView(double ballance) {}

    private static ChannelBillControllerInstitutionView toChannelBillControllerInstitutionView(Institution source) {
        return source == null ? null : new ChannelBillControllerInstitutionView(source.getBallance());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/channelBillController/refundPaymentMethod")
    public ResponseEntity<PaymentMethod> apiChannelbillcontrollerRefundpaymentmethod() {
        ChannelBillController bean = channelBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundPaymentMethod());
    }
}
