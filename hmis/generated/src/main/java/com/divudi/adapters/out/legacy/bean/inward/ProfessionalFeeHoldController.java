package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class ProfessionalFeeHoldController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private PatientEncounter currentEncounter;

    private List<BillFee> professionalFees;

    private List<BillFee> selectedFees;

    private String holdNotes;

    public ProfessionalFeeHoldController(SessionController sessionController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
    }

    public String navigateToProfessionalFeeHold(PatientEncounter pe) {
        this.currentEncounter = pe;
        this.selectedFees = new ArrayList<>();
        this.holdNotes = null;
        loadProfessionalFees();
        return "/inward/inward_professional_fee_hold?faces-redirect=true";
    }

    public void loadProfessionalFees() {
        professionalFees = new ArrayList<>();
        if ((currentEncounter == null) || (currentEncounter.getId() == null)) {
            return;
        }
        List<BillTypeAtomic> btcs = new ArrayList<>();
        btcs.add(BillTypeAtomic.INWARD_PROFESSIONAL_FEE_BILL);
        btcs.add(BillTypeAtomic.INWARD_THEATRE_PROFESSIONAL_FEE_BILL);
        btcs.add(BillTypeAtomic.INWARD_SERVICE_BILL);
        btcs.add(BillTypeAtomic.INWARD_SERVICE_BATCH_BILL);
        String jpql = ((((("select bf from BillFee bf where " + " bf.retired=false ") + " and bf.bill.cancelled=false ") + " and bf.patienEncounter=:pe ") + " and bf.staff is not null ") + " and bf.bill.billTypeAtomic in :btcs ") + " order by bf.staff.person.name, bf.createdAt";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", currentEncounter);
        params.put("btcs", btcs);
        professionalFees = billFeeFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void holdSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for holdSelected — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void releaseHoldSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for releaseHoldSelected — see lower::lir's module docs");
    }

    private Map<String, Object> feeHoldStateMap(BillFee bf) {
        Map<String, Object> m = new LinkedHashMap<>();
        if (bf == null) {
            return m;
        }
        m.put("billFeeId", bf.getId());
        m.put("staff", bf.getStaff() != null ? bf.getStaff().getName() : null);
        m.put("feeValue", bf.getFeeValue());
        m.put("feePaymentOnHold", bf.isFeePaymentOnHold());
        m.put("feePaymentHoldDateTime", bf.getFeePaymentHoldDateTime());
        m.put("feePaymentHoldBy", bf.getFeePaymentHoldBy() != null ? bf.getFeePaymentHoldBy().getName() : null);
        m.put("feePaymentHoldNotes", bf.getFeePaymentHoldNotes());
        return m;
    }

    public PatientEncounter getCurrentEncounter() {
        return currentEncounter;
    }

    public void setCurrentEncounter(PatientEncounter currentEncounter) {
        this.currentEncounter = currentEncounter;
    }

    public List<BillFee> getProfessionalFees() {
        if (professionalFees == null) {
            professionalFees = new ArrayList<>();
        }
        return professionalFees;
    }

    public void setProfessionalFees(List<BillFee> professionalFees) {
        this.professionalFees = professionalFees;
    }

    public List<BillFee> getSelectedFees() {
        if (selectedFees == null) {
            selectedFees = new ArrayList<>();
        }
        return selectedFees;
    }

    public void setSelectedFees(List<BillFee> selectedFees) {
        this.selectedFees = selectedFees;
    }

    public String getHoldNotes() {
        return holdNotes;
    }

    public void setHoldNotes(String holdNotes) {
        this.holdNotes = holdNotes;
    }
}
