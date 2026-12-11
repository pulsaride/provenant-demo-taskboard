package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.WebUserRoleController;
import com.divudi.domain.core.data.LoginPage;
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
public class RhWebUserRoleControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<WebUserRoleController> webUserRoleControllerProvider;

    public RhWebUserRoleControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<WebUserRoleController> webUserRoleControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.webUserRoleControllerProvider = webUserRoleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserRoleController/deleteCurrent")
    public ResponseEntity<Void> apiWebuserrolecontrollerDeletecurrent(@RequestBody WebUserRoleControllerDeleteCurrentRequest body) {
        WebUserRoleController bean = webUserRoleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        boolean controlRendered0 = true;
        if (controlRendered0) { Object leaf = bean.getCurrent(); controlRendered0 = leaf != null; }
        if (controlRendered0) {
        {
            var allowedOptions = enumControllerBean.getLoginPages();
            if (body.currentLoginPage() != null && (allowedOptions == null || !allowedOptions.contains(body.currentLoginPage()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        bean.getCurrent().setDescription(body.currentDescription());
        boolean controlRendered0Again = true;
        if (controlRendered0Again) { Object leaf = bean.getCurrent(); controlRendered0Again = leaf != null; }
        if (controlRendered0 && controlRendered0Again) { bean.getCurrent().setLoginPage(body.currentLoginPage()); }
        bean.getCurrent().setName(body.currentName());
        bean.deleteCurrent();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WebUserRoleControllerDeleteCurrentRequest(String currentDescription, LoginPage currentLoginPage, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserRoleController/navigateToManageWebUserRolePrivileges")
    public ResponseEntity<Void> apiWebuserrolecontrollerNavigatetomanagewebuserroleprivileges(@RequestBody WebUserRoleControllerNavigateToManageWebUserRolePrivilegesRequest body) {
        WebUserRoleController bean = webUserRoleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        boolean controlRendered0 = true;
        if (controlRendered0) { Object leaf = bean.getCurrent(); controlRendered0 = leaf != null; }
        if (controlRendered0) {
        {
            var allowedOptions = enumControllerBean.getLoginPages();
            if (body.currentLoginPage() != null && (allowedOptions == null || !allowedOptions.contains(body.currentLoginPage()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        bean.getCurrent().setDescription(body.currentDescription());
        boolean controlRendered0Again = true;
        if (controlRendered0Again) { Object leaf = bean.getCurrent(); controlRendered0Again = leaf != null; }
        if (controlRendered0 && controlRendered0Again) { bean.getCurrent().setLoginPage(body.currentLoginPage()); }
        bean.getCurrent().setName(body.currentName());
        bean.navigateToManageWebUserRolePrivileges();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WebUserRoleControllerNavigateToManageWebUserRolePrivilegesRequest(String currentDescription, LoginPage currentLoginPage, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserRoleController/saveCurrent")
    public ResponseEntity<Void> apiWebuserrolecontrollerSavecurrent(@RequestBody WebUserRoleControllerSaveCurrentRequest body) {
        WebUserRoleController bean = webUserRoleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        boolean controlRendered0 = true;
        if (controlRendered0) { Object leaf = bean.getCurrent(); controlRendered0 = leaf != null; }
        if (controlRendered0) {
        {
            var allowedOptions = enumControllerBean.getLoginPages();
            if (body.currentLoginPage() != null && (allowedOptions == null || !allowedOptions.contains(body.currentLoginPage()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        bean.getCurrent().setDescription(body.currentDescription());
        boolean controlRendered0Again = true;
        if (controlRendered0Again) { Object leaf = bean.getCurrent(); controlRendered0Again = leaf != null; }
        if (controlRendered0 && controlRendered0Again) { bean.getCurrent().setLoginPage(body.currentLoginPage()); }
        bean.getCurrent().setName(body.currentName());
        bean.saveCurrent();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WebUserRoleControllerSaveCurrentRequest(String currentDescription, LoginPage currentLoginPage, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserRoleController/toAddNewUserRole")
    public ResponseEntity<Void> apiWebuserrolecontrollerToaddnewuserrole(@RequestBody WebUserRoleControllerToAddNewUserRoleRequest body) {
        WebUserRoleController bean = webUserRoleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        boolean controlRendered0 = true;
        if (controlRendered0) { Object leaf = bean.getCurrent(); controlRendered0 = leaf != null; }
        if (controlRendered0) {
        {
            var allowedOptions = enumControllerBean.getLoginPages();
            if (body.currentLoginPage() != null && (allowedOptions == null || !allowedOptions.contains(body.currentLoginPage()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        bean.getCurrent().setDescription(body.currentDescription());
        boolean controlRendered0Again = true;
        if (controlRendered0Again) { Object leaf = bean.getCurrent(); controlRendered0Again = leaf != null; }
        if (controlRendered0 && controlRendered0Again) { bean.getCurrent().setLoginPage(body.currentLoginPage()); }
        bean.getCurrent().setName(body.currentName());
        bean.toAddNewUserRole();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WebUserRoleControllerToAddNewUserRoleRequest(String currentDescription, LoginPage currentLoginPage, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserRoleController/navigateToManageWebUserRoleIcons")
    public ResponseEntity<Void> apiWebuserrolecontrollerNavigatetomanagewebuserroleicons(@RequestBody WebUserRoleControllerNavigateToManageWebUserRoleIconsRequest body) {
        WebUserRoleController bean = webUserRoleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        boolean controlRendered0 = true;
        if (controlRendered0) { Object leaf = bean.getCurrent(); controlRendered0 = leaf != null; }
        if (controlRendered0) {
        {
            var allowedOptions = enumControllerBean.getLoginPages();
            if (body.currentLoginPage() != null && (allowedOptions == null || !allowedOptions.contains(body.currentLoginPage()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        bean.getCurrent().setDescription(body.currentDescription());
        boolean controlRendered0Again = true;
        if (controlRendered0Again) { Object leaf = bean.getCurrent(); controlRendered0Again = leaf != null; }
        if (controlRendered0 && controlRendered0Again) { bean.getCurrent().setLoginPage(body.currentLoginPage()); }
        bean.getCurrent().setName(body.currentName());
        bean.navigateToManageWebUserRoleIcons();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WebUserRoleControllerNavigateToManageWebUserRoleIconsRequest(String currentDescription, LoginPage currentLoginPage, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserRoleController/navigateToManageWebUserTriggerSubscriptions")
    public ResponseEntity<Void> apiWebuserrolecontrollerNavigatetomanagewebusertriggersubscriptions(@RequestBody WebUserRoleControllerNavigateToManageWebUserTriggerSubscriptionsRequest body) {
        WebUserRoleController bean = webUserRoleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        boolean controlRendered0 = true;
        if (controlRendered0) { Object leaf = bean.getCurrent(); controlRendered0 = leaf != null; }
        if (controlRendered0) {
        {
            var allowedOptions = enumControllerBean.getLoginPages();
            if (body.currentLoginPage() != null && (allowedOptions == null || !allowedOptions.contains(body.currentLoginPage()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        bean.getCurrent().setDescription(body.currentDescription());
        boolean controlRendered0Again = true;
        if (controlRendered0Again) { Object leaf = bean.getCurrent(); controlRendered0Again = leaf != null; }
        if (controlRendered0 && controlRendered0Again) { bean.getCurrent().setLoginPage(body.currentLoginPage()); }
        bean.getCurrent().setName(body.currentName());
        bean.navigateToManageWebUserTriggerSubscriptions();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WebUserRoleControllerNavigateToManageWebUserTriggerSubscriptionsRequest(String currentDescription, LoginPage currentLoginPage, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserRoleController/items")
    public ResponseEntity<List<Map<String, String>>> apiWebuserrolecontrollerItems() {
        WebUserRoleController bean = webUserRoleControllerProvider.getObject();
        var optionSource = bean.getItems();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", WebUserRoleEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserRoleController/navigateToManageWebUserRoles")
    public ResponseEntity<Void> apiWebuserrolecontrollerNavigatetomanagewebuserroles() {
        WebUserRoleController bean = webUserRoleControllerProvider.getObject();
        bean.navigateToManageWebUserRoles();
        return ResponseEntity.noContent().build();
    }
}
