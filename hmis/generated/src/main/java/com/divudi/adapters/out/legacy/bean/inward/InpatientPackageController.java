package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.inward.InpatientPackage;
import com.divudi.core.entity.inward.InpatientPackageItem;
import com.divudi.adapters.out.legacy.core.facade.InpatientPackageFacade;
import com.divudi.adapters.out.legacy.core.facade.InpatientPackageItemFacade;
import com.divudi.adapters.out.legacy.core.util.InpatientPackagePricing;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class InpatientPackageController implements Serializable {

    private static final long serialVersionUID = 1L;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    @Autowired
    @Lazy
    private InpatientPackageFacade ejbFacade;

    @Autowired
    @Lazy
    private InpatientPackageItemFacade inpatientPackageItemFacade;

    private InpatientPackage current;

    private List<InpatientPackage> items;

    private Map<String, String> amountInputMap;

    private InpatientPackage amountInputMapOwner;

    public InpatientPackageController(SessionController sessionController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
    }

    public void prepareAdd() {
        current = new InpatientPackage();
        items = null;
        amountInputMap = null;
        amountInputMapOwner = null;
    }

    public void delete() {
        if (!webUserController.hasPrivilege("InwardPackageAdministration")) {
            JsfUtil.addErrorMessage("You are not authorized to manage Inpatient Packages.");
            return;
        }
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Nothing to delete");
            return;
        }
        current.setRetired(true);
        current.setRetirer(sessionController.getLoggedUser());
        current.setRetiredAt(new Date());
        current.setRetireComments("Deleted from Manage Inpatient Packages");
        ejbFacade.edit(current);
        items = null;
        current = null;
        JsfUtil.addSuccessMessage("Inpatient Package deleted successfully.");
    }

    public void saveSelected() {
        if (!webUserController.hasPrivilege("InwardPackageAdministration")) {
            JsfUtil.addErrorMessage("You are not authorized to manage Inpatient Packages.");
            return;
        }
        if (current == null) {
            JsfUtil.addErrorMessage("Please click Add to create a new package, or select a package to edit");
            return;
        }
        boolean missingRequired = false;
        if (current.getName() == null || current.getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a package name");
            missingRequired = true;
        }
        if (current.getAdmissionType() == null) {
            JsfUtil.addErrorMessage("Please select an Admission Type");
            missingRequired = true;
        }
        if (current.getRoomCategory() == null) {
            JsfUtil.addErrorMessage("Please select a Room Category");
            missingRequired = true;
        }
        if (missingRequired) {
            return;
        }
        List<InpatientPackageItem> components = new ArrayList<>();
        if (current.getId() != null) {
            Map<String, Object> params = new HashMap<>();
            params.put("pkg", current);
            components = inpatientPackageItemFacade.findByJpql(
                    "SELECT i FROM InpatientPackageItem i WHERE i.retired = false AND i.inpatientPackage = :pkg",
                    params);
        }
        Map<String, Double> parsedAmounts = new HashMap<>();
        if (amountInputMap != null) {
            for (Map.Entry<String, String> e : amountInputMap.entrySet()) {
                Double amount = parseAmount(e.getValue());
                if (amount != null) {
                    parsedAmounts.put(e.getKey(), amount);
                }
            }
        }
        current.setChargeTypeAmounts(parsedAmounts);
        current.setFixedRoomCharge(parsedAmounts.getOrDefault(InwardChargeType.RoomCharges.name(), 0.0));
        current.setTotalPrice(InpatientPackagePricing.calculateTotalPrice(parsedAmounts, components));
        if (current.getId() != null) {
            ejbFacade.edit(current);
            JsfUtil.addSuccessMessage("Inpatient Package updated successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(sessionController.getLoggedUser());
            ejbFacade.create(current);
            JsfUtil.addSuccessMessage("Inpatient Package saved successfully.");
        }
        items = null;
        amountInputMap = null;
        amountInputMapOwner = null;
    }

    public Map<String, String> getAmountInputMap() {
        if (amountInputMap == null || amountInputMapOwner != current) {
            amountInputMap = new HashMap<>();
            amountInputMapOwner = current;
            if (current != null && current.getChargeTypeAmounts() != null) {
                for (Map.Entry<String, Double> e : current.getChargeTypeAmounts().entrySet()) {
                    amountInputMap.put(e.getKey(), formatAmount(e.getValue()));
                }
            }
        }
        return amountInputMap;
    }

    public void setAmountInputMap(Map<String, String> amountInputMap) {
        this.amountInputMap = amountInputMap;
    }

    private String formatAmount(Double v) {
        if (v == null) {
            return "";
        }
        if (v == Math.floor(v) && !Double.isInfinite(v)) {
            return String.valueOf(v.longValue());
        }
        return String.valueOf(v);
    }

    private Double parseAmount(String raw) {
        if (raw == null || raw.trim().isEmpty()) {
            return null;
        }
        try {
            return Double.parseDouble(raw.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public List<InpatientPackage> getItems() {
        if (items == null) {
            items = ejbFacade.findByJpql("SELECT p FROM InpatientPackage p WHERE p.retired = false ORDER BY p.name");
        }
        return items;
    }

    public InpatientPackage getCurrent() {
        if (current == null) {
            current = new InpatientPackage();
        }
        return current;
    }

    public void setCurrent(InpatientPackage current) {
        this.current = current;
    }

    public String navigateToManageInpatientPackagesFromMenu() {
        current = null;
        items = null;
        return "/inward/inward_inpatient_package?faces-redirect=true";
    }

    public InpatientPackageFacade getEjbFacade() {
        return ejbFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class InpatientPackageControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
