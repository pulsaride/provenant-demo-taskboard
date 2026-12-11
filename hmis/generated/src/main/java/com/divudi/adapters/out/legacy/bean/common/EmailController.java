package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;
import java.util.*;

import com.divudi.adapters.out.legacy.bean.lab.LabTestHistoryController;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;

@Named
@SessionScope
public class EmailController implements Serializable {

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    private final EmailManagerEjb emailManager;

    private final SessionController sessionController;

    private List<AppEmail> emails;

    private List<AppEmail> failedEmails;

    private List<AppEmail> admissionEmails;

    private AppEmail selectedEmail;

    private PatientEncounter patientEncounter;

    private Institution creditCompanyFilter;

    private String patientSearchTerm;

    private String recipient;

    private String subject;

    private String body;

    private String output;

    private Date fromDate;

    private Date toDate;

    @Autowired
    @Lazy
    PatientReportFacade patientReportFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final LabTestHistoryController labTestHistoryController;

    public EmailController(EmailManagerEjb emailManager, SessionController sessionController, ConfigOptionApplicationController configOptionApplicationController, LabTestHistoryController labTestHistoryController) {
        this.emailManager = emailManager;
        this.sessionController = sessionController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.labTestHistoryController = labTestHistoryController;
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillAllEmails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAllEmails — see lower::lir's module docs");
    }

    public void fillEmailsForAdmission(PatientEncounter pe) {
        this.patientEncounter = pe;
        if ((pe == null) || (pe.getId() == null)) {
            admissionEmails = new ArrayList<>();
            return;
        }
        String j = ((("select e from AppEmail e " + "left join e.patientEncounter pe ") + "left join e.encounterCreditCompany ecc ") + "left join ecc.patientEncounter eccpe ") + "where pe.id=:peId or eccpe.id=:peId order by e.createdAt desc";
        Map<String, Object> m = new HashMap<>();
        m.put("peId", pe.getId());
        admissionEmails = emailFacade.findByJpql(j, m);
    }

    public String navigateToAdmissionSentEmails(PatientEncounter pe) {
        if (pe == null) {
            JsfUtil.addErrorMessage("No Admission Selected");
            return "";
        }
        fillEmailsForAdmission(pe);
        return "/inward/admission_sent_emails?faces-redirect=true";
    }

    public String navigateToEmailDetail() {
        if (selectedEmail == null) {
            JsfUtil.addErrorMessage("No Email Selected");
            return "";
        }
        return "/analytics/email_view?faces-redirect=true";
    }

    public void fillFailedEmails() {
        String j = "select e from AppEmail e where e.sentSuccessfully <> :suc and e.createdAt between :fd and :td";
        Map<String, Object> m = new HashMap<>();
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("suc", true);
        failedEmails = emailFacade.findByJpql(j, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public void sendManualEmail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendManualEmail — see lower::lir's module docs");
    }

    public void resendSelectedEmail() {
        if (selectedEmail == null) {
            JsfUtil.addErrorMessage("No Email selected");
            return;
        }
        List<String> recipients = new ArrayList<>();
        recipients.add(selectedEmail.getReceipientEmail());
        boolean success = emailManager.sendEmail(recipients, selectedEmail.getMessageBody(), selectedEmail.getMessageSubject(), true);
        if (success) {
            selectedEmail.setSentSuccessfully(success);
            selectedEmail.setSentAt(new Date());
            emailFacade.edit(selectedEmail);
            PatientReport courrentPr = selectedEmail.getPatientReport();
            courrentPr.setSendEmailComplete(true);
            patientReportFacade.edit(courrentPr);
            if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
                labTestHistoryController.addReportSentEmailHistory(selectedEmail.getPatientInvestigation(), selectedEmail.getPatientReport(), selectedEmail);
            }
            JsfUtil.addSuccessMessage("Email resent successfully");
        } else {
            if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
                labTestHistoryController.addResentFailureEmailHistory(selectedEmail.getPatientInvestigation(), selectedEmail.getPatientReport(), selectedEmail);
            }
            JsfUtil.addErrorMessage("Failed to resend email");
        }
    }

    public String navigateToEmailList() {
        return "/analytics/email_list?faces-redirect=true";
    }

    public String navigateToFailedEmailList() {
        return "/analytics/email_failed_list?faces-redirect=true";
    }

    public String navigateToSendEmail() {
        return "/analytics/email_send?faces-redirect=true";
    }

    public List<AppEmail> getEmails() {
        return emails;
    }

    public void setEmails(List<AppEmail> emails) {
        this.emails = emails;
    }

    public List<AppEmail> getFailedEmails() {
        return failedEmails;
    }

    public void setFailedEmails(List<AppEmail> failedEmails) {
        this.failedEmails = failedEmails;
    }

    public AppEmail getSelectedEmail() {
        return selectedEmail;
    }

    public void setSelectedEmail(AppEmail selectedEmail) {
        this.selectedEmail = selectedEmail;
    }

    public List<AppEmail> getAdmissionEmails() {
        return admissionEmails;
    }

    public void setAdmissionEmails(List<AppEmail> admissionEmails) {
        this.admissionEmails = admissionEmails;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Institution getCreditCompanyFilter() {
        return creditCompanyFilter;
    }

    public void setCreditCompanyFilter(Institution creditCompanyFilter) {
        this.creditCompanyFilter = creditCompanyFilter;
    }

    public String getPatientSearchTerm() {
        return patientSearchTerm;
    }

    public void setPatientSearchTerm(String patientSearchTerm) {
        this.patientSearchTerm = patientSearchTerm;
    }

    public String getRecipient() {
        return recipient;
    }

    public void setRecipient(String recipient) {
        this.recipient = recipient;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getBody() {
        return body;
    }

    public void setBody(String body) {
        this.body = body;
    }

    public String getOutput() {
        return output;
    }

    public void setOutput(String output) {
        this.output = output;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public EmailFacade getEmailFacade() {
        return emailFacade;
    }

    public EmailManagerEjb getEmailManager() {
        return emailManager;
    }

    public SessionController getSessionController() {
        return sessionController;
    }
}
