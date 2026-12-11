package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.PageAdminController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPageAdminControllerEndpoints {

    private final ObjectProvider<PageAdminController> pageAdminControllerProvider;

    public RhPageAdminControllerEndpoints(ObjectProvider<PageAdminController> pageAdminControllerProvider) {
        this.pageAdminControllerProvider = pageAdminControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PageAdminController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pageAdminController/navigateToPageSpecificPrivilegeManagement")
    public ResponseEntity<Void> apiPageadmincontrollerNavigatetopagespecificprivilegemanagement() {
        PageAdminController bean = pageAdminControllerProvider.getObject();
        bean.navigateToPageSpecificPrivilegeManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PageAdminController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pageAdminController/navigateToPageSpecificConfigManagement")
    public ResponseEntity<Void> apiPageadmincontrollerNavigatetopagespecificconfigmanagement() {
        PageAdminController bean = pageAdminControllerProvider.getObject();
        bean.navigateToPageSpecificConfigManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PageAdminController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pageAdminController/navigateToDepartmentConfigManagement")
    public ResponseEntity<Void> apiPageadmincontrollerNavigatetodepartmentconfigmanagement() {
        PageAdminController bean = pageAdminControllerProvider.getObject();
        bean.navigateToDepartmentConfigManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PageAdminController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pageAdminController/navigateBackToPage")
    public ResponseEntity<Void> apiPageadmincontrollerNavigatebacktopage() {
        PageAdminController bean = pageAdminControllerProvider.getObject();
        bean.navigateBackToPage();
        return ResponseEntity.noContent().build();
    }
}
