package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.ClinicalEntityController;
import com.divudi.bean.common.EnumController;
import com.divudi.domain.core.data.SymanticType;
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
public class RhClinicalEntityControllerEndpoints {

    private final ObjectProvider<ClinicalEntityController> clinicalEntityControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;

    public RhClinicalEntityControllerEndpoints(ObjectProvider<ClinicalEntityController> clinicalEntityControllerProvider, ObjectProvider<EnumController> enumControllerProvider) {
        this.clinicalEntityControllerProvider = clinicalEntityControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicalEntityController/ehnicity")
    public ResponseEntity<List<Map<String, String>>> apiClinicalentitycontrollerEhnicity() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        var optionSource = bean.getEhnicity();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicalEntityController/relationships")
    public ResponseEntity<List<Map<String, String>>> apiClinicalentitycontrollerRelationships() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        var optionSource = bean.getRelationships();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/delete")
    public ResponseEntity<?> apiClinicalentitycontrollerDelete(@RequestBody ClinicalEntityControllerDeleteRequest body) {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getSymanticTypes();
            if (body.currentSymanticType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentSymanticType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentSymanticType() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setSymanticType(body.currentSymanticType());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClinicalEntityControllerDeleteRequest(String currentCode, String currentDescreption, String currentName, SymanticType currentSymanticType) {}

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

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/navigateToManageRaces")
    public ResponseEntity<Void> apiClinicalentitycontrollerNavigatetomanageraces() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        bean.navigateToManageRaces();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicalEntityController/civilStatus")
    public ResponseEntity<List<Map<String, String>>> apiClinicalentitycontrollerCivilstatus() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        var optionSource = bean.getCivilStatus();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/navigateToManageBloodGroups")
    public ResponseEntity<Void> apiClinicalentitycontrollerNavigatetomanagebloodgroups() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        bean.navigateToManageBloodGroups();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicalEntityController/religion")
    public ResponseEntity<List<Map<String, String>>> apiClinicalentitycontrollerReligion() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        var optionSource = bean.getReligion();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/prepareAdd")
    public ResponseEntity<Void> apiClinicalentitycontrollerPrepareadd(@RequestBody ClinicalEntityControllerPrepareAddRequest body) {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getSymanticTypes();
            if (body.currentSymanticType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentSymanticType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setSymanticType(body.currentSymanticType());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClinicalEntityControllerPrepareAddRequest(String currentCode, String currentDescreption, String currentName, SymanticType currentSymanticType) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicalEntityController/bloodGroup")
    public ResponseEntity<List<Map<String, String>>> apiClinicalentitycontrollerBloodgroup() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        var optionSource = bean.getBloodGroup();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicalEntityController/occupation")
    public ResponseEntity<List<Map<String, String>>> apiClinicalentitycontrollerOccupation() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        var optionSource = bean.getOccupation();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/saveSelected")
    public ResponseEntity<Void> apiClinicalentitycontrollerSaveselected(@RequestBody ClinicalEntityControllerSaveSelectedRequest body) {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getSymanticTypes();
            if (body.currentSymanticType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentSymanticType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setSymanticType(body.currentSymanticType());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClinicalEntityControllerSaveSelectedRequest(String currentCode, String currentDescreption, String currentName, SymanticType currentSymanticType) {}

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/navigateToManageCivilStatuses")
    public ResponseEntity<Void> apiClinicalentitycontrollerNavigatetomanagecivilstatuses() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        bean.navigateToManageCivilStatuses();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/navigateToManageClinicalEntities")
    public ResponseEntity<Void> apiClinicalentitycontrollerNavigatetomanageclinicalentities() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        bean.navigateToManageClinicalEntities();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/navigateToManageOccupations")
    public ResponseEntity<Void> apiClinicalentitycontrollerNavigatetomanageoccupations() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        bean.navigateToManageOccupations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/clinicalEntityController/navigateToManageReligions")
    public ResponseEntity<Void> apiClinicalentitycontrollerNavigatetomanagereligions() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        bean.navigateToManageReligions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.ClinicalEntityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clinicalEntityController/races")
    public ResponseEntity<List<Map<String, String>>> apiClinicalentitycontrollerRaces() {
        ClinicalEntityController bean = clinicalEntityControllerProvider.getObject();
        var optionSource = bean.getRaces();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
