package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.UploadType;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Upload;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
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
public class InwardDocumentUploadController implements Serializable {

    @Autowired
    @Lazy
    private UploadFacade uploadFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.EmailFacade emailFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.ejb.EmailManagerEjb emailManagerEjb;

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    private PatientEncounter currentEncounter;

    private List<Upload> documents;

    private UploadType selectedUploadType;

    private String comments;

    private Upload selectedDocument;

    private String emailRecipient;

    private static final long SIZE_LIMIT = 10240000;

    private static final String ALLOWED_FILE_TYPES_REGEX = "(?i)\\.(pdf|jpeg|jpg|png)$";
    // TODO(methods_dropped_legacy_signature: handleFileUpload, getDownloadStream, getFile, setFile)

    private Map<String, Object> documentAuditMap(Upload u) {
        Map<String, Object> m = new HashMap<>();
        if (u == null) {
            return m;
        }
        m.put("fileName", u.getFileName());
        m.put("fileType", u.getFileType());
        m.put("uploadType", u.getUploadType());
        m.put("comments", u.getComments());
        m.put("retired", u.isRetired());
        return m;
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String navigateToDocumentsFromAdmissionProfile(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDocumentsFromAdmissionProfile — see lower::lir's module docs");
    }

    public void loadDocuments() {
        if (currentEncounter == null) {
            documents = new ArrayList<>();
            return;
        }
        String jpql = (("select u from Upload u " + "where u.retired = :ret ") + "and u.patientEncounter = :pe ") + "order by u.createdAt desc";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("pe", currentEncounter);
        documents = uploadFacade.findByJpql(jpql, params);
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadDocument() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadDocument — see lower::lir's module docs");
    }

    // handleFileUpload() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    public void viewDocument(Upload doc) {
        selectedDocument = doc;
    }

    public void removeDocument(Upload u) {
        if (u == null) {
            return;
        }
        Map<String, Object> before = documentAuditMap(u);
        u.setRetired(true);
        u.setRetirer(sessionController.getLoggedUser());
        u.setRetiredAt(new Date());
        uploadFacade.edit(u);
        auditService.logEncounterAudit(currentEncounter, "Document Removed",
                before, documentAuditMap(u), sessionController.getLoggedUser(),
                "Upload", u.getId());
        loadDocuments();
        JsfUtil.addSuccessMessage("Document removed.");
    }

    // getDownloadStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public void prepareEmailDialog(Upload doc) {
        if (doc == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        selectedDocument = doc;
        emailRecipient = resolveDefaultEmailRecipient();
    }

    private String resolveDefaultEmailRecipient() {
        if (currentEncounter != null && currentEncounter.getPatient() != null
                && currentEncounter.getPatient().getPerson() != null
                && currentEncounter.getPatient().getPerson().getEmail() != null
                && !currentEncounter.getPatient().getPerson().getEmail().trim().isEmpty()) {
            return currentEncounter.getPatient().getPerson().getEmail().trim();
        }
        if (currentEncounter != null && currentEncounter.getGuardian() != null
                && currentEncounter.getGuardian().getEmail() != null
                && !currentEncounter.getGuardian().getEmail().trim().isEmpty()) {
            return currentEncounter.getGuardian().getEmail().trim();
        }
        return "";
    }

    public com.divudi.domain.core.data.EmailAttachment toEmailAttachment(Upload upload) {
        if (upload == null || upload.getId() == null) {
            return null;
        }
        Upload persisted = uploadFacade.find(upload.getId());
        if (persisted == null || persisted.isRetired() || persisted.getBaImage() == null || persisted.getBaImage().length == 0) {
            return null;
        }
        return new com.divudi.domain.core.data.EmailAttachment(
                persisted.getFileName(),
                persisted.getFileType(),
                java.util.Base64.getEncoder().encodeToString(persisted.getBaImage()));
    }

