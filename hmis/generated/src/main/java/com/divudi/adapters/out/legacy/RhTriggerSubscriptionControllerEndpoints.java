package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.TriggerSubscriptionController;
import com.divudi.core.data.TriggerType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.TriggerSubscription;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTriggerSubscriptionControllerEndpoints {

    private final ObjectProvider<TriggerSubscriptionController> triggerSubscriptionControllerProvider;
    private final ApplicationGates gates;

    public RhTriggerSubscriptionControllerEndpoints(ObjectProvider<TriggerSubscriptionController> triggerSubscriptionControllerProvider, ApplicationGates gates) {
        this.triggerSubscriptionControllerProvider = triggerSubscriptionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.TriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/triggerSubscriptionController/triggerTypes")
    public ResponseEntity<List<Map<String, String>>> apiTriggersubscriptioncontrollerTriggertypes() {
        TriggerSubscriptionController bean = triggerSubscriptionControllerProvider.getObject();
        var optionSource = bean.getTriggerTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.TriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/triggerSubscriptionController/triggerType")
    public ResponseEntity<TriggerType> apiTriggersubscriptioncontrollerTriggertype() {
        TriggerSubscriptionController bean = triggerSubscriptionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTriggerType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/triggerSubscriptionController/departments")
    public ResponseEntity<List<Map<String, String>>> apiTriggersubscriptioncontrollerDepartments() {
        TriggerSubscriptionController bean = triggerSubscriptionControllerProvider.getObject();
        var optionSource = bean.getDepartments();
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

    // delegates to the retained backing bean com.divudi.bean.common.TriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/triggerSubscriptionController/applicationWide")
    public ResponseEntity<Boolean> apiTriggersubscriptioncontrollerApplicationwide() {
        TriggerSubscriptionController bean = triggerSubscriptionControllerProvider.getObject();
        return ResponseEntity.ok(bean.isApplicationWide());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/triggerSubscriptionController/triggerSubscriptions")
    public ResponseEntity<List<TriggerSubscriptionControllerTriggerSubscriptionsView>> apiTriggersubscriptioncontrollerTriggersubscriptions() {
        TriggerSubscriptionController bean = triggerSubscriptionControllerProvider.getObject();
        List<TriggerSubscription> legacyItems = bean.getTriggerSubscriptions();
        boolean g442 = gates.g442();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toTriggerSubscriptionControllerTriggerSubscriptionsView(legacyItem, g442)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TriggerSubscriptionControllerTriggerSubscriptionsView(@JsonInclude(JsonInclude.Include.NON_NULL) TriggerSubscriptionControllerTriggerSubscriptionsDepartmentView department, Long id, double orderNumber, TriggerType triggerType) {}

    private static TriggerSubscriptionControllerTriggerSubscriptionsView toTriggerSubscriptionControllerTriggerSubscriptionsView(TriggerSubscription source, boolean g442) {
        return source == null ? null : new TriggerSubscriptionControllerTriggerSubscriptionsView(g442 ? (source.getDepartment() == null ? null : toTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView(source.getDepartment())) : null, source.getId(), source.getOrderNumber(), source.getTriggerType());
    }

    public record TriggerSubscriptionControllerTriggerSubscriptionsDepartmentView(String name) {}

    private static TriggerSubscriptionControllerTriggerSubscriptionsDepartmentView toTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView(Department source) {
        return source == null ? null : new TriggerSubscriptionControllerTriggerSubscriptionsDepartmentView(source.getName());
    }
}
