package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.DisposalReturnWorkflowController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDisposalReturnWorkflowControllerEndpoints {

    private final ObjectProvider<DisposalReturnWorkflowController> disposalReturnWorkflowControllerProvider;

    public RhDisposalReturnWorkflowControllerEndpoints(ObjectProvider<DisposalReturnWorkflowController> disposalReturnWorkflowControllerProvider) {
        this.disposalReturnWorkflowControllerProvider = disposalReturnWorkflowControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/disposalReturnWorkflowController/navigateToCreateDisposalReturn")
    public ResponseEntity<Void> apiDisposalreturnworkflowcontrollerNavigatetocreatedisposalreturn() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        bean.navigateToCreateDisposalReturn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/disposalReturnWorkflowController/fillDisposalReturnsToFinalize")
    public ResponseEntity<Void> apiDisposalreturnworkflowcontrollerFilldisposalreturnstofinalize() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        bean.fillDisposalReturnsToFinalize();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/disposalReturnWorkflowController/navigateToCompletedDisposalReturns")
    public ResponseEntity<Void> apiDisposalreturnworkflowcontrollerNavigatetocompleteddisposalreturns() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        bean.navigateToCompletedDisposalReturns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/disposalReturnWorkflowController/makeNull")
    public ResponseEntity<Void> apiDisposalreturnworkflowcontrollerMakenull() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/disposalReturnWorkflowController/navigateToApproveDisposalReturn")
    public ResponseEntity<Void> apiDisposalreturnworkflowcontrollerNavigatetoapprovedisposalreturn() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        bean.navigateToApproveDisposalReturn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/disposalReturnWorkflowController/fillDisposalReturnsToApprove")
    public ResponseEntity<Void> apiDisposalreturnworkflowcontrollerFilldisposalreturnstoapprove() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        bean.fillDisposalReturnsToApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/disposalReturnWorkflowController/navigateToFinalizeDisposalReturn")
    public ResponseEntity<Void> apiDisposalreturnworkflowcontrollerNavigatetofinalizedisposalreturn() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        bean.navigateToFinalizeDisposalReturn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/disposalReturnWorkflowController/toDate")
    public ResponseEntity<Date> apiDisposalreturnworkflowcontrollerTodate() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DisposalReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/disposalReturnWorkflowController/fromDate")
    public ResponseEntity<Date> apiDisposalreturnworkflowcontrollerFromdate() {
        DisposalReturnWorkflowController bean = disposalReturnWorkflowControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
