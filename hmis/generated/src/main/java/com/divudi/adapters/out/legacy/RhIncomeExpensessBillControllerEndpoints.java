package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.IncomeExpensessBillController;
import com.divudi.bean.common.EnumController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhIncomeExpensessBillControllerEndpoints {

    private final ObjectProvider<IncomeExpensessBillController> incomeExpensessBillControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ApplicationGates gates;

    public RhIncomeExpensessBillControllerEndpoints(ObjectProvider<IncomeExpensessBillController> incomeExpensessBillControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ApplicationGates gates) {
        this.incomeExpensessBillControllerProvider = incomeExpensessBillControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/incomeExpensessBillController/prepareNewBill")
    public ResponseEntity<Void> apiIncomeexpensessbillcontrollerPreparenewbill(@RequestBody IncomeExpensessBillControllerPrepareNewBillRequest body) {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.currentPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setAmount(body.amount());
        bean.getCurrent().setComments(body.currentComments());
        bean.getCurrent().setPaymentMethod(body.currentPaymentMethod());
        bean.prepareNewBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record IncomeExpensessBillControllerPrepareNewBillRequest(double amount, String currentComments, PaymentMethod currentPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/incomeExpensessBillController/cancelExpencesBill")
    public ResponseEntity<?> apiIncomeexpensessbillcontrollerCancelexpencesbill(@RequestBody IncomeExpensessBillControllerCancelExpencesBillRequest body) {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelExpencesBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record IncomeExpensessBillControllerCancelExpencesBillRequest(String comment, PaymentMethod paymentMethod) {}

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

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/incomeExpensessBillController/amount")
    public ResponseEntity<Double> apiIncomeexpensessbillcontrollerAmount() {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/incomeExpensessBillController/comment")
    public ResponseEntity<String> apiIncomeexpensessbillcontrollerComment() {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/incomeExpensessBillController/cancelIncomeBill")
    public ResponseEntity<?> apiIncomeexpensessbillcontrollerCancelincomebill(@RequestBody IncomeExpensessBillControllerCancelIncomeBillRequest body) {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.paymentMethod() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelIncomeBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record IncomeExpensessBillControllerCancelIncomeBillRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/incomeExpensessBillController/settleExpencesBill")
    public ResponseEntity<Void> apiIncomeexpensessbillcontrollerSettleexpencesbill(@RequestBody IncomeExpensessBillControllerSettleExpencesBillRequest body) {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.currentPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setAmount(body.amount());
        bean.getCurrent().setComments(body.currentComments());
        bean.getCurrent().setPaymentMethod(body.currentPaymentMethod());
        bean.settleExpencesBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record IncomeExpensessBillControllerSettleExpencesBillRequest(double amount, String currentComments, PaymentMethod currentPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/incomeExpensessBillController/settleIncomeBill")
    public ResponseEntity<Void> apiIncomeexpensessbillcontrollerSettleincomebill(@RequestBody IncomeExpensessBillControllerSettleIncomeBillRequest body) {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.currentPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setAmount(body.amount());
        bean.getCurrent().setComments(body.currentComments());
        bean.getCurrent().setPaymentMethod(body.currentPaymentMethod());
        bean.settleIncomeBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record IncomeExpensessBillControllerSettleIncomeBillRequest(double amount, String currentComments, PaymentMethod currentPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/incomeExpensessBillController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiIncomeexpensessbillcontrollerPaymentmethod() {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/incomeExpensessBillController/bill")
    public ResponseEntity<IncomeExpensessBillControllerBillView> apiIncomeexpensessbillcontrollerBill() {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        return ResponseEntity.ok(toIncomeExpensessBillControllerBillView(bean.getBill(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record IncomeExpensessBillControllerBillView(String deptId, double netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) PaymentMethod paymentMethod) {}

    private static IncomeExpensessBillControllerBillView toIncomeExpensessBillControllerBillView(Bill source, ApplicationGates gates) {
        return source == null ? null : new IncomeExpensessBillControllerBillView(source.getDeptId(), source.getNetTotal(), gates.g184() ? (source.getPaymentMethod()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.channel.IncomeExpensessBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/incomeExpensessBillController/current")
    public ResponseEntity<IncomeExpensessBillControllerCurrentView> apiIncomeexpensessbillcontrollerCurrent() {
        IncomeExpensessBillController bean = incomeExpensessBillControllerProvider.getObject();
        return ResponseEntity.ok(toIncomeExpensessBillControllerCurrentView(bean.getCurrent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record IncomeExpensessBillControllerCurrentView(String comments, PaymentMethod paymentMethod) {}

    private static IncomeExpensessBillControllerCurrentView toIncomeExpensessBillControllerCurrentView(Bill source) {
        return source == null ? null : new IncomeExpensessBillControllerCurrentView(source.getComments(), source.getPaymentMethod());
    }
}
