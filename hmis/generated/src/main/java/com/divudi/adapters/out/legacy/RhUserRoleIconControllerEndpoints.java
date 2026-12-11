package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.UserIconController;
import com.divudi.bean.common.UserRoleIconController;
import com.divudi.domain.core.data.Icon;
import com.divudi.core.entity.UserIcon;
import com.divudi.core.entity.WebUserRole;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhUserRoleIconControllerEndpoints {

    private final ObjectProvider<UserIconController> userIconControllerProvider;
    private final ObjectProvider<UserRoleIconController> userRoleIconControllerProvider;

    public RhUserRoleIconControllerEndpoints(ObjectProvider<UserIconController> userIconControllerProvider, ObjectProvider<UserRoleIconController> userRoleIconControllerProvider) {
        this.userIconControllerProvider = userIconControllerProvider;
        this.userRoleIconControllerProvider = userRoleIconControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleIconController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleIconController/fillUserRoleIcon")
    public ResponseEntity<Void> apiUserroleiconcontrollerFilluserroleicon(@RequestBody Icon body) {
        UserRoleIconController bean = userRoleIconControllerProvider.getObject();
        UserIconController userIconControllerBean = userIconControllerProvider.getObject();
        {
            var allowedOptions = userIconControllerBean.getIcons();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setIcon(body);
        bean.fillUserRoleIcon();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleIconController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleIconController/userIcons")
    public ResponseEntity<List<UserRoleIconControllerUserIconsView>> apiUserroleiconcontrollerUsericons() {
        UserRoleIconController bean = userRoleIconControllerProvider.getObject();
        List<UserIcon> legacyItems = bean.getUserIcons();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toUserRoleIconControllerUserIconsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserRoleIconControllerUserIconsView(Icon icon, Long id, double orderNumber) {}

    private static UserRoleIconControllerUserIconsView toUserRoleIconControllerUserIconsView(UserIcon source) {
        return source == null ? null : new UserRoleIconControllerUserIconsView(source.getIcon(), source.getId(), source.getOrderNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleIconController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleIconController/userRole")
    public ResponseEntity<UserRoleIconControllerUserRoleView> apiUserroleiconcontrollerUserrole() {
        UserRoleIconController bean = userRoleIconControllerProvider.getObject();
        return ResponseEntity.ok(toUserRoleIconControllerUserRoleView(bean.getUserRole()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserRoleIconControllerUserRoleView(String name) {}

    private static UserRoleIconControllerUserRoleView toUserRoleIconControllerUserRoleView(WebUserRole source) {
        return source == null ? null : new UserRoleIconControllerUserRoleView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleIconController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleIconController/moveSelectedUserIconUp")
    public ResponseEntity<Void> apiUserroleiconcontrollerMoveselectedusericonup(@RequestBody Icon body) {
        UserRoleIconController bean = userRoleIconControllerProvider.getObject();
        UserIconController userIconControllerBean = userIconControllerProvider.getObject();
        {
            var allowedOptions = userIconControllerBean.getIcons();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setIcon(body);
        bean.moveSelectedUserIconUp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleIconController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleIconController/addUserRoleIcon")
    public ResponseEntity<Void> apiUserroleiconcontrollerAdduserroleicon(@RequestBody Icon body) {
        UserRoleIconController bean = userRoleIconControllerProvider.getObject();
        UserIconController userIconControllerBean = userIconControllerProvider.getObject();
        {
            var allowedOptions = userIconControllerBean.getIcons();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setIcon(body);
        bean.addUserRoleIcon();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleIconController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleIconController/removeUserIcon")
    public ResponseEntity<Void> apiUserroleiconcontrollerRemoveusericon(@RequestBody Icon body) {
        UserRoleIconController bean = userRoleIconControllerProvider.getObject();
        UserIconController userIconControllerBean = userIconControllerProvider.getObject();
        {
            var allowedOptions = userIconControllerBean.getIcons();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setIcon(body);
        bean.removeUserIcon();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleIconController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleIconController/moveSelectedUserIconDown")
    public ResponseEntity<Void> apiUserroleiconcontrollerMoveselectedusericondown(@RequestBody Icon body) {
        UserRoleIconController bean = userRoleIconControllerProvider.getObject();
        UserIconController userIconControllerBean = userIconControllerProvider.getObject();
        {
            var allowedOptions = userIconControllerBean.getIcons();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setIcon(body);
        bean.moveSelectedUserIconDown();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleIconController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleIconController/icon")
    public ResponseEntity<Icon> apiUserroleiconcontrollerIcon() {
        UserRoleIconController bean = userRoleIconControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIcon());
    }
}
