package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.data.TriggerType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.TriggerSubscription;
import com.divudi.core.entity.WebUserRole;
import com.divudi.adapters.out.legacy.core.facade.TriggerSubscriptionFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class UserRoleTriggerSubscriptionController implements Serializable {

    public UserRoleTriggerSubscriptionController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private TriggerSubscriptionFacade triggerSubscriptionFacade;

    private TriggerSubscription current;

    private List<TriggerSubscription> triggerSubscriptions = null;

    private List<TriggerType> triggerTypes;

    private TriggerType triggerType;

    private Department department;

    private List<Department> departments;

    private WebUserRole userRole;

    public void addUserRoleSubscription() {
        if (triggerType == null) {
            JsfUtil.addErrorMessage("Select Subscription");
            return;
        }
        if (userRole == null) {
            JsfUtil.addErrorMessage("Program Error. Cannot have this page without a user. Create an issue in GitHub");
            return;
        }

        double newOrder = getTriggerSubscriptions().size() + 1;
        TriggerSubscription existingTS = findUserSubscriptionByOrder(newOrder);

        if (existingTS == null) {
            TriggerSubscription ts = new TriggerSubscription();
            ts.setWebUserRole(userRole);
            ts.setTriggerType(triggerType);
            ts.setOrderNumber(newOrder);
            ts.setDepartment(department);
            ts.setCreatedAt(new Date());
            ts.setCreater(sessionController.getLoggedUser());
            save(ts);
            JsfUtil.addSuccessMessage("Save Success ");
            fillUserRoleSubscription();
            reOrderUserSubscriptions();
        } else {
            JsfUtil.addErrorMessage("Icon already exists at this position");
        }
    }

    public void fillUserRoleSubscription() {
        if (userRole == null) {
            JsfUtil.addErrorMessage("User Role?");
        }
        Map m = new HashMap();
        String jpql = (("SELECT i " + " FROM TriggerSubscription i ") + " where i.webUserRole=:u ") + " and i.retired=:ret ";
        m.put("u", userRole);
        m.put("ret", false);
        triggerSubscriptions = getTriggerSubscriptionFacade().findByJpql(jpql, m);
    }

    public void moveSelectedUserSubscriptionUp() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        double currentOrder = current.getOrderNumber();
        TriggerSubscription prevSubscription = findUserSubscriptionByOrder(currentOrder - 1);
        if (prevSubscription != null) {
            prevSubscription.setOrderNumber(currentOrder);
            current.setOrderNumber(currentOrder - 1);
            save(prevSubscription);
            save(current);
        } else {
            JsfUtil.addErrorMessage("Already at the top");
        }
        fillUserSubscriptions();
    }

    public void moveSelectedUserSubscriptionDown() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        double currentOrder = current.getOrderNumber();
        TriggerSubscription nextSubscription = findUserSubscriptionByOrder(currentOrder + 1);
        if (nextSubscription != null) {
            nextSubscription.setOrderNumber(currentOrder);
            current.setOrderNumber(currentOrder + 1);
            save(nextSubscription);
            save(current);
        } else {
            JsfUtil.addErrorMessage("Already at the bottom");
        }
        fillUserSubscriptions();
    }

    private TriggerSubscription findUserSubscriptionByOrder(double order) {
        for (TriggerSubscription ts : triggerSubscriptions) {
            if (ts.getOrderNumber() == order) {
                return ts;
            }
        }
        return null;
    }

    public void reOrderUserSubscriptions() {
        if (triggerSubscriptions == null || triggerSubscriptions.isEmpty()) {
            return;
        }
        double order = 0.0;
        for (TriggerSubscription ts : triggerSubscriptions) {
            ts.setOrderNumber(order++);
            save(ts);
        }
    }

    public boolean isSubscriptionAlreadyAdded() {
        for (TriggerSubscription ts : triggerSubscriptions) {
            if (ts.getTriggerType() == triggerType) {
                JsfUtil.addErrorMessage("Subscription already added");
                return true;
            }
        }
        return false;
    }

    private void fillUserSubscriptions() {
        triggerSubscriptions = fillUserSubscriptions(userRole);
    }

    public List<TriggerSubscription> fillUserSubscriptions(WebUserRole u) {
        List<TriggerSubscription> tss = null;
        if (u == null) {
            triggerSubscriptions = null;
            return tss;
        }
        String Jpql = (("select i " + " from TriggerSubscription i ") + " where i.retired=:ret ") + " and i.webUserRole=:u ";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("u", u);
        tss = getFacade().findByJpql(Jpql, m);
        Collections.sort(tss, new UserSubscriptionOrderComparator());
        return tss;
    }

    public void save(TriggerSubscription ts) {
        if (ts == null) {
            return;
        }
        if (ts.getId() != null) {
            getFacade().edit(ts);
        } else {
            getFacade().create(ts);
        }
    }

    public void removeUserSubscription() {
        if (current != null) {
            current.setRetired(true);
            Date d = new Date();
            current.setRetiredAt(d);
            current.setRetirer(sessionController.getLoggedUser());
            save(current);
            JsfUtil.addSuccessMessage("Removed Successfully");
        } else {
            JsfUtil.addSuccessMessage("Nothing to Remove");
        }
    }

    private TriggerSubscriptionFacade getFacade() {
        return triggerSubscriptionFacade;
    }

    public TriggerType getTriggerType() {
        return triggerType;
    }

    public void setTriggerType(TriggerType triggerType) {
        this.triggerType = triggerType;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public TriggerSubscriptionFacade getTriggerSubscriptionFacade() {
        return triggerSubscriptionFacade;
    }

    public void setTriggerSubscriptionFacade(TriggerSubscriptionFacade triggerSubscriptionFacade) {
        this.triggerSubscriptionFacade = triggerSubscriptionFacade;
    }

    public TriggerSubscription getCurrent() {
        if (current == null) {
            current = new TriggerSubscription();
        }
        return current;
    }

    public void setCurrent(TriggerSubscription current) {
        this.current = current;
        fillUserSubscriptions();
    }

    public List<TriggerSubscription> getTriggerSubscriptions() {
        return triggerSubscriptions;
    }

    public void setTriggerSubscriptions(List<TriggerSubscription> triggerSubscriptions) {
        if (triggerSubscriptions == null) {
            triggerSubscriptions = new ArrayList<>();
        }
        this.triggerSubscriptions = triggerSubscriptions;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<Department> getDepartments() {
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public List<TriggerType> getTriggerTypes() {
        if (triggerTypes == null) {
            triggerTypes = Arrays.asList(TriggerType.values());
        }
        return triggerTypes;
    }

    public void setTriggerTypes(List<TriggerType> Subscription) {
        this.triggerTypes = triggerTypes;
    }

    public WebUserRole getUserRole() {
        return userRole;
    }

    public void setUserRole(WebUserRole userRole) {
        this.userRole = userRole;
        triggerSubscriptions = fillUserSubscriptions(userRole);
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class UserSubscriptionConverter {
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

    public static class UserSubscriptionOrderComparator implements Comparator<TriggerSubscription> {

        // TODO(annotation: Override)
        public int compare(TriggerSubscription o1, TriggerSubscription o2) {
            return Double.compare(o1.getOrderNumber(), o2.getOrderNumber());
        }
    }
}
