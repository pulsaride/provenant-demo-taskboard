package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.WebLanguageController;
import com.divudi.core.entity.WebLanguage;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhWebLanguageControllerEndpoints {

    private final ObjectProvider<WebLanguageController> webLanguageControllerProvider;

    public RhWebLanguageControllerEndpoints(ObjectProvider<WebLanguageController> webLanguageControllerProvider) {
        this.webLanguageControllerProvider = webLanguageControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebLanguageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webLanguageController/toDeleteWebLanguage")
    public ResponseEntity<Void> apiWeblanguagecontrollerTodeleteweblanguage() {
        WebLanguageController bean = webLanguageControllerProvider.getObject();
        bean.toDeleteWebLanguage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebLanguageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webLanguageController/saveSelected")
    public ResponseEntity<Void> apiWeblanguagecontrollerSaveselected(@RequestBody WebLanguage body) {
        WebLanguageController bean = webLanguageControllerProvider.getObject();
        bean.setSelected(body);
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebLanguageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webLanguageController/toEditWebLanguage")
    public ResponseEntity<Void> apiWeblanguagecontrollerToeditweblanguage() {
        WebLanguageController bean = webLanguageControllerProvider.getObject();
        bean.toEditWebLanguage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebLanguageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webLanguageController/toListWebLanguage")
    public ResponseEntity<Void> apiWeblanguagecontrollerTolistweblanguage() {
        WebLanguageController bean = webLanguageControllerProvider.getObject();
        bean.toListWebLanguage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebLanguageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webLanguageController/toAddNewWebLanguage")
    public ResponseEntity<Void> apiWeblanguagecontrollerToaddnewweblanguage() {
        WebLanguageController bean = webLanguageControllerProvider.getObject();
        bean.toAddNewWebLanguage();
        return ResponseEntity.noContent().build();
    }
}
