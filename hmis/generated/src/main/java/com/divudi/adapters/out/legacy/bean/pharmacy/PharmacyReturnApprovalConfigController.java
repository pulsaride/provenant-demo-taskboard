package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.WebUserController;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@RequestScope
public class PharmacyReturnApprovalConfigController implements Serializable {

    public PharmacyReturnApprovalConfigController() {
    }

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private WebUserController webUserController;

    private boolean grnReturnApprovalRequired;

    private boolean directPurchaseReturnApprovalRequired;

    private boolean directPurchaseApprovalRequired;

    public void loadCurrentConfig() {
        grnReturnApprovalRequired = configOptionApplicationController.getBooleanValueByKey("GRN Return - Approval Required", true);
        directPurchaseReturnApprovalRequired = configOptionApplicationController.getBooleanValueByKey("Direct Purchase Return - Approval Required", true);
        directPurchaseApprovalRequired = configOptionApplicationController.getBooleanValueByKey("Use Save Finalize Approve Workflow for Direct Purchase", false);
    }

    public void saveConfig() {
        // Server-side guard: the Config button is privilege-gated in the UI,
        // but the dialog form itself is always in the component tree, so the
        // action is invocable without it. Mirror the button's rendered check.
        if (!webUserController.hasPrivilege("PharmacyGrnApprove")
                && !webUserController.hasPrivilege("PharmacyDirectPurchaseApprove")) {
            JsfUtil.addErrorMessage("You do not have permission to modify procurement return configuration.");
            return;
        }
        try {
            configOptionApplicationController.setBooleanValueByKey("GRN Return - Approval Required", grnReturnApprovalRequired);
            configOptionApplicationController.setBooleanValueByKey("Direct Purchase Return - Approval Required", directPurchaseReturnApprovalRequired);
            configOptionApplicationController.setBooleanValueByKey("Use Save Finalize Approve Workflow for Direct Purchase", directPurchaseApprovalRequired);

            JsfUtil.addSuccessMessage("Procurement return configuration saved successfully");

            loadCurrentConfig();
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error saving configuration: " + e.getMessage());
        }
    }

    public boolean isGrnReturnApprovalRequired() {
        return grnReturnApprovalRequired;
    }

    public void setGrnReturnApprovalRequired(boolean grnReturnApprovalRequired) {
        this.grnReturnApprovalRequired = grnReturnApprovalRequired;
    }

    public boolean isDirectPurchaseReturnApprovalRequired() {
        return directPurchaseReturnApprovalRequired;
    }

    public void setDirectPurchaseReturnApprovalRequired(boolean directPurchaseReturnApprovalRequired) {
        this.directPurchaseReturnApprovalRequired = directPurchaseReturnApprovalRequired;
    }

    public boolean isDirectPurchaseApprovalRequired() {
        return directPurchaseApprovalRequired;
    }

    public void setDirectPurchaseApprovalRequired(boolean directPurchaseApprovalRequired) {
        this.directPurchaseApprovalRequired = directPurchaseApprovalRequired;
    }
}
