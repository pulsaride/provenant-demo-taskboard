package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmaceuticalItemCategoryController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.ServiceCategory;
import com.divudi.core.entity.ServiceSubCategory;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.InwardPriceAdjustment;
import com.divudi.core.entity.lab.InvestigationCategory;
import com.divudi.core.entity.pharmacy.ConsumableCategory;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory;
import com.divudi.adapters.out.legacy.core.facade.PriceMatrixFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.EnumType;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class InwardPriceAdjustmntController implements Serializable {

    public InwardPriceAdjustmntController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    PharmaceuticalItemCategoryController pharmaceuticalItemCategoryController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    @Autowired
    @Lazy
    private PriceMatrixFacade ejbFacade;

    @Enumerated(value = EnumType.STRING)
    PaymentMethod paymentMethod;

    private PriceMatrix current;

    private List<PriceMatrix> items = null;

    List<InwardPriceAdjustment> inwardPriceAdjustments;

    BillType billType;

    PaymentScheme paymentScheme;

    Category category;

    Institution institution;

    Department department;

    double fromPrice;

    double toPrice;

    double margin;

    private Category roomLocation;

    private Institution creditCompany;

    private AdmissionType admissionType;

    private Category roomCategory;

    private List<PriceMatrix> filterItems;

    private void recreateModel() {
        fromPrice = toPrice + 1;
        toPrice = 0.0;
        margin = 0;
        creditCompany = null;
        admissionType = null;
        roomCategory = null;
        items = null;
    }

    private java.util.Map<String, Object> priceAdjustmentAuditMap(PriceMatrix a) {
        java.util.Map<String, Object> m = new java.util.LinkedHashMap<>();
        if (a == null) {
            return m;
        }
        m.put("department", a.getDepartment() != null ? a.getDepartment().getName() : null);
        m.put("category", a.getCategory() != null ? a.getCategory().getName() : null);
        m.put("roomCategory", a.getRoomCategory() != null ? a.getRoomCategory().getName() : null);
        m.put("paymentMethod", a.getPaymentMethod());
        m.put("admissionType", a.getAdmissionType() != null ? a.getAdmissionType().getName() : null);
        m.put("creditCompany", a.getCreditCompany() != null ? a.getCreditCompany().getName() : null);
        m.put("fromPrice", a.getFromPrice());
        m.put("toPrice", a.getToPrice());
        m.put("margin", a.getMargin());
        return m;
    }

    private void auditPriceAdjustmentAdded(PriceMatrix a) {
        auditService.logEncounterAudit(null, "Inward Price Adjustment Added", null, priceAdjustmentAuditMap(a), getSessionController().getLoggedUser(), "PriceMatrix", a.getId());
    }

    public void preparedAdd() {
        fromPrice = toPrice + 1;
        toPrice = 0.0;
        margin = 0;
        creditCompany = null;
        admissionType = null;
        roomCategory = null;
        items = null;
    }

    public List<InwardPriceAdjustment> getInwardPriceAdjustments() {
        return inwardPriceAdjustments;
    }

    public void setInwardPriceAdjustments(List<InwardPriceAdjustment> inwardPriceAdjustments) {
        this.inwardPriceAdjustments = inwardPriceAdjustments;
    }

    public void saveSelected() {
        if (fromPrice == toPrice) {
            JsfUtil.addErrorMessage("Check prices");
            return;
        }
        if (toPrice == 0) {
            JsfUtil.addErrorMessage("Check prices");
            return;
        }

        if (department == null) {
            JsfUtil.addErrorMessage("Please select a department");
            return;
        }

        if (category == null) {
            JsfUtil.addErrorMessage("Please select a category");
            return;
        }

        PriceMatrix a = new InwardPriceAdjustment();

        a.setCategory(category);
        a.setDepartment(department);
        a.setFromPrice(fromPrice);
        a.setToPrice(toPrice);
        a.setInstitution(department.getInstitution());
        a.setPaymentMethod(paymentMethod);
        a.setMargin(margin);
        a.setCreditCompany(creditCompany);
        a.setAdmissionType(admissionType);
        a.setRoomCategory(roomCategory);
        a.setCreatedAt(new Date());
        a.setCreater(getSessionController().getLoggedUser());
        if (a.getId() == null) {
            getFacade().createAndFlush(a);
            auditPriceAdjustmentAdded(a);
        }
        JsfUtil.addSuccessMessage("Saved Successfully");
        recreateModel();
//        createItems();
    }

    public void savePriceMetrixforRoomCategory() {
        if (fromPrice == toPrice) {
            JsfUtil.addErrorMessage("Check prices");
            return;
        }
        if (toPrice == 0) {
            JsfUtil.addErrorMessage("Check prices");
            return;
        }

        if (department == null) {
            JsfUtil.addErrorMessage("Please select a department");
            return;
        }

        if (roomCategory == null) {
            JsfUtil.addErrorMessage("Please select a Room Category");
            return;
        }

        PriceMatrix a = new InwardPriceAdjustment();

        a.setInstitution(department.getInstitution());
        a.setDepartment(department);
        a.setAdmissionType(admissionType);
        a.setRoomCategory(roomCategory);
        a.setPaymentMethod(paymentMethod);
        a.setFromPrice(fromPrice);
        a.setToPrice(toPrice);
        a.setMargin(margin);
        a.setCreatedAt(new Date());
        a.setCreater(getSessionController().getLoggedUser());
        if (a.getId() == null) {
            getFacade().createAndFlush(a);
            auditPriceAdjustmentAdded(a);
        }
        JsfUtil.addSuccessMessage("Saved Successfully");
        recreateModel();
        fillPriceMetrixforRoomCategory();
    }

    public void prepareRoomCategoryPriceMatrixPage() {
        preparedAdd();
        fillPriceMetrixforRoomCategory();
    }

    public void addForAllCategory() {
        if (fromPrice == toPrice) {
            JsfUtil.addErrorMessage("Check prices");
            return;
        }
        if (toPrice == 0) {
            JsfUtil.addErrorMessage("Check prices");
            return;
        }

        if (department == null) {
            JsfUtil.addErrorMessage("Please select a department");
            return;
        }

        for (Category c : pharmaceuticalItemCategoryController.getItems()) {
            PriceMatrix a = new InwardPriceAdjustment();

            a.setCategory(c);
            a.setDepartment(department);
            a.setFromPrice(fromPrice);
            a.setToPrice(toPrice);
            a.setInstitution(department.getInstitution());
            a.setPaymentMethod(paymentMethod);
            a.setMargin(margin);
            a.setCreditCompany(creditCompany);
            a.setAdmissionType(admissionType);
            a.setRoomCategory(roomCategory);
            a.setCreatedAt(new Date());
            a.setCreater(getSessionController().getLoggedUser());
            if (a.getId() == null) {
                getFacade().createAndFlush(a);
                auditPriceAdjustmentAdded(a);
            }
        }

        JsfUtil.addSuccessMessage("Saved Successfully");
        recreateModel();
//        createItems();
    }

    public PriceMatrixFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PriceMatrixFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PriceMatrix getCurrent() {
        return current;
    }

    public void setCurrent(PriceMatrix current) {
        this.current = current;
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public double getFromPrice() {
        return fromPrice;
    }

    public void setFromPrice(double fromPrice) {
        this.fromPrice = fromPrice;
    }

    public double getToPrice() {
        return toPrice;
    }

    public void setToPrice(double toPrice) {
        this.toPrice = toPrice;
    }

    public double getMargin() {
        return margin;
    }

    public void setMargin(double margin) {
        this.margin = margin;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        //    recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private PriceMatrixFacade getFacade() {
        return ejbFacade;
    }

    public List<PriceMatrix> getItems() {
        return items;
    }

    public void createItems() {
        String sql;
        sql = ("select a from InwardPriceAdjustment a " + " where a.retired=false ") + " order by a.department.name,a.category.name,a.fromPrice";
        items = getFacade().findByJpql(sql);
    }

    public void createCategroyService() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        filterItems = null;
        String sql;
        HashMap hm = new HashMap();
        sql = "select a from InwardPriceAdjustment a"
                + " where a.retired=false "
                + " and type(a.category)=:service "
                + " or type(a.category)=:sub "
                + " order by a.department.name,a.category.name,a.fromPrice";
        hm.put("service", ServiceCategory.class);
        hm.put("sub", ServiceSubCategory.class);
        items = getFacade().findByJpql(sql, hm);
    }

    public void fillPriceMetrixforRoomCategory() {
        filterItems = null;
        String sql;
        HashMap hm = new HashMap();
        sql = ((("select a from InwardPriceAdjustment a" + " where a.retired=false ") + " and a.category is null ") + " and a.roomCategory is not null ") + " order by a.department.name,a.fromPrice";
        items = getFacade().findByJpql(sql, hm);
    }

    public void createCategroyServicePharmacy() {
        filterItems = null;
        String sql;
        HashMap hm = new HashMap();
        sql = "select a from InwardPriceAdjustment a "
                + " where a.retired=false "
                + " and type(a.category)=:service "
                + " or type(a.category)=:sub"
                + " or type(a.category)=:cat "
                + " order by a.department.name,a.category.name,a.fromPrice";
        hm.put("service", ServiceCategory.class);
        hm.put("sub", ServiceSubCategory.class);
        hm.put("cat", PharmaceuticalItemCategory.class);
        items = getFacade().findByJpql(sql, hm);
    }

    public void createCategroyInvestiagtion() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        filterItems = null;
        String sql;
        HashMap hm = new HashMap();
        sql = "select a from InwardPriceAdjustment a "
                + " where a.retired=false "
                + " and type(a.category)=:cat  "
                + " order by a.department.name,a.category.name,a.fromPrice";
        hm.put("cat", InvestigationCategory.class);

        items = getFacade().findByJpql(sql, hm);
    }

    public void createCategroyPharmacy() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        filterItems = null;
        String sql;
        HashMap hm = new HashMap();
        sql = "select a from InwardPriceAdjustment a where "
                + " a.retired=false "
                + " and type(a.category)=:cat  "
                + " order by a.department.name,a.category.name,a.fromPrice";
        hm.put("cat", PharmaceuticalItemCategory.class);

        items = getFacade().findByJpql(sql, hm);
    }

    public void createCategroyStore() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        filterItems = null;
        String sql;
        HashMap hm = new HashMap();
        sql = "select a from InwardPriceAdjustment a "
                + " where a.retired=false "
                + " and type(a.category)=:cat  "
                + " order by a.department.name,a.category.name,a.fromPrice";
        hm.put("cat", ConsumableCategory.class);

        items = getFacade().findByJpql(sql, hm);
    }

    public void onEdit(PriceMatrix tmp) {
        //Cheking Minus Value && Null
        getFacade().edit(tmp);
        //  createItems();
    }

    public void prepareEdit(PriceMatrix tmp) {
        this.current = tmp;
    }

    public void saveEdit() {
        if (current == null) {
            return;
        }
        getFacade().edit(current);
        current = null;
    }

    public Category getRoomLocation() {
        return roomLocation;
    }

    public void setRoomLocation(Category roomLocation) {
        this.roomLocation = roomLocation;
    }

    public List<PriceMatrix> getFilterItems() {
        return filterItems;
    }

    public void setFilterItems(List<PriceMatrix> filterItems) {
        this.filterItems = filterItems;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public Category getRoomCategory() {
        return roomCategory;
    }

    public void setRoomCategory(Category roomCategory) {
        this.roomCategory = roomCategory;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class InwardPriceAdjustmentControllerConverter {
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
