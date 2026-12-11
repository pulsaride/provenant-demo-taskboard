package com.divudi.adapters.out.legacy.bean.channel;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.PersonInstitutionType;
import com.divudi.core.entity.ServiceSession;
import com.divudi.core.entity.ServiceSessionLeave;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.ServiceSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceSessionLeaveFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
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
public class ServiceSessionLeaveController implements Serializable {

    public ServiceSessionLeaveController() {
    }

    private ServiceSessionLeave current;

    private Staff currentStaff;

    private Speciality speciality;

    ServiceSession selectedServiceSession;

    boolean removeLeave;

    List<ServiceSessionLeave> serviceSessionLeaves;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Autowired
    @Lazy
    private ServiceSessionLeaveFacade facade;

    @Autowired
    @Lazy
    private ServiceSessionFacade serviceSessionFacade;

    @Inject
    SessionController sessionController;

    @Inject
    BookingController bookingController;

    public List<Staff> getConsultants() {
        List<Staff> suggestions = new ArrayList<>();
        String sql;
        Map m = new HashMap();
        m.put("sp", getSpeciality());
        if (getSessionController().getInstitutionPreference().isShowOnlyMarkedDoctors()) {
            sql = (((" select pi.staff from PersonInstitution pi where pi.retired=false " + " and pi.type=:typ ") + " and pi.institution=:ins ") + " and pi.staff.speciality=:sp ") + " order by pi.staff.person.name ";
            m.put("ins", getSessionController().getInstitution());
            m.put("typ", PersonInstitutionType.Channelling);
        } else {
            sql = "select p from Staff p where p.retired=false and p.speciality=:sp order by p.person.name";
        }
        suggestions = getStaffFacade().findByJpql(sql, m);
        return suggestions;
    }

    private boolean errorCheck() {
        if (getCurrentStaff() == null) {
            JsfUtil.addErrorMessage("Please select Staff");
            return true;
        }
        if (getCurrent().getSessionDate() == null) {
            JsfUtil.addErrorMessage("Please select Leave Date");
            return true;
        }
        return false;
    }

    private boolean errorCheckForServiceSessoinLeave() {
        if (getSelectedServiceSession() == null) {
            JsfUtil.addErrorMessage("Please select Service Session");
            return true;
        }
        if ((getCurrent().getDeactivateComment() == null) || getCurrent().getDeactivateComment().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter a Reson For Leave");
            return true;
        }
        if (getSelectedServiceSession().isDeactivated()) {
            JsfUtil.addErrorMessage("This Service Session is Alredy Leave Added");
            return true;
        }
        return false;
    }

    private boolean errorCheckForServiceSessoinLeaveByDate() {
        if ((getCurrent().getDeactivateComment() == null) || getCurrent().getDeactivateComment().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter a Reson For Leave");
            return true;
        }
        if (bookingController.getSessionStartingDate() == null) {
            JsfUtil.addErrorMessage("Plaease Select Leave Date");
            return true;
        }
        return false;
    }

    public void remove(ServiceSessionLeave ssl) {
        ssl.setRetired(true);
        ssl.setRetiredAt(new Date());
        ssl.setRetirer(getSessionController().getLoggedUser());
        getFacade().edit(ssl);
    }

    // TODO(body: retention_calls_stubbed_member:fillLeaveItems)
    public void removeLeaveAndActiveServiceSession(ServiceSessionLeave ssl) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeLeaveAndActiveServiceSession — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillLeaveItems)
    public void removeLeaveAndActiveServiceSessionByDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeLeaveAndActiveServiceSessionByDate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateSessions)
    public void fillLeaveItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillLeaveItems — see lower::lir's module docs");
    }

    public void addLeave() {
        if (errorCheck()) {
            return;
        }

        getCurrent().setCreatedAt(new Date());
        getCurrent().setCreater(getSessionController().getLoggedUser());
        getCurrent().setStaff(getCurrentStaff());
        getFacade().create(getCurrent());
        current = null;
    }

    // TODO(body: retention_calls_stubbed_member:fillLeaveItems)
    public void addLeaveForServiceSession() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addLeaveForServiceSession — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillLeaveItems)
    public void addLeaveForServiceSessionByDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addLeaveForServiceSessionByDate — see lower::lir's module docs");
    }

    public List<ServiceSession> fetchCreatedServiceSession(Date d, Staff s) {
        String sql;
        Map m = new HashMap();
        sql = "Select s From ServiceSession s where s.retired=false "
                + " and s.staff=:staff "
                + " and s.originatingSession is not null "
                + " and s.sessionDate=:d "
                + " and type(s)=:class"
                + " and s.deactivated=false "
                + " order by s.sessionWeekday,s.startingTime ";
        m.put("d", d);
        m.put("staff", s);
        m.put("class", ServiceSession.class);
        List<ServiceSession> tmp = getServiceSessionFacade().findByJpql(sql, m, TemporalType.DATE);
        return tmp;
    }

    public List<ServiceSessionLeave> fetchCreatedLeaveServiceSession(Date d, Staff s) {
        String sql;
        Map m = new HashMap();
        sql = "Select s From ServiceSessionLeave s where s.retired=false "
                + " and s.staff=:staff "
                + " and s.sessionDate=:d "
                + " and type(s)=:class ";
        m.put("d", d);
        m.put("staff", s);
        m.put("class", ServiceSessionLeave.class);
        List<ServiceSessionLeave> tmp = getFacade().findByJpql(sql, m, TemporalType.DATE);
        return tmp;
    }

    public ServiceSessionLeave getCurrent() {
        if (current == null) {
            current = new ServiceSessionLeave();
        }
        return current;
    }

    public void setCurrent(ServiceSessionLeave current) {
        this.current = current;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        current = null;
        this.currentStaff = currentStaff;
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        currentStaff = null;
        this.speciality = speciality;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public ServiceSessionLeaveFacade getFacade() {
        return facade;
    }

    public void setFacade(ServiceSessionLeaveFacade facade) {
        this.facade = facade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ServiceSession getSelectedServiceSession() {
        return selectedServiceSession;
    }

    public void setSelectedServiceSession(ServiceSession selectedServiceSession) {
        this.selectedServiceSession = selectedServiceSession;
    }

    public ServiceSessionFacade getServiceSessionFacade() {
        return serviceSessionFacade;
    }

    public void setServiceSessionFacade(ServiceSessionFacade serviceSessionFacade) {
        this.serviceSessionFacade = serviceSessionFacade;
    }

    public List<ServiceSessionLeave> getServiceSessionLeaves() {
        if (serviceSessionLeaves == null) {
            serviceSessionLeaves = new ArrayList<>();
        }
        return serviceSessionLeaves;
    }

    public void setServiceSessionLeaves(List<ServiceSessionLeave> serviceSessionLeaves) {
        this.serviceSessionLeaves = serviceSessionLeaves;
    }

    public boolean isRemoveLeave() {
        return removeLeave;
    }

    public void setRemoveLeave(boolean removeLeave) {
        this.removeLeave = removeLeave;
    }
}
