package com.divudi.adapters.out.legacy.service.fhir;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import ca.uhn.fhir.context.FhirContext;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.ejb.MrnGenerator;
import com.divudi.adapters.out.legacy.service.PatientService;
import java.util.ArrayList;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.hl7.fhir.r5.model.Bundle;
import org.hl7.fhir.r5.model.ContactPoint;
import org.hl7.fhir.r5.model.Enumerations;
import org.hl7.fhir.r5.model.HumanName;
import org.hl7.fhir.r5.model.Identifier;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PatientFhirService {

    public static final FhirContext FHIR_CTX = FhirContext.forR5();

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientService patientService;

    @Autowired
    @Lazy
    private MrnGenerator mrnGenerator;

    public Patient getPatientById(Long id) {
        if (id == null) {
            return null;
        }
        return patientFacade.find(id);
    }

    public List<Patient> searchPatients(String name, String phone, String identifier, int maxResults) {
        // If name or phone only — single call suffices
        if (identifier == null || identifier.trim().isEmpty()) {
            return patientService.searchPatient(name, null, phone, null, null, null, maxResults);
        }

        // Determine which identifier field(s) to search
        // System-prefixed format: "urn:lk:nic|value" routes to one field (AND is safe)
        if (identifier.contains("|")) {
            String[] parts = identifier.split("\\|", 2);
            String system = parts[0];
            String value = parts[1];
            String nic = null, phn = null, mrn = null;
            if (system.contains("nic")) {
                nic = value;
            } else if (system.contains("phn")) {
                phn = value;
            } else if (system.contains("mrn")) {
                mrn = value;
            } else {
                nic = value; // unknown system — treat as NIC
            }
            return patientService.searchPatient(name, mrn, phone, nic, phn, null, maxResults);
        }

        // Plain value — must search NIC, PHN, MRN separately (OR semantics)
        // PatientService.searchPatient uses AND, so we run three searches and deduplicate by id
        String value = identifier.trim();
        Map<Long, Patient> seen = new LinkedHashMap<>();
        for (Patient p : patientService.searchPatient(name, null, phone, value, null, null, maxResults)) {
            if (p.getId() != null) seen.put(p.getId(), p);
        }
        for (Patient p : patientService.searchPatient(name, null, phone, null, value, null, maxResults)) {
            if (p.getId() != null) seen.putIfAbsent(p.getId(), p);
        }
        for (Patient p : patientService.searchPatient(name, value, phone, null, null, null, maxResults)) {
            if (p.getId() != null) seen.putIfAbsent(p.getId(), p);
        }
        List<Patient> results = new ArrayList<>(seen.values());
        return results.size() > maxResults ? results.subList(0, maxResults) : results;
    }

    // TODO(body: retention_calls_stubbed_member:mapFhirToPerson)
    public Patient createPatient(org.hl7.fhir.r5.model.Patient fhirPt, WebUser creator) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPatient — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:mapFhirToPerson)
    public Patient updatePatient(Long id, org.hl7.fhir.r5.model.Patient fhirPt, WebUser editor) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updatePatient — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public org.hl7.fhir.r5.model.Patient toFhirPatient(Patient p) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toFhirPatient — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:toFhirPatient)
    public Bundle toSearchBundle(List<Patient> patients) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toSearchBundle — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    void mapFhirToPerson(org.hl7.fhir.r5.model.Patient fhirPt, Person person) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for mapFhirToPerson — see lower::lir's module docs");
    }

    private String extractIdentifierValue(org.hl7.fhir.r5.model.Patient fhirPt, String system) {
        for (Identifier id : fhirPt.getIdentifier()) {
            if (system.equals(id.getSystem()) && id.getValue() != null) {
                return id.getValue();
            }
        }
        return null;
    }

    private Enumerations.AdministrativeGender toFhirGender(Sex sex) {
        if (sex == null) {
            return Enumerations.AdministrativeGender.UNKNOWN;
        }
        switch (sex) {
            case Male:
                return Enumerations.AdministrativeGender.MALE;
            case Female:
                return Enumerations.AdministrativeGender.FEMALE;
            case Other:
                return Enumerations.AdministrativeGender.OTHER;
            default:
                return Enumerations.AdministrativeGender.UNKNOWN;
        }
    }

    // TODO(body: retained_name_unbound)
    private Sex fromFhirGender(Enumerations.AdministrativeGender gender) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fromFhirGender — see lower::lir's module docs");
    }
}
