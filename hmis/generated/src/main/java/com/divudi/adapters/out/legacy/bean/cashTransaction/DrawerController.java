package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.core.entity.cashTransaction.DrawerEntry;
import com.divudi.adapters.out.legacy.core.facade.DrawerFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.domain.service.DrawerBusyException;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.function.DoubleUnaryOperator;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: drawerService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DrawerController implements Serializable {

    public DrawerController() {
    }

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(DrawerController.class.getName());

    static final String DRAWER_NOT_UPDATED_MESSAGE = "Bill saved, but the cash drawer could not be updated. Please tell the administrator.";

    @Autowired
    @Lazy
    private DrawerFacade ejbFacade;

    @Inject
    SessionController sessionController;

    @Inject
    DrawerEntryController drawerEntryController;

    DrawerEntry drawerEntry;

    private Drawer current;

    private List<Drawer> items = null;

    List<Drawer> drawers;

    private boolean editDrawerAccess;

    // TODO(body: retention_calls_stubbed_member:updateDrawerOrReport)
    public void updateDrawerForIns(List<Payment> payments, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForIns — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawer)
    public void updateDrawerForIns(Payment payment, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForIns — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawerOrReport)
    public void updateDrawer(List<Payment> payments, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawer — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawerOrReport)
    public void updateDrawer(Payment payment, double paidValue, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawer — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:tellCashier)
    public void updateDrawer(Bill bill, double paidValue, PaymentMethod paymentMethod, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawer — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:tellCashier)
    private boolean updateDrawerOrReport(Payment payment, double paidValue, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerOrReport — see lower::lir's module docs");
    }

    private void reportSkipped(List<Payment> payments, WebUser webUser, DoubleUnaryOperator signed) {
        for (Payment payment : payments) {
            if (payment == null) {
                continue;
            }
            logNotApplied(payment, signed.applyAsDouble(payment.getPaidValue()),
                    webUser != null ? webUser : payment.getCreater());
        }
    }

    private void logNotApplied(Payment payment, double value, WebUser drawerUser) {
        // Plain string values: Logger's MessageFormat would group ids (1,234,567)
        // and round amounts, and admins search and apply these values as logged.
        LOGGER.log(Level.SEVERE, "Cash drawer NOT updated (drawer busy): payment id {0}, bill id {1}, amount {2}, method {3}, drawer user {4}. Apply it with a drawer adjustment.",
                new Object[]{
                    String.valueOf(payment == null ? null : payment.getId()),
                    String.valueOf(payment == null || payment.getBill() == null ? null : payment.getBill().getId()),
                    String.valueOf(value),
                    String.valueOf(payment == null ? null : payment.getPaymentMethod()),
                    userName(drawerUser)});
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getMessageList)
    void tellCashier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for tellCashier — see lower::lir's module docs");
    }

    private static String userName(WebUser user) {
        if (user == null) {
            return null;
        }
        return ((user.getName() + " (id ") + user.getId()) + ")";
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawerOrReport)
    public void updateDrawerForOuts(List<Payment> payments, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForOuts — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawer)
    public void updateDrawerForOuts(Payment payment, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForOuts — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawer)
    public void updateDrawerForOuts(Bill bill, PaymentMethod paymentMethod, double value, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForOuts — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawer)
    public void updateDrawerForIns(Bill bill, PaymentMethod paymentMethod, double value, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForIns — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateCreatorsDrawerOrReport)
    public void updateDrawerForIns(List<Payment> payments) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForIns — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:drawerService)
    public void drawerEntryUpdate(Payment payment, Drawer currentDrawer) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for drawerEntryUpdate — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:drawerService)
    public void drawerEntryUpdate(Payment payment, Drawer currentDrawer, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for drawerEntryUpdate — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:drawerService)
    public void drawerEntryUpdate(Bill bill, Drawer currentDrawer, PaymentMethod paymentMethod, WebUser user, Double value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for drawerEntryUpdate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:tellCashier)
    public void updateDrawerForOuts(List<Payment> payments) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForOuts — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateCreatorsDrawerOrReport)
    public void updateDrawerForIns(Payment payment) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForIns — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateCreatorsDrawerOrReport)
    public void updateDrawerForOuts(Payment payment) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawerForOuts — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateCreatorsDrawerOrReport)
    public void updateDrawer(Payment payment, double paidValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDrawer — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:tellCashier)
    private boolean updateCreatorsDrawerOrReport(Payment payment, double paidValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateCreatorsDrawerOrReport — see lower::lir's module docs");
    }

    public double safeAdd(Double currentValue, double addValue) {
        if (currentValue == null) {
            return addValue;
        }
        return currentValue + addValue;
    }

    public void createDrawers() {
        String sql;
        HashMap hm = new HashMap();
        sql = ("select c from Drawer c " + " where c.retired=false ") + " order by c.name";
        drawers = getFacade().findByJpql(sql, hm);
    }

    public Drawer getUsersDrawer(WebUser webUser) {
        String jpql;
        HashMap m = new HashMap();
        jpql = "select d from Drawer d "
                + " where d.retired=false "
                + " and d.drawerUser=:user";

        m.put("user", webUser);

        Drawer drawer;
        drawer = getFacade().findFirstByJpql(jpql, m);

        if (drawer == null) {
            drawer = new Drawer();
            drawer.setDrawerUser(webUser);
            save(drawer);
        }
        return drawer;
    }

    public List<Drawer> getDrawers() {
        return drawers;
    }

    public void setDrawers(List<Drawer> drawers) {
        this.drawers = drawers;
    }

    public List<Drawer> completeDrawer(String qry) {
        List<Drawer> list;
        String sql;
        HashMap hm = new HashMap();
        sql = (("select c from Drawer c " + " where c.retired=false ") + " and c.name like :q ") + " order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        list = getFacade().findByJpql(sql, hm);
        if (list == null) {
            list = new ArrayList<>();
        }
        return list;
    }

    public void prepareAdd() {
        current = new Drawer();
    }

    private void recreateModel() {
        items = null;
    }

    public void save(Drawer drawer) {
        if (drawer.getId() != null && drawer.getId() > 0) {
            getFacade().edit(drawer);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            drawer.setCreatedAt(new Date());
            drawer.setCreater(getSessionController().getLoggedUser());
            getFacade().create(drawer);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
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

    public DrawerFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(DrawerFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Drawer getCurrent() {
        if (current == null) {
            current = new Drawer();
        }
        return current;
    }

    public void setCurrent(Drawer current) {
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

    private DrawerFacade getFacade() {
        return ejbFacade;
    }

    public List<Drawer> getItems() {
        items = getFacade().findAll("name", true);
        return items;
    }

    public boolean isEditDrawerAccess() {
        return editDrawerAccess;
    }

    public void setEditDrawerAccess(boolean editDrawerAccess) {
        this.editDrawerAccess = editDrawerAccess;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DrawerConverter {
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
