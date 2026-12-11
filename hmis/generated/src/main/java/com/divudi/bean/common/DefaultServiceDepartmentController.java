package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.DefaultServiceDepartment;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.adapters.out.legacy.core.facade.DefaultServiceDepartmentFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class DefaultServiceDepartmentController implements Serializable {

    public DefaultServiceDepartmentController() {
    }

    @Autowired
    @Lazy
    private DefaultServiceDepartmentFacade ejbFacade;

    @Inject
    private SessionController sessionController;

    private DefaultServiceDepartment current;

    private List<DefaultServiceDepartment> items;

    Department orderingDepartment;

    Department serviceDepartment;

    Category category;

    Item item;

    public String navigateToAddNewDefaultServiceDepartment() {
        return "/admin/items/add_default_service_department?faces-redirect=true";
    }

    public String navigateToEditDefaultServiceDepartment() {
        return "/admin/items/edit_default_service_department?faces-redirect=true";
    }

    public String navigateToListDefaultServiceDepartments() {
        items = null;
        return "/admin/items/list_default_service_departments?faces-redirect=true";
    }

    public String saveNewDefaultServiceDepartment() {
        if (orderingDepartment == null) {
            JsfUtil.addErrorMessage("Must have an ordering department");
            return null;
        }
        if (serviceDepartment == null) {
            JsfUtil.addErrorMessage("Must have a service department");
            return null;
        }
        current = getDefaultServiceDepartment(orderingDepartment, serviceDepartment, category, item);
        return navigateToEditDefaultServiceDepartment();
    }

    public void listDefaultServiceDepartments() {
        if (orderingDepartment == null) {
            JsfUtil.addErrorMessage("Must have an ordering department");
            return;
        }
        if (serviceDepartment == null) {
            JsfUtil.addErrorMessage("Must have a service department");
            return;
        }
        items = getDefaultServiceDepartments(orderingDepartment, serviceDepartment, category, item);
    }

    public String saveExistingDefaultServiceDepartment() {
        if (current == null) {
            JsfUtil.addErrorMessage("No record selected");
            return null;
        }
        if (current.getBillingDepartment() == null) {
            JsfUtil.addErrorMessage("Must have an ordering department");
            return null;
        }
        if (current.getPerformingDepartment() == null) {
            JsfUtil.addErrorMessage("Must have a service department");
            return null;
        }
        save();
        return navigateToEditDefaultServiceDepartment();
    }

    public DefaultServiceDepartment getDefaultServiceDepartment(Department orderingDept, Department serviceDept, Category cat, Item itm) {
        if (orderingDept == null || serviceDept == null) {
            JsfUtil.addErrorMessage("Ordering and Service departments are required");
            return null;
        }
        String jpql = "select d "
                + " from DefaultServiceDepartment d "
                + " where d.retired=false "
                + " and d.billingDepartment=:bd "
                + " and d.performingDepartment=:pd "
                + " and d.category=:cat "
                + " and d.item=:itm";
        Map<String, Object> m = new HashMap<>();
        m.put("bd", orderingDept);
        m.put("pd", serviceDept);
        m.put("cat", cat);
        m.put("itm", itm);

        DefaultServiceDepartment dsd = getFacade().findFirstByJpql(jpql, m);

        if (dsd == null) {
            dsd = new DefaultServiceDepartment();
            dsd.setBillingDepartment(orderingDept);
            dsd.setPerformingDepartment(serviceDept);
            dsd.setCategory(cat);
            dsd.setItem(itm);
            dsd.setCreatedAt(new Date());
            dsd.setCreatedBy(sessionController.getLoggedUser());
            getFacade().create(dsd);
        }

        return dsd;
    }

    public List<DefaultServiceDepartment> getDefaultServiceDepartments(Department orderingDept, Department serviceDept, Category cat, Item itm) {
        String jpql = "select d from DefaultServiceDepartment d where d.retired = false and d.billingDepartment = :bd and d.performingDepartment = :pd";
        Map<String, Object> m = new HashMap<>();
        m.put("bd", orderingDept);
        m.put("pd", serviceDept);
        if (cat != null) {
            jpql += " and d.category = :cat";
            m.put("cat", cat);
        }
        if (itm != null) {
            jpql += " and d.item = :itm";
            m.put("itm", itm);
        }
        jpql += " order by d.id";
        return getFacade().findByJpql(jpql, m);
    }

    public void save() {
        save(current);
    }

    public void save(DefaultServiceDepartment saving) {
        if (saving == null) {
            JsfUtil.addErrorMessage("No record selected.");
            return;
        }

        if (saving.getId() == null) {
            saving.setCreatedAt(new Date());
            saving.setCreatedBy(sessionController.getLoggedUser());
            getFacade().create(saving);
            JsfUtil.addSuccessMessage("Saved Successfully.");
        } else {
            getFacade().edit(saving);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        }
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetiredBy(sessionController.getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
            return;
        }
        items = getDefaultServiceDepartments(orderingDepartment, serviceDepartment, category, item);
        current = null;
    }

    public DefaultServiceDepartment getCurrent() {
        if (current == null) {
            current = new DefaultServiceDepartment();
        }
        return current;
    }

    public void setCurrent(DefaultServiceDepartment current) {
        this.current = current;
    }

    public List<DefaultServiceDepartment> getItems() {
        return items;
    }

    public Department getOrderingDepartment() {
        return orderingDepartment;
    }

    public void setOrderingDepartment(Department orderingDepartment) {
        this.orderingDepartment = orderingDepartment;
    }

    public Department getServiceDepartment() {
        return serviceDepartment;
    }

    public void setServiceDepartment(Department serviceDepartment) {
        this.serviceDepartment = serviceDepartment;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public DefaultServiceDepartmentFacade getFacade() {
        return ejbFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DefaultServiceDepartmentConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(Long value) {
            return value.toString();
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
