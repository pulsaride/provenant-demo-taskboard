package com.divudi.bean.channel;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.bean.common.DoctorSpecialityController; import com.divudi.bean.common.SessionController;

import com.divudi.core.entity.Staff;
import com.divudi.core.entity.channel.AppointmentActivity;
import com.divudi.core.entity.channel.SessionInstance;
import com.divudi.adapters.out.legacy.core.facade.AppointmentActivityFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.SessionInstanceFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.ChannelBean;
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
import com.divudi.adapters.out.legacy.bean.channel.ChannelBillController;

// TODO(field: ui_component_library_type_not_emitted: eventModel: ScheduleModel)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class AppointmentActivityController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    ChannelBillController channelBillController;

    @Inject
    DoctorSpecialityController doctorSpecialityController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private AppointmentActivityFacade appointmentActivityFacade;

    @Autowired
    @Lazy
    ServiceSessionFacade serviceSessionFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Autowired
    @Lazy
    SessionInstanceFacade sessionInstanceFacade;

    @Autowired
    @Lazy
    ChannelBean channelBean;

    private AppointmentActivity current;

    private List<AppointmentActivity> items;

    private Date date;

    List<SessionInstance> sessionInstances;

    private Staff staff;

    private List<Staff> consultants;

    private Date sessionStartingDate;

    public String navigateToManageAppointmentActivities() {
        fillAppointmentActivities();
        return "/channel/channel_scheduling/appointment_activity_management?faces-redirect=true";
    }

    public void addAppointmentActivity() {
        current = new AppointmentActivity();
    }

    public void save(AppointmentActivity aa) {
        if (aa == null) {
            return;
        }
        if (aa.getId() == null) {
            aa.setCreatedAt(new Date());
            aa.setCreater(sessionController.getLoggedUser());
            getFacade().create(aa);
        } else {
            getFacade().edit(aa);
        }
    }

    public void saveCurrent() {
        if (current == null) {
            JsfUtil.addErrorMessage("Error");
            return;
        }
        if (current.getName() == null || current.getName().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter Name");
            return;
        }
        if (current.getCode() == null || current.getCode().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter Code");
            return;
        }
        if (current.getDiscription() == null || current.getDiscription().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter Discription");
            return;
        }
        if (current.getImageLink() == null || current.getImageLink().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter Image Link");
            return;
        }
        save(current);
        JsfUtil.addSuccessMessage("Saved");
        fillAppointmentActivities();
    }

    public void deleteAppointMentActivity() {
        if (current == null) {
            JsfUtil.addErrorMessage("Error");
            return;
        }
        current.setRetired(true);
        current.setRetiredAt(new Date());
        current.setRetirer(sessionController.getLoggedUser());
        getFacade().edit(current);
        JsfUtil.addErrorMessage("Deleted");
        getItems();
        current = null;
        getCurrent();
        fillAppointmentActivities();
    }

    private AppointmentActivityFacade getFacade() {
        return appointmentActivityFacade;
    }

    public void fillAppointmentActivities() {
        String jpql = (("select a " + " from AppointmentActivity a") + " where a.retired=:ret") + " order by a.name";
        Map m = new HashMap();
        m.put("ret", false);
        items = getFacade().findByJpql(jpql, m);
    }

    public List<AppointmentActivity> completeAppointmentActivity(String query) {
        String jpql = "SELECT a FROM AppointmentActivity a WHERE (a.retired = :ret AND (LOWER(a.name) LIKE :searchTerm OR LOWER(a.code) LIKE :searchTerm)) ORDER BY a.name";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("searchTerm", ("%" + query.toLowerCase()) + "%");
        return getFacade().findByJpql(jpql, params);
    }

    public List<String> completeAppointmentActivityCodes(String query) {
        String jpql = "SELECT a FROM AppointmentActivity a WHERE a.retired = :ret AND (LOWER(a.name) LIKE :searchTerm OR LOWER(a.code) LIKE :searchTerm) ORDER BY a.name";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("searchTerm", "%" + query.toLowerCase() + "%");

        List<AppointmentActivity> activities = getFacade().findByJpql(jpql, params);
        List<String> codes = new ArrayList<>();
        for (AppointmentActivity activity : activities) {
            if (activity.getCode() != null && !activity.getCode().isEmpty()) {
                codes.add(activity.getCode());
            }
        }
        return codes;
    }

    public List<AppointmentActivity> findActivitiesByCodesOrNames(String input) {
        List<AppointmentActivity> activities = new ArrayList<>();
        if (input == null || input.trim().equals("")) {
            return activities;
        }
        String[] lines = input.split("\\r?\\n"); // Split input into lines, supporting both UNIX and Windows line endings
        for (String line : lines) {
            if (line.trim().isEmpty()) {
                continue; // Skip empty lines
            }
            String searchTerm = line.trim().toLowerCase();
            String jpql = "SELECT a FROM AppointmentActivity a WHERE a.retired = :ret AND (LOWER(a.name) LIKE :searchTerm OR LOWER(a.code) LIKE :searchTerm) ORDER BY a.name";
            Map<String, Object> params = new HashMap<>();
            params.put("ret", false);
            params.put("searchTerm", "%" + searchTerm + "%");
            List<AppointmentActivity> results = getFacade().findByJpql(jpql, params);
            activities.addAll(results);
        }
        return activities;
    }

    public List<AppointmentActivity> getItems() {
        return items;
    }

    public void setItems(List<AppointmentActivity> items) {
        this.items = items;
    }

    public AppointmentActivity getCurrent() {
        if (current == null) {
            current = new AppointmentActivity();
        }
        return current;
    }

    public void setCurrent(AppointmentActivity current) {
        this.current = current;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AppointmentActivityConverter {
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
