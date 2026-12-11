package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.AuditEventStatus;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.ConfigOption;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.google.gson.Gson;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import java.io.Serializable;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.AuditEventApplicationController;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class AuditEventController implements Serializable {

    public AuditEventController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private AuditEventFacade ejbFacade;

    private AuditEvent current;

    private List<AuditEvent> items = null;

    @Inject
    AuditEventApplicationController auditEventApplicationController;

    private Date fromDate;

    private Date toDate;

    private final Gson gson = new Gson();

    @Deprecated
    public void updateAuditEvent(String auditEventUUID) {
        String jpql = (" select a " + " from AuditEvent a ") + " where a.uuid=:aeuuid ";
        Map m = new HashMap();
        m.put("aeuuid", auditEventUUID);
        AuditEvent auditEvent = getFacade().findFirstByJpql(jpql, m);
        if (auditEvent == null) {
            return;
        }
        Long duration;
        Date endTime = new Date();
        duration = endTime.getTime() - auditEvent.getEventDataTime().getTime();
        auditEvent.setEventEndTime(endTime);
        auditEvent.setEventDuration(duration);
        auditEvent.setEventStatus("Completed");
        auditEventApplicationController.saveAuditEvent(auditEvent);
    }

    public String navigateToAuditEventList() {
        return "/analytics/audit_event_list";
    }

    // TODO(body: legacy_framework_local_type)
    @Deprecated
    public String createAuditEvent(String eventName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAuditEvent — see lower::lir's module docs");
    }

    public AuditEvent createNewAuditEvent(String eventName) {
        return createNewAuditEvent(eventName, "");
    }

    public AuditEvent createNewAuditEvent(String eventName, String beforeJson) {
        return createNewAuditEvent(eventName, beforeJson, null);
    }

    public AuditEvent createNewAuditEvent(String eventName, String beforeJson, Long objectId, String entityType) {
        AuditEvent ae = createNewAuditEvent(eventName, beforeJson, objectId);
        ae.setEntityType(entityType);
        auditEventApplicationController.saveAuditEvent(ae);
        return ae;
    }

    // TODO(body: legacy_framework_local_type)
    public AuditEvent createNewAuditEvent(String eventName, String beforeJson, Long objectId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createNewAuditEvent — see lower::lir's module docs");
    }

    public void completeAuditEvent(AuditEvent auditEvent) {
        completeAuditEvent(auditEvent, "");
    }

    public void completeAuditEvent(AuditEvent auditEvent, String afterJson) {
        if (auditEvent == null) {
            return;
        }
        Long duration;
        Date endTime = new Date();
        duration = endTime.getTime() - auditEvent.getEventDataTime().getTime();
        auditEvent.setEventEndTime(endTime);
        auditEvent.setEventDuration(duration);
        auditEvent.setEventStatus("Completed");
        auditEvent.setAfterJson(afterJson);
        auditEventApplicationController.saveAuditEvent(auditEvent);
    }

    public void failAuditEvent(AuditEvent auditEvent, String failureDescription) {
        if (auditEvent == null) {
            return;
        }
        Long duration;
        Date endTime = new Date();
        duration = endTime.getTime() - auditEvent.getEventDataTime().getTime();
        auditEvent.setEventEndTime(endTime);
        auditEvent.setEventDuration(duration);
        auditEvent.setEventStatus("Failed");
        String afterJson = ("{ \"error\": \"" + failureDescription.replace("\"", "\\\"")) + "\" }";
        auditEvent.setAfterJson(afterJson);
        auditEventApplicationController.saveAuditEvent(auditEvent);
    }

    public String navigateToAllAuditEventsForBill(Long billId) {
        if (billId == null) {
            return "/audit/all_audit_events?faces-redirect=true";
        }
        String jpql = "select a from AuditEvent a where a.objectId = :id and (a.entityType is null or a.entityType = 'Bill') order by a.id asc";
        Map<String, Object> params = new HashMap<>();
        params.put("id", billId);
        items = getFacade().findByJpql(jpql, params);
        if (items != null) {
            items.forEach(AuditEvent::calculateDifference);
        }
        return "/audit/all_audit_events?faces-redirect=true";
    }

    public void fillAllAuditEvents() {
        List<AuditEvent> list;
        String jpql;
        HashMap hm = new HashMap();
        jpql = "select c from AuditEvent c "
                + " where c.eventDataTime between :fd and :td ";
        hm.put("fd", fromDate);
        hm.put("td", toDate);
        items = getFacade().findByJpql(jpql, hm, TemporalType.TIMESTAMP);
        for (AuditEvent ae : items) {
            ae.calculateDifference();
        }
    }

    public List<AuditEvent> fillAllAuditEvents(Long objectId, String eventTrigger) {
        String jpql;
        List<AuditEvent> auditEvents;
        HashMap params = new HashMap();
        jpql = ((("select a from AuditEvent a " + " where a.eventStatus=:status ") + " and a.eventTrigger=:trigger ") + " and a.objectId=:id ") + " order by a.id asc";
        params.put("status", AuditEventStatus.COMPLETED.getLabel());
        params.put("trigger", eventTrigger);
        params.put("id", objectId);
        auditEvents = getFacade().findByJpql(jpql, params);
        return auditEvents;
    }

    public void fillConfigOptionEvents() {
        fillConfigOption(Arrays.asList("Update Config Option", "Delete Config Option"));
    }

    private void fillConfigOption(List<String> triggers) {
        String jpql = "select a from AuditEvent a "
                + " where a.entityType=:et"
                + " and a.eventTrigger in :trigs"
                + " and a.eventDataTime between :fd and :td"
                + " order by a.eventDataTime desc";
        Map<String, Object> hm = new HashMap<>();
        hm.put("et", ConfigOption.class.getSimpleName());
        hm.put("trigs", triggers);
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        items = getFacade().findByJpql(jpql, hm, TemporalType.TIMESTAMP);
        if (items != null) {
            items.forEach(AuditEvent::calculateDifference);
        }
    }

    private String jsonValue(String json, String key) {
        if (json == null) {
            return "";
        }
        try {
            Map map = gson.fromJson(json, Map.class);
            if (map == null) {
                return "";
            }
            Object val = map.get(key);
            return val == null ? "" : val.toString();
        } catch (Exception e) {
            return "";
        }
    }

    public String getOptionKey(AuditEvent ae) {
        if (ae == null) {
            return "";
        }
        String source = ae.getBeforeJson() != null ? ae.getBeforeJson() : ae.getAfterJson();
        return jsonValue(source, "optionKey");
    }

    public String getBeforeValue(AuditEvent ae) {
        if (ae == null) {
            return "";
        }
        return jsonValue(ae.getBeforeJson(), "optionValue");
    }

    public String getAfterValue(AuditEvent ae) {
        if (ae == null) {
            return "";
        }
        return jsonValue(ae.getAfterJson(), "optionValue");
    }

    public void prepareAdd() {
        current = new AuditEvent();
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
        } else {
            getFacade().create(current);
        }
    }

    private AuditEventFacade getEjbFacade() {
        return ejbFacade;
    }

    public AuditEvent getCurrent() {
        if (current == null) {
            current = new AuditEvent();
        }
        return current;
    }

    public void setCurrent(AuditEvent current) {
        this.current = current;
    }

    private AuditEventFacade getFacade() {
        return ejbFacade;
    }

    public List<AuditEvent> getItems() {
        return items;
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

    // TODO(nested_supertype_dropped: Converter)
    public static class AuditEventConverter {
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
