package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.ViewScopeDataTransferController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhViewScopeDataTransferControllerEndpoints {

    private final ObjectProvider<ViewScopeDataTransferController> viewScopeDataTransferControllerProvider;

    public RhViewScopeDataTransferControllerEndpoints(ObjectProvider<ViewScopeDataTransferController> viewScopeDataTransferControllerProvider) {
        this.viewScopeDataTransferControllerProvider = viewScopeDataTransferControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ViewScopeDataTransferController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/viewScopeDataTransferController/makeAdminFeesAsPreviousPage")
    public ResponseEntity<Void> apiViewscopedatatransfercontrollerMakeadminfeesaspreviouspage() {
        ViewScopeDataTransferController bean = viewScopeDataTransferControllerProvider.getObject();
        bean.makeAdminFeesAsPreviousPage();
        return ResponseEntity.noContent().build();
    }
}
