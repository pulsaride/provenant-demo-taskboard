package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.EmailAttachment;
import com.divudi.domain.core.data.EmailRecipientCandidate;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.clinical.DocumentTemplateType;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.EncounterCreditCompany;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.clinical.DocumentTemplate;
import com.divudi.core.entity.inward.PatientFormEntry;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import com.divudi.adapters.out.legacy.core.facade.DoctorFacade;
import com.divudi.adapters.out.legacy.core.facade.DocumentTemplateFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFormEntryFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InpatientEmailComposeController implements Serializable {

    private static final long MANUAL_ATTACHMENT_SIZE_LIMIT = 10240000;

    private static final String MANUAL_ATTACHMENT_ALLOWED_TYPES_REGEX = "(?i)\\.(pdf|jpeg|jpg|png)$";

    @Inject
    private SessionController sessionController;

    @Inject
    private AdmissionController admissionController;

    @Inject
    private InwardDocumentUploadController inwardDocumentUploadController;

    @Inject
    private InpatientClinicalDataController inpatientClinicalDataController;

    @Inject
    private InwardFormController inwardFormController;

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    private EmailManagerEjb emailManagerEjb;

    @Autowired
    @Lazy
    private UploadFacade uploadFacade;

    @Autowired
    @Lazy
    private ClinicalFindingValueFacade clinicalFindingValueFacade;

    @Autowired
    @Lazy
    private PatientFormEntryFacade patientFormEntryFacade;

    @Autowired
    @Lazy
    private DocumentTemplateFacade documentTemplateFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private DoctorFacade doctorFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    private PatientEncounter patientEncounter;

    private EncounterCreditCompany currentEncounterCreditCompany;

    private List<EmailRecipientCandidate> toRecipients;

    private List<EmailRecipientCandidate> ccRecipients;

    private List<EmailRecipientCandidate> bccRecipients;

    private String subject;

    private String emailBody;

    private DocumentTemplate selectedTemplate;

    private List<DocumentTemplate> emailTemplates;

    private List<Upload> encounterUploads;

    private List<ClinicalFindingValue> encounterLetters;

    private List<PatientFormEntry> encounterForms;

    private List<Upload> selectedUploads;

    private List<ClinicalFindingValue> selectedLetters;

    private List<PatientFormEntry> selectedForms;
    // TODO(methods_dropped_legacy_signature: getManualAttachment, setManualAttachment)

    // TODO(body: retention_calls_stubbed_member:resetState)
    public String startComposeForAdmission(PatientEncounter e) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for startComposeForAdmission — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:resetState)
    public String startComposeForCreditCompany(EncounterCreditCompany ecc) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for startComposeForCreditCompany — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    private void resetState() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetState — see lower::lir's module docs");
    }

    private void loadAttachableDocuments() {
        if (patientEncounter == null) {
            encounterUploads = new ArrayList<>();
            encounterLetters = new ArrayList<>();
            encounterForms = new ArrayList<>();
            return;
        }
        Map<String, Object> m = new HashMap<>();
        m.put("pe", patientEncounter);
        m.put("ret", false);
        encounterUploads = uploadFacade.findByJpql("select u from Upload u where u.patientEncounter=:pe and u.retired=:ret order by u.createdAt desc", m);
        encounterLetters = clinicalFindingValueFacade.findByJpql("select c from ClinicalFindingValue c where c.encounter=:pe and c.documentTemplate is not null " + "and c.retired=:ret order by c.id desc", m);
        encounterForms = patientFormEntryFacade.findByJpql("select f from PatientFormEntry f where f.patientEncounter=:pe and f.retired=:ret order by f.createdAt desc", m);
    }

    private void loadEmailTemplates() {
        Map<String, Object> m = new HashMap<>();
        m.put("type", DocumentTemplateType.InpatientEmail);
        m.put("ret", false);
        emailTemplates = documentTemplateFacade.findByJpql("select t from DocumentTemplate t where t.type=:type and t.retired=:ret order by t.name", m);
    }

    public List<EmailRecipientCandidate> completeRecipientCandidates(String query) {
        List<EmailRecipientCandidate> results = new ArrayList<>();
        if (query == null || query.trim().isEmpty()) {
            return results;
        }
        String q = "%" + query.toUpperCase() + "%";
        Map<String, Object> m = new HashMap<>();
        m.put("q", q);

        List<Institution> institutions = institutionFacade.findByJpql(
                "select i from Institution i where i.retired=false and i.email is not null and i.email <> '' "
                        + "and upper(i.name) like :q order by i.name", m, 15);
        for (Institution i : institutions) {
            results.add(new EmailRecipientCandidate(i.getName(), i.getEmail().trim(), "Institution"));
        }

        List<Doctor> doctors = doctorFacade.findByJpql(
                "select d from Doctor d where d.retired=false and d.person.email is not null and d.person.email <> '' "
                        + "and upper(d.person.name) like :q order by d.person.name", m, 15);
        for (Doctor d : doctors) {
            results.add(new EmailRecipientCandidate(d.getPerson().getNameWithTitle(), d.getPerson().getEmail().trim(), "Doctor"));
        }

        List<Staff> staffMembers = staffFacade.findByJpql(
                "select s from Staff s where s.retired=false and s.person.email is not null and s.person.email <> '' "
                        + "and upper(s.person.name) like :q order by s.person.name", m, 15);
        for (Staff s : staffMembers) {
            results.add(new EmailRecipientCandidate(s.getPerson().getNameWithTitle(), s.getPerson().getEmail().trim(), "Staff"));
        }

        return results;
    }

    public void generateFromTemplate() {
        if (selectedTemplate == null) {
            JsfUtil.addErrorMessage("Please select a template");
            return;
        }
        subject = replacePlaceholders(selectedTemplate.getSubject());
        emailBody = replacePlaceholders(selectedTemplate.getContents());
    }

    // TODO(body: retention_unresolved_qualified_name)
    private String replacePlaceholders(String text) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for replacePlaceholders — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String sendEmail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendEmail — see lower::lir's module docs");
    }

    private List<String> cleanEmailList(List<EmailRecipientCandidate> candidates) {
        List<String> emails = new ArrayList<>();
        if (candidates == null) {
            return emails;
        }
        for (EmailRecipientCandidate c : candidates) {
            if (c != null && c.getEmail() != null && !c.getEmail().trim().isEmpty()) {
                emails.add(c.getEmail().trim());
            }
        }
        return emails;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public EncounterCreditCompany getCurrentEncounterCreditCompany() {
        return currentEncounterCreditCompany;
    }

    public List<EmailRecipientCandidate> getToRecipients() {
        return toRecipients;
    }

    public void setToRecipients(List<EmailRecipientCandidate> toRecipients) {
        this.toRecipients = toRecipients;
    }

    public List<EmailRecipientCandidate> getCcRecipients() {
        return ccRecipients;
    }

    public void setCcRecipients(List<EmailRecipientCandidate> ccRecipients) {
        this.ccRecipients = ccRecipients;
    }

    public List<EmailRecipientCandidate> getBccRecipients() {
        return bccRecipients;
    }

    public void setBccRecipients(List<EmailRecipientCandidate> bccRecipients) {
        this.bccRecipients = bccRecipients;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getEmailBody() {
        return emailBody;
    }

    public void setEmailBody(String emailBody) {
        this.emailBody = emailBody;
    }

    public DocumentTemplate getSelectedTemplate() {
        return selectedTemplate;
    }

    public void setSelectedTemplate(DocumentTemplate selectedTemplate) {
        this.selectedTemplate = selectedTemplate;
    }

    public List<DocumentTemplate> getEmailTemplates() {
        return emailTemplates;
    }

    public List<Upload> getEncounterUploads() {
        return encounterUploads;
    }

    public List<ClinicalFindingValue> getEncounterLetters() {
        return encounterLetters;
    }

    public List<PatientFormEntry> getEncounterForms() {
        return encounterForms;
    }

    public List<Upload> getSelectedUploads() {
        return selectedUploads;
    }

    public void setSelectedUploads(List<Upload> selectedUploads) {
        this.selectedUploads = selectedUploads;
    }

    public List<ClinicalFindingValue> getSelectedLetters() {
        return selectedLetters;
    }

    public void setSelectedLetters(List<ClinicalFindingValue> selectedLetters) {
        this.selectedLetters = selectedLetters;
    }

    public List<PatientFormEntry> getSelectedForms() {
        return selectedForms;
    }

    public void setSelectedForms(List<PatientFormEntry> selectedForms) {
        this.selectedForms = selectedForms;
    }

    // getManualAttachment() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setManualAttachment() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.
}
