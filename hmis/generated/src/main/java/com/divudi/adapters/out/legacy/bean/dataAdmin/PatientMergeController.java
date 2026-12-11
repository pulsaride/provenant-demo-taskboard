package com.divudi.adapters.out.legacy.bean.dataAdmin;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.PatientMergeStatus;
import com.divudi.domain.core.data.PatientMergeType;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientMergeRecord;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientMergeRecordFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.domain.service.patient.PatientMergeException;
import com.divudi.adapters.out.legacy.service.patient.PatientMergeService;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.apache.commons.text.similarity.JaroWinklerSimilarity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class PatientMergeController implements Serializable {

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PatientMergeRecordFacade patientMergeRecordFacade;

    @Autowired
    @Lazy
    private PatientMergeService patientMergeService;

    private final SessionController sessionController;

    private Patient primaryPatient;

    private Patient secondaryPatient;

    private String mergeReason;

    private int detMaxResults = 50;

    private List<PatientPair> deterministicResults = new ArrayList<>();

    private int probMaxPairs = 100;

    private double probNameThreshold = 0.92;

    private List<ScoredPatientPair> probabilisticResults = new ArrayList<>();

    private static final JaroWinklerSimilarity JARO_WINKLER = new JaroWinklerSimilarity();

    private Date historyFromDate;

    private Date historyToDate;

    private PatientMergeStatus historyStatus;

    private String historyMergedByUsername;

    private List<PatientMergeRecord> historyResults = new ArrayList<>();

    private PatientMergeRecord selectedMergeRecord;

    public PatientMergeController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    // TODO(body: retention_calls_stubbed_member:searchHistory)
    // TODO(annotation: PostConstruct, body_not_extracted)
    public void init() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for init — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:searchHistory)
    public String navigateToPatientDataManagement() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPatientDataManagement — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:merge)
    public void executeMerge() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeMerge — see lower::lir's module docs");
    }

    public List<Patient> completePrimaryPatient(String query) {
        return searchPatients(query);
    }

    public List<Patient> completeSecondaryPatient(String query) {
        return searchPatients(query);
    }

    // TODO(body: retention_namespace_token)
    private List<Patient> searchPatients(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatients — see lower::lir's module docs");
    }

    public void scanByNic() {
        deterministicResults = runDeterministicScan("nic", "NIC");
    }

    public void scanByPhn() {
        deterministicResults = runDeterministicScan("phn", "PHN");
    }

    public void scanByMrn() {
        deterministicResults = runDeterministicScan("code", "MRN");
    }

    // TODO(body: retention_calls_stubbed_member:runDeterministicScan)
    public void scanAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for scanAll — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private List<PatientPair> runDeterministicScan(String field, String matchReason) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for runDeterministicScan — see lower::lir's module docs");
    }

    private String deterministicFieldValue(Patient p, String field) {
        if ("phn".equals(field)) {
            return p.getPhn();
        }
        if ("code".equals(field)) {
            return p.getCode();
        }
        return p.getPerson() != null ? p.getPerson().getNic() : null;
    }

    // TODO(body: retention_calls_stubbed_member:merge)
    public void mergeDeterministicPair(PatientPair pair) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for mergeDeterministicPair — see lower::lir's module docs");
    }

    public void dismissDeterministicPair(PatientPair pair) {
        deterministicResults.remove(pair);
    }

    // TODO(body: retention_namespace_token)
    public void runProbabilisticScan() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for runProbabilisticScan — see lower::lir's module docs");
    }

    private String cleanPhone(Object raw) {
        return raw != null ? raw.toString().replaceAll("[^0-9]", "") : "";
    }

    private double[] scoreTuples(Object[] rowA, Object[] rowB) {
        String nameA = rowA[2] != null ? rowA[2].toString().toLowerCase() : "";
        String nameB = rowB[2] != null ? rowB[2].toString().toLowerCase() : "";
        double nameSim = nameA.isEmpty() || nameB.isEmpty() ? 0.0 : JARO_WINKLER.apply(nameA, nameB);
        if (nameSim < probNameThreshold) {
            return null;
        }
        double dobScore = scoreDobDates((Date) rowA[1], (Date) rowB[1]);
        String[] phonesA = {cleanPhone(rowA[3]), cleanPhone(rowA[4])};
        String[] phonesB = {cleanPhone(rowB[3]), cleanPhone(rowB[4])};
        double phoneScore = scorePhoneArrays(phonesA, phonesB);
        double composite = nameSim * 0.40 + dobScore * 0.35 + phoneScore * 0.25;
        if (composite < 0.70) {
            return null;
        }
        return new double[]{nameSim, dobScore, phoneScore, composite};
    }

    private double scoreDobDates(Date da, Date db) {
        if (da == null || db == null) {
            return 0.0;
        }
        long diffDays = Math.abs(da.getTime() - db.getTime()) / (1000L * 60 * 60 * 24);
        if (diffDays == 0) return 1.0;
        if (diffDays <= 1) return 0.8;
        if (diffDays <= 3) return 0.5;
        return 0.0;
    }

    private double scorePhoneArrays(String[] numsA, String[] numsB) {
        for (String pA : numsA) {
            if (pA.isEmpty()) continue;
            for (String pB : numsB) {
                if (pB.isEmpty()) continue;
                int len = Math.min(Math.min(pA.length(), pB.length()), 9);
                if (len < 7) continue;
                if (pA.substring(pA.length() - len).equals(pB.substring(pB.length() - len))) {
                    return 1.0;
                }
            }
        }
        return 0.0;
    }

    // TODO(body: retention_namespace_token)
    private java.util.Set<String> loadAlreadyMergedPairKeys() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadAlreadyMergedPairKeys — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:merge)
    public void mergeProbabilisticPair(ScoredPatientPair pair) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for mergeProbabilisticPair — see lower::lir's module docs");
    }

    public void dismissProbabilisticPair(ScoredPatientPair pair) {
        probabilisticResults.remove(pair);
    }

    // TODO(body: retention_namespace_token)
    public void searchHistory() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchHistory — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:searchHistory)
    public void executeUnmerge() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeUnmerge — see lower::lir's module docs");
    }

    private void initHistoryDates() {
        historyToDate = new Date();
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DAY_OF_YEAR, -30);
        historyFromDate = cal.getTime();
    }

    private Date defaultFrom() {
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DAY_OF_YEAR, -30);
        return cal.getTime();
    }

    private Date startOfDay(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        return cal.getTime();
    }

    private Date endOfDay(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.HOUR_OF_DAY, 23);
        cal.set(Calendar.MINUTE, 59);
        cal.set(Calendar.SECOND, 59);
        cal.set(Calendar.MILLISECOND, 999);
        return cal.getTime();
    }

    public int getAffectedRecordCount(PatientMergeRecord mr) {
        String jpql = "select count(ar) from PatientMergeAffectedRecord ar where ar.mergeRecord = :mr";
        Map<String, Object> p = new HashMap<>();
        p.put("mr", mr);
        return (int) (patientMergeRecordFacade.findLongByJpql(jpql, p));
    }

    public Patient getPrimaryPatient() {
        return primaryPatient;
    }

    public void setPrimaryPatient(Patient primaryPatient) {
        this.primaryPatient = primaryPatient;
    }

    public Patient getSecondaryPatient() {
        return secondaryPatient;
    }

    public void setSecondaryPatient(Patient secondaryPatient) {
        this.secondaryPatient = secondaryPatient;
    }

    public String getMergeReason() {
        return mergeReason;
    }

    public void setMergeReason(String mergeReason) {
        this.mergeReason = mergeReason;
    }

    public int getDetMaxResults() {
        return detMaxResults;
    }

    public void setDetMaxResults(int detMaxResults) {
        this.detMaxResults = detMaxResults;
    }

    public List<PatientPair> getDeterministicResults() {
        return deterministicResults;
    }

    public Date getHistoryFromDate() {
        return historyFromDate;
    }

    public void setHistoryFromDate(Date historyFromDate) {
        this.historyFromDate = historyFromDate;
    }

    public Date getHistoryToDate() {
        return historyToDate;
    }

    public void setHistoryToDate(Date historyToDate) {
        this.historyToDate = historyToDate;
    }

    public PatientMergeStatus getHistoryStatus() {
        return historyStatus;
    }

    public void setHistoryStatus(PatientMergeStatus historyStatus) {
        this.historyStatus = historyStatus;
    }

    public String getHistoryMergedByUsername() {
        return historyMergedByUsername;
    }

    public void setHistoryMergedByUsername(String historyMergedByUsername) {
        this.historyMergedByUsername = historyMergedByUsername;
    }

    public List<PatientMergeRecord> getHistoryResults() {
        return historyResults;
    }

    public PatientMergeRecord getSelectedMergeRecord() {
        return selectedMergeRecord;
    }

    public void setSelectedMergeRecord(PatientMergeRecord selectedMergeRecord) {
        this.selectedMergeRecord = selectedMergeRecord;
    }

    public PatientMergeStatus[] getMergeStatusValues() {
        return PatientMergeStatus.values();
    }

    public int getProbMaxPairs() {
        return probMaxPairs;
    }

    public void setProbMaxPairs(int probMaxPairs) {
        this.probMaxPairs = probMaxPairs;
    }

    public double getProbNameThreshold() {
        return probNameThreshold;
    }

    public void setProbNameThreshold(double probNameThreshold) {
        this.probNameThreshold = probNameThreshold;
    }

    public List<ScoredPatientPair> getProbabilisticResults() {
        return probabilisticResults;
    }

    public static class ScoredPatientPair implements Serializable {

        public ScoredPatientPair(Patient a, Patient b, double nameScore, double dobScore, double phoneScore, double compositeScore) {
            this.patientA = a;
            this.patientB = b;
            this.nameScore = nameScore;
            this.dobScore = dobScore;
            this.phoneScore = phoneScore;
            this.compositeScore = compositeScore;
            this.selectedPrimary = a;
        }
        private Patient patientA;
        private Patient patientB;
        private double nameScore;
        private double dobScore;
        private double phoneScore;
        private double compositeScore;
        private Patient selectedPrimary;

        public Patient getPatientA() {
            return patientA;
        }

        public Patient getPatientB() {
            return patientB;
        }

        public double getNameScore() {
            return nameScore;
        }

        public double getDobScore() {
            return dobScore;
        }

        public double getPhoneScore() {
            return phoneScore;
        }

        public double getCompositeScore() {
            return compositeScore;
        }

        public Patient getSelectedPrimary() {
            return selectedPrimary;
        }

        public void setSelectedPrimary(Patient selectedPrimary) {
            this.selectedPrimary = selectedPrimary;
        }
    }

    public static class PatientPair implements Serializable {

        public PatientPair(Patient a, Patient b, String matchReason) {
            this.patientA = a;
            this.patientB = b;
            this.matchReason = matchReason;
            this.selectedPrimary = a;
        }
        private Patient patientA;
        private Patient patientB;
        private String matchReason;
        private Patient selectedPrimary;

        public Patient getPatientA() {
            return patientA;
        }

        public Patient getPatientB() {
            return patientB;
        }

        public String getMatchReason() {
            return matchReason;
        }

        public Patient getSelectedPrimary() {
            return selectedPrimary;
        }

        public void setSelectedPrimary(Patient selectedPrimary) {
            this.selectedPrimary = selectedPrimary;
        }
    }
}
