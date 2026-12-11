package com.divudi.bean.channel;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.SessionController;

import com.divudi.core.entity.BillSession;
import com.divudi.core.entity.channel.AppointmentActivity;
import com.divudi.core.entity.channel.SessionInstance;
import com.divudi.core.entity.channel.SessionInstanceActivity;
import com.divudi.adapters.out.legacy.core.facade.SessionInstanceActivityFacade;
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

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class SessionInstanceActivityController implements Serializable {

    public SessionInstanceActivityController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private SessionInstanceActivityFacade ejbFacade;

    private SessionInstanceActivity current;

    private List<SessionInstanceActivity> items = null;

    public void save(SessionInstanceActivity sessionInstanceActivity) {
        if (sessionInstanceActivity == null) {
            return;
        }
        if (sessionInstanceActivity.getId() != null) {
            getFacade().edit(sessionInstanceActivity);
        } else {
            sessionInstanceActivity.setCreatedAt(new Date());
            sessionInstanceActivity.setCreater(getSessionController().getLoggedUser());
            getFacade().create(sessionInstanceActivity);
        }
    }

    public List<SessionInstanceActivity> findSessionInstanceActivities(SessionInstance si, AppointmentActivity aa, BillSession bs) {
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        String jpql = "select a from SessionInstanceActivity a where a.retired=:ret ";
        if (si != null) {
            jpql += "and a.sessionInstance=:si ";
            params.put("si", si);
        }
        if (aa != null) {
            jpql += "and a.appointmentActivity=:aa ";
            params.put("aa", aa);
        }
        if (bs != null) {
            jpql += "and a.billSession=:bs ";
            params.put("bs", bs);
        }
        return getFacade().findByJpql(jpql, params);
    }

    public List<SessionInstanceActivity> findSessionInstanceActivities(SessionInstance si, AppointmentActivity appointmentActivity) {
        return findSessionInstanceActivities(si, appointmentActivity, null);
    }

    public List<SessionInstanceActivity> findSessionInstanceActivities(SessionInstance si, BillSession billSession) {
        return findSessionInstanceActivities(si, null, billSession);
    }

    public List<SessionInstanceActivity> findSessionInstanceActivities(AppointmentActivity appointmentActivity, BillSession billSession) {
        return findSessionInstanceActivities(null, appointmentActivity, billSession);
    }

    public List<SessionInstanceActivity> findSessionInstanceActivities(SessionInstance si) {
        return findSessionInstanceActivities(si, null, null);
    }

    public List<SessionInstanceActivity> findSessionInstanceActivities(AppointmentActivity appointmentActivity) {
        return findSessionInstanceActivities(null, appointmentActivity, null);
    }

    public List<SessionInstanceActivity> findSessionInstanceActivities(BillSession billSession) {
        return findSessionInstanceActivities(null, null, billSession);
    }

    private String buildJpqlQuery(boolean hasSI, boolean hasAA, boolean hasBS) {
        String jpql = "select a from SessionInstanceActivity a where a.retired=:ret ";
        if (hasSI) {
            jpql += "and a.sessionInstance=:si ";
        }
        if (hasAA) {
            jpql += "and a.appointmentActivity=:aa ";
        }
        if (hasBS) {
            jpql += "and a.billSession=:bs ";
        }
        return jpql;
    }

    public SessionInstanceActivity findSessionInstanceActivity(SessionInstance si, AppointmentActivity aa, BillSession bs) {
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        String jpql = "select a from SessionInstanceActivity a where a.retired=:ret ";
        if (si != null) {
            jpql += "and a.sessionInstance=:si ";
            params.put("si", si);
        }
        if (aa != null) {
            jpql += "and a.appointmentActivity=:aa ";
            params.put("aa", aa);
        }
        if (bs != null) {
            jpql += "and a.billSession=:bs ";
            params.put("bs", bs);
        }
        return getFacade().findFirstByJpql(jpql, params);
    }

    public SessionInstanceActivity findSessionInstanceActivityByName(SessionInstance si, AppointmentActivity appointmentActivity) {
        return findSessionInstanceActivity(si, appointmentActivity, null);
    }

    public SessionInstanceActivity findSessionInstanceActivityByName(SessionInstance si, BillSession billSession) {
        return findSessionInstanceActivity(si, null, billSession);
    }

    public SessionInstanceActivity findSessionInstanceActivityByName(AppointmentActivity appointmentActivity, BillSession billSession) {
        return findSessionInstanceActivity(null, appointmentActivity, billSession);
    }

    public SessionInstanceActivity findSessionInstanceActivityByName(SessionInstance si) {
        return findSessionInstanceActivity(si, null, null);
    }

    public SessionInstanceActivity findSessionInstanceActivityByName(AppointmentActivity appointmentActivity) {
        return findSessionInstanceActivity(null, appointmentActivity, null);
    }

    public SessionInstanceActivity findSessionInstanceActivityByName(BillSession billSession) {
        return findSessionInstanceActivity(null, null, billSession);
    }

    public List<SessionInstanceActivity> completeSessionInstanceActivity(String qry) {
        List<SessionInstanceActivity> list;
        String sql;
        HashMap hm = new HashMap();
        sql = (("select c from SessionInstanceActivity c " + " where c.retired=false ") + " and (c.name) like :q ") + " order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        list = getFacade().findByJpql(sql, hm);
        if (list == null) {
            list = new ArrayList<>();
        }
        return list;
    }

    public void prepareAdd() {
        current = new SessionInstanceActivity();
    }

    public void recreateModel() {
        items = null;
    }

    public void saveSelected() {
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

    private SessionInstanceActivityFacade getEjbFacade() {
        return ejbFacade;
    }

    private SessionInstanceActivityFacade getFacade() {
        return ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public SessionInstanceActivity getCurrent() {
        if (current == null) {
            current = new SessionInstanceActivity();
        }
        return current;
    }

    public void setCurrent(SessionInstanceActivity current) {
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

    public List<SessionInstanceActivity> getItems() {
        if (items == null) {
            String j;
            j = (("select a " + " from SessionInstanceActivity a ") + " where a.retired=false ") + " order by a.name";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class SessionInstanceActivityConverter {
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
