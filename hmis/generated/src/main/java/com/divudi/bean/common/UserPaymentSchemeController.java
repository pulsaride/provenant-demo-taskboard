package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.WebUserPaymentScheme;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentSchemeFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserPaymentSchemeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class UserPaymentSchemeController implements Serializable {

    public UserPaymentSchemeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private WebUserPaymentSchemeFacade ejbFacade;

    @Autowired
    @Lazy
    private PaymentSchemeFacade departmentFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    List<WebUserPaymentScheme> selectedItems;

    private WebUserPaymentScheme current;

    private WebUser selectedUser;

    PaymentScheme currentPaymentScheme;

    private List<PaymentScheme> lstDep;

    private List<PaymentScheme> currentInsPaymentSchemes;

    private List<PaymentScheme> selectedUserDeparment;

    private List<Institution> selectedInstitutions;

    private List<WebUserPaymentScheme> items = null;

    String selectText = "";

    public PaymentScheme getCurrentPaymentScheme() {
        return currentPaymentScheme;
    }

    public void setCurrentPaymentScheme(PaymentScheme currentPaymentScheme) {
        this.currentPaymentScheme = currentPaymentScheme;
    }

    public void prepareAdd() {
        current = new WebUserPaymentScheme();
    }

    public void setSelectedItems(List<WebUserPaymentScheme> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getEjbFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getEjbFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public WebUserPaymentScheme getCurrent() {
        if (current == null) {
            current = new WebUserPaymentScheme();
        }
        return current;
    }

    public void setCurrent(WebUserPaymentScheme current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getEjbFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    public void addPaymentSchemeForUser() {
        if (selectedUser == null) {
            JsfUtil.addSuccessMessage("Select A User");
            return;
        }
        if (currentPaymentScheme == null) {
            JsfUtil.addSuccessMessage("Select a PaymentScheme");
            return;
        }

        for (WebUserPaymentScheme wup : getItems()) {
            if (wup.getPaymentScheme().getId() == getCurrentPaymentScheme().getId()) {
                return;
            }
        }

        WebUserPaymentScheme d = new WebUserPaymentScheme();
        d.setCreatedAt(Calendar.getInstance().getTime());
        ///other properties
        d.setPaymentScheme(currentPaymentScheme);
        d.setWebUser(selectedUser);

        getEjbFacade().create(d);
        currentPaymentScheme = null;
    }

    public List<WebUserPaymentScheme> getItemsBill() {
        String sql = "SELECT i FROM WebUserPaymentScheme i where i.retired=false and i.webUser.id = " + getSessionController().getLoggedUser().getId();
        items = getEjbFacade().findByJpql(sql);
        if (items == null) {
            items = new ArrayList<WebUserPaymentScheme>();
        }
        return items;
    }

    public List<WebUserPaymentScheme> getItems() {
        if (selectedUser == null) {
            items = new ArrayList<WebUserPaymentScheme>();
            return items;
        }
        String sql = "SELECT i FROM WebUserPaymentScheme i where i.retired=false and i.webUser.id = " + selectedUser.getId();
        items = getEjbFacade().findByJpql(sql);
        if (items == null) {
            items = new ArrayList<WebUserPaymentScheme>();
        }
        return items;
    }

    public WebUserPaymentSchemeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(WebUserPaymentSchemeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public WebUser getSelectedUser() {
        return selectedUser;
    }

    public void setSelectedUser(WebUser selectedUser) {
        items = null;
        this.selectedUser = selectedUser;
    }

    public List<PaymentScheme> getSelectedUserDeparment() {
        if (getSelectedUser() == null) {
            return new ArrayList<PaymentScheme>();
        }
        String sql = ("SELECT i.department FROM WebUserPaymentScheme i where i.retired=false and i.webUser=" + getSelectedUser()) + "order by i.name";
        selectedUserDeparment = getPaymentSchemeFacade().findByJpql(sql);
        if (selectedUserDeparment == null) {
            selectedUserDeparment = new ArrayList<PaymentScheme>();
        }
        return selectedUserDeparment;
    }

    public void setSelectedUserDeparment(List<PaymentScheme> selectedUserDeparment) {
        this.selectedUserDeparment = selectedUserDeparment;
    }

    public PaymentSchemeFacade getPaymentSchemeFacade() {
        return departmentFacade;
    }

    public void setPaymentSchemeFacade(PaymentSchemeFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public List<Institution> getSelectedInstitutions() {
        if (getSelectedUser() == null) {
            return new ArrayList<Institution>();
        }
        String sql = ("SELECT i.institution FROM WebUserPaymentScheme i where i.retired=false and i.webUser=" + getSelectedUser()) + "order by i.name";
        selectedInstitutions = getInstitutionFacade().findByJpql(sql);
        if (selectedInstitutions == null) {
            selectedInstitutions = new ArrayList<Institution>();
        }
        return selectedInstitutions;
    }

    public void setSelectedInstitutions(List<Institution> selectedInstitutions) {
        this.selectedInstitutions = selectedInstitutions;
    }

    public InstitutionFacade getInstitutionFacade() {
        return institutionFacade;
    }

    public void setInstitutionFacade(InstitutionFacade institutionFacade) {
        this.institutionFacade = institutionFacade;
    }

    public List<PaymentScheme> getCurrentInsPaymentSchemes() {
        String sql = "SELECT i FROM PaymentScheme i where i.retired=false order by i.name";
        currentInsPaymentSchemes = getPaymentSchemeFacade().findByJpql(sql);
        if (currentInsPaymentSchemes == null) {
            currentInsPaymentSchemes = new ArrayList<PaymentScheme>();
        }
        return currentInsPaymentSchemes;
    }

    public void setCurrentInsPaymentSchemes(List<PaymentScheme> currentInsPaymentSchemes) {
        this.currentInsPaymentSchemes = currentInsPaymentSchemes;
    }

    public List<PaymentScheme> getLstDep() {
        return lstDep;
    }

    public void setLstDep(List<PaymentScheme> lstDep) {
        this.lstDep = lstDep;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PaymentSchemeControllerConverter {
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
