package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.CashBookEntryController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCashBookEntryControllerEndpoints {

    private final ObjectProvider<CashBookEntryController> cashBookEntryControllerProvider;

    public RhCashBookEntryControllerEndpoints(ObjectProvider<CashBookEntryController> cashBookEntryControllerProvider) {
        this.cashBookEntryControllerProvider = cashBookEntryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.CashBookEntryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cashBookEntryController/fromDate")
    public ResponseEntity<Date> apiCashbookentrycontrollerFromdate() {
        CashBookEntryController bean = cashBookEntryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.CashBookEntryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/cashBookEntryController/toDate")
    public ResponseEntity<Date> apiCashbookentrycontrollerTodate() {
        CashBookEntryController bean = cashBookEntryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
