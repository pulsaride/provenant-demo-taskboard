package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientSample;
import com.divudi.core.entity.lab.PatientSampleComponant;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleComponantFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleFacade;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class LabSampleLockService {

    public static final String CONFIG_KEY = "Block cancellation and refund of OPD, package and collecting centre bills once the laboratory has accepted a sample";

    @Autowired
    @Lazy
    private BillService billService;

    @Autowired
    @Lazy
    private PatientSampleComponantFacade patientSampleComponantFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    private PatientReportFacade patientReportFacade;

    @Autowired
    @Lazy
    private PatientSampleFacade patientSampleFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private static final java.util.EnumSet<PatientInvestigationStatus> ACCEPTED_OR_LATER = java.util.EnumSet.of(
            PatientInvestigationStatus.SAMPLE_ACCEPTED,
            PatientInvestigationStatus.SAMPLE_INTERFACED,
            PatientInvestigationStatus.SAMPLE_APPROVED,
            PatientInvestigationStatus.SAMPLE_REPEATED,
            PatientInvestigationStatus.SAMPLE_APPROVED_AND_REPEATED,
            PatientInvestigationStatus.REPORT_CREATED,
            PatientInvestigationStatus.REPORT_APPROVED,
            PatientInvestigationStatus.REPORT_PRINTED,
            PatientInvestigationStatus.REPORT_DISTRIBUTED,
            PatientInvestigationStatus.REPORT_REACHED_COLLECTING_CENTRE,
            PatientInvestigationStatus.REPORT_HANDED_OVER,
            PatientInvestigationStatus.SAMPLE_SENT_TO_OUTLAB);

    public LabSampleLockService(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public boolean isLockEnabled() {
        return configOptionApplicationController.getBooleanValueByKey(CONFIG_KEY, true);
    }

    public boolean isCollected(PatientInvestigation pi) {
        if (pi == null) {
            return false;
        }
        boolean flagged = Boolean.TRUE.equals(pi.getSampleCollected()) || Boolean.TRUE.equals(pi.getCollected());
        if (!flagged) {
            return false;
        }
        List<PatientSample> samples = fetchActiveSamples(pi);
        if (samples == null || samples.isEmpty()) {
            return true;
        }
        for (PatientSample ps : samples) {
            if (!isRejected(ps)) {
                return true;
            }
        }
        return false;
    }

    public boolean isAcceptedByLab(PatientInvestigation pi) {
        if (pi == null) {
            return false;
        }
        List<PatientSample> samples = fetchActiveSamples(pi);
        boolean hasSamples = samples != null && !samples.isEmpty();
        if (hasSamples) {
            boolean allRejected = true;
            for (PatientSample ps : samples) {
                if (!isRejected(ps)) {
                    allRejected = false;
                    break;
                }
            }
            if (allRejected) {
                return false;
            }
        }
        if (Boolean.TRUE.equals(pi.getDataEntered()) || Boolean.TRUE.equals(pi.getApproved())
                || Boolean.TRUE.equals(pi.getPrinted()) || ACCEPTED_OR_LATER.contains(pi.getStatus())) {
            return true;
        }
        // Separation keeps pi.received from the original sample, so a separated
        // investigation is judged by the state of its new sample below.
        if (Boolean.TRUE.equals(pi.getReceived()) && !(hasSamples && hasSeparatedComponent(pi))) {
            return true;
        }
        if (hasSamples) {
            for (PatientSample ps : samples) {
                if (isRejected(ps)) {
                    continue;
                }
                if (Boolean.TRUE.equals(ps.getSampleReceivedAtLab()) || ACCEPTED_OR_LATER.contains(ps.getStatus())) {
                    return true;
                }
            }
        }
        return false;
    }

    private boolean isRejected(PatientSample ps) {
        return Boolean.TRUE.equals(ps.getSampleRejected()) || (ps.getStatus() == PatientInvestigationStatus.SAMPLE_REJECTED);
    }

    List<PatientSample> fetchActiveSamples(PatientInvestigation pi) {
        List<PatientSampleComponant> components = fetchComponentsOfInvestigation(pi);
        List<PatientSample> result = new ArrayList<>();
        if (components == null) {
            return result;
        }
        for (PatientSampleComponant c : components) {
            if (c.isSeparated()) {
                continue;
            }
            PatientSample ps = c.getPatientSample();
            if (ps != null && !ps.isRetired() && !Boolean.TRUE.equals(ps.getCancelled()) && !result.contains(ps)) {
                result.add(ps);
            }
        }
        return result;
    }

    private boolean hasSeparatedComponent(PatientInvestigation pi) {
        List<PatientSampleComponant> components = fetchComponentsOfInvestigation(pi);
        if (components == null) {
            return false;
        }
        for (PatientSampleComponant c : components) {
            if (c.isSeparated()) {
                return true;
            }
        }
        return false;
    }

    List<PatientSampleComponant> fetchComponentsOfInvestigation(PatientInvestigation pi) {
        String jpql = ((("select c " + " from PatientSampleComponant c ") + " where c.retired=false ") + " and c.patientInvestigation=:pi ") + " and c.patientSample is not null ";
        Map<String, Object> params = new HashMap<>();
        params.put("pi", pi);
        return patientSampleComponantFacade.findByJpql(jpql, params);
    }

    boolean hasCollectedInvestigation(Bill bill) {
        if (bill == null) {
            return false;
        }
        Map<Object, PatientInvestigation> candidates = new LinkedHashMap<>();
        addCandidates(candidates, fetchPatientInvestigationsOfBill(bill));
        addCandidates(candidates, fetchPatientInvestigationsOfBatchBill(bill));
        for (PatientInvestigation pi : candidates.values()) {
            if (isCandidate(pi) && isCollected(pi)) {
                return true;
            }
        }
        return false;
    }

    public List<PatientInvestigation> findLockedInvestigations(Bill bill) {
        List<PatientInvestigation> collected = new ArrayList<>();
        if (bill == null) {
            return collected;
        }
        Map<Object, PatientInvestigation> candidates = new LinkedHashMap<>();
        addCandidates(candidates, fetchPatientInvestigationsOfBill(bill));
        addCandidates(candidates, fetchPatientInvestigationsOfBatchBill(bill));
        for (PatientInvestigation pi : candidates.values()) {
            if (isCandidate(pi) && isAcceptedByLab(pi)) {
                collected.add(pi);
            }
        }
        return collected;
    }

    public List<PatientInvestigation> findLockedInvestigations(List<BillItem> items) {
        List<PatientInvestigation> collected = new ArrayList<>();
        if (items == null || items.isEmpty()) {
            return collected;
        }
        List<PatientInvestigation> found = fetchPatientInvestigationsOfItems(items);
        if (found == null) {
            return collected;
        }
        for (PatientInvestigation pi : found) {
            if (isCandidate(pi) && isAcceptedByLab(pi)) {
                collected.add(pi);
            }
        }
        return collected;
    }

    private void addCandidates(Map<Object, PatientInvestigation> map, List<PatientInvestigation> list) {
        if (list == null) {
            return;
        }
        for (PatientInvestigation pi : list) {
            Object key = pi.getId() != null ? pi.getId() : pi;
            map.put(key, pi);
        }
    }

    private boolean isCandidate(PatientInvestigation pi) {
        if (pi == null || pi.isRetired() || Boolean.TRUE.equals(pi.getCancelled())) {
            return false;
        }
        BillItem bi = pi.getBillItem();
        return bi == null || !(bi.isRefunded() || bi.isBillItemRefunded());
    }

    List<PatientInvestigation> fetchPatientInvestigationsOfBill(Bill bill) {
        return billService.fetchPatientInvestigations(bill);
    }

    List<PatientInvestigation> fetchPatientInvestigationsOfBatchBill(Bill bill) {
        return billService.fetchPatientInvestigationsOfBatchBill(bill);
    }

    List<PatientInvestigation> fetchPatientInvestigationsOfItems(List<BillItem> items) {
        String jpql = ("select pi from PatientInvestigation pi " + " where pi.retired=false ") + " and pi.billItem in :items ";
        Map<String, Object> params = new HashMap<>();
        params.put("items", items);
        return patientInvestigationFacade.findByJpql(jpql, params);
    }

    public String lockMessage(List<PatientInvestigation> collected, String action) {
        if (collected == null || collected.isEmpty()) {
            return null;
        }
        String act = (action == null || action.trim().isEmpty()) ? "cancel" : action.trim();
        StringBuilder names = new StringBuilder();
        int shown = 0;
        for (PatientInvestigation pi : collected) {
            if (shown >= 3) {
                break;
            }
            if (shown > 0) {
                names.append(", ");
            }
            String name = pi.getInvestigation() != null ? pi.getInvestigation().getName() : null;
            names.append(name == null ? "an investigation" : name);
            java.util.Date acceptedAt = pi.getReceivedAt() != null ? pi.getReceivedAt() : pi.getSampleCollectedAt();
            if (acceptedAt != null) {
                names.append(" (")
                        .append(pi.getReceivedAt() != null ? "accepted at " : "collected at ")
                        .append(new SimpleDateFormat("yyyy-MM-dd HH:mm").format(acceptedAt))
                        .append(")");
            }
            shown++;
        }
        if (collected.size() > shown) {
            names.append(" and ").append(collected.size() - shown).append(" more");
        }
        return "Cannot " + act + " this bill because the laboratory has already accepted the sample for " + names
                + ". Ask a laboratory user with the 'Lab Revert Sample' privilege to cancel the sample collection first (Lab > Sample Management).";
    }

    public String checkCancelBlocked(Bill bill) {
        if (bill == null || !isLockEnabled()) {
            return null;
        }
        return lockMessage(findLockedInvestigations(bill), "cancel");
    }

    public String checkRefundBlocked(Bill bill) {
        if (bill == null || !isLockEnabled()) {
            return null;
        }
        return lockMessage(findLockedInvestigations(bill), "refund");
    }

    public String checkReturnBlocked(List<BillItem> items) {
        return checkReturnBlocked(items, "return");
    }

    public String checkReturnBlocked(List<BillItem> items, String action) {
        if (items == null || items.isEmpty() || !isLockEnabled()) {
            return null;
        }
        return lockMessage(findLockedInvestigations(items), action);
    }

    public boolean allSamplesRejected(PatientInvestigation pi) {
        if (pi == null) {
            return false;
        }
        List<PatientSample> samples = fetchActiveSamples(pi);
        if (samples == null || samples.isEmpty()) {
            return false;
        }
        for (PatientSample ps : samples) {
            if (!isRejected(ps)) {
                return false;
            }
        }
        return true;
    }

    List<PatientInvestigation> fetchInvestigationsOfSample(PatientSample sample) {
        String jpql = "select distinct c.patientInvestigation "
                + " from PatientSampleComponant c "
                + " where c.retired=false "
                + " and c.separated=false "
                + " and c.patientSample=:ps "
                + " and c.patientInvestigation is not null ";
        Map<String, Object> params = new HashMap<>();
        params.put("ps", sample);
        List<PatientInvestigation> list = patientInvestigationFacade.findByJpql(jpql, params);
        List<PatientInvestigation> result = new ArrayList<>();
        if (list != null) {
            for (PatientInvestigation pi : list) {
                if (pi != null && !pi.isRetired() && !result.contains(pi)) {
                    result.add(pi);
                }
            }
        }
        return result;
    }

    List<PatientReport> fetchReportsOfInvestigation(PatientInvestigation pi) {
        String jpql = ("select r from PatientReport r " + " where r.retired=false ") + " and r.patientInvestigation=:pi ";
        Map<String, Object> params = new HashMap<>();
        params.put("pi", pi);
        return patientReportFacade.findByJpql(jpql, params);
    }

    private String investigationName(PatientInvestigation pi) {
        String name = pi.getInvestigation() != null ? pi.getInvestigation().getName() : null;
        return name == null ? "an investigation" : name;
    }

    public String checkCanCancelSampleCollection(PatientSample sample) {
        if (sample == null || sample.isRetired() || Boolean.TRUE.equals(sample.getCancelled())) {
            return "This sample is not available (retired or cancelled).";
        }
        if (!Boolean.TRUE.equals(sample.getSampleCollected())) {
            return "The sample collection cannot be cancelled: the sample is not collected.";
        }
        return checkReportsNotIssued(sample);
    }

    private String checkReportsNotIssued(PatientSample sample) {
        List<PatientInvestigation> investigations = fetchInvestigationsOfSample(sample);
        if (investigations == null) {
            return null;
        }
        for (PatientInvestigation pi : investigations) {
            boolean issued = Boolean.TRUE.equals(pi.getApproved()) || Boolean.TRUE.equals(pi.getPrinted());
            if (!issued) {
                List<PatientReport> reports = fetchReportsOfInvestigation(pi);
                if (reports != null) {
                    for (PatientReport r : reports) {
                        if (r != null && !r.isRetired()
                                && (Boolean.TRUE.equals(r.getApproved()) || Boolean.TRUE.equals(r.getPrinted()))) {
                            issued = true;
                            break;
                        }
                    }
                }
            }
            if (issued) {
                return "Cannot cancel the sample collection: the report for " + investigationName(pi)
                        + " has already been approved/printed.";
            }
        }
        return null;
    }

    public boolean canCancelSampleCollection(PatientSample sample) {
        return checkCanCancelSampleCollection(sample) == null;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public String cancelSampleCollection(PatientSample sample, WebUser user, String reason) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelSampleCollection — see lower::lir's module docs");
    }

    boolean hasOtherCollectedSample(PatientInvestigation pi, PatientSample cancelled) {
        List<PatientSample> samples = fetchActiveSamples(pi);
        if (samples == null) {
            return false;
        }
        for (PatientSample ps : samples) {
            if (ps.equals(cancelled)) {
                continue;
            }
            if (Boolean.TRUE.equals(ps.getSampleCollected()) && !isRejected(ps)) {
                return true;
            }
        }
        return false;
    }
}
