package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.BillExpenseController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBillExpenseControllerEndpoints {

    private final ObjectProvider<BillExpenseController> billExpenseControllerProvider;

    public RhBillExpenseControllerEndpoints(ObjectProvider<BillExpenseController> billExpenseControllerProvider) {
        this.billExpenseControllerProvider = billExpenseControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillExpenseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billExpenseController/delete")
    public ResponseEntity<Void> apiBillexpensecontrollerDelete(@RequestBody BillExpenseControllerDeleteRequest body) {
        BillExpenseController bean = billExpenseControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setConsideredForCosting(body.currentConsideredForCosting());
        bean.getCurrent().setFullName(body.currentFullName());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPrintName(body.currentPrintName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillExpenseControllerDeleteRequest(String currentCode, boolean currentConsideredForCosting, String currentFullName, String currentName, String currentPrintName) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillExpenseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billExpenseController/navigateToManageBillExpenses")
    public ResponseEntity<Void> apiBillexpensecontrollerNavigatetomanagebillexpenses() {
        BillExpenseController bean = billExpenseControllerProvider.getObject();
        bean.navigateToManageBillExpenses();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillExpenseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billExpenseController/saveSelected")
    public ResponseEntity<Void> apiBillexpensecontrollerSaveselected(@RequestBody BillExpenseControllerSaveSelectedRequest body) {
        BillExpenseController bean = billExpenseControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setConsideredForCosting(body.currentConsideredForCosting());
        bean.getCurrent().setFullName(body.currentFullName());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPrintName(body.currentPrintName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillExpenseControllerSaveSelectedRequest(String currentCode, boolean currentConsideredForCosting, String currentFullName, String currentName, String currentPrintName) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillExpenseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billExpenseController/prepareAdd")
    public ResponseEntity<Void> apiBillexpensecontrollerPrepareadd(@RequestBody BillExpenseControllerPrepareAddRequest body) {
        BillExpenseController bean = billExpenseControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setConsideredForCosting(body.currentConsideredForCosting());
        bean.getCurrent().setFullName(body.currentFullName());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPrintName(body.currentPrintName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillExpenseControllerPrepareAddRequest(String currentCode, boolean currentConsideredForCosting, String currentFullName, String currentName, String currentPrintName) {}
}
