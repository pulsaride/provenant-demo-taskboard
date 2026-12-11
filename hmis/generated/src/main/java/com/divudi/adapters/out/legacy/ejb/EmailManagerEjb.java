package com.divudi.adapters.out.legacy.ejb;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.EmailAttachment;
import com.divudi.domain.core.data.MessageType;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import jakarta.mail.BodyPart;
import jakarta.mail.Message;
import jakarta.mail.Multipart;
import jakarta.mail.PasswordAuthentication;
import jakarta.mail.Session;
import jakarta.mail.Transport;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeBodyPart;
import jakarta.mail.internet.MimeMessage;
import jakarta.mail.internet.MimeMultipart;
import jakarta.persistence.TemporalType;
import java.io.File;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.net.ssl.HttpsURLConnection;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class EmailManagerEjb {

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    PatientReportFacade patientReportFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    LabTestHistoryService labTestHistoryService;

    public EmailManagerEjb(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: Schedule, ejb_not_mapped)
    public void processPendingLabReportApprovalEmailQueue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPendingLabReportApprovalEmailQueue — see lower::lir's module docs");
    }

    private boolean sendEmailViaRestGateway(String subject, String body, List<String> recipients, boolean isHtml) {
        return sendEmailViaRestGateway(subject, body, recipients, isHtml, null);
    }

    private boolean sendEmailViaRestGateway(String subject, String body, List<String> recipients, boolean isHtml, List<EmailAttachment> attachments) {
        return sendEmailViaRestGateway(subject, body, recipients, null, null, isHtml, attachments);
    }

    private boolean sendEmailViaRestGateway(String subject, String body, List<String> recipients, List<String> cc, List<String> bcc, boolean isHtml, List<EmailAttachment> attachments) {
        String messengerServiceURL = configOptionApplicationController.getShortTextValueByKey("Email Gateway - URL", "");

        if (messengerServiceURL == null || messengerServiceURL.trim().isEmpty()) {
            Logger.getLogger(EmailManagerEjb.class.getName()).log(Level.SEVERE, "Email Gateway URL is not configured.");
            return false;
        }

        HttpURLConnection connection = null;
        try {
            JSONObject payload = buildEmailJsonPayload(subject, body, recipients, cc, bcc, isHtml, attachments);

            URL url = new URL(messengerServiceURL);
            connection = (HttpURLConnection) url.openConnection();
            connection.setConnectTimeout(30000);
            connection.setReadTimeout(30000);
            connection.setDoOutput(true);
            connection.setRequestMethod("POST");
            connection.setRequestProperty("Content-Type", "application/json");

            try (OutputStream os = connection.getOutputStream()) {
                os.write(payload.toString().getBytes("UTF-8"));
                os.flush();
            }

            int responseCode = connection.getResponseCode();

            // Always consume the response body to allow connection reuse
            try (InputStream is = connection.getInputStream()) {
                byte[] buffer = new byte[1024];
                while (is.read(buffer) != -1) {
                    // Consume response - code will be added later in seperate issue
                }
            } catch (Exception ex) {
                try (InputStream es = connection.getErrorStream()) {
                    if (es != null) {
                        byte[] buffer = new byte[1024];
                        while (es.read(buffer) != -1) {
                            // Consume response - code will be added later in seperate issue
                        }
                    }
                } catch (Exception ignored) {
                }
            }

            if (responseCode == 200) {
                return true;
            } else {
                Logger.getLogger(EmailManagerEjb.class.getName()).log(Level.SEVERE, "Email sending failed with response code: " + responseCode);
                return false;
            }
        } catch (Exception e) {
            Logger.getLogger(EmailManagerEjb.class.getName()).log(Level.SEVERE, "Exception in sendEmailViaRestGateway: " + e.getMessage(), e);
            return false;
        } finally {
            if (connection != null) {
                connection.disconnect();
            }
        }
    }

    private JSONObject buildEmailJsonPayload(String subject, String body, List<String> recipients, boolean isHtml) {
        return buildEmailJsonPayload(subject, body, recipients, isHtml, null);
    }

    private JSONObject buildEmailJsonPayload(String subject, String body, List<String> recipients, boolean isHtml, List<EmailAttachment> attachments) {
        return buildEmailJsonPayload(subject, body, recipients, null, null, isHtml, attachments);
    }

    private JSONObject buildEmailJsonPayload(String subject, String body, List<String> recipients, List<String> cc, List<String> bcc, boolean isHtml, List<EmailAttachment> attachments) {
        final String username = configOptionApplicationController.getShortTextValueByKey("Email Gateway - Username", "");
        final String password = configOptionApplicationController.getShortTextValueByKey("Email Gateway - Password", "");
        final String smtpHost = configOptionApplicationController.getShortTextValueByKey("Email Gateway - SMTP Host", "");
        final String replyTo = configOptionApplicationController.getShortTextValueByKey("Email Gateway - Reply To Email", "");

        JSONObject payload = new JSONObject();
        payload.put("subject", subject);
        payload.put("body", body);
        payload.put("isHtml", isHtml);
        payload.put("replyTo", replyTo);

        JSONArray recipientArray = new JSONArray();
        for (String recipient : recipients) {
            recipientArray.put(recipient);
        }
        payload.put("recipients", recipientArray);

        // Only include cc/bcc when present so older messenger deployments
        // (and existing single-recipient callers) keep working unchanged.
        if (cc != null && !cc.isEmpty()) {
            JSONArray ccArray = new JSONArray();
            for (String address : cc) {
                ccArray.put(address);
            }
            payload.put("cc", ccArray);
        }
        if (bcc != null && !bcc.isEmpty()) {
            JSONArray bccArray = new JSONArray();
            for (String address : bcc) {
                bccArray.put(address);
            }
            payload.put("bcc", bccArray);
        }

        // Only include the key when attachments exist so older messenger
        // deployments keep accepting attachment-less payloads unchanged.
        if (attachments != null && !attachments.isEmpty()) {
            JSONArray attachmentArray = new JSONArray();
            for (EmailAttachment attachment : attachments) {
                JSONObject attachmentJson = new JSONObject();
                attachmentJson.put("fileName", attachment.getFileName());
                attachmentJson.put("contentType", attachment.getContentType());
                attachmentJson.put("base64Content", attachment.getBase64Content());
                attachmentArray.put(attachmentJson);
            }
            payload.put("attachments", attachmentArray);
        }

        JSONObject smtpConfig = new JSONObject();
        smtpConfig.put("username", username);
        smtpConfig.put("password", password);
        smtpConfig.put("smtpHost", smtpHost);
        smtpConfig.put("smtpPort", configOptionApplicationController.getIntegerValueByKey("Email Gateway - SMTP Port", 587));
        smtpConfig.put("smtpAuth", configOptionApplicationController.getBooleanValueByKey("Email Gateway - SMTP Auth Enabled", true));
        smtpConfig.put("smtpStarttlsEnable", configOptionApplicationController.getBooleanValueByKey("Email Gateway - StartTLS Enabled", true));
        smtpConfig.put("smtpSslEnable", configOptionApplicationController.getBooleanValueByKey("Email Gateway - SSL Enabled", false));

        payload.put("smtpConfig", smtpConfig);

        return payload;
    }

    // TODO(body: retention_unresolved_type_name)
    private void sendReportApprovalEmails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendReportApprovalEmails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public boolean sendEmail(String senderUsername, String senderPassword, String sendingEmail, String receipientEmail, String subject, String messageHtml, String attachmentFile1Path) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendEmail — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    @Deprecated
    public boolean sendEmail(String senderUsername, String senderPassword, String sendingEmail, String receipientEmail, String subject, String messageHtml, String attachmentFile1Path, boolean legacyMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendEmail — see lower::lir's module docs");
    }

    public boolean sendEmail(List<String> recipients, String body, String subject, boolean isHtml) {
        try {
            return sendEmailViaRestGateway(subject, body, recipients, isHtml);
        } catch (Exception e) {
            Logger.getLogger(EmailManagerEjb.class.getName()).log(Level.SEVERE, "Failed to send email: " + e.getMessage(), e);
            return false;
        }
    }

    public boolean sendEmail(List<String> recipients, String body, String subject, boolean isHtml, List<EmailAttachment> attachments) {
        try {
            return sendEmailViaRestGateway(subject, body, recipients, isHtml, attachments);
        } catch (Exception e) {
            Logger.getLogger(EmailManagerEjb.class.getName()).log(Level.SEVERE, "Failed to send email: " + e.getMessage(), e);
            return false;
        }
    }

    public boolean sendEmail(List<String> recipients, List<String> cc, List<String> bcc, String body, String subject, boolean isHtml, List<EmailAttachment> attachments) {
        try {
            return sendEmailViaRestGateway(subject, body, recipients, cc, bcc, isHtml, attachments);
        } catch (Exception e) {
            Logger.getLogger(EmailManagerEjb.class.getName()).log(Level.SEVERE, "Failed to send email: " + e.getMessage(), e);
            return false;
        }
    }

    @Deprecated
    public boolean sendEmail(List<String> recipients, String body, String subject, boolean isHtml, boolean legacyMethod) {
        final String username = configOptionApplicationController.getShortTextValueByKey("Email Gateway - Username", "");
        final String password = configOptionApplicationController.getShortTextValueByKey("Email Gateway - Password", "");
        final String smtpHost = configOptionApplicationController.getShortTextValueByKey("Email Gateway - SMTP Host", "");
        final String messengerServiceURL = configOptionApplicationController.getShortTextValueByKey("Email Gateway - URL", "");

        try {
            JSONObject payload = new JSONObject();
            payload.put("subject", subject);
            payload.put("body", body);
            payload.put("isHtml", isHtml);

            JSONArray recipientArray = new JSONArray();
            for (String recipient : recipients) {
                recipientArray.put(recipient);
            }
            payload.put("recipients", recipientArray);

            JSONObject smtpConfig = new JSONObject();
            smtpConfig.put("username", username);
            smtpConfig.put("password", password);
            smtpConfig.put("smtpHost", smtpHost);
            smtpConfig.put("smtpPort", 587);
            smtpConfig.put("smtpAuth", true);
            smtpConfig.put("smtpStarttlsEnable", true);
            smtpConfig.put("smtpSslEnable", false);

            payload.put("smtpConfig", smtpConfig);

            URL url = new URL(messengerServiceURL);
            HttpsURLConnection connection = (HttpsURLConnection) url.openConnection();
            connection.setDoOutput(true);
            connection.setRequestMethod("POST");
            connection.setRequestProperty("Content-Type", "application/json");

            try (OutputStream os = connection.getOutputStream()) {
                os.write(payload.toString().getBytes());
                os.flush();
            }

            return connection.getResponseCode() == 200;
        } catch (Exception e) {
            Logger.getLogger(EmailManagerEjb.class.getName()).log(
                    Level.SEVERE, "Failed to send email: " + e.getMessage(), e);
            return false;
        }
    }

    public EmailFacade getEmailFacade() {
        return emailFacade;
    }

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    public void sendAppEmailAsync(AppEmail email) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendAppEmailAsync — see lower::lir's module docs");
    }
}
