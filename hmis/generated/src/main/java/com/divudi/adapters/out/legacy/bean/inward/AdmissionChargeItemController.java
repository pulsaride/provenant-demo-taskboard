package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.inward.AdmissionChargeItem;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.AdmissionChargeItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class AdmissionChargeItemController implements Serializable {

    private static final long serialVersionUID = 1L;

    private final SessionController sessionController;

    @Autowired
    @Lazy
    private AdmissionChargeItemFacade ejbFacade;

    @Autowired
    @Lazy
    private ItemFeeFacade itemFeeFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.AdmissionTypeFacade admissionTypeFacade;

    private AdmissionChargeItem current;

    private List<AdmissionChargeItem> items;

    private Item filterItem;

    private AdmissionType filterAdmissionType;

    private PaymentMethod filterPaymentMethod;

    public AdmissionChargeItemController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public String navigateToManageAdmissionCharges() {
        fillItems();
        prepareAdd();
        return "/inward/inward_admission_charge_item?faces-redirect=true";
    }

    public void prepareAdd() {
        current = new AdmissionChargeItem();
        current.setQty(1.0);
    }

    public void search() {
        fillItems();
    }

    public void clearFilters() {
        filterItem = null;
        filterAdmissionType = null;
        filterPaymentMethod = null;
        fillItems();
    }

    public void fillItems() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder j = new StringBuilder("select a from AdmissionChargeItem a where a.retired=false ");
        if (filterItem != null) {
            j.append(" and a.item=:itm ");
            params.put("itm", filterItem);
        }
        if (filterAdmissionType != null) {
            j.append(" and a.admissionType=:at ");
            params.put("at", filterAdmissionType);
        }
        if (filterPaymentMethod != null) {
            j.append(" and a.paymentMethod=:pm ");
            params.put("pm", filterPaymentMethod);
        }
        j.append(" order by a.item.name, a.orderNo, a.id");
        items = ejbFacade.findByJpql(j.toString(), params);
    }

    public List<AdmissionChargeItem> getItems() {
        if (items == null) {
            fillItems();
        }
        return items;
    }

    public void saveSelected() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to save.");
            return;
        }

        if (current.getItem() == null) {
            JsfUtil.addErrorMessage("Please select the service item.");
            return;
        }
        Item item = current.getItem();

        if (item.getDepartment() == null) {
            JsfUtil.addErrorMessage("This item has no department. The department decides how the generated bills are bundled - set it under Item administration first.");
            return;
        }
        if (item.getInstitution() == null) {
            JsfUtil.addErrorMessage("This item has no institution set. Set it under Item administration first.");
            return;
        }
        if (item.getInwardChargeType() == null) {
            JsfUtil.addErrorMessage("This item has no inward charge type. Without it the charge cannot appear under the right heading on the interim and final bill.");
            return;
        }

        Map<String, Object> feeCountParams = new HashMap<>();
        feeCountParams.put("itm", item);
        long liveFeeCount = itemFeeFacade.findLongByJpql(
                "select count(f) from ItemFee f where f.retired=false and f.item=:itm",
                feeCountParams);
        if (liveFeeCount <= 0) {
            JsfUtil.addErrorMessage("This item has no fee configured, so the charge would cancel and refund as zero.");
            return;
        }

        if (current.getPaymentMethod() != null
                && current.getPaymentMethod() != PaymentMethod.Cash
                && current.getPaymentMethod() != PaymentMethod.Credit) {
            JsfUtil.addErrorMessage("An admission is only ever Cash or Credit.");
            return;
        }

        if (current.getPrice() < 0) {
            JsfUtil.addErrorMessage("Price cannot be negative.");
            return;
        }

        // Same contract as the REST layer: a non-positive qty is rejected rather
        // than quietly normalised, so a mistyped row cannot sit in the
        // configuration looking valid.
        if (current.getQty() == null || current.getQty() <= 0) {
            JsfUtil.addErrorMessage("Qty must be greater than zero.");
            return;
        }

        if (isDuplicate(current)) {
            JsfUtil.addErrorMessage("A charge for this item, admission type and payment method already exists.");
            return;
        }

        boolean editing = current.getId() != null;
        if (editing) {
            ejbFacade.edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(sessionController.getLoggedUser());
            ejbFacade.create(current);
            JsfUtil.addSuccessMessage("Saved Successfully.");
        }

        for (String warning : coverageWarningsForItem(item)) {
            JsfUtil.addWarningMessage(warning);
        }
        for (String warning : admissionFeeDoubleChargeWarnings(current.getAdmissionType())) {
            JsfUtil.addWarningMessage(warning);
        }

        fillItems();
        prepareAdd();
    }

    private List<String> admissionFeeDoubleChargeWarnings(AdmissionType selectedAdmissionType) {
        List<String> warnings = new ArrayList<>();
        List<AdmissionType> typesToCheck = new ArrayList<>();

        if (selectedAdmissionType != null) {
            typesToCheck.add(selectedAdmissionType);
        } else {
            List<AdmissionType> all = admissionTypeFacade.findByJpql(
                    "select a from AdmissionType a where a.retired=false and a.admissionFee <> 0 order by a.name");
            if (all != null) {
                typesToCheck.addAll(all);
            }
        }

        for (AdmissionType at : typesToCheck) {
            if (at.getAdmissionFee() == 0.0) {
                continue;
            }
            warnings.add("Warning: admission type '" + at.getName()
                    + "' already carries a built-in admission fee of " + at.getAdmissionFee()
                    + ", which is added to the bill separately. Charging this item on that admission type as well will charge the patient twice.");
        }
        return warnings;
    }

    private boolean isDuplicate(AdmissionChargeItem row) {
        Map<String, Object> params = new HashMap<>();
        StringBuilder j = new StringBuilder("select count(a) from AdmissionChargeItem a where a.retired=false and a.item=:itm ");
        params.put("itm", row.getItem());
        if (row.getAdmissionType() != null) {
            j.append(" and a.admissionType=:at ");
            params.put("at", row.getAdmissionType());
        } else {
            j.append(" and a.admissionType is null ");
        }
        if (row.getPaymentMethod() != null) {
            j.append(" and a.paymentMethod=:pm ");
            params.put("pm", row.getPaymentMethod());
        } else {
            j.append(" and a.paymentMethod is null ");
        }
        if (row.getId() != null) {
            j.append(" and a.id <> :selfId ");
            params.put("selfId", row.getId());
        }
        return ejbFacade.findLongByJpql(j.toString(), params) > 0;
    }

    public List<String> coverageWarningsForItem(Item item) {
        List<String> warnings = new ArrayList<>();
        if (item == null) {
            return warnings;
        }

        Map<String, Object> params = new HashMap<>();
        params.put("itm", item);
        List<AdmissionChargeItem> rows = ejbFacade.findByJpql(
                "select a from AdmissionChargeItem a where a.retired=false and a.item=:itm",
                params);
        if (rows == null || rows.isEmpty()) {
            return warnings;
        }

        Set<AdmissionType> admissionTypesUsed = new LinkedHashSet<>();
        for (AdmissionChargeItem row : rows) {
            if (row.getAdmissionType() != null) {
                admissionTypesUsed.add(row.getAdmissionType());
            }
        }
        if (admissionTypesUsed.isEmpty()) {
            return warnings;
        }

        for (AdmissionType at : admissionTypesUsed) {
            boolean hasAny = false;
            boolean hasCash = false;
            boolean hasCredit = false;
            for (AdmissionChargeItem row : rows) {
                if (!at.equals(row.getAdmissionType())) {
                    continue;
                }
                if (row.getPaymentMethod() == null) {
                    hasAny = true;
                } else if (row.getPaymentMethod() == PaymentMethod.Cash) {
                    hasCash = true;
                } else if (row.getPaymentMethod() == PaymentMethod.Credit) {
                    hasCredit = true;
                }
            }
            if (hasAny) {
                continue;
            }
            if (hasCash && !hasCredit) {
                warnings.add("Warning: '" + item.getName() + "' has a " + at.getName() + " row for Cash only. "
                        + "A Credit " + at.getName() + " admission will get NO charge for this item at all, "
                        + "because admission-type-specific rows completely replace the 'any type' rows.");
            } else if (hasCredit && !hasCash) {
                warnings.add("Warning: '" + item.getName() + "' has a " + at.getName() + " row for Credit only. "
                        + "A Cash " + at.getName() + " admission will get NO charge for this item at all, "
                        + "because admission-type-specific rows completely replace the 'any type' rows.");
            }
        }
        return warnings;
    }

    public void delete() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Nothing to delete.");
            return;
        }
        current.setRetired(true);
        current.setRetirer(sessionController.getLoggedUser());
        current.setRetiredAt(new Date());
        ejbFacade.edit(current);
        JsfUtil.addSuccessMessage("Deleted Successfully.");
        fillItems();
        prepareAdd();
    }

    public AdmissionChargeItem getCurrent() {
        if (current == null) {
            current = new AdmissionChargeItem();
        }
        return current;
    }

    public void setCurrent(AdmissionChargeItem current) {
        this.current = current;
    }

    public Item getFilterItem() {
        return filterItem;
    }

    public void setFilterItem(Item filterItem) {
        this.filterItem = filterItem;
    }

    public AdmissionType getFilterAdmissionType() {
        return filterAdmissionType;
    }

    public void setFilterAdmissionType(AdmissionType filterAdmissionType) {
        this.filterAdmissionType = filterAdmissionType;
    }

    public PaymentMethod getFilterPaymentMethod() {
        return filterPaymentMethod;
    }

    public void setFilterPaymentMethod(PaymentMethod filterPaymentMethod) {
        this.filterPaymentMethod = filterPaymentMethod;
    }
}
