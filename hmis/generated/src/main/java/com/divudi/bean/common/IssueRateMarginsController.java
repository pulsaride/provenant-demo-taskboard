package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.IssueRateMargins;
import com.divudi.adapters.out.legacy.core.facade.IssueRateMarginsFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class IssueRateMarginsController implements Serializable {

    public IssueRateMarginsController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private IssueRateMarginsFacade ejbFacade;

    private IssueRateMargins current;

    private List<IssueRateMargins> items = null;

    Institution fromInstitution;

    Institution toInstitution;

    Department fromDepartment;

    Department toDepartment;

    IssueRateMargins issueRateMargins;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    @Inject
    DepartmentController departmentController;

    public void save() {
        if (getCurrent().getId() == null || getCurrent().getId() == 0) {
            getFacade().create(current);
        } else {
            getFacade().edit(current);
        }
    }

    public void makeNull() {
        issueRateMargins = null;
    }

    public void add() {
        IssueRateMargins tmp = pharmacyBean.fetchIssueRateMargins(fromDepartment, getIssueRateMargins().getToDepartment());

        if (tmp != null) {
            JsfUtil.addErrorMessage("Already Exist");
            return;
        }

        getIssueRateMargins().setFromDepartment(fromDepartment);

        if (getIssueRateMargins().getId() == null) {
            ejbFacade.create(getIssueRateMargins());
        } else {
            ejbFacade.edit(getIssueRateMargins());
        }

        createMargins();

        issueRateMargins = null;
    }

    public void addAllDep() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        if (fromDepartment == null) {
            return;
        }
        for (Department d : departmentController.getItems()) {
            IssueRateMargins tmp = pharmacyBean.fetchIssueRateMargins(fromDepartment, d);
            if (tmp != null) {
                continue;
            }

            IssueRateMargins newIssueRateMargins = new IssueRateMargins();
            newIssueRateMargins.setFromDepartment(fromDepartment);
            newIssueRateMargins.setToDepartment(d);
            newIssueRateMargins.setAtPurchaseRate(true);
            ejbFacade.create(newIssueRateMargins);
        }

        createMargins();
    }

    public void onEdit(IssueRateMargins tmp) {
        ejbFacade.edit(tmp);
        createMargins();
    }

    public void delete(IssueRateMargins tmp) {
        tmp.setRetired(Boolean.TRUE);
        ejbFacade.edit(tmp);
        createMargins();
    }

    public Institution getFromInstitution() {
        return fromInstitution;
    }

    public IssueRateMargins getIssueRateMargins() {
        if (issueRateMargins == null) {
            issueRateMargins = new IssueRateMargins();
        }
        return issueRateMargins;
    }

    public void setIssueRateMargins(IssueRateMargins issueRateMargins) {
        this.issueRateMargins = issueRateMargins;
    }

    public void setFromInstitution(Institution fromInstitution) {
        this.fromInstitution = fromInstitution;
    }

    public Institution getToInstitution() {
        return toInstitution;
    }

    public void setToInstitution(Institution toInstitution) {
        this.toInstitution = toInstitution;
    }

    public Department getFromDepartment() {
        return fromDepartment;
    }

    public void setFromDepartment(Department fromDepartment) {
        this.fromDepartment = fromDepartment;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    public IssueRateMarginsFacade getEjbFacade() {
        return ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public void createMargins() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        String sql;
        sql = "select m from IssueRateMargins m " + " where m.retired=false ";
        items = ejbFacade.findByJpql(sql);
    }

    public IssueRateMargins getCurrent() {
        String sql;
        sql = "select m from IssueRateMargins m where m.fromInstitution=:fi and "
                + "m.toInstitution=:ti and "
                + "m.fromDepartment=:fd and "
                + "m.toDepartment=:td ";
        Map m = new HashMap();
        m.put("fd", fromDepartment);
        m.put("td", toDepartment);
        m.put("fi", fromInstitution);
        m.put("ti", toInstitution);
        current = getFacade().findFirstByJpql(sql, m);
        if (current == null) {
            current = new IssueRateMargins();
            current.setFromDepartment(fromDepartment);
            current.setToDepartment(toDepartment);
            current.setFromInstitution(fromInstitution);
            current.setToInstitution(toInstitution);
            getFacade().create(current);
        }
        return current;
    }

    public void setCurrent(IssueRateMargins current) {
        this.current = current;
    }

    private IssueRateMarginsFacade getFacade() {
        return ejbFacade;
    }

    public List<IssueRateMargins> getItems() {
        return items;
    }

    public void listAll() {
        items = getFacade().findAll();
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class IssueRateMarginsControllerConverter {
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
