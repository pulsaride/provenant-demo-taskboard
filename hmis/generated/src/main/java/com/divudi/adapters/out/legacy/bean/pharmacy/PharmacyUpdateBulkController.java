package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.data.DepartmentType;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade;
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

@Named(value = "pharmacyUpdateBulkController")
@SessionScope
public class PharmacyUpdateBulkController implements Serializable {

    public PharmacyUpdateBulkController() {
    }

    @Autowired
    @Lazy
    AmpFacade ampFacade;

    List<Amp> amps;

    Category category;

    Category updateCategory;

    public void calerAll() {
        amps = new ArrayList<>();
        category = null;
        updateCategory = null;
    }

    public void fillPharmacyItems() {
        if (category == null) {
            JsfUtil.addErrorMessage("Select Category....");
            return;
        }
        String sql;
        Map m = new HashMap();
        sql = (((("select c from Amp c where " + " c.retired=false and") + " (c.departmentType is null") + " or c.departmentType!=:dep) ") + " and c.category=:cat ") + " order by c.name ";
        m.put("dep", DepartmentType.Store);
        m.put("cat", category);
        amps = getAmpFacade().findByJpql(sql, m);
    }

    public void fillPharmacyDiscountDisAllowedItems() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        String sql;
        Map m = new HashMap();
        sql = ((("select c from Amp c where " + " c.retired=false ") + " and (c.departmentType is null or c.departmentType!=:dep) ") + " and c.discountAllowed=false ") + " order by c.name ";
        m.put("dep", DepartmentType.Store);
        amps = getAmpFacade().findByJpql(sql, m);
    }

    public void updatePharmacyItemCategory() {
        if (amps == null || amps.isEmpty()) {
            JsfUtil.addErrorMessage("Nothing To Update.");
            return;
        }

        if (updateCategory == null) {
            JsfUtil.addErrorMessage("Select Update Category...");
            return;
        }

        if (category.equals(updateCategory)) {
            JsfUtil.addErrorMessage("Nothing To Update.Same Category...");
            return;
        }

        ////System.out.println("Size = " + amps.size());
        for (Amp a : amps) {
            ////System.out.println("**********************************");
            ////System.out.println("Name = " + a.getName());
            ////System.out.println("Categery Name before = " + a.getCategory().getName());
            a.setCategory(updateCategory);
            getAmpFacade().edit(a);
            ////System.out.println("Categery Name After = " + a.getCategory().getName());
            ////System.out.println("**********************************");
        }

        JsfUtil.addSuccessMessage("Updated...");
    }

    public void updatePharmacyItemDiscountAllowed() {
        if (amps == null || amps.isEmpty()) {
            JsfUtil.addErrorMessage("Nothing To Update.");
            return;
        }

        ////System.out.println("Size = " + amps.size());
        for (Amp a : amps) {
            ////System.out.println("**********************************");
            ////System.out.println("Name = " + a.getName());
            ////System.out.println("Discount Allowd before = " + a.getDiscountAllowed());
            a.setDiscountAllowed(Boolean.TRUE);
            getAmpFacade().edit(a);
            ////System.out.println("Discount Allowd After = " + a.getDiscountAllowed());
            ////System.out.println("**********************************");
        }

        JsfUtil.addSuccessMessage("Updated...");
    }

    public AmpFacade getAmpFacade() {
        return ampFacade;
    }

    public void setAmpFacade(AmpFacade ampFacade) {
        this.ampFacade = ampFacade;
    }

    public List<Amp> getAmps() {
        return amps;
    }

    public void setAmps(List<Amp> amps) {
        this.amps = amps;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Category getUpdateCategory() {
        return updateCategory;
    }

    public void setUpdateCategory(Category updateCategory) {
        this.updateCategory = updateCategory;
    }
}
