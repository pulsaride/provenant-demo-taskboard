package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.web.WebTemplateController;
import com.divudi.core.entity.web.WebTemplate;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhWebTemplateControllerEndpoints {

    private final ObjectProvider<WebTemplateController> webTemplateControllerProvider;

    public RhWebTemplateControllerEndpoints(ObjectProvider<WebTemplateController> webTemplateControllerProvider) {
        this.webTemplateControllerProvider = webTemplateControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.web.WebTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webTemplateController/items")
    public ResponseEntity<List<WebTemplateControllerItemsView>> apiWebtemplatecontrollerItems() {
        WebTemplateController bean = webTemplateControllerProvider.getObject();
        List<WebTemplate> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toWebTemplateControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WebTemplateControllerItemsView(String description, String name) {}

    private static WebTemplateControllerItemsView toWebTemplateControllerItemsView(WebTemplate source) {
        return source == null ? null : new WebTemplateControllerItemsView(source.getDescription(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.web.WebTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webTemplateController/navigateToListWebTemplates")
    public ResponseEntity<Void> apiWebtemplatecontrollerNavigatetolistwebtemplates() {
        WebTemplateController bean = webTemplateControllerProvider.getObject();
        bean.navigateToListWebTemplates();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.WebTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webTemplateController/navigateToEditTemplate")
    public ResponseEntity<Void> apiWebtemplatecontrollerNavigatetoedittemplate() {
        WebTemplateController bean = webTemplateControllerProvider.getObject();
        bean.navigateToEditTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.WebTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webTemplateController/navigateToAddNewTemplate")
    public ResponseEntity<Void> apiWebtemplatecontrollerNavigatetoaddnewtemplate() {
        WebTemplateController bean = webTemplateControllerProvider.getObject();
        bean.navigateToAddNewTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.WebTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webTemplateController/saveCurrent")
    public ResponseEntity<Void> apiWebtemplatecontrollerSavecurrent(@RequestBody WebTemplate body) {
        WebTemplateController bean = webTemplateControllerProvider.getObject();
        bean.setCurrent(body);
        bean.saveCurrent();
        return ResponseEntity.noContent().build();
    }
}
