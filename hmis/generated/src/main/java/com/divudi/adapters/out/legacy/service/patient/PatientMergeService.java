package com.divudi.adapters.out.legacy.service.patient;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.PatientMergeStatus;
import com.divudi.domain.core.data.PatientMergeType;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientMergeAffectedRecord;
import com.divudi.core.entity.PatientMergeRecord;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientMergeAffectedRecordFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientMergeRecordFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PatientMergeService {

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    private PatientMergeRecordFacade patientMergeRecordFacade;

    @Autowired
    @Lazy
    private PatientMergeAffectedRecordFacade patientMergeAffectedRecordFacade;

    // TODO(body: retention_calls_stubbed_member:snapshotPatient)
    public PatientMergeRecord merge(Patient primary, Patient secondary, PatientMergeType mergeType, String reason, WebUser mergedBy) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for merge — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:restorePatientFromSnapshot)
    public void unmerge(PatientMergeRecord mergeRecord, WebUser reversedBy) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for unmerge — see lower::lir's module docs");
    }

    private List<PatientMergeAffectedRecord> collectAndRepoint(String entityName, Patient primary, Patient secondary) {
        List<Long> ids = collectIds(entityName, secondary);
        if (!ids.isEmpty()) {
            bulkUpdate(entityName, primary, secondary);
        }
        return buildAffectedRows(entityName, ids, secondary.getId(), primary.getId());
    }

    private List<PatientMergeAffectedRecord> collectAndRepointEncounters(Patient primary, Patient secondary) {
        String jpql = "select pe.id from PatientEncounter pe where pe.patient = :sec and pe.retired = false";
        Map<String, Object> p = new HashMap<>();
        p.put("sec", secondary);
        List<Long> ids = patientEncounterFacade.findLongValuesByJpql(jpql, p);
        if (!ids.isEmpty()) {
            Map<String, Object> params = new HashMap<>();
            params.put("pri", primary);
            params.put("sec", secondary);
            patientEncounterFacade.updateByJpql(
                    "update PatientEncounter pe set pe.patient = :pri where pe.patient = :sec and pe.retired = false", params);
        }
        return buildAffectedRows("PatientEncounter", ids, secondary.getId(), primary.getId());
    }

    private List<PatientMergeAffectedRecord> collectAndRepointInvestigations(Patient primary, Patient secondary) {
        String jpql = "select pi.id from PatientInvestigation pi where pi.patient = :sec and pi.retired = false";
        Map<String, Object> p = new HashMap<>();
        p.put("sec", secondary);
        List<Long> ids = patientInvestigationFacade.findLongValuesByJpql(jpql, p);
        if (!ids.isEmpty()) {
            Map<String, Object> params = new HashMap<>();
            params.put("pri", primary);
            params.put("sec", secondary);
            patientInvestigationFacade.updateByJpql(
                    "update PatientInvestigation pi set pi.patient = :pri where pi.patient = :sec and pi.retired = false", params);
        }
        return buildAffectedRows("PatientInvestigation", ids, secondary.getId(), primary.getId());
    }

    private List<Long> collectIds(String entityName, Patient secondary) {
        String jpql = "select e.id from " + entityName + " e where e.patient = :sec and e.retired = false";
        Map<String, Object> p = new HashMap<>();
        p.put("sec", secondary);
        switch (entityName) {
            case "Bill":
                return billFacade.findLongValuesByJpql(jpql, p);
            default:
                return new ArrayList<>();
        }
    }

    private void bulkUpdate(String entityName, Patient primary, Patient secondary) {
        Map<String, Object> params = new HashMap<>();
        params.put("pri", primary);
        params.put("sec", secondary);
        String jpql = "update " + entityName + " e set e.patient = :pri where e.patient = :sec and e.retired = false";
        switch (entityName) {
            case "Bill":
                billFacade.updateByJpql(jpql, params);
                break;
        }
    }

    private List<PatientMergeAffectedRecord> buildAffectedRows(String entityClass, List<Long> ids, Long oldId, Long newId) {
        List<PatientMergeAffectedRecord> rows = new ArrayList<>();
        for (Long id : ids) {
            PatientMergeAffectedRecord ar = new PatientMergeAffectedRecord();
            ar.setEntityClass(entityClass);
            ar.setEntityId(id);
            ar.setOldPatientId(oldId);
            ar.setNewPatientId(newId);
            rows.add(ar);
        }
        return rows;
    }

    private void restorePatientReference(PatientMergeAffectedRecord ar) {
        Patient old = patientFacade.find(ar.getOldPatientId());
        Patient current = patientFacade.find(ar.getNewPatientId());
        if (old == null || current == null) {
            return;
        }
        Map<String, Object> params = new HashMap<>();
        params.put("old", old);
        params.put("current", current);
        params.put("id", ar.getEntityId());
        // Guard by current patient to avoid overwriting a later reassignment
        String jpql = "update " + ar.getEntityClass() + " e set e.patient = :old where e.id = :id and e.patient = :current";
        switch (ar.getEntityClass()) {
            case "Bill":
                billFacade.updateByJpql(jpql, params);
                break;
            case "PatientEncounter":
                patientEncounterFacade.updateByJpql(jpql, params);
                break;
            case "PatientInvestigation":
                patientInvestigationFacade.updateByJpql(jpql, params);
                break;
        }
    }

    private List<PatientMergeAffectedRecord> loadAffectedRecords(PatientMergeRecord mergeRecord) {
        String jpql = "select ar from PatientMergeAffectedRecord ar where ar.mergeRecord = :mr";
        Map<String, Object> p = new HashMap<>();
        p.put("mr", mergeRecord);
        return patientMergeAffectedRecordFacade.findByJpql(jpql, p);
    }

    private void fillNullDemographics(Patient primary, Patient secondary) {
        if ((primary.getPerson() == null) || (secondary.getPerson() == null)) {
            return;
        }
        Person pri = primary.getPerson();
        Person sec = secondary.getPerson();
        if (pri.getName() == null) {
            pri.setName(sec.getName());
        }
        if ((pri.getNic() == null) || pri.getNic().isEmpty()) {
            pri.setNic(sec.getNic());
        }
        if ((pri.getPhone() == null) || pri.getPhone().isEmpty()) {
            pri.setPhone(sec.getPhone());
        }
        if ((pri.getMobile() == null) || pri.getMobile().isEmpty()) {
            pri.setMobile(sec.getMobile());
        }
        if ((pri.getEmail() == null) || pri.getEmail().isEmpty()) {
            pri.setEmail(sec.getEmail());
        }
        if ((pri.getAddress() == null) || pri.getAddress().isEmpty()) {
            pri.setAddress(sec.getAddress());
        }
        if (pri.getDob() == null) {
            pri.setDob(sec.getDob());
        }
        if (pri.getSex() == null) {
            pri.setSex(sec.getSex());
        }
        if (pri.getTitle() == null) {
            pri.setTitle(sec.getTitle());
        }
        if ((primary.getPhn() == null) || primary.getPhn().isEmpty()) {
            primary.setPhn(secondary.getPhn());
        }
        if ((primary.getCode() == null) || primary.getCode().isEmpty()) {
            primary.setCode(secondary.getCode());
        }
    }

    // TODO(body: retention_unresolved_qualified_name)
    private String snapshotPatient(Patient patient) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for snapshotPatient — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void restorePatientFromSnapshot(Patient patient, String json) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for restorePatientFromSnapshot — see lower::lir's module docs");
    }
}
