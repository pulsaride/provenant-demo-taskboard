package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.PettyCashBillSearch;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.BilledBill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPettyCashBillSearchEndpoints {

    private final ObjectProvider<PettyCashBillSearch> pettyCashBillSearchProvider;

    public RhPettyCashBillSearchEndpoints(ObjectProvider<PettyCashBillSearch> pettyCashBillSearchProvider) {
        this.pettyCashBillSearchProvider = pettyCashBillSearchProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pettyCashBillSearch/bill")
    public ResponseEntity<PettyCashBillSearchBillView> apiPettycashbillsearchBill() {
        PettyCashBillSearch bean = pettyCashBillSearchProvider.getObject();
        return ResponseEntity.ok(toPettyCashBillSearchBillView(bean.getBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PettyCashBillSearchBillView(String deptId, double netTotal, PaymentMethod paymentMethod) {}

    private static PettyCashBillSearchBillView toPettyCashBillSearchBillView(BilledBill source) {
        return source == null ? null : new PettyCashBillSearchBillView(source.getDeptId(), source.getNetTotal(), source.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pettyCashBillSearch/navigateToPettyCashCancel")
    public ResponseEntity<Void> apiPettycashbillsearchNavigatetopettycashcancel() {
        PettyCashBillSearch bean = pettyCashBillSearchProvider.getObject();
        bean.navigateToPettyCashCancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pettyCashBillSearch/sendToApprovePettyCashBillCancellation")
    public ResponseEntity<Void> apiPettycashbillsearchSendtoapprovepettycashbillcancellation() {
        PettyCashBillSearch bean = pettyCashBillSearchProvider.getObject();
        bean.sendToApprovePettyCashBillCancellation();
        return ResponseEntity.noContent().build();
    }
}
