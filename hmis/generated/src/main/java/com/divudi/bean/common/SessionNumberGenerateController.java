package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.channel.ChannelScheduleController;
import com.divudi.core.entity.SessionNumberGenerator;
import com.divudi.adapters.out.legacy.core.facade.SessionNumberGeneratorFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class SessionNumberGenerateController implements Serializable {

    @Inject
    SessionController sessionController;

    @Inject
    ChannelScheduleController sheduleController;

    @Autowired
    @Lazy
    SessionNumberGeneratorFacade sessionNumberGeneratorFacade;

    List<SessionNumberGenerator> SessionNumberGeneratorlst;

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public SessionNumberGeneratorFacade getSessionNumberGeneratorFacade() {
        return sessionNumberGeneratorFacade;
    }

    public void setSessionNumberGeneratorFacade(SessionNumberGeneratorFacade sessionNumberGeneratorFacade) {
        this.sessionNumberGeneratorFacade = sessionNumberGeneratorFacade;
    }

    public List<SessionNumberGenerator> getSessionNumberGeneratorlst() {
        return SessionNumberGeneratorlst;
    }

    public void setSessionNumberGeneratorlst(List<SessionNumberGenerator> SessionNumberGeneratorlst) {
        this.SessionNumberGeneratorlst = SessionNumberGeneratorlst;
    }

    public List<SessionNumberGenerator> completeSessionNumberGenerator(String qry) {
        String sql;
        Map m = new HashMap();
        sql = (((((" SELECT sg FROM SessionNumberGenerator sg WHERE sg.retired=false" + " and (sg.name) like '%") + qry.toUpperCase()) + "%' ") + " and sg.speciality=:sp") + " and sg.staff=:s ") + " order by sg.name";
        m.put("sp", sheduleController.getSpeciality());
        m.put("s", sheduleController.getCurrentStaff());
        SessionNumberGeneratorlst = sessionNumberGeneratorFacade.findByJpql(sql, m);
        return SessionNumberGeneratorlst;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class SessionNumberGenerateControllerConverter {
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
