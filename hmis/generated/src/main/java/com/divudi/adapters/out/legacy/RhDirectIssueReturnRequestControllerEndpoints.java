package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.DirectIssueReturnRequestController;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDirectIssueReturnRequestControllerEndpoints {

    private final ObjectProvider<DirectIssueReturnRequestController> directIssueReturnRequestControllerProvider;

    public RhDirectIssueReturnRequestControllerEndpoints(ObjectProvider<DirectIssueReturnRequestController> directIssueReturnRequestControllerProvider) {
        this.directIssueReturnRequestControllerProvider = directIssueReturnRequestControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectIssueReturnRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/directIssueReturnRequestController/selectedIssueBill")
    public ResponseEntity<DirectIssueReturnRequestControllerSelectedIssueBillView> apiDirectissuereturnrequestcontrollerSelectedissuebill() {
        DirectIssueReturnRequestController bean = directIssueReturnRequestControllerProvider.getObject();
        return ResponseEntity.ok(toDirectIssueReturnRequestControllerSelectedIssueBillView(bean.getSelectedIssueBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DirectIssueReturnRequestControllerSelectedIssueBillView(String deptId) {}

    private static DirectIssueReturnRequestControllerSelectedIssueBillView toDirectIssueReturnRequestControllerSelectedIssueBillView(Bill source) {
        return source == null ? null : new DirectIssueReturnRequestControllerSelectedIssueBillView(source.getDeptId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectIssueReturnRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/directIssueReturnRequestController/reject")
    public ResponseEntity<Void> apiDirectissuereturnrequestcontrollerReject(@RequestBody String body) {
        DirectIssueReturnRequestController bean = directIssueReturnRequestControllerProvider.getObject();
        bean.setRejectComment(body);
        bean.reject();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectIssueReturnRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/directIssueReturnRequestController/navigateToRequestAllPatients")
    public ResponseEntity<Void> apiDirectissuereturnrequestcontrollerNavigatetorequestallpatients() {
        DirectIssueReturnRequestController bean = directIssueReturnRequestControllerProvider.getObject();
        bean.navigateToRequestAllPatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectIssueReturnRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/directIssueReturnRequestController/rejectComment")
    public ResponseEntity<String> apiDirectissuereturnrequestcontrollerRejectcomment() {
        DirectIssueReturnRequestController bean = directIssueReturnRequestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRejectComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectIssueReturnRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/directIssueReturnRequestController/selectedRequestItems")
    public ResponseEntity<List<DirectIssueReturnRequestControllerSelectedRequestItemsView>> apiDirectissuereturnrequestcontrollerSelectedrequestitems() {
        DirectIssueReturnRequestController bean = directIssueReturnRequestControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getSelectedRequestItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDirectIssueReturnRequestControllerSelectedRequestItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DirectIssueReturnRequestControllerSelectedRequestItemsView(DirectIssueReturnRequestControllerSelectedRequestItemsItemView item, Double qty) {}

    private static DirectIssueReturnRequestControllerSelectedRequestItemsView toDirectIssueReturnRequestControllerSelectedRequestItemsView(BillItem source) {
        return source == null ? null : new DirectIssueReturnRequestControllerSelectedRequestItemsView(source.getItem() == null ? null : toDirectIssueReturnRequestControllerSelectedRequestItemsItemView(source.getItem()), source.getQty());
    }

    public record DirectIssueReturnRequestControllerSelectedRequestItemsItemView(String name) {}

    private static DirectIssueReturnRequestControllerSelectedRequestItemsItemView toDirectIssueReturnRequestControllerSelectedRequestItemsItemView(Item source) {
        return source == null ? null : new DirectIssueReturnRequestControllerSelectedRequestItemsItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectIssueReturnRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/directIssueReturnRequestController/comment")
    public ResponseEntity<String> apiDirectissuereturnrequestcontrollerComment() {
        DirectIssueReturnRequestController bean = directIssueReturnRequestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectIssueReturnRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/directIssueReturnRequestController/navigateToPendingRequests")
    public ResponseEntity<Void> apiDirectissuereturnrequestcontrollerNavigatetopendingrequests() {
        DirectIssueReturnRequestController bean = directIssueReturnRequestControllerProvider.getObject();
        bean.navigateToPendingRequests();
        return ResponseEntity.noContent().build();
    }
}
