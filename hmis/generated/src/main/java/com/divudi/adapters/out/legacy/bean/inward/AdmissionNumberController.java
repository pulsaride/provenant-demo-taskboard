package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.inward.AdmissionNumber;
import com.divudi.adapters.out.legacy.core.facade.AdmissionNumberFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ConcurrentModificationException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class AdmissionNumberController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    AdmissionNumberFacade ejbFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    AuditService auditService;

    private List<AdmissionNumber> items;

    private AdmissionNumber selected;

    private Long lastAdmissionNumberAtEdit;

    public String navigateToManageAdmissionNumbers() {
        selected = null;
        items = null;
        return "/inward/inward_admission_number_management?faces-redirect=true";
    }

    public List<AdmissionNumber> getItems() {
        if (items == null) {
            items = ejbFacade.findByJpql("SELECT an FROM AdmissionNumber an WHERE an.retired = false ORDER BY an.id");
        }
        return items;
    }

    public String getTypeLabel(AdmissionNumber an) {
        if (an.getAdmissionType() != null) {
            return an.getAdmissionType().getName();
        }
        if (an.getAdmissionTypeEnum() != null) {
            return an.getAdmissionTypeEnum().name();
        }
        return "Not set to a type (legacy or shared series)";
    }

    public String getYearLabel(AdmissionNumber an) {
        return an.getCounterYear() != null ? an.getCounterYear().toString() : "All years";
    }

    public long getNextBht(AdmissionNumber an) {
        if (an.getLastAdmissionNumber() == null) {
            return 1L;
        }
        return an.getLastAdmissionNumber() + 1;
    }

    public void prepareEdit(AdmissionNumber an) {
        selected = an;
        lastAdmissionNumberAtEdit = an == null ? null : an.getLastAdmissionNumber();
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
    }

    public AdmissionNumber getSelected() {
        return selected;
    }

    public void setSelected(AdmissionNumber selected) {
        this.selected = selected;
    }
}
