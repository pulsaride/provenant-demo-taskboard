package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.IouTrackController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhIouTrackControllerEndpoints {

    private final ObjectProvider<IouTrackController> iouTrackControllerProvider;

    public RhIouTrackControllerEndpoints(ObjectProvider<IouTrackController> iouTrackControllerProvider) {
        this.iouTrackControllerProvider = iouTrackControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouTrackController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouTrackController/toDate")
    public ResponseEntity<Date> apiIoutrackcontrollerTodate() {
        IouTrackController bean = iouTrackControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouTrackController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/iouTrackController/navigateToTrackIous")
    public ResponseEntity<Void> apiIoutrackcontrollerNavigatetotrackious() {
        IouTrackController bean = iouTrackControllerProvider.getObject();
        bean.navigateToTrackIous();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouTrackController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouTrackController/fromDate")
    public ResponseEntity<Date> apiIoutrackcontrollerFromdate() {
        IouTrackController bean = iouTrackControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.IouTrackController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/iouTrackController/status")
    public ResponseEntity<String> apiIoutrackcontrollerStatus() {
        IouTrackController bean = iouTrackControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStatus());
    }
}
