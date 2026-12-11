package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.inward.AdmissionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyBillSearch;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleBhtController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PurchaseOrderController;
import com.divudi.adapters.out.legacy.bean.pharmacy.TransferIssueController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Notification;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Sms;
import com.divudi.core.entity.UserNotification;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.NotificationFacade;
import com.divudi.adapters.out.legacy.core.facade.SmsFacade;
import com.divudi.adapters.out.legacy.core.facade.UserNotificationFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import com.divudi.adapters.out.legacy.ejb.SmsManagerEjb;
import com.divudi.adapters.out.legacy.service.NotificationPushService;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class UserNotificationController implements Serializable {

    public UserNotificationController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    TriggerSubscriptionController triggerSubscriptionController;

    @Inject
    SmsController smsController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    TransferIssueController transferIssueController;

    @Inject
    PurchaseOrderController purchaseOrderController;

    @Inject
    PharmacyBillSearch pharmacyBillSearch;

    @Autowired
    @Lazy
    private UserNotificationFacade ejbFacade;

    @Autowired
    @Lazy
    NotificationFacade notificationFacade;

    @Autowired
    @Lazy
    SmsFacade smsFacade;

    @Autowired
    @Lazy
    EmailFacade emailFacade;

    private UserNotification current;

    private List<UserNotification> items = null;

    @Inject
    PharmacySaleBhtController pharmacySaleBhtController;

    @Inject
    SmsManagerEjb smsManager;

    @Inject
    EmailManagerEjb emailManagerEjb;

    @Inject
    NotificationPushService notificationPushService;

    @Inject
    AdmissionController admissionController;

    private Date date;

    private boolean todayNotification;

    private String seenFilter = "ALL";

    private String completionFilter = "ALL";

    private boolean canceldRequests;

    private boolean showCleared;

    public String navigateToRecivedNotification() {
        resetFilters();
        fillLoggedUserNotifications();
        return "/Notification/user_notifications?faces-redirect=true";
    }

    public void resetFilters() {
        todayNotification = false;
        canceldRequests = false;
        showCleared = false;
        seenFilter = "ALL";
        completionFilter = "ALL";
    }

    public int getUnseenCount() {
        if (sessionController == null || sessionController.getLoggedUser() == null) {
            return 0;
        }
        try {
            String jpql = "select count(un) "
                    + " from UserNotification un "
                    + " where un.webUser=:wu "
                    + " and un.retired=:ret "
                    + " and un.seen=:seen";
            Map m = new HashMap();
            m.put("ret", false);
            m.put("seen", false);
            m.put("wu", sessionController.getLoggedUser());
            long count = getFacade().findLongByJpql(jpql, m);
            return count > Integer.MAX_VALUE ? Integer.MAX_VALUE : (int) count;
        } catch (Exception e) {
            return 0;
        }
    }

    public String navigateToSentNotification() {
        return "/Notification/sent_notifications";
    }

    public void clearNotificationsByCriteria() {
        if (showCleared) {
            JsfUtil.addErrorMessage("These notifications are already cleared. Use Restore to bring one back.");
            return;
        }
        if (items == null || items.isEmpty()) {
            JsfUtil.addErrorMessage("No notifications listed to clear");
            return;
        }
        int clearedCount = 0;
        for (UserNotification un : items) {
            un.setRetired(true);
            un.setRetiredAt(new Date());
            un.setRetirer(sessionController.getLoggedUser());
            getFacade().edit(un);
            clearedCount++;
        }
        JsfUtil.addSuccessMessage(clearedCount + " notification(s) cleared");
        filterNotificationsByCriteria();
    }

    public void restoreUserNotification(UserNotification un) {
        if (un == null || un.getId() == null) {
            JsfUtil.addErrorMessage("Nothing to restore !");
            return;
        }
        un.setRetired(false);
        un.setRetiredAt(null);
        un.setRetirer(null);
        un.setRetireComments(null);
        getFacade().edit(un);
        JsfUtil.addSuccessMessage("Notification restored");
        filterNotificationsByCriteria();
    }

    public void filterNotificationsByCriteria() {
        if (sessionController == null || sessionController.getLoggedUser() == null) {
            items = null;
            return;
        }
        StringBuilder jpql = new StringBuilder("select un "
                + " from UserNotification un "
                + " where un.webUser=:wu "
                + " and un.retired=:ret ");
        Map<String, Object> m = new HashMap<>();
        m.put("wu", sessionController.getLoggedUser());
        m.put("ret", showCleared);

        if (todayNotification) {
            java.util.Calendar todayCal = java.util.Calendar.getInstance();
            todayCal.set(java.util.Calendar.HOUR_OF_DAY, 0);
            todayCal.set(java.util.Calendar.MINUTE, 0);
            todayCal.set(java.util.Calendar.SECOND, 0);
            todayCal.set(java.util.Calendar.MILLISECOND, 0);
            jpql.append(" and un.notification.createdAt >= :fromDate ");
            m.put("fromDate", todayCal.getTime());
        }

        if ("SEEN".equals(seenFilter)) {
            jpql.append(" and un.seen=:seen ");
            m.put("seen", true);
        } else if ("UNSEEN".equals(seenFilter)) {
            jpql.append(" and un.seen=:seen ");
            m.put("seen", false);
        }

        if ("COMPLETED".equals(completionFilter)) {
            jpql.append(" and un.notification.completed=:com ");
            m.put("com", true);
        } else if ("PENDING".equals(completionFilter)) {
            jpql.append(" and un.notification.completed=:com ");
            m.put("com", false);
        }

        if (canceldRequests) {
            jpql.append(" and un.notification.bill is not null "
                    + " and un.notification.bill.cancelled=:can ");
            m.put("can", true);
        }

        jpql.append(" order by un.id desc");
        items = getFacade().findByJpql(jpql.toString(), m, 100);
    }

    public void save(UserNotification userNotification) {
        if (userNotification == null) {
            return;
        }
        if (userNotification.getId() != null) {
            getFacade().edit(userNotification);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            userNotification.setCreatedAt(new Date());
            userNotification.setCreater(getSessionController().getLoggedUser());
            getFacade().create(userNotification);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
    }

    public void prepareAdd() {
        current = new UserNotification();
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

    public void userNotificationRequestComplete() {
        if (current == null) {
            JsfUtil.addErrorMessage("User Notification Error !");
            return;
        }
        current.getNotification().setCompleted(true);
        notificationFacade.edit(current.getNotification());
        current.setSeen(true);
        getFacade().edit(current);
        fillLoggedUserNotifications();
    }

    // TODO(body: retained_name_unbound)
    public void removeUserNotification(UserNotification un) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeUserNotification — see lower::lir's module docs");
    }

    private UserNotificationFacade getEjbFacade() {
        return ejbFacade;
    }

    public List<UserNotification> fillLoggedUserNotifications() {
        try {
            if (sessionController == null || sessionController.getLoggedUser() == null) {
                items = null;
                return items;
            }
            String jpql = "select un "
                    + " from UserNotification un "
                    + " where un.webUser=:wu "
                    + " and un.retired=:ret "
                    + " order by un.id desc";
            Map m = new HashMap();
            m.put("ret", false);
            m.put("wu", sessionController.getLoggedUser());
            items = getFacade().findByJpql(jpql, m, 20);
            return items;
        } catch (Exception e) {
            // Avoid breaking page rendering when notifications query fails
            items = null;
            return items;
        }
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public void onPushRefreshNotifications() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onPushRefreshNotifications — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public String navigateToCurrentNotificationRequest(UserNotification un) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCurrentNotificationRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:navigateToAdmissionProfilePage)
    private String navigateToAdmissionProfileFor(PatientEncounter patientEncounter) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAdmissionProfileFor — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createUserNotificationsForMedium)
    public void createUserNotifications(Notification notification) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createUserNotifications — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    private void createUserNotificationsForMedium(Notification n) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createUserNotificationsForMedium — see lower::lir's module docs");
    }

    public void sendSmsForUserSubscriptions(String userMobNumber) {
        sendSmsForUserSubscriptions(userMobNumber, null);
    }

    public void sendSmsForUserSubscriptions(String userMobNumber, Notification notification) {
        Sms e = new Sms();
        e.setCreatedAt(new Date());
        e.setCreater(sessionController.getLoggedUser());
        e.setReceipientNumber(userMobNumber);
        e.setSendingMessage(createSmsForUserNotification(notification));
        e.setDepartment(getSessionController().getLoggedUser().getDepartment());
        e.setInstitution(getSessionController().getLoggedUser().getInstitution());
        e.setPending(false);
        smsFacade.create(e);
        Boolean sent = smsManager.sendSms(e);
        if (sent) {
            JsfUtil.addSuccessMessage("SMS Sent");
        } else {
            JsfUtil.addSuccessMessage("SMS Failed");
        }
    }

    public String createSmsForUserNotification() {
        return createSmsForUserNotification(null);
    }

    public String createSmsForUserNotification(Notification notification) {
        if (notification != null && notification.getBill() != null) {
            String billMessage = createSmsBodyForBillNotification(notification.getBill());
            if (billMessage != null && !billMessage.trim().isEmpty()) {
                return billMessage;
            }
        }
        if (notification != null && notification.getMessage() != null
                && !notification.getMessage().trim().isEmpty()) {
            return notification.getMessage().trim();
        }
        String template = configOptionController.getLongTextValueByKey("SMS Template for User Notification", OptionScope.APPLICATION, null, null, null);
        if (template == null || template.trim().isEmpty()) {
            return "";
        }
        return template.trim();
    }

    private String createSmsBodyForBillNotification(Bill bill) {
        if (bill == null || bill.getBillTypeAtomic() == null) {
            return null;
        }
        String subject;
        switch (bill.getBillTypeAtomic()) {
            case PHARMACY_TRANSFER_REQUEST:
            case PHARMACY_TRANSFER_REQUEST_PRE:
                subject = "New transfer request";
                break;
            default:
                return null;
        }
        StringBuilder sb = new StringBuilder(subject);
        if (bill.getDeptId() != null && !bill.getDeptId().trim().isEmpty()) {
            sb.append(" ").append(bill.getDeptId().trim());
        }
        if (bill.getFromDepartment() != null && bill.getFromDepartment().getName() != null) {
            sb.append(" from ").append(bill.getFromDepartment().getName().trim());
        }
        int itemCount = bill.getBillItems() == null ? 0 : bill.getBillItems().size();
        if (itemCount > 0) {
            sb.append(" (").append(itemCount).append(itemCount == 1 ? " item)" : " items)");
        }
        if (bill.getToDepartment() != null && bill.getToDepartment().getName() != null) {
            sb.append(" to ").append(bill.getToDepartment().getName().trim());
        }
        return sb.append(".").toString();
    }

    private String resolveEmailAddress(WebUser u) {
        if (u == null) {
            return null;
        }
        String address = u.getEmail();
        if (address == null || address.trim().isEmpty()) {
            address = u.getWebUserPerson() != null ? u.getWebUserPerson().getEmail() : null;
        }
        if (address == null) {
            return null;
        }
        address = address.trim();
        if (!CommonFunctions.isValidEmail(address)) {
            return null;
        }
        return address;
    }

    public void sendEmailForUserSubscriptions(String recipientEmail, Notification notification) {
        AppEmail email = new AppEmail();
        email.setCreatedAt(new Date());
        email.setCreater(sessionController.getLoggedUser());
        email.setReceipientEmail(recipientEmail);
        email.setMessageSubject(createEmailSubjectForUserNotification(notification));
        email.setMessageBody(createEmailBodyForUserNotification(notification));
        if (sessionController.getLoggedUser() != null) {
            email.setDepartment(sessionController.getLoggedUser().getDepartment());
            email.setInstitution(sessionController.getLoggedUser().getInstitution());
        }
        email.setMessageType(MessageType.UserNotification);
        if (notification != null) {
            email.setBill(notification.getBill());
            email.setPatientEncounter(notification.getPatientEncounter());
        }
        email.setSentSuccessfully(false);
        email.setPending(true);
        emailFacade.create(email);
        emailManagerEjb.sendAppEmailAsync(email);
    }

    public String createEmailBodyForUserNotification(Notification notification) {
        String text = null;
        if (notification != null && notification.getBill() != null) {
            String billMessage = createSmsBodyForBillNotification(notification.getBill());
            if (billMessage != null && !billMessage.trim().isEmpty()) {
                text = billMessage;
            }
        }
        if (text == null && notification != null && notification.getMessage() != null
                && !notification.getMessage().trim().isEmpty()) {
            text = notification.getMessage().trim();
        }
        if (text == null) {
            String template = configOptionController.getLongTextValueByKey("Email Template for User Notification", OptionScope.APPLICATION, null, null, null);
            text = (template == null) ? "" : template.trim();
        }
        if (isCompleteHtmlDocument(text)) {
            return text;
        }
        return "<p>" + escapeHtml(text) + "</p>";
    }

    private boolean isCompleteHtmlDocument(String text) {
        if (text == null) {
            return false;
        }
        String start = text.trim().toLowerCase();
        return start.startsWith("<!doctype html") || start.startsWith("<html");
    }

    private String escapeHtml(String text) {
        if (text == null) {
            return "";
        }
        return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    public String createEmailSubjectForUserNotification(Notification notification) {
        if (notification == null || notification.getTriggerType() == null) {
            return "Notification";
        }
        String label = notification.getTriggerType().getLabel();
        if (label == null || label.trim().isEmpty()) {
            return "Notification";
        }
        label = label.trim();
        String suffix = " - Email";
        if (label.endsWith(suffix)) {
            label = label.substring(0, label.length() - suffix.length()).trim();
        }
        return label.isEmpty() ? "Notification" : label;
    }

    // TODO(body: legacy_framework_local_type)
    public void createAllertMessage(Notification n) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAllertMessage — see lower::lir's module docs");
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public UserNotification getCurrent() {
        if (current == null) {
            current = new UserNotification();
        }
        return current;
    }

    public void setCurrent(UserNotification current) {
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

    private UserNotificationFacade getFacade() {
        return ejbFacade;
    }

    public List<UserNotification> getItems() {
        if (items == null) {
            fillLoggedUserNotifications();
        }
        return items;
    }

    public boolean isTodayNotification() {
        return todayNotification;
    }

    public void setTodayNotification(boolean todayNotification) {
        this.todayNotification = todayNotification;
    }

    public String getSeenFilter() {
        return seenFilter;
    }

    public void setSeenFilter(String seenFilter) {
        this.seenFilter = seenFilter;
    }

    public String getCompletionFilter() {
        return completionFilter;
    }

    public void setCompletionFilter(String completionFilter) {
        this.completionFilter = completionFilter;
    }

    public boolean isShowCleared() {
        return showCleared;
    }

    public void setShowCleared(boolean showCleared) {
        this.showCleared = showCleared;
    }

    public Date getDate() {
        date = new Date();
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public boolean isCanceldRequests() {
        return canceldRequests;
    }

    public void setCanceldRequests(boolean canceldRequests) {
        this.canceldRequests = canceldRequests;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class UserNotificationConverter {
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
