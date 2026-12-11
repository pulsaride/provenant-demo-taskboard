package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.TriggerType;
import com.divudi.domain.core.data.TriggerTypeParent;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Notification;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.adapters.out.legacy.core.facade.NotificationFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.net.URLEncoder;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class NotificationController implements Serializable {

    public NotificationController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    UserNotificationController userNotificationController;

    @Inject
    SecurityController securityController;

    @Inject
    ConfigOptionController configOptionController;

    @Autowired
    @Lazy
    private NotificationFacade ejbFacade;

    private Notification current;

    private List<Notification> items = null;

    public void save(Notification notification) {
        if (notification == null) {
            return;
        }
        if (notification.getId() != null) {
            getFacade().edit(notification);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            notification.setCreatedAt(new Date());
            notification.setCreater(getSessionController().getLoggedUser());
            getFacade().create(notification);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
    }

    public void prepareAdd() {
        current = new Notification();
    }

    public void recreateModel() {
        items = null;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createNotification(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createNotification — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createNotification(PatientRoom pr, String action) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createNotification — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createNotification(PatientEncounter pe, String action) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createNotification — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardFinalBillNotification(Bill finalBill, String action) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardFinalBillNotification — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardFinalBillNotifications(Bill finalBill, TriggerTypeParent parent, String templateKey, String defaultMessage) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardFinalBillNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardRoomDischargeNotifications(PatientRoom pr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardRoomDischargeNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardRoomAdmitNotifications(PatientRoom pr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardRoomAdmitNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardRoomChangeNotifications(PatientRoom pr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardRoomChangeNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardRoomDischargeCancelNotifications(PatientRoom pr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardRoomDischargeCancelNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardClinicalDischargeNotifications(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardClinicalDischargeNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardFinalDischargeNotifications(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardFinalDischargeNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardNursingDischargeNotifications(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardNursingDischargeNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardPhysicalDischargeNotifications(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardPhysicalDischargeNotifications — see lower::lir's module docs");
    }

    private String createDischargeMessage(String templateKey, String defaultMessage, PatientEncounter pe) {
        String message = configOptionController.getLongTextValueByKey(templateKey, OptionScope.APPLICATION, null, null, null);
        if ((message == null) || message.isEmpty()) {
            message = defaultMessage;
        }
        if ((pe != null) && (pe.getBhtNo() != null)) {
            message = ((message + " (BHT: ") + pe.getBhtNo()) + ")";
        }
        return message;
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createPharmacyTransferRequestNotifications(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyTransferRequestNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createFloatTransferRequestNotifications(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createFloatTransferRequestNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createInwardBHTIssueFromPharmacyRequestNotifications(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardBHTIssueFromPharmacyRequestNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createPharmacyDirectIssueNotifications(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyDirectIssueNotifications — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createPharmacyPurcheseOrderApprovelNotifications(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyPurcheseOrderApprovelNotifications — see lower::lir's module docs");
    }

    private String createTemplateForNotificationMessage(BillTypeAtomic bt) {
        String message = null;
        if (bt == null) {
            return null;
        }
        if ((bt == BillTypeAtomic.PHARMACY_TRANSFER_REQUEST) || (bt == BillTypeAtomic.PHARMACY_TRANSFER_REQUEST_PRE)) {
            message = configOptionController.getLongTextValueByKey("Message Template for Pharmacy Transfer Request Notification", OptionScope.APPLICATION, null, null, null);
        }
        if (bt == BillTypeAtomic.PHARMACY_ORDER) {
            message = configOptionController.getLongTextValueByKey("Message Template for Pharmacy Order Request Notification", OptionScope.APPLICATION, null, null, null);
        }
        if (bt == BillTypeAtomic.OPD_BILL_CANCELLATION) {
            message = configOptionController.getLongTextValueByKey("Message Template for OPD Bill Cancellation Notification", OptionScope.APPLICATION, null, null, null);
        }
        if (bt == BillTypeAtomic.OPD_BATCH_BILL_CANCELLATION) {
            message = configOptionController.getLongTextValueByKey("Message Template for OPD Batch Bill Notification", OptionScope.APPLICATION, null, null, null);
        }
        if (bt == BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION) {
            message = configOptionController.getLongTextValueByKey("Message Template for OPD Bill Cancellation During Batch Bill Cancellation Notification", OptionScope.APPLICATION, null, null, null);
        }
        if (bt == BillTypeAtomic.FUND_TRANSFER_REQUEST) {
            message = configOptionController.getLongTextValueByKey("Message Template for Float Transfer Request Notification", OptionScope.APPLICATION, null, null, null);
        }
        if (((message == null) || (message == "")) || message.isEmpty()) {
            message = "New Request from ";
        }
        return message;
    }

    // TODO(body: retention_unresolved_type_name)
    private void createOpdBillCancellationNotification(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOpdBillCancellationNotification — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createOpdBatchBillCancellationNotification(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOpdBatchBillCancellationNotification — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotifications)
    private void createPharmacyOrderRequest(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyOrderRequest — see lower::lir's module docs");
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

    public NotificationFacade getEjbFacade() {
        return ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public Notification getCurrent() {
        if (current == null) {
            current = new Notification();
        }
        return current;
    }

    public void setCurrent(Notification current) {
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

    private NotificationFacade getFacade() {
        return ejbFacade;
    }

    public List<Notification> getItems() {
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class NotificationConverter {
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
