package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.lab.CollectingCentreController;
import com.divudi.domain.core.data.CollectingCentrePaymentMethod;
import com.divudi.domain.core.data.HistoryType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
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
public class RhCollectingCentreControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<CollectingCentreController> collectingCentreControllerProvider;

    public RhCollectingCentreControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<CollectingCentreController> collectingCentreControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.collectingCentreControllerProvider = collectingCentreControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.CollectingCentreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreController/collectingCentrePaymentMethod")
    public ResponseEntity<List<Map<String, String>>> apiCollectingcentrecontrollerCollectingcentrepaymentmethod() {
        CollectingCentreController bean = collectingCentreControllerProvider.getObject();
        var optionSource = bean.getCollectingCentrePaymentMethod();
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

    // delegates to the retained backing bean com.divudi.bean.lab.CollectingCentreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreController/bill")
    public ResponseEntity<CollectingCentreControllerBillView> apiCollectingcentrecontrollerBill() {
        CollectingCentreController bean = collectingCentreControllerProvider.getObject();
        return ResponseEntity.ok(toCollectingCentreControllerBillView(bean.getBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CollectingCentreControllerBillView(String comments, double netTotal, PaymentMethod paymentMethod) {}

    private static CollectingCentreControllerBillView toCollectingCentreControllerBillView(Bill source) {
        return source == null ? null : new CollectingCentreControllerBillView(source.getComments(), source.getNetTotal(), source.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.CollectingCentreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreController/fixEndingBalance")
    public ResponseEntity<Void> apiCollectingcentrecontrollerFixendingbalance(@RequestBody CollectingCentreControllerFixEndingBalanceRequest body) {
        CollectingCentreController bean = collectingCentreControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getHistoryTypes();
            if (body.agentHistoryHistoryType() != null && (allowedOptions == null || !allowedOptions.contains(body.agentHistoryHistoryType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getAgentHistory().setBalanceAfterTransaction(body.agentHistoryBalanceAfterTransaction());
        bean.getAgentHistory().setBalanceBeforeTransaction(body.agentHistoryBalanceBeforeTransaction());
        bean.getAgentHistory().setHistoryType(body.agentHistoryHistoryType());
        bean.getAgentHistory().setTransactionValue(body.agentHistoryTransactionValue());
        bean.fixEndingBalance();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CollectingCentreControllerFixEndingBalanceRequest(double agentHistoryBalanceAfterTransaction, double agentHistoryBalanceBeforeTransaction, HistoryType agentHistoryHistoryType, double agentHistoryTransactionValue) {}

    // delegates to the retained backing bean com.divudi.bean.lab.CollectingCentreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreController/fixStartingBalanceFromLastEntry")
    public ResponseEntity<Void> apiCollectingcentrecontrollerFixstartingbalancefromlastentry(@RequestBody CollectingCentreControllerFixStartingBalanceFromLastEntryRequest body) {
        CollectingCentreController bean = collectingCentreControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getHistoryTypes();
            if (body.agentHistoryHistoryType() != null && (allowedOptions == null || !allowedOptions.contains(body.agentHistoryHistoryType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getAgentHistory().setBalanceAfterTransaction(body.agentHistoryBalanceAfterTransaction());
        bean.getAgentHistory().setBalanceBeforeTransaction(body.agentHistoryBalanceBeforeTransaction());
        bean.getAgentHistory().setHistoryType(body.agentHistoryHistoryType());
        bean.getAgentHistory().setTransactionValue(body.agentHistoryTransactionValue());
        bean.fixStartingBalanceFromLastEntry();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CollectingCentreControllerFixStartingBalanceFromLastEntryRequest(double agentHistoryBalanceAfterTransaction, double agentHistoryBalanceBeforeTransaction, HistoryType agentHistoryHistoryType, double agentHistoryTransactionValue) {}

    // delegates to the retained backing bean com.divudi.bean.lab.CollectingCentreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreController/fixAllRemainingRecords")
    public ResponseEntity<Void> apiCollectingcentrecontrollerFixallremainingrecords(@RequestBody CollectingCentreControllerFixAllRemainingRecordsRequest body) {
        CollectingCentreController bean = collectingCentreControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getHistoryTypes();
            if (body.agentHistoryHistoryType() != null && (allowedOptions == null || !allowedOptions.contains(body.agentHistoryHistoryType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getAgentHistory().setBalanceAfterTransaction(body.agentHistoryBalanceAfterTransaction());
        bean.getAgentHistory().setBalanceBeforeTransaction(body.agentHistoryBalanceBeforeTransaction());
        bean.getAgentHistory().setHistoryType(body.agentHistoryHistoryType());
        bean.getAgentHistory().setTransactionValue(body.agentHistoryTransactionValue());
        bean.fixAllRemainingRecords();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CollectingCentreControllerFixAllRemainingRecordsRequest(double agentHistoryBalanceAfterTransaction, double agentHistoryBalanceBeforeTransaction, HistoryType agentHistoryHistoryType, double agentHistoryTransactionValue) {}

    // delegates to the retained backing bean com.divudi.bean.lab.CollectingCentreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreController/saveAgentHistoryAndNavigateBackToCcStatement")
    public ResponseEntity<Void> apiCollectingcentrecontrollerSaveagenthistoryandnavigatebacktoccstatement(@RequestBody CollectingCentreControllerSaveAgentHistoryAndNavigateBackToCcStatementRequest body) {
        CollectingCentreController bean = collectingCentreControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getHistoryTypes();
            if (body.agentHistoryHistoryType() != null && (allowedOptions == null || !allowedOptions.contains(body.agentHistoryHistoryType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getAgentHistory().setBalanceAfterTransaction(body.agentHistoryBalanceAfterTransaction());
        bean.getAgentHistory().setBalanceBeforeTransaction(body.agentHistoryBalanceBeforeTransaction());
        bean.getAgentHistory().setHistoryType(body.agentHistoryHistoryType());
        bean.getAgentHistory().setTransactionValue(body.agentHistoryTransactionValue());
        bean.saveAgentHistoryAndNavigateBackToCcStatement();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CollectingCentreControllerSaveAgentHistoryAndNavigateBackToCcStatementRequest(double agentHistoryBalanceAfterTransaction, double agentHistoryBalanceBeforeTransaction, HistoryType agentHistoryHistoryType, double agentHistoryTransactionValue) {}

    // delegates to the retained backing bean com.divudi.bean.lab.CollectingCentreController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreController/saveAgentHistoryAndNavigateToNextRecord")
    public ResponseEntity<Void> apiCollectingcentrecontrollerSaveagenthistoryandnavigatetonextrecord(@RequestBody CollectingCentreControllerSaveAgentHistoryAndNavigateToNextRecordRequest body) {
        CollectingCentreController bean = collectingCentreControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getHistoryTypes();
            if (body.agentHistoryHistoryType() != null && (allowedOptions == null || !allowedOptions.contains(body.agentHistoryHistoryType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getAgentHistory().setBalanceAfterTransaction(body.agentHistoryBalanceAfterTransaction());
        bean.getAgentHistory().setBalanceBeforeTransaction(body.agentHistoryBalanceBeforeTransaction());
        bean.getAgentHistory().setHistoryType(body.agentHistoryHistoryType());
        bean.getAgentHistory().setTransactionValue(body.agentHistoryTransactionValue());
        bean.saveAgentHistoryAndNavigateToNextRecord();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CollectingCentreControllerSaveAgentHistoryAndNavigateToNextRecordRequest(double agentHistoryBalanceAfterTransaction, double agentHistoryBalanceBeforeTransaction, HistoryType agentHistoryHistoryType, double agentHistoryTransactionValue) {}
}
