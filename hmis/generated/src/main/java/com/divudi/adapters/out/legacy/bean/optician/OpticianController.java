package com.divudi.adapters.out.legacy.bean.optician;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.inject.Named;
import java.io.Serializable;

@Named
@SessionScope
public class OpticianController implements Serializable {

    public OpticianController() {
    }

    public String navigateToOpticianEmr() {
        return "/optician/emr?faces-redirect=true";
    }

    public String navigateToOpticianPatientManagement() {
        return "/optician/patient_management?faces-redirect=true";
    }

    public String navigateToOpticianAppointmentManagement() {
        return "/optician/appointment_management?faces-redirect=true";
    }

    public String navigateToStockReport() {
        return "/optician/stock_by_batch?faces-redirect=true";
    }

    public String navigateToOpticianStockManagement() {
        return "/optician/stock_management?faces-redirect=true";
    }

    public String navigateToOpticianProductCatalog() {
        return "/optician/product_catalog?faces-redirect=true";
    }

    public String navigateToOpticianRepairManagement() {
        return "/optician/repair_management?faces-redirect=true";
    }

    public String navigateToRetailSale() {
        return "/optician/retail_sale?faces-redirect=true";
    }

    public String navigateToPurchase() {
        return "/optician/purchase?faces-redirect=true";
    }

    public String navigateToItemMaster() {
        return "/optician/amp?faces-redirect=true";
    }

    public String navigateToSuppliers() {
        return "/optician/supplier?faces-redirect=true";
    }

    public String navigateToImporter() {
        return "/optician/importer?faces-redirect=true";
    }

    public String navigateToManufacturer() {
        return "/optician/manufacturer?faces-redirect=true";
    }
}
