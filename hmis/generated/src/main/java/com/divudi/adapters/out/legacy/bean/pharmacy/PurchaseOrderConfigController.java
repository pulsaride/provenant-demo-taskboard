package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@RequestScope
public class PurchaseOrderConfigController implements Serializable {

    public PurchaseOrderConfigController() {
    }

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private com.divudi.bean.common.ConfigOptionController configOptionController;

    @Inject
    private com.divudi.bean.common.SessionController sessionController;

    private boolean custom1Paper;

    private boolean custom2Paper;

    private boolean a4custom1paper;

    private boolean a4custom2paper;

    private boolean letterPaper;

    private boolean custom4paper;

    public void loadCurrentConfig() {
        custom1Paper = configOptionController.getBooleanValueByKey("Pharmacy Purchase Order Request Print - A4 Paper Custom 1", true);
        custom2Paper = configOptionController.getBooleanValueByKey("Pharmacy Purchase Order Request Print - A4 Paper Custom 2", false);
        a4custom1paper = configOptionController.getBooleanValueByKey("Pharmacy Purchase Order Approval Print - A4 Custom 1 Paper Format", true);
        a4custom2paper = configOptionController.getBooleanValueByKey("Pharmacy Purchase Order Approval Print - A4 Custom 2 Paper Format", false);
        letterPaper = configOptionController.getBooleanValueByKey("Pharmacy Purchase Order Approval Print - Letter Paper Format", false);
        custom4paper = configOptionController.getBooleanValueByKey("Pharmacy Purchase Order Approval Print - Custom 4 Paper Format", false);
    }

    public void saveConfig() {
        try {
            // Purchase Order Request Paper Settings
            configOptionController.setBooleanValueByKey("Pharmacy Purchase Order Request Print - A4 Paper Custom 1", custom1Paper);
            configOptionController.setBooleanValueByKey("Pharmacy Purchase Order Request Print - A4 Paper Custom 2", custom2Paper);
            
            // Purchase Order Approval Paper Settings
            configOptionController.setBooleanValueByKey("Pharmacy Purchase Order Approval Print - A4 Custom 1 Paper Format", a4custom1paper);
            configOptionController.setBooleanValueByKey("Pharmacy Purchase Order Approval Print - A4 Custom 2 Paper Format", a4custom2paper);
            configOptionController.setBooleanValueByKey("Pharmacy Purchase Order Approval Print - Letter Paper Format", letterPaper);
            configOptionController.setBooleanValueByKey("Pharmacy Purchase Order Approval Print - Custom 4 Paper Format", custom4paper);

            JsfUtil.addSuccessMessage("Purchase Order configuration saved successfully");

            // Reload current values to ensure consistency
            loadCurrentConfig();

        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error saving configuration: " + e.getMessage());
        }
    }

    public boolean isCustom1Paper() {
        return custom1Paper;
    }

    public void setCustom1Paper(boolean custom1Paper) {
        this.custom1Paper = custom1Paper;
    }

    public boolean isCustom2Paper() {
        return custom2Paper;
    }

    public void setCustom2Paper(boolean custom2Paper) {
        this.custom2Paper = custom2Paper;
    }

    public boolean isLetterPaper() {
        return letterPaper;
    }

    public void setLetterPaper(boolean letterPaper) {
        this.letterPaper = letterPaper;
    }

    public boolean isA4custom1paper() {
        return a4custom1paper;
    }

    public void setA4custom1paper(boolean a4custom1paper) {
        this.a4custom1paper = a4custom1paper;
    }

    public boolean isA4custom2paper() {
        return a4custom2paper;
    }

    public void setA4custom2paper(boolean a4custom2paper) {
        this.a4custom2paper = a4custom2paper;
    }

    public boolean isCustom4paper() {
        return custom4paper;
    }

    public void setCustom4paper(boolean custom4paper) {
        this.custom4paper = custom4paper;
    }
}
