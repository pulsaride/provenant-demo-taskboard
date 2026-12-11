package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardFormController;
import com.divudi.core.entity.inward.PatientFormEntry;
import com.divudi.core.entity.web.DesignComponent;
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
public class RhInwardFormControllerEndpoints {

    private final ObjectProvider<InwardFormController> inwardFormControllerProvider;
    private final ApplicationGates gates;

    public RhInwardFormControllerEndpoints(ObjectProvider<InwardFormController> inwardFormControllerProvider, ApplicationGates gates) {
        this.inwardFormControllerProvider = inwardFormControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardFormController/availableTemplates")
    public ResponseEntity<List<Map<String, String>>> apiInwardformcontrollerAvailabletemplates() {
        InwardFormController bean = inwardFormControllerProvider.getObject();
        var optionSource = bean.getAvailableTemplates();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DesignComponentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardFormController/emailRecipient")
    public ResponseEntity<String> apiInwardformcontrollerEmailrecipient() {
        InwardFormController bean = inwardFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardFormController/currentEntry")
    public ResponseEntity<InwardFormControllerCurrentEntryView> apiInwardformcontrollerCurrententry() {
        InwardFormController bean = inwardFormControllerProvider.getObject();
        return ResponseEntity.ok(toInwardFormControllerCurrentEntryView(bean.getCurrentEntry(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardFormControllerCurrentEntryView(@JsonInclude(JsonInclude.Include.NON_NULL) String comments, @JsonInclude(JsonInclude.Include.NON_NULL) InwardFormControllerCurrentEntryDesignComponentView designComponent) {}

    private static InwardFormControllerCurrentEntryView toInwardFormControllerCurrentEntryView(PatientFormEntry source, ApplicationGates gates) {
        return source == null ? null : new InwardFormControllerCurrentEntryView(gates.g652() ? (source.getComments()) : null, gates.g184() ? (source.getDesignComponent() == null ? null : toInwardFormControllerCurrentEntryDesignComponentView(source.getDesignComponent())) : null);
    }

    public record InwardFormControllerCurrentEntryDesignComponentView(String name) {}

    private static InwardFormControllerCurrentEntryDesignComponentView toInwardFormControllerCurrentEntryDesignComponentView(DesignComponent source) {
        return source == null ? null : new InwardFormControllerCurrentEntryDesignComponentView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardFormController/sendFormEmail")
    public ResponseEntity<Void> apiInwardformcontrollerSendformemail(@RequestBody String body) {
        InwardFormController bean = inwardFormControllerProvider.getObject();
        bean.setEmailRecipient(body);
        bean.sendFormEmail();
        return ResponseEntity.noContent().build();
    }
}
