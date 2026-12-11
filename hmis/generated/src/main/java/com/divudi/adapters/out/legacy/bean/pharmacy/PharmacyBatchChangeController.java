package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.domain.service.pharmacy.PharmacyBatchChangeException;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyBatchChangeService;
import jakarta.inject.Named;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: jsf_api_type_not_emitted: targetBatchOptions: List<SelectItem>)
@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class PharmacyBatchChangeController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final String PRIVILEGE = "PharmacyAdjustmentDepartmentStockQTY";

    private static final String APPROVAL_KEY = "Pharmacy Stock & Price Adjustments - Require Approval";

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private final ConfigOptionController configOptionController;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    private PharmacyBatchChangeService pharmacyBatchChangeService;

    private Amp amp;

    private List<Stock> stocks;

    private Stock selectedStock;

    private Long targetBatchId;

    private Double qty;

    private String comment;

    private Bill bill;

    private boolean printPreview;

    public PharmacyBatchChangeController(SessionController sessionController, WebUserController webUserController, ConfigOptionController configOptionController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
        this.configOptionController = configOptionController;
    }
    // TODO(methods_dropped_legacy_signature: getTargetBatchOptions)

    // TODO(body: body_reaches_dropped_member:targetBatchOptions)
    public void fillStocks() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillStocks — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    public void onStockSelect() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onStockSelect — see lower::lir's module docs");
    }

    public synchronized void changeBatch() {
        if (printPreview) {
            return;
        }
        if (!isPermitted()) {
            JsfUtil.addErrorMessage("You are not authorized to change batches.");
            return;
        }
        if (isRequiresApproval()) {
            JsfUtil.addErrorMessage("Batch change is not available while stock adjustments require approval.");
            return;
        }
        if (selectedStock == null) {
            JsfUtil.addErrorMessage("Select the batch to move stock from.");
            return;
        }
        if (targetBatchId == null) {
            JsfUtil.addErrorMessage("Select the batch to move stock to.");
            return;
        }
        if (qty == null || qty <= 0) {
            JsfUtil.addErrorMessage("Quantity to move must be greater than zero.");
            return;
        }
        if (comment == null || comment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Add the comment.");
            return;
        }
        try {
            bill = pharmacyBatchChangeService.changeBatch(selectedStock.getId(), targetBatchId, qty, comment,
                    sessionController.getLoggedUser(), sessionController.getDepartment());
            printPreview = true;
            JsfUtil.addSuccessMessage("Batch changed successfully.");
        } catch (PharmacyBatchChangeException e) {
            JsfUtil.addErrorMessage(e.getMessage());
            return;
        } catch (RuntimeException e) {
            Logger.getLogger(PharmacyBatchChangeController.class.getName()).log(Level.SEVERE, "Batch change failed", e);
            JsfUtil.addErrorMessage("The batch change could not be saved. Nothing was changed.");
            return;
        }
        // The save has committed; an expiry-warning lookup failure must not look like a failed save.
        try {
            ItemBatch target = itemBatchFacade.find(targetBatchId);
            if (target != null && target.getDateOfExpire() != null && target.getDateOfExpire().before(new Date())) {
                JsfUtil.addWarningMessage("The batch moved to has already expired.");
            }
        } catch (RuntimeException e) {
            Logger.getLogger(PharmacyBatchChangeController.class.getName()).log(Level.WARNING, "Expiry check after batch change failed", e);
        }
    }

    // TODO(body: body_reaches_dropped_member:targetBatchOptions)
    public void startNew() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for startNew — see lower::lir's module docs");
    }

    public boolean isPermitted() {
        return webUserController.hasPrivilege(PRIVILEGE);
    }

    public boolean isRequiresApproval() {
        return configOptionController.getBooleanValueByKey(APPROVAL_KEY, false);
    }

    public Amp getAmp() {
        return amp;
    }

    public void setAmp(Amp amp) {
        this.amp = amp;
    }

    public List<Stock> getStocks() {
        return stocks;
    }

    public Stock getSelectedStock() {
        return selectedStock;
    }

    public void setSelectedStock(Stock selectedStock) {
        this.selectedStock = selectedStock;
    }

    // getTargetBatchOptions() not reproduced: its real signature needs javax.faces.model.SelectItem — no equivalent in the target stack.

    public Long getTargetBatchId() {
        return targetBatchId;
    }

    public void setTargetBatchId(Long targetBatchId) {
        this.targetBatchId = targetBatchId;
    }

    public Double getQty() {
        return qty;
    }

    public void setQty(Double qty) {
        this.qty = qty;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public Bill getBill() {
        return bill;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }
}
