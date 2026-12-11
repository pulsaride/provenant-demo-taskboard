package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.GrnReturnWithCostingController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFinanceDetails;
import java.math.BigDecimal;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhGrnReturnWithCostingControllerEndpoints {

    private final ObjectProvider<GrnReturnWithCostingController> grnReturnWithCostingControllerProvider;

    public RhGrnReturnWithCostingControllerEndpoints(ObjectProvider<GrnReturnWithCostingController> grnReturnWithCostingControllerProvider) {
        this.grnReturnWithCostingControllerProvider = grnReturnWithCostingControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWithCostingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnReturnWithCostingController/returnBill")
    public ResponseEntity<GrnReturnWithCostingControllerReturnBillView> apiGrnreturnwithcostingcontrollerReturnbill() {
        GrnReturnWithCostingController bean = grnReturnWithCostingControllerProvider.getObject();
        return ResponseEntity.ok(toGrnReturnWithCostingControllerReturnBillView(bean.getReturnBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record GrnReturnWithCostingControllerReturnBillView(GrnReturnWithCostingControllerReturnBillBillFinanceDetailsView billFinanceDetails, String comments, PaymentMethod paymentMethod) {}

    private static GrnReturnWithCostingControllerReturnBillView toGrnReturnWithCostingControllerReturnBillView(Bill source) {
        return source == null ? null : new GrnReturnWithCostingControllerReturnBillView(source.getBillFinanceDetails() == null ? null : toGrnReturnWithCostingControllerReturnBillBillFinanceDetailsView(source.getBillFinanceDetails()), source.getComments(), source.getPaymentMethod());
    }

    public record GrnReturnWithCostingControllerReturnBillBillFinanceDetailsView(BigDecimal netTotal) {}

    private static GrnReturnWithCostingControllerReturnBillBillFinanceDetailsView toGrnReturnWithCostingControllerReturnBillBillFinanceDetailsView(BillFinanceDetails source) {
        return source == null ? null : new GrnReturnWithCostingControllerReturnBillBillFinanceDetailsView(source.getNetTotal());
    }
}
