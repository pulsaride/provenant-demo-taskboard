package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.GrnNativeSqlController;
import com.divudi.domain.core.data.dto.pharmacy.GrnPrintHeaderDto;
import com.divudi.domain.core.data.dto.pharmacy.GrnPrintItemDto;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhGrnNativeSqlControllerEndpoints {

    private final ObjectProvider<GrnNativeSqlController> grnNativeSqlControllerProvider;
    private final ApplicationGates gates;

    public RhGrnNativeSqlControllerEndpoints(ObjectProvider<GrnNativeSqlController> grnNativeSqlControllerProvider, ApplicationGates gates) {
        this.grnNativeSqlControllerProvider = grnNativeSqlControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/grnNativeSqlController/navigateBack")
    public ResponseEntity<Void> apiGrnnativesqlcontrollerNavigateback() {
        GrnNativeSqlController bean = grnNativeSqlControllerProvider.getObject();
        bean.navigateBack();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/grnNativeSqlController/navigateToManageBill")
    public ResponseEntity<Void> apiGrnnativesqlcontrollerNavigatetomanagebill() {
        GrnNativeSqlController bean = grnNativeSqlControllerProvider.getObject();
        bean.navigateToManageBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnNativeSqlController/items")
    public ResponseEntity<List<GrnNativeSqlControllerItemsView>> apiGrnnativesqlcontrollerItems() {
        GrnNativeSqlController bean = grnNativeSqlControllerProvider.getObject();
        List<GrnPrintItemDto> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toGrnNativeSqlControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record GrnNativeSqlControllerItemsView(String batchNumber, String doe, double freeQuantity, String issueUnitName, String itemCode, String itemName, double lineDiscountRate, double lineGrossRate, double lineNetTotal, double quantity, double retailSaleRate, double retailSaleRatePerUnit, double totalCost, double totalQuantityByUnits) {}

    private static GrnNativeSqlControllerItemsView toGrnNativeSqlControllerItemsView(GrnPrintItemDto source) {
        return source == null ? null : new GrnNativeSqlControllerItemsView(source.getBatchNumber(), source.getDoe() == null ? "" : String.valueOf(source.getDoe()), source.getFreeQuantity(), source.getIssueUnitName(), source.getItemCode(), source.getItemName(), source.getLineDiscountRate(), source.getLineGrossRate(), source.getLineNetTotal(), source.getQuantity(), source.getRetailSaleRate(), source.getRetailSaleRatePerUnit(), source.getTotalCost(), source.getTotalQuantityByUnits());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnNativeSqlController/header")
    public ResponseEntity<GrnNativeSqlControllerHeaderView> apiGrnnativesqlcontrollerHeader() {
        GrnNativeSqlController bean = grnNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toGrnNativeSqlControllerHeaderView(bean.getHeader(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record GrnNativeSqlControllerHeaderView(@JsonInclude(JsonInclude.Include.NON_NULL) String createdAt, @JsonInclude(JsonInclude.Include.NON_NULL) String createdByName, @JsonInclude(JsonInclude.Include.NON_NULL) String departmentAddress, @JsonInclude(JsonInclude.Include.NON_NULL) String departmentEmail, @JsonInclude(JsonInclude.Include.NON_NULL) String departmentFax, @JsonInclude(JsonInclude.Include.NON_NULL) String departmentName, @JsonInclude(JsonInclude.Include.NON_NULL) String departmentPrintingName, @JsonInclude(JsonInclude.Include.NON_NULL) String departmentTelephone1, @JsonInclude(JsonInclude.Include.NON_NULL) Double discount, @JsonInclude(JsonInclude.Include.NON_NULL) Double expenseTotal, @JsonInclude(JsonInclude.Include.NON_NULL) Double expensesConsideredForCosting, @JsonInclude(JsonInclude.Include.NON_NULL) Double expensesNotConsideredForCosting, @JsonInclude(JsonInclude.Include.NON_NULL) String grnNumber, @JsonInclude(JsonInclude.Include.NON_NULL) String invoiceNumber, @JsonInclude(JsonInclude.Include.NON_NULL) Double netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) String paymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) String poApproverName, @JsonInclude(JsonInclude.Include.NON_NULL) String poCreatedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String poNumber, @JsonInclude(JsonInclude.Include.NON_NULL) String supplierName, @JsonInclude(JsonInclude.Include.NON_NULL) Double tax, @JsonInclude(JsonInclude.Include.NON_NULL) Double total, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalBillValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalCostValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double totalRetailSaleValue) {}

    private static GrnNativeSqlControllerHeaderView toGrnNativeSqlControllerHeaderView(GrnPrintHeaderDto source, ApplicationGates gates) {
        return source == null ? null : new GrnNativeSqlControllerHeaderView(gates.g184() ? (source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt())) : null, gates.g184() ? (source.getCreatedByName()) : null, gates.g184() ? (source.getDepartmentAddress()) : null, gates.g184() ? (source.getDepartmentEmail()) : null, gates.g184() ? (source.getDepartmentFax()) : null, gates.g614() ? (source.getDepartmentName()) : null, gates.g184() ? (source.getDepartmentPrintingName()) : null, gates.g184() ? (source.getDepartmentTelephone1()) : null, gates.g184() ? (source.getDiscount()) : null, gates.g184() ? (source.getExpenseTotal()) : null, gates.g184() ? (source.getExpensesConsideredForCosting()) : null, gates.g184() ? (source.getExpensesNotConsideredForCosting()) : null, gates.g184() ? (source.getGrnNumber()) : null, gates.g184() ? (source.getInvoiceNumber()) : null, gates.g184() ? (source.getNetTotal()) : null, gates.g184() ? (source.getPaymentMethod()) : null, gates.g184() ? (source.getPoApproverName()) : null, gates.g184() ? (source.getPoCreatedAt() == null ? "" : String.valueOf(source.getPoCreatedAt())) : null, gates.g184() ? (source.getPoNumber()) : null, gates.g184() ? (source.getSupplierName()) : null, gates.g184() ? (source.getTax()) : null, gates.g184() ? (source.getTotal()) : null, gates.g184() ? (source.getTotalBillValue()) : null, gates.g184() ? (source.getTotalCostValue()) : null, gates.g184() ? (source.getTotalRetailSaleValue()) : null);
    }
}
