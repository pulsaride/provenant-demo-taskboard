package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.opd.OpdOrderController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdOrderControllerEndpoints {

    private final ObjectProvider<OpdOrderController> opdOrderControllerProvider;

    public RhOpdOrderControllerEndpoints(ObjectProvider<OpdOrderController> opdOrderControllerProvider) {
        this.opdOrderControllerProvider = opdOrderControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdOrderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdOrderController/navigateToNewOpdOrder")
    public ResponseEntity<Void> apiOpdordercontrollerNavigatetonewopdorder() {
        OpdOrderController bean = opdOrderControllerProvider.getObject();
        bean.navigateToNewOpdOrder();
        return ResponseEntity.noContent().build();
    }
}
