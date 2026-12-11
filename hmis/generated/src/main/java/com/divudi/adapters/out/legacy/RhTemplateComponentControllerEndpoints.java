package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.web.TemplateComponentController;
import com.divudi.core.entity.web.TemplateComponent;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTemplateComponentControllerEndpoints {

    private final ObjectProvider<TemplateComponentController> templateComponentControllerProvider;

    public RhTemplateComponentControllerEndpoints(ObjectProvider<TemplateComponentController> templateComponentControllerProvider) {
        this.templateComponentControllerProvider = templateComponentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.web.TemplateComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/templateComponentController/saveCurrent")
    public ResponseEntity<?> apiTemplatecomponentcontrollerSavecurrent(@RequestBody TemplateComponentControllerSaveCurrentRequest body) {
        TemplateComponentController bean = templateComponentControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentName() == null || body.currentName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveCurrent();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TemplateComponentControllerSaveCurrentRequest(String currentDescription, String currentName) {}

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

    // delegates to the retained backing bean com.divudi.bean.web.TemplateComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/templateComponentController/navigateToEditTemplateComponent")
    public ResponseEntity<Void> apiTemplatecomponentcontrollerNavigatetoedittemplatecomponent() {
        TemplateComponentController bean = templateComponentControllerProvider.getObject();
        bean.navigateToEditTemplateComponent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.TemplateComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/templateComponentController/navigateToAddNewTemplateComponent")
    public ResponseEntity<Void> apiTemplatecomponentcontrollerNavigatetoaddnewtemplatecomponent() {
        TemplateComponentController bean = templateComponentControllerProvider.getObject();
        bean.navigateToAddNewTemplateComponent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.TemplateComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/templateComponentController/navigateToListTemplateComponent")
    public ResponseEntity<Void> apiTemplatecomponentcontrollerNavigatetolisttemplatecomponent() {
        TemplateComponentController bean = templateComponentControllerProvider.getObject();
        bean.navigateToListTemplateComponent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.TemplateComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/templateComponentController/current")
    public ResponseEntity<TemplateComponentControllerCurrentView> apiTemplatecomponentcontrollerCurrent() {
        TemplateComponentController bean = templateComponentControllerProvider.getObject();
        return ResponseEntity.ok(toTemplateComponentControllerCurrentView(bean.getCurrent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TemplateComponentControllerCurrentView(String description, String name) {}

    private static TemplateComponentControllerCurrentView toTemplateComponentControllerCurrentView(TemplateComponent source) {
        return source == null ? null : new TemplateComponentControllerCurrentView(source.getDescription(), source.getName());
    }
}
