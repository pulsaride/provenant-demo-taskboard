package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.TransferIssueForRequestsController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.entity.Bill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTransferIssueForRequestsControllerEndpoints {

    private final ObjectProvider<TransferIssueForRequestsController> transferIssueForRequestsControllerProvider;

    public RhTransferIssueForRequestsControllerEndpoints(ObjectProvider<TransferIssueForRequestsController> transferIssueForRequestsControllerProvider) {
        this.transferIssueForRequestsControllerProvider = transferIssueForRequestsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueForRequestsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferIssueForRequestsController/requestedBill")
    public ResponseEntity<TransferIssueForRequestsControllerRequestedBillView> apiTransferissueforrequestscontrollerRequestedbill() {
        TransferIssueForRequestsController bean = transferIssueForRequestsControllerProvider.getObject();
        return ResponseEntity.ok(toTransferIssueForRequestsControllerRequestedBillView(bean.getRequestedBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TransferIssueForRequestsControllerRequestedBillView(DepartmentType departmentType) {}

    private static TransferIssueForRequestsControllerRequestedBillView toTransferIssueForRequestsControllerRequestedBillView(Bill source) {
        return source == null ? null : new TransferIssueForRequestsControllerRequestedBillView(source.getDepartmentType());
    }
}
