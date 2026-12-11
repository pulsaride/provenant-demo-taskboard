package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.Dashboard;
import com.divudi.domain.core.data.LoginPage;
import com.divudi.core.entity.WebUserDashboard;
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
public class RhWebUserControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<WebUserController> webUserControllerProvider;

    public RhWebUserControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<WebUserController> webUserControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.webUserControllerProvider = webUserControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToListRetiredUsers")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetolistretiredusers() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToListRetiredUsers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/toManageDrawers")
    public ResponseEntity<Void> apiWebusercontrollerTomanagedrawers() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.toManageDrawers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToListUsers")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetolistusers() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToListUsers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageUsers")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanageusers() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageUsers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageSignature")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanagesignature() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageSignature();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageUserRole")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanageuserrole() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageUserRole();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/output")
    public ResponseEntity<String> apiWebusercontrollerOutput() {
        WebUserController bean = webUserControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOutput());
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/items")
    public ResponseEntity<List<Map<String, String>>> apiWebusercontrollerItems() {
        WebUserController bean = webUserControllerProvider.getObject();
        var optionSource = bean.getItems();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", WebUserEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToEditUser")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetoedituser() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToEditUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManagePaymentSchemes")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanagepaymentschemes() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManagePaymentSchemes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/loginPage")
    public ResponseEntity<LoginPage> apiWebusercontrollerLoginpage() {
        WebUserController bean = webUserControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLoginPage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/removeUser")
    public ResponseEntity<Void> apiWebusercontrollerRemoveuser() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.removeUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManagePrivileges")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanageprivileges() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManagePrivileges();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageUserIconsTree")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanageusericonstree() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageUserIconsTree();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/cancelRetirement")
    public ResponseEntity<Void> apiWebusercontrollerCancelretirement() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.cancelRetirement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/removeMultipleUsers")
    public ResponseEntity<Void> apiWebusercontrollerRemovemultipleusers() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.removeMultipleUsers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToEditPasswordByAdmin")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetoeditpasswordbyadmin() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToEditPasswordByAdmin();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/createOnlyUser")
    public ResponseEntity<Boolean> apiWebusercontrollerCreateonlyuser() {
        WebUserController bean = webUserControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreateOnlyUser());
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageRoutes")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanageroutes() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageRoutes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/toManageSignature")
    public ResponseEntity<Void> apiWebusercontrollerTomanagesignature() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.toManageSignature();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/removeWebUserDashboard")
    public ResponseEntity<Void> apiWebusercontrollerRemovewebuserdashboard(@RequestBody Dashboard body) {
        WebUserController bean = webUserControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getDashboardTypes();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDashboard(body);
        bean.removeWebUserDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageUsersWithoutStaff")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanageuserswithoutstaff() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageUsersWithoutStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageUserIcons")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanageusericons() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageUserIcons();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/createOnlyUserForExsistingUser")
    public ResponseEntity<Boolean> apiWebusercontrollerCreateonlyuserforexsistinguser() {
        WebUserController bean = webUserControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreateOnlyUserForExsistingUser());
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToSelectedSignatureType")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetoselectedsignaturetype() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToSelectedSignatureType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/addStaffStaffCodesFromCodes")
    public ResponseEntity<Void> apiWebusercontrollerAddstaffstaffcodesfromcodes() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.addStaffStaffCodesFromCodes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/createWebUserDrawers")
    public ResponseEntity<Void> apiWebusercontrollerCreatewebuserdrawers() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.createWebUserDrawers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageDepartments")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanagedepartments() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageDepartments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/backToViewUsers")
    public ResponseEntity<Void> apiWebusercontrollerBacktoviewusers() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.backToViewUsers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/webUserDashboards")
    public ResponseEntity<List<WebUserControllerWebUserDashboardsView>> apiWebusercontrollerWebuserdashboards() {
        WebUserController bean = webUserControllerProvider.getObject();
        List<WebUserDashboard> legacyItems = bean.getWebUserDashboards();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toWebUserControllerWebUserDashboardsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WebUserControllerWebUserDashboardsView(Dashboard dashboard) {}

    private static WebUserControllerWebUserDashboardsView toWebUserControllerWebUserDashboardsView(WebUserDashboard source) {
        return source == null ? null : new WebUserControllerWebUserDashboardsView(source.getDashboard());
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/toManageDashboards")
    public ResponseEntity<Void> apiWebusercontrollerTomanagedashboards() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.toManageDashboards();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToRemoveMultipleUsers")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetoremovemultipleusers() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToRemoveMultipleUsers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/webUserController/completeUser")
    public ResponseEntity<List<Map<String, String>>> apiWebusercontrollerCompleteuser(@RequestParam(name = "query", required = false) String query) {
        WebUserController bean = webUserControllerProvider.getObject();
        var optionSource = bean.completeUser(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", WebUserEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/addWebUserCodesFromUserNames")
    public ResponseEntity<Void> apiWebusercontrollerAddwebusercodesfromusernames() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.addWebUserCodesFromUserNames();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/addStaffCodesFromUserCodes")
    public ResponseEntity<Void> apiWebusercontrollerAddstaffcodesfromusercodes() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.addStaffCodesFromUserCodes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/skipDevelopersPrivilege")
    public ResponseEntity<Boolean> apiWebusercontrollerSkipdevelopersprivilege() {
        WebUserController bean = webUserControllerProvider.getObject();
        return ResponseEntity.ok(bean.isSkipDevelopersPrivilege());
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageStaff")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanagestaff() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/selectText")
    public ResponseEntity<String> apiWebusercontrollerSelecttext() {
        WebUserController bean = webUserControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToAddNewUser")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetoaddnewuser() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToAddNewUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/backToManageSignatureType")
    public ResponseEntity<Void> apiWebusercontrollerBacktomanagesignaturetype() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.backToManageSignatureType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/addWebUserDashboard")
    public ResponseEntity<Void> apiWebusercontrollerAddwebuserdashboard(@RequestBody Dashboard body) {
        WebUserController bean = webUserControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getDashboardTypes();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDashboard(body);
        bean.addWebUserDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/toManageUserPreferences")
    public ResponseEntity<Void> apiWebusercontrollerTomanageuserpreferences() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.toManageUserPreferences();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/webUserController/navigateToManageUserSubscriptions")
    public ResponseEntity<Void> apiWebusercontrollerNavigatetomanageusersubscriptions() {
        WebUserController bean = webUserControllerProvider.getObject();
        bean.navigateToManageUserSubscriptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserController/dashboard")
    public ResponseEntity<Dashboard> apiWebusercontrollerDashboard() {
        WebUserController bean = webUserControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDashboard());
    }
}
