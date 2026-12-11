package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.DrawerEntry;
import com.divudi.adapters.out.legacy.core.facade.DrawerEntryFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.DrawerService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: service: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DrawerEntryController implements Serializable {

    public DrawerEntryController() {
    }

    @Autowired
    @Lazy
    DrawerEntryFacade ejbFacade;

    @Inject
    private SessionController sessionController;

    private DrawerEntry current;

    private List<DrawerEntry> userDrawerEntry;

    private Date fromDate;

    private Date toDate;

    private PaymentMethod paymentMethod;

    private WebUser webUser;

    // TODO(body: body_reaches_dropped_member:service)
    public void saveCurrent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveCurrent — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:service)
    public void saveCurrent(DrawerEntry drawerEntry) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveCurrent — see lower::lir's module docs");
    }

    public void makeNull() {
        fromDate = null;
        toDate = null;
        webUser = null;
    }

    public void findDrawerEntrys(Date fromDate, Date toDate, WebUser webUser, int resultCount) {
        findDrawerEntrys(fromDate, toDate, webUser, resultCount, null);
    }

    public void findDrawerEntrys(Date fromDate, Date toDate, WebUser webUser, int resultCount, PaymentMethod pm) {
        userDrawerEntry = new ArrayList();
        String jpql = (("select de" + " from DrawerEntry de") + " where de.retired=:ret") + " and de.webUser=:wu";
        Map m = new HashMap();
        if ((fromDate != null) && (toDate != null)) {
            jpql += " and de.createdAt between :fd and :td";
            m.put("fd", fromDate);
            m.put("td", toDate);
        }
        if (pm != null) {
            jpql += " and de.paymentMethod =:pm ";
            m.put("pm", pm);
        }
        jpql += " order by de.id desc";
        m.put("ret", false);
        m.put("wu", webUser);
        List<DrawerEntry> result = new ArrayList();
        if (resultCount == 0) {
            result = ejbFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        } else {
            result = ejbFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP, resultCount);
        }
        Collections.reverse(result);
        userDrawerEntry = result;
    }

    public void findAllUsersDrawerDetails() {
        userDrawerEntry = new ArrayList();
        String jpql = ("select de" + " from DrawerEntry de") + " where de.retired=:ret";
        Map m = new HashMap();
        if ((fromDate != null) && (toDate != null)) {
            jpql += " and de.createdAt between :fd and :td";
            m.put("fd", fromDate);
            m.put("td", toDate);
        }
        if (webUser != null) {
            jpql += " and de.webUser=:wu ";
            m.put("wu", webUser);
        }
        jpql += " order by de.id desc";
        m.put("ret", false);
        List<DrawerEntry> result = new ArrayList();
        result = ejbFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        Collections.reverse(result);
        userDrawerEntry = result;
    }

    public void findAllUsersDrawerAdjustments() {
        userDrawerEntry = new ArrayList();
        String jpql = (("select de" + " from DrawerEntry de") + " where de.retired=:ret") + " and de.bill.billTypeAtomic=:bta";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("bta", BillTypeAtomic.DRAWER_ADJUSTMENT);
        if ((fromDate != null) && (toDate != null)) {
            jpql += " and de.createdAt between :fd and :td";
            m.put("fd", fromDate);
            m.put("td", toDate);
        }
        if (webUser != null) {
            jpql += " and de.webUser=:wu ";
            m.put("wu", webUser);
        }
        jpql += " order by de.id desc";
        List<DrawerEntry> result = ejbFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        Collections.reverse(result);
        userDrawerEntry = result;
    }

    public String navigateToMyDrawerEntry() {
        return "/cashier/my_drawer_entry_history?faces-redirect=true";
    }

    public void listMyDrawerHistory() {
        findDrawerEntrys(fromDate, toDate, sessionController.getLoggedUser(), 0, paymentMethod);
    }

    public String navigateToCashierDrawerEntry() {
        makeNull();
        return "/cashier/cashier_drawer_entry_history?faces-redirect=true";
    }

    public void prosessingCashierDrawerEntry() {
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Select Dates..");
            return;
        }
        if (webUser == null) {
            JsfUtil.addErrorMessage("NO User Select");
            return;
        }
        findDrawerEntrys(fromDate, toDate, webUser, 0);
    }

    private DrawerEntryFacade getEjbFacade() {
        return ejbFacade;
    }

    public DrawerEntry getCurrent() {
        return current;
    }

    public void setCurrent(DrawerEntry current) {
        this.current = current;
    }

    // TODO(body: body_reaches_dropped_member:service)
    public DrawerService getService() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getService — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:service)
    public void setService(DrawerService service) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setService — see lower::lir's module docs");
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public List<DrawerEntry> getUserDrawerEntry() {
        return userDrawerEntry;
    }

    public void setUserDrawerEntry(List<DrawerEntry> userDrawerEntry) {
        this.userDrawerEntry = userDrawerEntry;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public String getExportFileName() {
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
        String from = fromDate != null ? sdf.format(fromDate) : "unknown";
        String to = toDate != null ? sdf.format(toDate) : "unknown";
        String user = (webUser != null && webUser.getWebUserPerson() != null)
                ? webUser.getWebUserPerson().getName() : "All";
        return "Drawer History - " + user + " - " + from + " to " + to;
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DrawerEntryConverter {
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
