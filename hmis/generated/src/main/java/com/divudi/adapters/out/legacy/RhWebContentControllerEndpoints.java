package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.WebContentController;
import com.divudi.domain.core.data.WebContentType;
import com.divudi.core.entity.WebContent;
import com.divudi.core.entity.WebLanguage;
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
public class RhWebContentControllerEndpoints {

    private final ObjectProvider<WebContentController> webContentControllerProvider;

    public RhWebContentControllerEndpoints(ObjectProvider<WebContentController> webContentControllerProvider) {
        this.webContentControllerProvider = webContentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebContentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webContentController/toEditWebContent")
    public ResponseEntity<Void> apiWebcontentcontrollerToeditwebcontent() {
        WebContentController bean = webContentControllerProvider.getObject();
        bean.toEditWebContent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebContentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webContentController/items")
    public ResponseEntity<List<WebContentControllerItemsView>> apiWebcontentcontrollerItems() {
        WebContentController bean = webContentControllerProvider.getObject();
        List<WebContent> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toWebContentControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WebContentControllerItemsView(String longContext, String name, String shortContext, WebContentType type, WebContentControllerItemsWebLanguageView webLanguage) {}

    private static WebContentControllerItemsView toWebContentControllerItemsView(WebContent source) {
        return source == null ? null : new WebContentControllerItemsView(source.getLongContext(), source.getName(), source.getShortContext(), source.getType(), source.getWebLanguage() == null ? null : toWebContentControllerItemsWebLanguageView(source.getWebLanguage()));
    }

    public record WebContentControllerItemsWebLanguageView(String name) {}

    private static WebContentControllerItemsWebLanguageView toWebContentControllerItemsWebLanguageView(WebLanguage source) {
        return source == null ? null : new WebContentControllerItemsWebLanguageView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebContentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webContentController/toAddNewWebContent")
    public ResponseEntity<Void> apiWebcontentcontrollerToaddnewwebcontent() {
        WebContentController bean = webContentControllerProvider.getObject();
        bean.toAddNewWebContent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebContentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/webContentController/makeSelectedLanguageAsDisplayLanguage")
    public ResponseEntity<Void> apiWebcontentcontrollerMakeselectedlanguageasdisplaylanguage() {
        WebContentController bean = webContentControllerProvider.getObject();
        bean.makeSelectedLanguageAsDisplayLanguage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebContentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webContentController/saveSelected")
    public ResponseEntity<Void> apiWebcontentcontrollerSaveselected(@RequestBody WebContentControllerSaveSelectedRequest body) {
        WebContentController bean = webContentControllerProvider.getObject();
        bean.getSelected().setEnglish(body.selectedEnglish());
        bean.getSelected().setName(body.selectedName());
        bean.getSelected().setOrderNo(body.selectedOrderNo());
        bean.getSelected().setSinhala(body.selectedSinhala());
        bean.getSelected().setTamil(body.selectedTamil());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WebContentControllerSaveSelectedRequest(String selectedEnglish, String selectedName, double selectedOrderNo, String selectedSinhala, String selectedTamil) {}

    // delegates to the retained backing bean com.divudi.bean.common.WebContentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webContentController/toListWebContent")
    public ResponseEntity<Void> apiWebcontentcontrollerTolistwebcontent() {
        WebContentController bean = webContentControllerProvider.getObject();
        bean.toListWebContent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebContentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webContentController/toAddNewLongWebContent")
    public ResponseEntity<Void> apiWebcontentcontrollerToaddnewlongwebcontent() {
        WebContentController bean = webContentControllerProvider.getObject();
        bean.toAddNewLongWebContent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebContentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webContentController/toAddNewShortWebContent")
    public ResponseEntity<Void> apiWebcontentcontrollerToaddnewshortwebcontent() {
        WebContentController bean = webContentControllerProvider.getObject();
        bean.toAddNewShortWebContent();
        return ResponseEntity.noContent().build();
    }
}
