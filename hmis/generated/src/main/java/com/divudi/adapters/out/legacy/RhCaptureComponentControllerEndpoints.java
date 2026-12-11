package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.web.CaptureComponentController;
import com.divudi.core.entity.web.CaptureComponent;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCaptureComponentControllerEndpoints {

    private final ObjectProvider<CaptureComponentController> captureComponentControllerProvider;

    public RhCaptureComponentControllerEndpoints(ObjectProvider<CaptureComponentController> captureComponentControllerProvider) {
        this.captureComponentControllerProvider = captureComponentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.web.CaptureComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/captureComponentController/navigateToEditCaptureComponent")
    public ResponseEntity<Void> apiCapturecomponentcontrollerNavigatetoeditcapturecomponent() {
        CaptureComponentController bean = captureComponentControllerProvider.getObject();
        bean.navigateToEditCaptureComponent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.CaptureComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/captureComponentController/navigateToStartDataEntry")
    public ResponseEntity<Void> apiCapturecomponentcontrollerNavigatetostartdataentry() {
        CaptureComponentController bean = captureComponentControllerProvider.getObject();
        bean.navigateToStartDataEntry();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.web.CaptureComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/captureComponentController/items")
    public ResponseEntity<List<CaptureComponentControllerItemsView>> apiCapturecomponentcontrollerItems() {
        CaptureComponentController bean = captureComponentControllerProvider.getObject();
        List<CaptureComponent> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCaptureComponentControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CaptureComponentControllerItemsView(String description, String name) {}

    private static CaptureComponentControllerItemsView toCaptureComponentControllerItemsView(CaptureComponent source) {
        return source == null ? null : new CaptureComponentControllerItemsView(source.getDescription(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.web.CaptureComponentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/captureComponentController/saveDataForm")
    public ResponseEntity<Void> apiCapturecomponentcontrollerSavedataform() {
        CaptureComponentController bean = captureComponentControllerProvider.getObject();
        bean.saveDataForm();
        return ResponseEntity.noContent().build();
    }
}
