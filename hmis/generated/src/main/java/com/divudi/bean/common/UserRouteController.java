package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Route;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.WebUserRoute;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.RouteFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserRouteFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class UserRouteController implements Serializable {

    public UserRouteController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private WebUserRouteFacade ejbFacade;

    @Autowired
    @Lazy
    private RouteFacade RouteFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    List<WebUserRoute> selectedItems;

    private WebUserRoute current;

    private WebUser selectedUser;

    private Institution currentInstitution;

    Route currentRoute;

    private List<Route> lstDep;

    private List<Route> currentInsRoutes;

    private List<Route> selectedUserDeparment;

    private List<Institution> selectedInstitutions;

    private List<WebUserRoute> items = null;

    String selectText = "";

    public Route getCurrentRoute() {
        return currentRoute;
    }

    public void setCurrentRoute(Route currentRoute) {
        this.currentRoute = currentRoute;
    }

    public void prepareAdd() {
        current = new WebUserRoute();
    }

    public void setSelectedItems(List<WebUserRoute> selectedItems) {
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

    public WebUserRoute getCurrent() {
        if (current == null) {
            current = new WebUserRoute();
        }
        return current;
    }

    public void setCurrent(WebUserRoute current) {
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

    public void addRouteForUser() {
        if (selectedUser == null) {
            JsfUtil.addSuccessMessage("Select A User");
            return;
        }
        if (currentRoute == null) {
            JsfUtil.addSuccessMessage("Select a Route");
            return;
        }
        WebUserRoute d = new WebUserRoute();
        d.setCreatedAt(Calendar.getInstance().getTime());
        ///other properties
        d.setRoute(currentRoute);
        d.setWebUser(selectedUser);
        getEjbFacade().create(d);
        items=null;
        currentRoute = null;
    }

    public List<WebUserRoute> fillWebUserRoutes(WebUser wu) {
        List<WebUserRoute> tis = new ArrayList<>();
        String sql = ((("SELECT i " + " FROM WebUserRoute i ") + " where i.retired=:ret ") + " and i.webUser=:wu ") + "  order by i.Route.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("wu", wu);
        tis = getEjbFacade().findByJpql(sql, m);
        return tis;
    }

    public List<WebUserRoute> getItems() {
        if (selectedUser == null) {
            items = new ArrayList<>();
            return items;
        }
        if (items == null) {
            items = fillWebUserRoutes(selectedUser);
        }
        return items;
    }

    public WebUserRouteFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(WebUserRouteFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public WebUser getSelectedUser() {
        return selectedUser;
    }

    public void setSelectedUser(WebUser selectedUser) {
        this.selectedUser = selectedUser;
    }

    public List<Route> getSelectedUserDeparment() {
        if (getSelectedUser() == null) {
            return new ArrayList<Route>();
        }
        String sql = ("SELECT i.Route FROM WebUserRoute i where i.retired=false and i.webUser=" + getSelectedUser()) + "order by i.name";
        selectedUserDeparment = getRouteFacade().findByJpql(sql);
        if (selectedUserDeparment == null) {
            selectedUserDeparment = new ArrayList<Route>();
        }
        return selectedUserDeparment;
    }

    public void setSelectedUserDeparment(List<Route> selectedUserDeparment) {
        this.selectedUserDeparment = selectedUserDeparment;
    }

    public RouteFacade getRouteFacade() {
        return RouteFacade;
    }

    public void setRouteFacade(RouteFacade RouteFacade) {
        this.RouteFacade = RouteFacade;
    }

    public List<Institution> getSelectedInstitutions() {
        if (getSelectedUser() == null) {
            return new ArrayList<Institution>();
        }
        String sql = ("SELECT i.institution FROM WebUserRoute i where i.retired=false and i.webUser=" + getSelectedUser()) + "order by i.name";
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

    public Institution getCurrentInstitution() {
        return currentInstitution;
    }

    public void setCurrentInstitution(Institution currentInstitution) {
        this.currentInstitution = currentInstitution;
    }

    public void setCurrentInsRoutes(List<Route> currentInsRoutes) {
        this.currentInsRoutes = currentInsRoutes;
    }

    public List<Route> getLstDep() {
        return lstDep;
    }

    public void setLstDep(List<Route> lstDep) {
        this.lstDep = lstDep;
    }

    public void setItems(List<WebUserRoute> items) {
        this.items = items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class UserRouteControllerConverter {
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
