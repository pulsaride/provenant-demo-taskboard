package com.divudi.adapters.out.legacy.bean.opd;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillFee; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.PaymentScheme;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.BillBeanController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.google.gson.Gson;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class AdminOpdBillDiscountController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    private final SessionController sessionController;

    private final PaymentSchemeController paymentSchemeController;

    private final PriceMatrixController priceMatrixController;

    private final BillBeanController billBean;

    private final AuditEventController auditEventController;

    private Bill selectedBill;

    private PaymentScheme newPaymentScheme;

    private String adminComment;

    private Bill previewBill;

    private List<BillItem> previewBillItems;

    private Map<String, Double> originalValues;

    private Map<String, Double> newValues;

    private boolean previewCalculated = false;

    public AdminOpdBillDiscountController(SessionController sessionController, PaymentSchemeController paymentSchemeController, PriceMatrixController priceMatrixController, BillBeanController billBean, AuditEventController auditEventController) {
        this.sessionController = sessionController;
        this.paymentSchemeController = paymentSchemeController;
        this.priceMatrixController = priceMatrixController;
        this.billBean = billBean;
        this.auditEventController = auditEventController;
    }

    public String navigateToApplyDiscount() {
        if (selectedBill == null) {
            JsfUtil.addErrorMessage("Please select a bill first");
            return "";
        }

        if (selectedBill.getBillTypeAtomic() != BillTypeAtomic.OPD_BILL_WITH_PAYMENT) {
            JsfUtil.addErrorMessage("This feature is only available for OPD Bills with Payment");
            return "";
        }

        if (selectedBill.isCancelled()) {
            JsfUtil.addErrorMessage("Cannot apply discount to a cancelled bill");
            return "";
        }

        if (selectedBill.isRefunded()) {
            JsfUtil.addErrorMessage("Cannot apply discount to a refunded bill");
            return "";
        }

        // Clear previous data
        clearData();

        // Store original values
        storeOriginalValues();

        return "/opd/admin_opd_bill_discount?faces-redirect=true";
    }

    private void storeOriginalValues() {
        originalValues = new HashMap<>();
        originalValues.put("billTotal", selectedBill.getTotal());
        originalValues.put("billDiscount", selectedBill.getDiscount());
        originalValues.put("billNetTotal", selectedBill.getNetTotal());
        if (selectedBill.getBackwardReferenceBill() != null) {
            Bill batchBill = selectedBill.getBackwardReferenceBill();
            originalValues.put("batchBillTotal", batchBill.getTotal());
            originalValues.put("batchBillDiscount", batchBill.getDiscount());
            originalValues.put("batchBillNetTotal", batchBill.getNetTotal());
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void calculatePreview() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculatePreview — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String applyDiscountScheme() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for applyDiscountScheme — see lower::lir's module docs");
    }

    private void copyBillFeeProperties(BillFee source, BillFee target) {
        target.setFee(source.getFee());
        target.setBillItem(source.getBillItem());
        target.setInstitution(source.getInstitution());
        target.setDepartment(source.getDepartment());
        target.setStaff(source.getStaff());
        target.setSpeciality(source.getSpeciality());
        target.setFeeGrossValue(source.getFeeGrossValue());
        target.setFeeDiscount(source.getFeeDiscount());
        target.setFeeValue(source.getFeeValue());
    }

    private List<BillItem> getBillItems(Bill bill) {
        String jpql = "SELECT bi FROM BillItem bi WHERE bi.bill = :bill AND bi.retired = false";
        Map<String, Object> params = new HashMap<>();
        params.put("bill", bill);
        return billItemFacade.findByJpql(jpql, params);
    }

    private List<BillFee> getBillFees(BillItem billItem) {
        String jpql = "SELECT bf FROM BillFee bf WHERE bf.billItem = :billItem AND bf.retired = false";
        Map<String, Object> params = new HashMap<>();
        params.put("billItem", billItem);
        return billFeeFacade.findByJpql(jpql, params);
    }

    public void clearData() {
        newPaymentScheme = null;
        adminComment = null;
        previewBill = null;
        previewBillItems = null;
        originalValues = null;
        newValues = null;
        previewCalculated = false;
    }

    public Bill getSelectedBill() {
        return selectedBill;
    }

    public void setSelectedBill(Bill selectedBill) {
        this.selectedBill = selectedBill;
    }

    public PaymentScheme getNewPaymentScheme() {
        return newPaymentScheme;
    }

    public void setNewPaymentScheme(PaymentScheme newPaymentScheme) {
        this.newPaymentScheme = newPaymentScheme;
        previewCalculated = false;
        if (newValues != null) {
            newValues.clear();
        }
    }

    public String getAdminComment() {
        return adminComment;
    }

    public void setAdminComment(String adminComment) {
        this.adminComment = adminComment;
    }

    public Map<String, Double> getOriginalValues() {
        return originalValues;
    }

    public Map<String, Double> getNewValues() {
        return newValues;
    }

    public boolean isPreviewCalculated() {
        return previewCalculated;
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }
}
