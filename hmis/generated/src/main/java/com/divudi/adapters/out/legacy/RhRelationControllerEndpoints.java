package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.RelationController;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRelationControllerEndpoints {

    private final ObjectProvider<RelationController> relationControllerProvider;

    public RhRelationControllerEndpoints(ObjectProvider<RelationController> relationControllerProvider) {
        this.relationControllerProvider = relationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.RelationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/relationController/prepareAdd")
    public ResponseEntity<Void> apiRelationcontrollerPrepareadd(@RequestBody RelationControllerPrepareAddRequest body) {
        RelationController bean = relationControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RelationControllerPrepareAddRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.RelationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/relationController/delete")
    public ResponseEntity<?> apiRelationcontrollerDelete(@RequestBody RelationControllerDeleteRequest body) {
        RelationController bean = relationControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentName() == null || body.currentName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RelationControllerDeleteRequest(String currentCode, String currentName) {}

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

    // delegates to the retained backing bean com.divudi.bean.common.RelationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/relationController/saveSelected")
    public ResponseEntity<Void> apiRelationcontrollerSaveselected(@RequestBody RelationControllerSaveSelectedRequest body) {
        RelationController bean = relationControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RelationControllerSaveSelectedRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.RelationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/relationController/update")
    public ResponseEntity<Void> apiRelationcontrollerUpdate() {
        RelationController bean = relationControllerProvider.getObject();
        bean.update();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RelationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/relationController/destroy")
    public ResponseEntity<Void> apiRelationcontrollerDestroy() {
        RelationController bean = relationControllerProvider.getObject();
        bean.destroy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RelationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/relationController/fillItems")
    public ResponseEntity<Void> apiRelationcontrollerFillitems(@RequestBody RelationControllerFillItemsRequest body) {
        RelationController bean = relationControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setName(body.currentName());
        bean.fillItems();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RelationControllerFillItemsRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.RelationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/relationController/create")
    public ResponseEntity<Void> apiRelationcontrollerCreate() {
        RelationController bean = relationControllerProvider.getObject();
        bean.create();
        return ResponseEntity.noContent().build();
    }
}
