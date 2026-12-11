package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class ProfessionalPaymentHoldController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private PatientEncounter currentEncounter;

    public ProfessionalPaymentHoldController(SessionController sessionController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
    }

    public String navigateToProfessionalPaymentHold(PatientEncounter pe) {
        this.currentEncounter = pe;
        return "/inward/inward_professional_payment_hold?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void confirmHold() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for confirmHold — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void releaseHold() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for releaseHold — see lower::lir's module docs");
    }

    private Map<String, Object> holdStateMap() {
        Map<String, Object> m = new LinkedHashMap<>();
        if (currentEncounter == null) {
            return m;
        }
        m.put("professionalPaymentsOnHold", currentEncounter.isProfessionalPaymentsOnHold());
        m.put("professionalPaymentsHoldDateTime", currentEncounter.getProfessionalPaymentsHoldDateTime());
        m.put("professionalPaymentsHoldBy", currentEncounter.getProfessionalPaymentsHoldBy() != null
                ? currentEncounter.getProfessionalPaymentsHoldBy().getName() : null);
        m.put("professionalPaymentsHoldNotes", currentEncounter.getProfessionalPaymentsHoldNotes());
        return m;
    }

    public PatientEncounter getCurrentEncounter() {
        return currentEncounter;
    }

    public void setCurrentEncounter(PatientEncounter currentEncounter) {
        this.currentEncounter = currentEncounter;
    }
}
