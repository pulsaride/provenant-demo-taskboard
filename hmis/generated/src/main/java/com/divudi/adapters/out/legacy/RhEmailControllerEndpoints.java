package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.EmailController;
import com.divudi.core.entity.AppEmail;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhEmailControllerEndpoints {

    private final ObjectProvider<EmailController> emailControllerProvider;

    public RhEmailControllerEndpoints(ObjectProvider<EmailController> emailControllerProvider) {
        this.emailControllerProvider = emailControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/emailController/patientSearchTerm")
    public ResponseEntity<String> apiEmailcontrollerPatientsearchterm() {
        EmailController bean = emailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientSearchTerm());
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/emailController/navigateToSendEmail")
    public ResponseEntity<Void> apiEmailcontrollerNavigatetosendemail() {
        EmailController bean = emailControllerProvider.getObject();
        bean.navigateToSendEmail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/emailController/subject")
    public ResponseEntity<String> apiEmailcontrollerSubject() {
        EmailController bean = emailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSubject());
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/emailController/navigateToEmailList")
    public ResponseEntity<Void> apiEmailcontrollerNavigatetoemaillist() {
        EmailController bean = emailControllerProvider.getObject();
        bean.navigateToEmailList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/emailController/output")
    public ResponseEntity<String> apiEmailcontrollerOutput() {
        EmailController bean = emailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOutput());
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/emailController/failedEmails")
    public ResponseEntity<List<EmailControllerFailedEmailsView>> apiEmailcontrollerFailedemails() {
        EmailController bean = emailControllerProvider.getObject();
        List<AppEmail> legacyItems = bean.getFailedEmails();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toEmailControllerFailedEmailsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record EmailControllerFailedEmailsView(String createdAt, Long id, String messageSubject, String receipientEmail) {}

    private static EmailControllerFailedEmailsView toEmailControllerFailedEmailsView(AppEmail source) {
        return source == null ? null : new EmailControllerFailedEmailsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getId(), source.getMessageSubject(), source.getReceipientEmail());
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/emailController/fromDate")
    public ResponseEntity<Date> apiEmailcontrollerFromdate() {
        EmailController bean = emailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/emailController/sendManualEmail")
    public ResponseEntity<?> apiEmailcontrollerSendmanualemail(@RequestBody EmailControllerSendManualEmailRequest body) {
        EmailController bean = emailControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.recipient() == null || body.recipient().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.subject() == null || body.subject().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.body() == null || body.body().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setBody(body.body());
        bean.setRecipient(body.recipient());
        bean.setSubject(body.subject());
        bean.sendManualEmail();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record EmailControllerSendManualEmailRequest(String body, String recipient, String subject) {}

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {}
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/emailController/navigateToFailedEmailList")
    public ResponseEntity<Void> apiEmailcontrollerNavigatetofailedemaillist() {
        EmailController bean = emailControllerProvider.getObject();
        bean.navigateToFailedEmailList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/emailController/body")
    public ResponseEntity<String> apiEmailcontrollerBody() {
        EmailController bean = emailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBody());
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/emailController/toDate")
    public ResponseEntity<Date> apiEmailcontrollerTodate() {
        EmailController bean = emailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.EmailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/emailController/recipient")
    public ResponseEntity<String> apiEmailcontrollerRecipient() {
        EmailController bean = emailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRecipient());
    }
}
