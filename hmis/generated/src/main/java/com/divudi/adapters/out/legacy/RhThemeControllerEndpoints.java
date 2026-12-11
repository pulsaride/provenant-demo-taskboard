package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.ThemeController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhThemeControllerEndpoints {

    private final ObjectProvider<ThemeController> themeControllerProvider;

    public RhThemeControllerEndpoints(ObjectProvider<ThemeController> themeControllerProvider) {
        this.themeControllerProvider = themeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ThemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/themeController/theme")
    public ResponseEntity<String> apiThemecontrollerTheme() {
        ThemeController bean = themeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTheme());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ThemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/themeController/navigateToChangeOwnTheme")
    public ResponseEntity<Void> apiThemecontrollerNavigatetochangeowntheme() {
        ThemeController bean = themeControllerProvider.getObject();
        bean.navigateToChangeOwnTheme();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ThemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/themeController/saveTheme")
    public ResponseEntity<Void> apiThemecontrollerSavetheme(@RequestBody String body) {
        ThemeController bean = themeControllerProvider.getObject();
        bean.setTheme(body);
        bean.saveTheme();
        return ResponseEntity.noContent().build();
    }
}
