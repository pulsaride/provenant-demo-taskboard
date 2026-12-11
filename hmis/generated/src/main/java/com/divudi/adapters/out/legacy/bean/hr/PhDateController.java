package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.core.entity.hr.PhDate;
import com.divudi.adapters.out.legacy.core.facade.PhDateFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PhDateController implements Serializable {

    public PhDateController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PhDateFacade ejbFacade;

    private PhDate current;

    private List<PhDate> items = null;

    List<PhDate> phDates;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date frDate;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date toDate;

    public List<PhDate> completePhDate(String qry) {
        List<PhDate> a = null;
        if (qry != null) {
            a = getFacade().findByJpql(("select c from PhDate c where c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        }
        if (a == null) {
            a = new ArrayList<>();
        }
        return a;
    }

    public Long calHolidayCount(List<DayType> dayTypes, Date fromDate, Date toDate) {
        String sql = ((("select count(c) from " + " PhDate c ") + " where c.retired=false") + " and c.dayType in :dt ") + " and c.phDate between :fd and :td ";
        HashMap hm = new HashMap();
        hm.put("fd", fromDate);
        hm.put("td", toDate);
        hm.put("dt", dayTypes);
        Long dbl = getFacade().findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
        return dbl;
    }

    public void createHollydays() {
        Date startTime = new Date();
        String sql;
        HashMap m = new HashMap();
        sql = (("Select d From PhDate d " + " Where d.retired=false ") + " and d.phDate between :fd and :td ") + " order by d.phDate ";
        m.put("fd", frDate);
        m.put("td", toDate);
        phDates = getFacade().findByJpql(sql, m);
    }

    public DayType getHolidayType(Date d) {
        String sql = "Select d.phType From PhDate d "
                + " Where d.retired=false "
                + " and d.phDate=:dtd ";
        HashMap hm = new HashMap();
        hm.put("dtd", d);

        Object obj = ejbFacade.findFirstObjectByJpql(sql, hm, TemporalType.DATE);

        return obj != null ? (DayType) obj : null;
    }

    public void prepareAdd() {
        current = new PhDate();
    }

    private void recreateModel() {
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

    public PhDateFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PhDateFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PhDate getCurrent() {
        if (current == null) {
            current = new PhDate();
        }
        return current;
    }

    public void setCurrent(PhDate current) {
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

    private PhDateFacade getFacade() {
        return ejbFacade;
    }

    public List<PhDate> getItems() {
        if (items == null) {
            String j;
            j = (("select j " + " from PhDate j ") + " where j.retired=false ") + " order by j.phDate desc";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    public Date getFrDate() {
        if (frDate == null) {
            frDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getStartOfMonth(new Date());
        }
        return frDate;
    }

    public void setFrDate(Date frDate) {
        this.frDate = frDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getEndOfMonth(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public List<PhDate> getPhDates() {
        return phDates;
    }

    public void setPhDates(List<PhDate> phDates) {
        this.phDates = phDates;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PhDateControllerConverter {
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
