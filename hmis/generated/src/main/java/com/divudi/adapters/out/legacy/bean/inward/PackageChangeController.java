package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.InpatientPackage;
import com.divudi.adapters.out.legacy.core.facade.AdmissionFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class PackageChangeController implements Serializable {

    private static final long serialVersionUID = 1L;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    @Autowired
    @Lazy
    private AuditService auditService;

    @Autowired
    @Lazy
    private AdmissionFacade ejbFacade;

    private Admission current;

    private InpatientPackage newPackage;

    public PackageChangeController(SessionController sessionController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
    }

    public Map<String, Object> packageStateMap(InpatientPackage p) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("package", p != null ? p.getName() : null);
        m.put("admissionType", p != null && p.getAdmissionType() != null ? p.getAdmissionType().getName() : null);
        m.put("roomCategory", p != null && p.getRoomCategory() != null ? p.getRoomCategory().getName() : null);
        m.put("totalPrice", p != null ? p.getTotalPrice() : null);
        return m;
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void change() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for change — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:change)
    public void removePackage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removePackage — see lower::lir's module docs");
    }

    public Admission getCurrent() {
        return current;
    }

    public void setCurrent(Admission current) {
        this.current = current;
    }

    public InpatientPackage getNewPackage() {
        return newPackage;
    }

    public void setNewPackage(InpatientPackage newPackage) {
        this.newPackage = newPackage;
    }
}
