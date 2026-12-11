package com.divudi.bean.channel;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.SessionController;

import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.channel.SessionInstance;
import com.divudi.adapters.out.legacy.core.facade.SessionInstanceFacade;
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
import com.divudi.adapters.out.legacy.bean.channel.ChannelScheduleController;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class SessionInstanceController implements Serializable {

    public SessionInstanceController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    ChannelScheduleController ChannelScheduleController;

    @Autowired
    @Lazy
    private SessionInstanceFacade ejbFacade;

    List<SessionInstance> selectedItems;

    private SessionInstance current;

    private List<SessionInstance> items = null;

    public void save(SessionInstance pa) {
        if (pa == null) {
            return;
        }
        if (pa.getId() != null) {
            getFacade().edit(pa);
        } else {
            pa.setCreatedAt(new Date());
            pa.setCreater(sessionController.getLoggedUser());
            getFacade().create(pa);
        }
    }

    public List<SessionInstance> findSessionInstance(Institution institution, Speciality speciality, Doctor consultant, Date fromDate, Date toDate) {
        List<Speciality> specialities = new ArrayList<>();
        if (speciality != null) {
            specialities.add(speciality);
        }
        return findSessionInstance(institution, specialities, consultant, fromDate, toDate);
    }

    public List<SessionInstance> findSessionInstance(Institution institution, List<Speciality> specialities, Doctor consultant, Date fromDate, Date toDate, Date sessionDate) {
        System.out.println("findSessionInstance with sessionDate");
        List<SessionInstance> sessionInstances;
        Map<String, Object> m = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select i from SessionInstance i where i.retired=:ret ");
        // Handle sessionDate equality check
        if (sessionDate != null) {
            jpql.append(" and i.sessionDate = :sd ");
            m.put("sd", sessionDate);
        } else {
            // Handle date range if sessionDate is null
            if (fromDate != null && toDate != null) {
                jpql.append(" and i.sessionDate BETWEEN :fd AND :td ");
                m.put("fd", fromDate);
                m.put("td", toDate);
            } else if (fromDate != null) {
                jpql.append(" and i.sessionDate >= :fd ");
                m.put("fd", fromDate);
            } else if (toDate != null) {
                jpql.append(" and i.sessionDate <= :td ");
                m.put("td", toDate);
            }
        }

        // Additional conditions for consultant, institution, and specialities
        if (consultant != null) {
            jpql.append(" and i.originatingSession.staff=:os");
            m.put("os", consultant);
        }
        if (institution != null) {
            jpql.append(" and i.originatingSession.institution=:ins");
            m.put("ins", institution);
        }
        if (specialities != null && !specialities.isEmpty()) {
            jpql.append(" and i.originatingSession.staff.speciality in :spe ");
            m.put("spe", specialities);
        }

        m.put("ret", false);

        System.out.println("jpql = " + jpql);
        System.out.println("m = " + m);

        sessionInstances = ejbFacade.findByJpql(jpql.toString(), m, TemporalType.DATE);

        return sessionInstances;
    }

    public List<SessionInstance> findSessionInstance(Institution institution, List<Speciality> specialities, Doctor consultant, Date fromDate, Date toDate) {
        return findSessionInstance(institution, specialities, consultant, fromDate, toDate, null);
    }

    public SessionInstanceFacade getFacade() {
        return ejbFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PatientAppointmentConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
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
