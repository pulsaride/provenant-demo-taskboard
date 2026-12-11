package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.web.DesignComponentController;
import com.divudi.domain.core.data.web.ComponentDataType;
import com.divudi.domain.core.data.web.ComponentPresentationType;
import com.divudi.core.entity.web.DesignComponent;
import com.divudi.core.entity.web.DesignComponentChoice;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhDesignComponentControllerEndpoints {

    private final ObjectProvider<DesignComponentController> designComponentControllerProvider;
    private final ApplicationGates gates;

    public RhDesignComponentControllerEndpoints(ObjectProvider<DesignComponentController> designComponentControllerProvider, ApplicationGates gates) {
        this.designComponentControllerProvider = designComponentControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call)
    @GetMapping("/api/designComponentController/list")
    public ResponseEntity<List<DesignComponentControllerListView>> apiDesigncomponentcontrollerList() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        List<DesignComponent> legacyItems = bean.getList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDesignComponentControllerListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DesignComponentControllerListView(String description, String name) {}

    private static DesignComponentControllerListView toDesignComponentControllerListView(DesignComponent source) {
        return source == null ? null : new DesignComponentControllerListView(source.getDescription(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designComponentController/saveCurrentDataEntryForm")
    public ResponseEntity<?> apiDesigncomponentcontrollerSavecurrentdataentryform(@RequestBody DesignComponentControllerSaveCurrentDataEntryFormRequest body) {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: formDataEntryForm:txtName)
        if (body.currentDataEntryFormName() == null || body.currentDataEntryFormName().isEmpty()) { UiEffects.current().invalid("formDataEntryForm:txtName", new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrentDataEntryForm().setDescription(body.currentDataEntryFormDescription());
        bean.getCurrentDataEntryForm().setFormCssClass(body.currentDataEntryFormFormCssClass());
        bean.getCurrentDataEntryForm().setName(body.currentDataEntryFormName());
        bean.saveCurrentDataEntryForm();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DesignComponentControllerSaveCurrentDataEntryFormRequest(String currentDataEntryFormDescription, String currentDataEntryFormFormCssClass, String currentDataEntryFormName) {}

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

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designComponentController/navigateToAddNewDataEntryForm")
    public ResponseEntity<Void> apiDesigncomponentcontrollerNavigatetoaddnewdataentryform() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        bean.navigateToAddNewDataEntryForm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designComponentController/navigateToEditDesignComponent")
    public ResponseEntity<?> apiDesigncomponentcontrollerNavigatetoeditdesigncomponent(@RequestBody DesignComponentControllerNavigateToEditDesignComponentRequest body) {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: formDataEntryForm:txtName)
        if (body.currentDataEntryFormName() == null || body.currentDataEntryFormName().isEmpty()) { UiEffects.current().invalid("formDataEntryForm:txtName", new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrentDataEntryForm().setDescription(body.currentDataEntryFormDescription());
        bean.getCurrentDataEntryForm().setFormCssClass(body.currentDataEntryFormFormCssClass());
        bean.getCurrentDataEntryForm().setName(body.currentDataEntryFormName());
        bean.navigateToEditDesignComponent();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DesignComponentControllerNavigateToEditDesignComponentRequest(String currentDataEntryFormDescription, String currentDataEntryFormFormCssClass, String currentDataEntryFormName) {}

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/designComponentController/componentPresentationTypes")
    public ResponseEntity<List<Map<String, String>>> apiDesigncomponentcontrollerComponentpresentationtypes() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        var optionSource = bean.getComponentPresentationTypes();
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

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/designComponentController/currentDataEntryItem")
    public ResponseEntity<DesignComponentControllerCurrentDataEntryItemView> apiDesigncomponentcontrollerCurrentdataentryitem() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        return ResponseEntity.ok(toDesignComponentControllerCurrentDataEntryItemView(bean.getCurrentDataEntryItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DesignComponentControllerCurrentDataEntryItemView(String code, ComponentDataType componentDataType, ComponentPresentationType componentPresentationType, String description, String editHtml, Integer maxRating, Double maxValue, Double minValue, String name, String offLabel, String onLabel, Integer orderNo, String placeholder, boolean required, Double stepSize, String viewHtml) {}

    private static DesignComponentControllerCurrentDataEntryItemView toDesignComponentControllerCurrentDataEntryItemView(DesignComponent source) {
        return source == null ? null : new DesignComponentControllerCurrentDataEntryItemView(source.getCode(), source.getComponentDataType(), source.getComponentPresentationType(), source.getDescription(), source.getEditHtml(), source.getMaxRating(), source.getMaxValue(), source.getMinValue(), source.getName(), source.getOffLabel(), source.getOnLabel(), source.getOrderNo(), source.getPlaceholder(), source.isRequired(), source.getStepSize(), source.getViewHtml());
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designComponentController/saveDataEntryComponentOfForm")
    public ResponseEntity<?> apiDesigncomponentcontrollerSavedataentrycomponentofform(@RequestBody DesignComponentControllerSaveDataEntryComponentOfFormRequest body) {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        {
            var allowedOptions = bean.getComponentDataTypes();
            if (body.currentDataEntryItemComponentDataType() != null && (allowedOptions == null || !allowedOptions.contains(body.currentDataEntryItemComponentDataType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getComponentPresentationTypes();
            if (body.currentDataEntryItemComponentPresentationType() != null && (allowedOptions == null || !allowedOptions.contains(body.currentDataEntryItemComponentPresentationType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: formDataEntryItem:txtName)
        if (body.currentDataEntryItemName() == null || body.currentDataEntryItemName().isEmpty()) { UiEffects.current().invalid("formDataEntryItem:txtName", new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g64();
        if (gates.g28() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.getCurrentChoice().setLabel(body.currentChoiceLabel()); }
        if (gates.g28() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.getCurrentChoice().setValue(body.currentChoiceValue()); }
        bean.getCurrentDataEntryItem().setCode(body.currentDataEntryItemCode());
        bean.getCurrentDataEntryItem().setComponentDataType(body.currentDataEntryItemComponentDataType());
        bean.getCurrentDataEntryItem().setComponentPresentationType(body.currentDataEntryItemComponentPresentationType());
        bean.getCurrentDataEntryItem().setDescription(body.currentDataEntryItemDescription());
        bean.getCurrentDataEntryItem().setEditHtml(body.currentDataEntryItemEditHtml());
        bean.getCurrentDataEntryItem().setName(body.currentDataEntryItemName());
        bean.getCurrentDataEntryItem().setOffLabel(body.currentDataEntryItemOffLabel());
        bean.getCurrentDataEntryItem().setOnLabel(body.currentDataEntryItemOnLabel());
        bean.getCurrentDataEntryItem().setPlaceholder(body.currentDataEntryItemPlaceholder());
        bean.getCurrentDataEntryItem().setRequired(body.currentDataEntryItemRequired());
        bean.getCurrentDataEntryItem().setViewHtml(body.currentDataEntryItemViewHtml());
        bean.saveDataEntryComponentOfForm();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DesignComponentControllerSaveDataEntryComponentOfFormRequest(String currentChoiceLabel, String currentChoiceValue, String currentDataEntryItemCode, ComponentDataType currentDataEntryItemComponentDataType, ComponentPresentationType currentDataEntryItemComponentPresentationType, String currentDataEntryItemDescription, String currentDataEntryItemEditHtml, String currentDataEntryItemName, String currentDataEntryItemOffLabel, String currentDataEntryItemOnLabel, String currentDataEntryItemPlaceholder, boolean currentDataEntryItemRequired, String currentDataEntryItemViewHtml) {}

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/designComponentController/navigateToEditDataEntryForm")
    public ResponseEntity<Void> apiDesigncomponentcontrollerNavigatetoeditdataentryform() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        bean.navigateToEditDataEntryForm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/designComponentController/currentChoice")
    public ResponseEntity<DesignComponentControllerCurrentChoiceView> apiDesigncomponentcontrollerCurrentchoice() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        return ResponseEntity.ok(toDesignComponentControllerCurrentChoiceView(bean.getCurrentChoice()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DesignComponentControllerCurrentChoiceView(String label, String value) {}

    private static DesignComponentControllerCurrentChoiceView toDesignComponentControllerCurrentChoiceView(DesignComponentChoice source) {
        return source == null ? null : new DesignComponentControllerCurrentChoiceView(source.getLabel(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designComponentController/navigateToAddComponentsToDataEntryForm")
    public ResponseEntity<?> apiDesigncomponentcontrollerNavigatetoaddcomponentstodataentryform(@RequestBody DesignComponentControllerNavigateToAddComponentsToDataEntryFormRequest body) {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: formDataEntryForm:txtName)
        if (body.currentDataEntryFormName() == null || body.currentDataEntryFormName().isEmpty()) { UiEffects.current().invalid("formDataEntryForm:txtName", new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrentDataEntryForm().setDescription(body.currentDataEntryFormDescription());
        bean.getCurrentDataEntryForm().setFormCssClass(body.currentDataEntryFormFormCssClass());
        bean.getCurrentDataEntryForm().setName(body.currentDataEntryFormName());
        bean.navigateToAddComponentsToDataEntryForm();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DesignComponentControllerNavigateToAddComponentsToDataEntryFormRequest(String currentDataEntryFormDescription, String currentDataEntryFormFormCssClass, String currentDataEntryFormName) {}

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/designComponentController/listOfDataEntryForms")
    public ResponseEntity<List<DesignComponentControllerListOfDataEntryFormsView>> apiDesigncomponentcontrollerListofdataentryforms() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        List<DesignComponent> legacyItems = bean.getListOfDataEntryForms();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDesignComponentControllerListOfDataEntryFormsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DesignComponentControllerListOfDataEntryFormsView(String description, String name) {}

    private static DesignComponentControllerListOfDataEntryFormsView toDesignComponentControllerListOfDataEntryFormsView(DesignComponent source) {
        return source == null ? null : new DesignComponentControllerListOfDataEntryFormsView(source.getDescription(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/designComponentController/componentDataTypes")
    public ResponseEntity<List<Map<String, String>>> apiDesigncomponentcontrollerComponentdatatypes() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        var optionSource = bean.getComponentDataTypes();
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

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/designComponentController/currentDataEntryForm")
    public ResponseEntity<DesignComponentControllerCurrentDataEntryFormView> apiDesigncomponentcontrollerCurrentdataentryform() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        return ResponseEntity.ok(toDesignComponentControllerCurrentDataEntryFormView(bean.getCurrentDataEntryForm()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DesignComponentControllerCurrentDataEntryFormView(String description, String formCssClass, String name) {}

    private static DesignComponentControllerCurrentDataEntryFormView toDesignComponentControllerCurrentDataEntryFormView(DesignComponent source) {
        return source == null ? null : new DesignComponentControllerCurrentDataEntryFormView(source.getDescription(), source.getFormCssClass(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/designComponentController/navigateToListDataEntryForms")
    public ResponseEntity<Void> apiDesigncomponentcontrollerNavigatetolistdataentryforms() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        bean.navigateToListDataEntryForms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.DesignComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/designComponentController/currentItemChoices")
    public ResponseEntity<List<DesignComponentControllerCurrentItemChoicesView>> apiDesigncomponentcontrollerCurrentitemchoices() {
        DesignComponentController bean = designComponentControllerProvider.getObject();
        List<DesignComponentChoice> legacyItems = bean.getCurrentItemChoices();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDesignComponentControllerCurrentItemChoicesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DesignComponentControllerCurrentItemChoicesView(String label, Integer orderNo, String value) {}

    private static DesignComponentControllerCurrentItemChoicesView toDesignComponentControllerCurrentItemChoicesView(DesignComponentChoice source) {
        return source == null ? null : new DesignComponentControllerCurrentItemChoicesView(source.getLabel(), source.getOrderNo(), source.getValue());
    }
}
