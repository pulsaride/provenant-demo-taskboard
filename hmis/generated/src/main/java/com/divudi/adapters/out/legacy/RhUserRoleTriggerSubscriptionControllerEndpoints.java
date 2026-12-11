package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.UserRoleTriggerSubscriptionController;
import com.divudi.core.data.TriggerType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.TriggerSubscription;
import com.divudi.core.entity.WebUserRole;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhUserRoleTriggerSubscriptionControllerEndpoints {

    private final ObjectProvider<UserRoleTriggerSubscriptionController> userRoleTriggerSubscriptionControllerProvider;
    private final ApplicationGates gates;

    public RhUserRoleTriggerSubscriptionControllerEndpoints(ObjectProvider<UserRoleTriggerSubscriptionController> userRoleTriggerSubscriptionControllerProvider, ApplicationGates gates) {
        this.userRoleTriggerSubscriptionControllerProvider = userRoleTriggerSubscriptionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleTriggerSubscriptionController/userRole")
    public ResponseEntity<UserRoleTriggerSubscriptionControllerUserRoleView> apiUserroletriggersubscriptioncontrollerUserrole() {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
        return ResponseEntity.ok(toUserRoleTriggerSubscriptionControllerUserRoleView(bean.getUserRole()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserRoleTriggerSubscriptionControllerUserRoleView(String name) {}

    private static UserRoleTriggerSubscriptionControllerUserRoleView toUserRoleTriggerSubscriptionControllerUserRoleView(WebUserRole source) {
        return source == null ? null : new UserRoleTriggerSubscriptionControllerUserRoleView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleTriggerSubscriptionController/triggerSubscriptions")
    public ResponseEntity<List<UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView>> apiUserroletriggersubscriptioncontrollerTriggersubscriptions() {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
        List<TriggerSubscription> legacyItems = bean.getTriggerSubscriptions();
        boolean g443 = gates.g443();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toUserRoleTriggerSubscriptionControllerTriggerSubscriptionsView(legacyItem, g443)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView(@JsonInclude(JsonInclude.Include.NON_NULL) UserRoleTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView department, Long id, double orderNumber, TriggerType triggerType) {}

    private static UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView toUserRoleTriggerSubscriptionControllerTriggerSubscriptionsView(TriggerSubscription source, boolean g443) {
        return source == null ? null : new UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView(g443 ? (source.getDepartment() == null ? null : toUserRoleTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView(source.getDepartment())) : null, source.getId(), source.getOrderNumber(), source.getTriggerType());
    }

    public record UserRoleTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView(String name) {}

    private static UserRoleTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView toUserRoleTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView(Department source) {
        return source == null ? null : new UserRoleTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleTriggerSubscriptionController/addUserRoleSubscription")
    public ResponseEntity<Void> apiUserroletriggersubscriptioncontrollerAdduserrolesubscription(@RequestBody TriggerType body) {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
        {
            var allowedOptions = bean.getTriggerTypes();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setTriggerType(body);
        bean.addUserRoleSubscription();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleTriggerSubscriptionController/triggerTypes")
    public ResponseEntity<List<Map<String, String>>> apiUserroletriggersubscriptioncontrollerTriggertypes() {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleTriggerSubscriptionController/fillUserRoleSubscription")
    public ResponseEntity<Void> apiUserroletriggersubscriptioncontrollerFilluserrolesubscription(@RequestBody TriggerType body) {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
        {
            var allowedOptions = bean.getTriggerTypes();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setTriggerType(body);
        bean.fillUserRoleSubscription();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleTriggerSubscriptionController/moveSelectedUserSubscriptionDown")
    public ResponseEntity<Void> apiUserroletriggersubscriptioncontrollerMoveselectedusersubscriptiondown(@RequestBody TriggerType body) {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
        {
            var allowedOptions = bean.getTriggerTypes();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setTriggerType(body);
        bean.moveSelectedUserSubscriptionDown();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleTriggerSubscriptionController/removeUserSubscription")
    public ResponseEntity<Void> apiUserroletriggersubscriptioncontrollerRemoveusersubscription(@RequestBody TriggerType body) {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
        {
            var allowedOptions = bean.getTriggerTypes();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setTriggerType(body);
        bean.removeUserSubscription();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleTriggerSubscriptionController/moveSelectedUserSubscriptionUp")
    public ResponseEntity<Void> apiUserroletriggersubscriptioncontrollerMoveselectedusersubscriptionup(@RequestBody TriggerType body) {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
        {
            var allowedOptions = bean.getTriggerTypes();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setTriggerType(body);
        bean.moveSelectedUserSubscriptionUp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleTriggerSubscriptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleTriggerSubscriptionController/triggerType")
    public ResponseEntity<TriggerType> apiUserroletriggersubscriptioncontrollerTriggertype() {
        UserRoleTriggerSubscriptionController bean = userRoleTriggerSubscriptionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTriggerType());
    }
}