    public void sendDocumentEmail() {
        if (selectedDocument == null) {
            JsfUtil.addErrorMessage("No document selected");
            return;
        }
        if (emailRecipient == null || emailRecipient.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter recipient email");
            return;
        }
        String recipient = emailRecipient.trim();
        if (!com.divudi.adapters.out.legacy.core.util.CommonFunctions.isValidEmail(recipient)) {
            JsfUtil.addErrorMessage("Please enter a valid email address");
            return;
        }

        com.divudi.domain.core.data.EmailAttachment attachment = toEmailAttachment(selectedDocument);
        if (attachment == null) {
            JsfUtil.addErrorMessage("Document content is not available to attach");
            return;
        }

        String subject = "Document: " + (selectedDocument.getFileName() != null ? selectedDocument.getFileName() : "Attachment");
        String body = buildDocumentEmailHtml();

        com.divudi.core.entity.AppEmail email = new com.divudi.core.entity.AppEmail();
        email.setCreatedAt(new Date());
        email.setCreater(sessionController.getLoggedUser());
        email.setReceipientEmail(recipient);
        email.setMessageSubject(subject);
        email.setMessageBody(body);
        email.setDepartment(sessionController.getLoggedUser().getDepartment());
        email.setInstitution(sessionController.getLoggedUser().getInstitution());
        email.setPatientEncounter(currentEncounter);
        email.setMessageType(com.divudi.domain.core.data.MessageType.InpatientDocumentUpload);
        email.setAttachmentNames(attachment.getFileName());
        email.setSentSuccessfully(false);
        email.setPending(true);
        emailFacade.create(email);

        try {
            boolean success = emailManagerEjb.sendEmail(
                    java.util.Collections.singletonList(recipient),
                    body,
                    subject,
                    true,
                    java.util.Collections.singletonList(attachment)
            );
            email.setSentSuccessfully(success);
            email.setPending(!success);
            if (success) {
                email.setSentAt(new Date());
                JsfUtil.addSuccessMessage("Email Sent Successfully");
            } else {
                JsfUtil.addErrorMessage("Sending Email Failed");
            }
            emailFacade.edit(email);
        } catch (Exception ex) {
            java.util.logging.Logger.getLogger(InwardDocumentUploadController.class.getName())
                    .log(java.util.logging.Level.SEVERE, "Failed to send document email", ex);
            JsfUtil.addErrorMessage("Sending Email Failed");
        }
    }

    private String buildDocumentEmailHtml() {
        StringBuilder sb = new StringBuilder();
        sb.append("<html><body>");
        sb.append("<p>Please find the details of the document below.</p>");
        sb.append("<table border=\"0\" cellpadding=\"4\">");
        sb.append("<tr><td><b>Document Type</b></td><td>").append(escapeHtml(selectedDocument.getUploadType() != null ? selectedDocument.getUploadType().getLabel() : "")).append("</td></tr>");
        sb.append("<tr><td><b>File Name</b></td><td>").append(escapeHtml(selectedDocument.getFileName())).append("</td></tr>");
        if (selectedDocument.getComments() != null && !selectedDocument.getComments().trim().isEmpty()) {
            sb.append("<tr><td><b>Comments</b></td><td>").append(escapeHtml(selectedDocument.getComments())).append("</td></tr>");
        }
        sb.append("</table>");
        sb.append("<p><i>The document is attached to this email.</i></p>");
        sb.append("</body></html>");
        return sb.toString();
    }

    private static String escapeHtml(String s) {
        if (s == null) {
            return "";
        }
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    private String detectContentType(byte[] bytes, String fileName) {
        if (bytes == null || bytes.length < 4) {
            return null;
        }
        // PDF: %PDF
        if (bytes[0] == 0x25 && bytes[1] == 0x50 && bytes[2] == 0x44 && bytes[3] == 0x46) {
            return "application/pdf";
        }
        // JPEG: FF D8 FF
        if ((bytes[0] & 0xFF) == 0xFF && (bytes[1] & 0xFF) == 0xD8 && (bytes[2] & 0xFF) == 0xFF) {
            return "image/jpeg";
        }
        // PNG: 89 50 4E 47
        if ((bytes[0] & 0xFF) == 0x89 && bytes[1] == 0x50 && bytes[2] == 0x4E && bytes[3] == 0x47) {
            return "image/png";
        }
        return null;
    }

    public List<UploadType> getInwardUploadTypes() {
        List<UploadType> types = new ArrayList<>();
        types.add(UploadType.Inward_Consent_Form);
        types.add(UploadType.Inward_Insurance_Document);
        types.add(UploadType.Inward_Referral_Letter);
        types.add(UploadType.Inward_GOP);
        types.add(UploadType.Inward_Other);
        return types;
    }

    public PatientEncounter getCurrentEncounter() {
        return currentEncounter;
    }

    public void setCurrentEncounter(PatientEncounter currentEncounter) {
        this.currentEncounter = currentEncounter;
    }

    public List<Upload> getDocuments() {
        return documents;
    }

    public void setDocuments(List<Upload> documents) {
        this.documents = documents;
    }

    public UploadType getSelectedUploadType() {
        return selectedUploadType;
    }

    public void setSelectedUploadType(UploadType selectedUploadType) {
        this.selectedUploadType = selectedUploadType;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public Upload getSelectedDocument() {
        return selectedDocument;
    }

    public void setSelectedDocument(Upload selectedDocument) {
        this.selectedDocument = selectedDocument;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public String getEmailRecipient() {
        return emailRecipient;
    }

    public void setEmailRecipient(String emailRecipient) {
        this.emailRecipient = emailRecipient;
    }
}
