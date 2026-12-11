package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.WebUserRoleUserController;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhWebUserRoleUserControllerEndpoints {

    private final ObjectProvider<WebUserRoleUserController> webUserRoleUserControllerProvider;

    public RhWebUserRoleUserControllerEndpoints(ObjectProvider<WebUserRoleUserController> webUserRoleUserControllerProvider) {
        this.webUserRoleUserControllerProvider = webUserRoleUserControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserRoleUserController/departments")
    public ResponseEntity<List<Map<String, String>>> apiWebuserroleusercontrollerDepartments() {
        WebUserRoleUserController bean = webUserRoleUserControllerProvider.getObject();
        var optionSource = bean.getDepartments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.WebUserRoleUserController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/webUserRoleUserController/users")
    public ResponseEntity<List<Map<String, String>>> apiWebuserroleusercontrollerUsers() {
        WebUserRoleUserController bean = webUserRoleUserControllerProvider.getObject();
        var optionSource = bean.getUsers();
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
}
