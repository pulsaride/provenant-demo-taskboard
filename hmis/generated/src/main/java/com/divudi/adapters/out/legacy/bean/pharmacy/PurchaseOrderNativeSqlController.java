package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.dto.pharmacy.PurchaseOrderPrintDto;
import com.divudi.core.entity.Bill;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: purchaseOrderNativeSqlService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PurchaseOrderNativeSqlController implements Serializable {

    private static final long serialVersionUID = 1L;

    private PurchaseOrderPrintDto printDto;

    private boolean printPreview;

    private Long currentBillId;

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private BillService billService;

    @Inject
    private PharmacyBillSearch pharmacyBillSearch;

    // TODO(body: retention_calls_stubbed_member:purchaseOrderNativeSqlService)
    public String viewByBillId(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for viewByBillId — see lower::lir's module docs");
    }

    public String navigateToCancelPo() {
        if ((printDto == null) || (printDto.getApprovalBillId() == null)) {
            JsfUtil.addErrorMessage("No Bill Selected");
            return null;
        }
        Bill foundBill = billService.reloadBill(printDto.getApprovalBillId());
        if (foundBill == null) {
            JsfUtil.addErrorMessage("Bill not found");
            return null;
        }
        pharmacyBillSearch.setBill(foundBill);
        pharmacyBillSearch.setComment(null);
        return "/pharmacy/pharmacy_cancel_po?faces-redirect=true";
    }

    public void makeNull() {
        printDto = null;
        printPreview = false;
        currentBillId = null;
    }

    public PurchaseOrderPrintDto getPrintDto() {
        return printDto;
    }

    public void setPrintDto(PurchaseOrderPrintDto printDto) {
        this.printDto = printDto;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public Long getCurrentBillId() {
        return currentBillId;
    }

    public void setCurrentBillId(Long currentBillId) {
        this.currentBillId = currentBillId;
    }
}
