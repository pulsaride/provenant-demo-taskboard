package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InpatientEventHistoryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInpatientEventHistoryControllerEndpoints {

    private final ObjectProvider<InpatientEventHistoryController> inpatientEventHistoryControllerProvider;

    public RhInpatientEventHistoryControllerEndpoints(ObjectProvider<InpatientEventHistoryController> inpatientEventHistoryControllerProvider) {
        this.inpatientEventHistoryControllerProvider = inpatientEventHistoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientEventHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientEventHistoryController/loadTimeline")
    public ResponseEntity<Void> apiInpatienteventhistorycontrollerLoadtimeline() {
        InpatientEventHistoryController bean = inpatientEventHistoryControllerProvider.getObject();
        bean.loadTimeline();
        return ResponseEntity.noContent().build();
    }
}
