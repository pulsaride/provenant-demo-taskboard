package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.BillDeptIdEditorController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.entity.Bill;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBillDeptIdEditorControllerEndpoints {

    private final ObjectProvider<BillDeptIdEditorController> billDeptIdEditorControllerProvider;

    public RhBillDeptIdEditorControllerEndpoints(ObjectProvider<BillDeptIdEditorController> billDeptIdEditorControllerProvider) {
        this.billDeptIdEditorControllerProvider = billDeptIdEditorControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillDeptIdEditorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billDeptIdEditorController/navigateToBillDeptIdEditor")
    public ResponseEntity<Void> apiBilldeptideditorcontrollerNavigatetobilldeptideditor() {
        BillDeptIdEditorController bean = billDeptIdEditorControllerProvider.getObject();
        bean.navigateToBillDeptIdEditor();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillDeptIdEditorController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billDeptIdEditorController/bills")
    public ResponseEntity<List<BillDeptIdEditorControllerBillsView>> apiBilldeptideditorcontrollerBills() {
        BillDeptIdEditorController bean = billDeptIdEditorControllerProvider.getObject();
        List<Bill> legacyItems = bean.getBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBillDeptIdEditorControllerBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BillDeptIdEditorControllerBillsView(BillTypeAtomic billTypeAtomic, String createdAt, String deptId, Long id) {}

    private static BillDeptIdEditorControllerBillsView toBillDeptIdEditorControllerBillsView(Bill source) {
        return source == null ? null : new BillDeptIdEditorControllerBillsView(source.getBillTypeAtomic(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDeptId(), source.getId());
    }
}
