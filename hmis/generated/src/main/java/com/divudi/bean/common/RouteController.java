package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Route;
import com.divudi.adapters.out.legacy.core.facade.RouteFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class RouteController implements Serializable {

    public RouteController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private RouteFacade ejbFacade;

    private Route current;

    private List<Route> items = null;

    public String toAddNewRoute() {
        current = new Route();
        return "/admin/institutions/route?faces-redirect=true";
    }

    public String manageRoutes() {
        current = new Route();
        return "/admin/institutions/manage_routes?faces-redirect=true";
    }

    public String toListRoutes() {
        fillItems();
        return "/admin/institutions/routes?faces-redirect=true";
    }

    public String toEditRoute() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return "";
        }
        return "/admin/institutions/route";
    }

    public void fillItems() {
        String j;
        j = (("select i " + " from Route i ") + " where i.retired=:ret") + " order by i.name";
        Map m = new HashMap();
        m.put("ret", false);
        items = getFacade().findByJpql(j, m);
    }

    public List<Route> fillRoutes() {
        fillItems();
        return items;
    }

    public List<Route> completeRoute(String qry) {
        List<Route> list;
        String sql;
        HashMap hm = new HashMap();
        sql = (("select c from Route c " + " where c.retired=false ") + " and (c.name) like :q ") + " order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        list = getFacade().findByJpql(sql, hm);
        if (list == null) {
            list = new ArrayList<>();
        }
        return list;
    }

    public void prepareAdd() {
        current = new Route();
    }

    private void recreateModel() {
        items = null;
    }

    public Route findRouteByName(String name) {
        if (name == null) {
            return null;
        }
        if (name.trim().equals("")) {
            return null;
        }
        String jpql = (("select c " + " from Route c ") + " where c.retired=:ret ") + " and c.name=:n";
        Map m = new HashMap<>();
        m.put("ret", false);
        m.put("n", name);
        return getFacade().findFirstByJpql(jpql, m);
    }

    public Route findAndCreateRouteByName(String name) {
        Route r =null;
        if (name == null) {
            return null;
        }
        if (name.trim().equals("")) {
            return null;
        }
        String jpql = "select c "
                + " from Route c "
                + " where c.retired=:ret "
                + " and c.name=:n";
        Map m = new HashMap<>();
        m.put("ret", false);
        m.put("n", name);
        r =  getFacade().findFirstByJpql(jpql, m);

        if(r==null){
            r = new Route();
            r.setName(name);
            r.setCreatedAt(new Date());
            r.setCreater(sessionController.getLoggedUser());
            getFacade().create(r);
        }
        recreateModel();
        getItems();
        return r;
    }

    public void saveSelected() {
        if (getCurrent().getName().isEmpty() || getCurrent().getName() == null) {
            JsfUtil.addErrorMessage("Please enter Value");
            return;
        }

        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void save(Route r) {
        if (r == null) {
            return;
        }
        if (r.getId() != null) {
            getFacade().edit(r);
        } else {
            r.setCreatedAt(new Date());
            r.setCreater(getSessionController().getLoggedUser());
            getFacade().create(r);
        }
    }

    public RouteFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(RouteFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Route getCurrent() {
        if (current == null) {
            current = new Route();
        }
        return current;
    }

    public void setCurrent(Route current) {
        this.current = current;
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
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private RouteFacade getFacade() {
        return ejbFacade;
    }

    public List<Route> getItems() {
        if (items == null) {
            fillItems();
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class RouteConverter {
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
