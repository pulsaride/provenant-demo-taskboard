package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ApplicationController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ItemForItemController;
import com.divudi.adapters.out.legacy.bean.common.PdfController;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.common.TransferController;
import com.divudi.adapters.out.legacy.bean.hr.StaffController;
import com.divudi.domain.core.data.BooleanMessage;
import com.divudi.domain.core.data.CalculationType;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.InvestigationItemValueType;
import com.divudi.domain.core.data.InvestigationReportType;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.ReportType;
import com.divudi.domain.core.data.Sex;
import com.divudi.domain.core.data.UploadType;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.adapters.out.legacy.core.data.lab.ReportPageSettings;
import com.divudi.domain.core.data.lab.Selectable;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Sms;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationItem;
import com.divudi.core.entity.lab.IxCal;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientReportGroup;
import com.divudi.core.entity.lab.PatientReportItemValue;
import com.divudi.core.entity.lab.PatientSample;
import com.divudi.core.entity.lab.PatientSampleComponant;
import com.divudi.core.entity.lab.ReportFormat;
import com.divudi.core.entity.lab.TestFlag;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.IxCalFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationItemValueFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportItemValueFacade;
import com.divudi.adapters.out.legacy.core.facade.SmsFacade;
import com.divudi.adapters.out.legacy.core.facade.TestFlagFacade;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import com.divudi.adapters.out.legacy.ejb.PatientReportBean;
import com.divudi.adapters.out.legacy.ejb.SmsManagerEjb;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.TimeZone;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.script.ScriptEngine;
import javax.script.ScriptEngineManager;
import org.apache.commons.lang3.math.NumberUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PatientReportController implements Serializable {

    public PatientReportController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private PatientReportFacade ejbFacade;

    @Autowired
    @Lazy
    private EmailManagerEjb emailManagerEjb;

    @Autowired
    @Lazy
    PatientInvestigationItemValueFacade piivFacade;

    @Autowired
    @Lazy
    PatientReportItemValueFacade pirivFacade;

    @Autowired
    @Lazy
    PatientInvestigationFacade piFacade;

    @Autowired
    @Lazy
    IxCalFacade ixCalFacade;

    @Autowired
    @Lazy
    private TestFlagFacade testFlagFacade;

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    SmsManagerEjb smsManager;

    @Autowired
    @Lazy
    SmsFacade smsFacade;

    @Autowired
    @Lazy
    ClinicalFindingValueFacade clinicalFindingValueFacade;

    @Autowired
    @Lazy
    private UploadFacade uploadFacade;

    @Inject
    PdfController pdfController;

    @Inject
    private PatientReportBean prBean;

    @Inject
    SessionController sessionController;

    @Inject
    StaffController staffController;

    @Inject
    TransferController transferController;

    @Inject
    ItemForItemController itemForItemController;

    @Inject
    private InvestigationItemController investigationItemController;

    @Inject
    CommonReportItemController commonReportItemController;

    @Inject
    ReportFormatController reportFormatController;

    @Inject
    private ApplicationController applicationController;

    @Inject
    private SecurityController securityController;

    @Inject
    PatientInvestigationController patientInvestigationController;

    @Inject
    PatientReportUploadController patientReportUploadController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    LabTestHistoryController labTestHistoryController;

    String selectText = "";

    private String groupName;

    private PatientReportGroup organismToRename;

    private String organismNewName;

    private PatientInvestigation currentPtIx;

    private PatientReport currentPatientReport;

    private String receipientEmail;

    private PatientSample currentPatientSample;

    Investigation currentReportInvestigation;

    Investigation alternativeInvestigation;

    private PatientSampleComponant currentPatientSampleComponant;

    List<PatientReportItemValue> patientReportItemValues;

    List<PatientReportItemValue> patientReportItemValuesValues;

    List<PatientReportItemValue> patientReportItemValuesFlags;

    List<PatientReportItemValue> patientReportItemValuesDynamicLabels;

    List<PatientReportItemValue> patientReportItemValuesCalculations;

    List<PatientReport> customerReports = new ArrayList<>();

    List<PatientInvestigation> customerPis;

    InvestigationItem investigationItem;

    private List<Selectable> selectables = new ArrayList<>();

    private String encryptedPatientReportId;

    private String encryptedExpiary;

    private List<PatientReport> recentReportsOrderedByDoctor;

    private String smsNumber;

    private String smsMessage;

    private boolean showBackground = false;

    private ClinicalFindingValue clinicalFindingValue;

    private String comment;

    private boolean calculatedRequerd = false;

    @Autowired
    @Lazy
    PatientFacade patientFacade;

    @Inject
    LaboratoryManagementController laboratoryManagementController;

    private List<ReportFormat> avalilableReportFormats;
    // TODO(methods_dropped_legacy_signature: getReportAsPdf, onCellEdit)

    // getReportAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public String navigateToViewPatientReport(PatientReport patientReport) {
        if (patientReport.getPatientInvestigation().getInvestigation().isCalculatedRequerd()) {
            if (patientReport.getApproved()) {
                calculatedRequerd = false;
            } else {
                calculatedRequerd = true;
            }
        } else {
            calculatedRequerd = false;
        }

        if (null == patientReport.getReportType()) {
            setCurrentPatientReport(patientReport);
            return patientReportPageFor(patientReport) + "?faces-redirect=true";
        } else {
            switch (patientReport.getReportType()) {
                case INTERFACE:
                case GENARATE:
                    setCurrentPatientReport(patientReport);
                    fillReportFormats(patientReport);
                    return patientReportPageFor(patientReport) + "?faces-redirect=true";
                case UPLOAD:
                    Upload u = loadUpload(patientReport);

                    if (u != null) {
                        patientReportUploadController.setReportUpload(u);
                    } else {
                        patientReportUploadController.setReportUpload(null);
                    }

                    patientReportUploadController.setPatientInvestigation(patientReport.getPatientInvestigation());
                    return "/lab/upload_patient_report?faces-redirect=true";
                default:
                    return "";
            }
        }
    }

    public Upload loadUpload(PatientReport pr) {
        String jpql = (((("select u " + " from Upload u ") + " where u.retired=:ret") + " and u.patientReport=:pr") + " and u.patientReport.retired=:prr") + " and u.uploadType=:ut";
        Map params = new HashMap<>();
        params.put("ret", false);
        params.put("pr", pr);
        params.put("ut", UploadType.Lab_Report);
        params.put("prr", false);
        return uploadFacade.findFirstByJpql(jpql, params);
    }

    public void reloadPatientDetailsInReport() {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("No Select Patient Report");
            return;
        }

        Patient pt = patientFacade.findWithoutCache(currentPatientReport.getPatientInvestigation().getPatient().getId());

        currentPatientReport.setPatientName(pt.getPerson().getNameWithTitle());
        currentPatientReport.setPatientAge(pt.getAgeOnBilledDate(currentPatientReport.getPatientInvestigation().getBillItem().getBill().getCreatedAt()));
        currentPatientReport.setPatientGender(pt.getPerson().getSex().getLabel());
        getFacade().edit(currentPatientReport);

        if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
            labTestHistoryController.addParientDetailsEditHistory(currentPtIx, currentPatientReport);
        }

        calculatedRequerd = true;

        Boolean updateDynamicLabel = false;

        if (currentPatientReport.getPatientReportItemValues() != null && !currentPatientReport.getPatientReportItemValues().isEmpty()) {

            for (PatientReportItemValue priv : currentPatientReport.getPatientReportItemValues()) {
                if (priv.getInvestigationItem().getIxItemType() == InvestigationItemType.DynamicLabel) {
                    priv.setStrValue(prBean.getPatientDynamicLabel(priv.getInvestigationItem(), pt));
                    updateDynamicLabel = true;
                }
            }

            if (updateDynamicLabel) {
                savePatientReportItemValues();
                if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
                    labTestHistoryController.addReCalculateDynamicLabelHistory(currentPtIx, currentPatientReport);
                }
            }
        }

        if (currentPatientReport.getPatientInvestigation().getInvestigation().isCalculatedRequerd()) {
            calculatedRequerd = true;
        } else {
            calculatedRequerd = false;
        }
    }

    public String navigateToPrintPatientReport(PatientReport pr) {
        if (pr == null) {
            JsfUtil.addErrorMessage("No Select Patient Report");
            return "";
        }

        if (pr.getReportType() == null) {
            setCurrentPatientReport(pr);
            return "/lab/patient_report_print?faces-redirect=true";
        } else {
            switch (pr.getReportType()) {
                case INTERFACE:
                case GENARATE:
                    setCurrentPatientReport(pr);
                    return "/lab/patient_report_print?faces-redirect=true";
                case UPLOAD:
                    Upload currentReportUpload = loadUpload(pr);
                    patientReportUploadController.setReportUpload(currentReportUpload);
                    return "/lab/upload_patient_report_print?faces-redirect=true";
                default:
                    return "";
            }
        }
    }

    public String navigateToPrintPatientReportForInward(PatientReport pr) {
        if (pr == null) {
            JsfUtil.addErrorMessage("No Select Patient Report");
            return "";
        }

        if (pr.getReportType() == null) {
            setCurrentPatientReport(pr);
            return "/inward/inward_patient_report_print?faces-redirect=true";
        } else {
            switch (pr.getReportType()) {
                case INTERFACE:
                case GENARATE:
                    setCurrentPatientReport(pr);
                    return "/inward/inward_patient_report_print?faces-redirect=true";
                case UPLOAD:
                    Upload currentReportUpload = loadUpload(pr);
                    patientReportUploadController.setReportUpload(currentReportUpload);
                    return "/inward/inward_upload_patient_report_print?faces-redirect=true";
                default:
                    return "";
            }
        }
    }

    public String navigateToPrintPatientReportForCourier(PatientReport pr) {
        if (pr == null) {
            JsfUtil.addErrorMessage("No Select Patient Report");
            return "";
        }

        if (pr.getReportType() == null) {
            setCurrentPatientReport(pr);
            return "/collecting_centre/courier/patient_report_print?faces-redirect=true";
        } else {
            switch (pr.getReportType()) {
                case INTERFACE:
                case GENARATE:
                    setCurrentPatientReport(pr);
                    return "/collecting_centre/courier/patient_report_print?faces-redirect=true";
                case UPLOAD:
                    Upload currentReportUpload = loadUpload(pr);
                    patientReportUploadController.setReportUpload(currentReportUpload);
                    return "/collecting_centre/courier/upload_patient_report_print?faces-redirect=true";
                default:
                    return "";
            }
        }
    }

    public String searchRecentReportsOrderedByMyself() {
        Doctor doctor;
        String j = "Select r from PatientReport r "
                + " where r.patientInvestigation.billItem.bill.referredBy=:doc "
                + " and r.approved=:app "
                + " order by r.approveAt";
        Map m = new HashMap();
        if (getSessionController()
                .getLoggedUser().getStaff() instanceof Doctor) {
            doctor = (Doctor) getSessionController().getLoggedUser().getStaff();
        } else {
            JsfUtil.addErrorMessage("You are NOT a Doctor. Only Doctors can view recent Investigations you order.");
            recentReportsOrderedByDoctor = null;
            return "";
        }
        m.put("doc", doctor);
        m.put("app", true);
        recentReportsOrderedByDoctor = getFacade().findByJpql(j, m, 100);
        if (false) {
            PatientReport r = new PatientReport();
            r.getApproved();
            r.getPatientInvestigation().getBillItem().getBill().getReferredBy();
            r.getApproveAt();
        }

        return "/mobile/recent_reports_ordered_by_mysqlf";
    }

    public void preparePatientReportByIdForRequests() {
        currentPatientReport = null;
        if (encryptedPatientReportId == null) {
            return;
        }
        if (encryptedPatientReportId.startsWith("hmac.")) {
            // New HMAC-SHA256 path — token embeds both report ID and expiry
            String hmacKey = sessionController.getApplicationPreference().getEncrptionKey();
            if (hmacKey == null || hmacKey.trim().isEmpty()) {
                return;
            }
            long[] decoded = securityController.decodeBillToken(SecurityController.LINK_REPORT, encryptedPatientReportId, hmacKey);
            if (decoded == null) {
                return;
            }
            if (new Date().getTime() > decoded[1]) {
                return; // link expired
            }
            currentPatientReport = getFacade().find(decoded[0]);
        }
        // Legacy jasypt-encrypted links (fixed key, issue #19863) are no longer
        // accepted. Their 1-month TTL lapsed after 2026-07-09, so none remain
        // valid, and the fixed key is public in the repository. A non-HMAC token
        // now resolves to no report (see #25249).
    }

    public void preparePatientReportByIdForRequestsWithoutExpiary() {
        // Historically decrypted the id with the fixed public jasypt key and no
        // expiry, so any report could be opened without signing in (#25249).
        // Now hardened to accept only signed, self-expiring HMAC tokens.
        preparePatientReportByIdForRequests();
    }

    public void preparePatientReportForReportLink() {
        // Accepts only the signed, self-expiring HMAC token. The older
        // alphanumeric id encoding did not depend on the key for digits, so
        // it is no longer accepted.
        preparePatientReportByIdForRequests();
        setShowBackground(true);
    }

    private String reportLinkToken(PatientReport r) {
        Calendar c = Calendar.getInstance();
        c.add(Calendar.MONTH, 1);
        String token = getSecurityController().createBillToken(SecurityController.LINK_REPORT, r.getId(), c.getTime(), getSecurityController().obtainHmacSigningKey(sessionController));
        try {
            return URLEncoder.encode(token, "UTF-8");
        } catch (UnsupportedEncodingException ex) {
            return token;
        }
    }

    public List<PatientReport> patientReports(PatientInvestigation pi) {
        String j = ("select r from PatientReport r " + " where r.patientInvestigation=:pi ") + " and r.retired =:ret ";
        Map m = new HashMap();
        m.put("pi", pi);
        m.put("ret", false);
        return getFacade().findByJpql(j, m);
    }

    public List<PatientReport> allPatientReports(PatientInvestigation pi) {
        String j = "select r from PatientReport r " + " where r.patientInvestigation=:pi ";
        Map m = new HashMap();
        m.put("pi", pi);
        return getFacade().findByJpql(j, m);
    }

    public List<PatientReport> allPatientReportsInBill(Bill bill) {
        String j = ("select r from PatientReport r " + " where r.patientInvestigation.billItem.bill=:bi ") + " and r.retired =:ret";
        Map m = new HashMap();
        m.put("bi", bill);
        m.put("ret", false);
        return getFacade().findByJpql(j, m);
    }

    public List<PatientReport> approvedPatientReports(PatientInvestigation pi) {
        String j = ("select r from PatientReport r " + " where r.patientInvestigation=:pi") + " and r.returned =:ret";
        Map m = new HashMap();
        m.put("pi", pi);
        m.put("ret", false);
        return getFacade().findByJpql(j, m);
    }

    public List<PatientReport> approvedPatientReportList(Investigation i) {
        String j = (("select r from PatientReport r " + " where r.patientInvestigation.investigation=:ins") + " and r.approved =:approved ") + " and r.retired =:ret";
        Map m = new HashMap();
        m.put("ins", i);
        m.put("ret", false);
        m.put("approved", true);
        return getFacade().findByJpql(j, m);
    }

    public int approvedPatientReportCount(PatientInvestigation pi) {
        int reportCount = 0;
        reportCount = approvedPatientReports(pi).size();
        return reportCount;
    }

    public void sendEmail() {
    }

    public void addTemplateToReport() {
        if (investigationItem == null) {
            JsfUtil.addErrorMessage("Error");
            return;
        }
        if (selectables == null) {
            JsfUtil.addErrorMessage("Error");
            return;
        }
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("Error");
            return;
        }
        if (currentPatientReport.getTemplateItem() == null) {
            JsfUtil.addErrorMessage("Error");
            return;
        }
        String finalText = investigationItem.getHtmltext();
        for (Selectable s : selectables) {

            String patternStart = "#{";
            String patternEnd = "}";
            String toBeReplaced;

            toBeReplaced = patternStart + s.getFullText() + patternEnd;

            finalText = finalText.replace(toBeReplaced, s.getSelectedValue());
        }

        currentPatientReport.getTemplateItem().setLobValue(finalText);
    }

    public void toAddNewTemplate() {
        if (investigationItem == null) {
            JsfUtil.addErrorMessage("Select a template first");
            return;
        }

        selectables = new ArrayList<>();

        String patternStart = "#{";
        String patternEnd = "}";
        String regexString = Pattern.quote(patternStart) + "(.*?)" + Pattern.quote(patternEnd);

        String text = investigationItem.getHtmltext();

        Pattern p = Pattern.compile(regexString);
        Matcher m = p.matcher(text);
        List<String> strBlocks = new ArrayList<>();

        while (m.find()) {
            String block = m.group(1);
            if (!block.trim().equals("")) {
                Selectable s = new Selectable();

                s.setFullText(block);

                if (block.contains("|")) {
                    String[] blockParts = block.split("\\|");
                    boolean hasOptions = false;
                    for (int i = 0; i < blockParts.length; i++) {
                        if (i == 0) {
                            s.setName(blockParts[i]);
                        } else {
                            s.getOptions().add(blockParts[i]);
                            hasOptions = true;
                        }
                    }

                    s.setInputText(false);
                    s.setSelectOneMenu(true);

                } else {
                    s.setName(block);
                    s.setInputText(true);
                    s.setSelectOneMenu(false);
                }
                selectables.add(s);
            }
        }
    }

    public List<PatientInvestigation> getCustomerPis() {
        return customerPis;
    }

    public void setCustomerPis(List<PatientInvestigation> customerPis) {
        this.customerPis = customerPis;
    }

    public String fillPatientReports() {
        String sql;
        Map m = new HashMap();
        m.put("phone", getSessionController().getPhoneNo());
        m.put("billno", getSessionController().getBillNo().toUpperCase());
        sql = (("select pr from PatientInvestigation pr where pr.retired=false and " + "(pr.billItem.bill.patient.person.phone)=:phone and ") + " ((pr.billItem.bill.insId)=:billno or (pr.billItem.bill.deptId)=:billno)  ") + "order by pr.id desc ";
        customerPis = getPiFacade().findByJpql(sql, m, 50);
        return "/reports_list";
    }

    public String patientReportSearch() {
        if (currentPatientReport == null || currentPatientReport.getPatientInvestigation() == null || currentPatientReport.getPatientInvestigation().getPatient() == null) {
            return "";
        }
        getTransferController().setPatient(currentPatientReport.getPatientInvestigation().getPatient());
        return "/lab/search_for_reporting_patient";
    }

    public String lastPatientReport(PatientInvestigation pi) {
        if (pi == null) {
            currentPatientReport = null;
            return "";
        }
        Investigation ix;
        ix = (Investigation) pi.getInvestigation().getReportedAs();
        currentReportInvestigation = ix;
        currentPtIx = pi;
        String sql;
        Map m = new HashMap();
        sql = "select r from PatientReport r where r.patientInvestigation=:pi and r.retired=false order by r.id desc";
        m.put("pi", pi);
        PatientReport r = getFacade().findFirstByJpql(sql, m);

        if (r == null) {
//            if (ix.getReportType()==InvestigationReportType.Microbiology ) {
            if (ix.getReportType() == InvestigationReportType.Microbiology) {
                r = createNewMicrobiologyReport(pi, ix);
            } else {
                r = createNewPatientReport(pi, ix);
            }
            getCommonReportItemController().setCategory(ix.getReportFormat());
        } else {
            getCommonReportItemController().setCategory(currentReportInvestigation.getReportFormat());
        }
        currentPatientReport = r;
        if (currentPatientReport != null && currentPatientReport.getApproveUser() != null) {
            getStaffController().setCurrent(currentPatientReport.getApproveUser().getStaff());
        } else {
            getStaffController().setCurrent(null);
        }
        return patientReportPageFor(currentPatientReport);
    }

    public List<PatientReportItemValue> getPatientReportItemValues() {
        String sql = "Select v from PatientReportItemValue v where v.patientReport=:r " + " order by v.investigationItem.cssTop";
        Map m = new HashMap();
        m.put("r", getCurrentPatientReport());
        patientReportItemValues = getPirivFacade().findByJpql(sql, m);
        return patientReportItemValues;
    }

    public StaffController getStaffController() {
        return staffController;
    }

    public void setStaffController(StaffController staffController) {
        this.staffController = staffController;
    }

    private double findPtReportItemVal(InvestigationItem ii) {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("No Report to calculate");
            return 0;
        }
        if (currentPatientReport.getPatientReportItemValues() == null) {
            JsfUtil.addErrorMessage("Report Items values is null");
            return 0;
        }
        if (currentPatientReport.getPatientReportItemValues().isEmpty()) {
            JsfUtil.addErrorMessage("Report Items values is empty");
            return 0;
        }

        for (PatientReportItemValue priv : currentPatientReport.getPatientReportItemValues()) {
            if (priv != null) {
                if (Objects.equals(priv.getInvestigationItem().getId(), ii.getId())) {
                    if (priv.getDoubleValue() == null) {
                        return 0.0;
                    }
                    return priv.getDoubleValue();
                }
            }
        }
        return 0.0;
    }

    private double findPtReportItemVal(String nameOfIxItem) {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("No Report to calculate");
            return 0;
        }
        if (currentPatientReport.getPatientReportItemValues() == null) {
            JsfUtil.addErrorMessage("Report Items values is null");
            return 0;
        }
        if (currentPatientReport.getPatientReportItemValues().isEmpty()) {
            JsfUtil.addErrorMessage("Report Items values is empty");
            return 0;
        }
        for (PatientReportItemValue priv : currentPatientReport.getPatientReportItemValues()) {
            if (priv != null) {
                if (Objects.equals(priv.getInvestigationItem().getName(), nameOfIxItem)) {
                    if (priv.getDoubleValue() == null) {
                        return 0.0;
                    }
                    return priv.getDoubleValue();
                }
            }
        }
        return 0.0;
    }

    // TODO(body: retention_calls_stubbed_member:formatDouble)
    public void calculate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculate — see lower::lir's module docs");
    }

    private String generateModifiedJavascriptFromBaseJavaScript(PatientReport pr, String baseJs) {
        String modifiedJs = "";
        if (pr == null) {
            return modifiedJs;
        }
        if (baseJs == null || baseJs.isEmpty()) {
            return modifiedJs;
        } else {
            modifiedJs = baseJs;
        }

        if (pr.getPatientInvestigation() == null) {
            return modifiedJs;
        }
        if (pr.getPatientInvestigation().getBillItem() == null) {
            return modifiedJs;
        }
        if (pr.getPatientInvestigation().getBillItem().getBill() == null) {
            return modifiedJs;
        }
        if (pr.getPatientInvestigation().getBillItem().getBill().getPatient() == null) {
            return modifiedJs;
        }

        String sex = pr.getPatientInvestigation().getBillItem().getBill().getPatient().getPerson().getSex() == Sex.Male ? "male" : "female";
        int ageInYears = pr.getPatientInvestigation().getBillItem().getBill().getPatient().getPerson().getAgeYearsComponent();

        Pattern pattern = Pattern.compile("\\{\\{[^}]+\\}\\}");
        Matcher matcher = pattern.matcher(modifiedJs);

        while (matcher.find()) {
            String placeholder = matcher.group();
            String placeholderWithoutBraces = placeholder.substring(2, placeholder.length() - 2); // Remove double braces for matching

            if ("sex".equalsIgnoreCase(placeholderWithoutBraces)) {
                modifiedJs = modifiedJs.replace(placeholder, sex);
            } else if ("age".equalsIgnoreCase(placeholderWithoutBraces)) {
                modifiedJs = modifiedJs.replace(placeholder, String.valueOf(ageInYears));
            } else {
                double reportItemValue = findPtReportItemVal(placeholderWithoutBraces);
                modifiedJs = modifiedJs.replace(placeholder, String.valueOf(reportItemValue));
            }
        }

        return modifiedJs;
    }

    private PatientReportItemValue findItemValue(PatientReport pr, InvestigationItem ii) {
        PatientReportItemValue iv = null;

        if (pr != null && ii != null) {
            for (PatientReportItemValue v : pr.getPatientReportItemValues()) {
                if (v.getInvestigationItem().equals(ii)) {
                    iv = v;
                } else {
                }
            }
        }
        return iv;
    }

    private String findFlagValue(PatientReportItemValue v) {
        Map m = new HashMap();
        String sql;
        m.put("s", v.getPatient().getPerson().getSex());
        m.put("f", v.getInvestigationItem());
//        m.put("a", v.getPatient().getAgeInDays());

        sql = "Select f from TestFlag f where f.retired=false and f.investigationItemOfFlagType=:f and f.sex=:s order by f.orderNo";
        List<TestFlag> fs = getTestFlagFacade().findByJpql(sql, m);
        
        for (TestFlag f : fs) {

            Long a = v.getPatient().getAgeInDays();

            if (f.getFromAge() <= a && f.getToAge() >= a) {

                PatientReportItemValue val = findItemValue(currentPatientReport, f.getInvestigationItemOfValueType());
                if (val == null) {
                    continue;
                }
                Double d = val.getDoubleValue();
                
                if (d == null || d == 0) {
                    try {
                        String strValue = val.getStrValue() == null ? "" : val.getStrValue().trim();
                        if (NumberUtils.isNumber(strValue)) {
                            d = Double.parseDouble(strValue);
                        } else if (!strValue.isEmpty()) {
                            if (f.getMaxPossibleValue() != null && f.getMaxPossibleValue().trim().equalsIgnoreCase(strValue)) {
                                return f.getHighMessage();
                            }
                            if (f.getMinPossibleValue() != null && f.getMinPossibleValue().trim().equalsIgnoreCase(strValue)) {
                                return f.getLowMessage();
                            }
                            // Non-numeric text that matches neither Min nor Max Possible Value: try later rules; no flag if none match
                            continue;
                        } else {
                            d = 0.0;
                        }

                    } catch (NumberFormatException e) {
                        d = 0.0;
                    }
                }

                if (f.getFromVal() > d) {
                    return f.getLowMessage();
                } else if (f.getToVal() < d) {
                    return f.getHighMessage();
                } else {
                    return f.getFlagMessage();
                }
            }
        }
        return "";
    }

    public IxCalFacade getIxCalFacade() {
        return ixCalFacade;
    }

    public void setIxCalFacade(IxCalFacade ixCalFacade) {
        this.ixCalFacade = ixCalFacade;
    }

    public Investigation getAlternativeInvestigation() {
        return alternativeInvestigation;
    }

    public void setAlternativeInvestigation(Investigation alternativeInvestigation) {
        PatientInvestigation pi = new PatientInvestigation();
        this.alternativeInvestigation = alternativeInvestigation;
    }

    // onCellEdit() not reproduced: its real signature needs org.primefaces.event.CellEditEvent — no equivalent in the target stack.

    public ItemForItemController getItemForItemController() {
        return itemForItemController;
    }

    public void setItemForItemController(ItemForItemController itemForItemController) {
        this.itemForItemController = itemForItemController;
    }

    public Investigation getCurrentReportInvestigation() {
        return currentReportInvestigation;
    }

    public void setCurrentReportInvestigation(Investigation currentReportInvestigation) {
        this.currentReportInvestigation = currentReportInvestigation;
    }

    public PatientReportItemValueFacade getPirivFacade() {
        return pirivFacade;
    }

    public void setPirivFacade(PatientReportItemValueFacade pirivFacade) {
        this.pirivFacade = pirivFacade;
    }

    public PatientInvestigationItemValueFacade getPiivFacade() {
        return piivFacade;
    }

    public void setPiivFacade(PatientInvestigationItemValueFacade piivFacade) {
        this.piivFacade = piivFacade;
    }

    public PatientInvestigationFacade getPiFacade() {
        return piFacade;
    }

    public void setPiFacade(PatientInvestigationFacade piFacade) {
        this.piFacade = piFacade;
    }

    public void savePatientReportItemValues() {
        if (currentPatientReport != null && currentPatientReport.getPatientReportItemValues() != null) {
            for (PatientReportItemValue v : currentPatientReport.getPatientReportItemValues()) {
                preserveMultipleSpacesInRichTextMemo(v);
                pirivFacade.edit(v);
            }
        }

        if (currentPatientReport.getPatientInvestigation().getInvestigation().isCalculatedRequerd()) {
            calculatedRequerd = true;
        } else {
            calculatedRequerd = false;
        }
    }

    private void preserveMultipleSpacesInRichTextMemo(PatientReportItemValue v) {
        if (v == null || v.getInvestigationItem() == null) {
            return;
        }
        if (v.getInvestigationItem().getIxItemValueType() != InvestigationItemValueType.Memo) {
            return;
        }
        String lob = v.getLobValue();
        if (lob == null || lob.indexOf('<') < 0) {
            return; // plain text (not from the Text Editor) - leave untouched
        }
        // Replace each space that immediately follows another space with a
        // non-breaking space, preserving the run length while still allowing
        // the line to wrap at the first (normal) space.
        String preserved = lob.replaceAll("(?<= ) ", "&nbsp;");
        if (!preserved.equals(lob)) {
            v.setLobValue(preserved);
        }
    }

    // TODO(body: retention_calls_stubbed_member:updateTemplate)
    public void savePatientReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePatientReport — see lower::lir's module docs");
    }

    public void removePatientReport() {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("No Patient Report");
            return;
        }
        if (comment == null || comment.trim() == null) {
            JsfUtil.addErrorMessage("Add Comment");
            return;
        }

        currentPatientReport.setRetireComments(comment);
        currentPatientReport.setRetired(Boolean.TRUE);
        currentPatientReport.setRetiredAt(Calendar.getInstance().getTime());
        currentPatientReport.setRetirer(getSessionController().getLoggedUser());

        if (currentPatientReport.getReportType() == ReportType.UPLOAD) {
            Upload currentReportUpload = patientReportUploadController.loadUploads(currentPatientReport);

            if (currentReportUpload != null) {
                currentReportUpload.setRetireComments(comment);
                currentReportUpload.setRetired(true);
                currentReportUpload.setRetiredAt(new Date());
                currentReportUpload.setRetirer(sessionController.getLoggedUser());
                uploadFacade.create(currentReportUpload);
            }
        }

        if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
            labTestHistoryController.addReportRemoveHistory(currentPatientReport.getPatientInvestigation(), currentPatientReport, comment);
        }

        getFacade().edit(currentPatientReport);
        JsfUtil.addSuccessMessage("Successfully Removed");
        patientInvestigationController.searchPatientReports();
    }

    // TODO(body: retained_name_unbound)
    public void updateTemplate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateTemplate — see lower::lir's module docs");
    }

    private String wrapMemoForHtmlTemplate(String memo) {
        if ((memo == null) || memo.isEmpty()) {
            return memo;
        }
        return ("<div class=\"htmlMemoValue\">" + memo) + "</div>";
    }

    public String getHtmlTemplateContent() {
        if (currentPatientReport == null) {
            return "";
        }
        Investigation investigation = (Investigation) currentPatientReport.getItem();
        if (investigation == null || investigation.getReportType() != InvestigationReportType.HtmlTemplate) {
            return "";
        }

        // Find the Html-type InvestigationItem (the template)
        InvestigationItem templateItem = null;
        for (InvestigationItem ii : investigation.getReportItems()) {
            if (ii != null && !ii.isRetired() && ii.getIxItemType() == InvestigationItemType.Html) {
                templateItem = ii;
                break;
            }
        }
        if (templateItem == null || templateItem.getHtmltext() == null || templateItem.getHtmltext().isEmpty()) {
            return "";
        }

        String htmlTemplate = templateItem.getHtmltext();
        List<String> placeholders = CommonFunctions.extractPlaceholders(htmlTemplate);
        if (placeholders.isEmpty()) {
            return htmlTemplate;
        }

        // Build a map of placeholder name -> current value from in-memory PRIVs
        Map<String, String> replacementMap = new HashMap<>();
        if (currentPatientReport.getPatientReportItemValues() == null) {
            return htmlTemplate;
        }
        for (PatientReportItemValue prv : currentPatientReport.getPatientReportItemValues()) {
            if (prv == null || prv.getInvestigationItem() == null) {
                continue;
            }
            String name = prv.getInvestigationItem().getName();
            if (!placeholders.contains(name)) {
                continue;
            }
            InvestigationItemValueType valueType = prv.getInvestigationItem().getIxItemValueType();
            if (valueType == null) {
                continue;
            }
            String value = null;
            switch (valueType) {
                case Varchar:
                    value = prv.getStrValue();
                    break;
                case Double:
                    Double dbl = prv.getDoubleValue();
                    if (dbl != null) {
                        String fmt = prv.getInvestigationItem().getFormatString();
                        if (fmt == null || fmt.isEmpty()) {
                            fmt = "%.2f";
                        }
                        String prefix = prv.getInvestigationItem().getFormatPrefix() != null ? prv.getInvestigationItem().getFormatPrefix() : "";
                        String suffix = prv.getInvestigationItem().getFormatSuffix() != null ? prv.getInvestigationItem().getFormatSuffix() : "";
                        value = prefix + String.format(fmt, dbl) + suffix;
                    }
                    break;
                case Memo:
                    value = wrapMemoForHtmlTemplate(prv.getLobValue());
                    break;
                default:
                    break;
            }
            if (value != null && !value.isEmpty()) {
                replacementMap.put(name, value);
            }
        }

        // Substitute placeholders with current values (empty string if no value entered)
        for (String ph : placeholders) {
            htmlTemplate = htmlTemplate.replace("{" + ph + "}", replacementMap.getOrDefault(ph, ""));
        }
        return htmlTemplate;
    }

    // TODO(body: retained_name_unbound)
    public String emailMessageBody(PatientReport r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for emailMessageBody — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public String cancelApprovalEmailMessageBody(PatientReport r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelApprovalEmailMessageBody — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBaseUrl)
    public String smsBody(PatientReport r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for smsBody — see lower::lir's module docs");
    }

    public String replaceReporSMSBody(String template, PatientReport patientReport, String url) {
        String output;
        String processedTemplate = template.replace("\\n", "\n");
        String location = "";
        if ("CC".equalsIgnoreCase(patientReport.getPatientInvestigation().getBillItem().getBill().getIpOpOrCc())) {
            location = patientReport.getPatientInvestigation().getBillItem().getBill().getCollectingCentre().getName();
        } else {
            location = patientReport.getPatientInvestigation().getBillItem().getBill().getDepartment().getPrintingName();
        }
        output = processedTemplate.replace("{patient_name}", patientReport.getPatientInvestigation().getBillItem().getBill().getPatient().getPerson().getNameWithTitle()).replace("{patient_report}", patientReport.getPatientInvestigation().getInvestigation().getName()).replace("{report_url}", url).replace("{collecting_location}", location);
        return output;
    }

    public String emailBody(PatientReport r) {
        String reportLink = (CommonFunctions.getBaseUrl() + "faces/requests/ix.xhtml?id=") + reportLinkToken(r);
        String template = configOptionApplicationController.getLongTextValueByKey("Email Body for Lab Report Email", "Dear {patient_name},\n\nYour report for {investigation_name} is now available.\n\nPlease use the following link to view your report:\n{report_link}\n\nThank you.");
        String patientName = r.getPatientInvestigation().getBillItem().getBill().getPatient().getPerson().getNameWithTitle();
        String investigationName = r.getPatientInvestigation().getInvestigation().getName();
        return template.replace("{patient_name}", patientName).replace("{investigation_name}", investigationName).replace("{report_link}", reportLink);
    }

    public String emailSubject(PatientReport r) {
        String template = configOptionApplicationController.getLongTextValueByKey("Email Subject for Lab Report Email", "Your report for {investigation_name} is ready");
        String investigationName = r.getPatientInvestigation().getInvestigation().getName();
        return template.replace("{investigation_name}", investigationName);
    }

    // TODO(body: retention_calls_stubbed_member:getBaseUrl)
    public String smsBody(PatientReport r, String old) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for smsBody — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBaseUrl)
    public String smsBody(PatientReport r, boolean old) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for smsBody — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBaseUrl)
    public String generateQrCodeLink(PatientReport r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateQrCodeLink — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBaseUrl)
    public String generateQrCodeDetails(PatientReport r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateQrCodeDetails — see lower::lir's module docs");
    }

    public BooleanMessage canApproveThePatientReport(PatientReport prForApproval) {
        //System.out.println("canApproveThePatientReport");
        BooleanMessage bm = new BooleanMessage();
        boolean flag = true;
        StringBuilder appMgs = new StringBuilder();
        if (prForApproval == null) {
            bm.setFlag(flag);
            bm.setMessage(appMgs.toString());
            return bm;
        }
        //System.out.println("stage = " + 1);
        for (PatientReportItemValue temIv : prForApproval.getPatientReportItemValues()) {
            InvestigationItem temii = temIv.getInvestigationItem();
            if (temii.getIxItemType() == InvestigationItemType.Value || temii.getIxItemType() == InvestigationItemType.Calculation) {
                if (temii.isCanNotApproveIfValueIsEmpty()) {
                    //System.out.println("stage = " + 3);
                    if (temii.getIxItemValueType() == InvestigationItemValueType.Varchar) {
                        if (temIv.getStrValue() == null || temIv.getStrValue().trim().isEmpty()) {
                            flag = false;
                            appMgs.append(temii.getEmptyValueWarning()).append("\n");
                        }
                    }
                    if (temii.getIxItemValueType() == InvestigationItemValueType.Double) {
                        if (temIv.getDoubleValue() == null) {
                            flag = false;
                            appMgs.append(temii.getEmptyValueWarning()).append("\n");
                        }
                    }
                    if (temii.getIxItemValueType() == InvestigationItemValueType.Memo) {
                        if (temIv.getLobValue() == null || temIv.getLobValue().trim().isEmpty()) {
                            flag = false;
                            appMgs.append(temii.getEmptyValueWarning()).append("\n");
                        }
                    }
                }
                if (temii.isCanNotApproveIfValueIsAboveAbsoluteHighValue() || temii.isCanNotApproveIfValueIsBelowAbsoluteLowValue()) {
                    //System.out.println("stage = " + 12);
                    Double tv = null;
                    if (temii.getIxItemValueType() == InvestigationItemValueType.Double) {
                        tv = temIv.getDoubleValue();
                    }
                    if (temii.getIxItemValueType() == InvestigationItemValueType.Varchar) {
                        tv = CommonFunctions.getDouble(temIv.getStrValue());
                    }
                    //System.out.println("tv = " + tv);
                    if (temii.isCanNotApproveIfValueIsAboveAbsoluteHighValue()) {
                        if (tv > temii.getAbsoluteHighValue()) {
                            flag = false;
                            appMgs.append(temii.getAboveAbsoluteWarning()).append("\n");
                        }
                    }
                    if (temii.isCanNotApproveIfValueIsBelowAbsoluteLowValue()) {
                        if (tv < temii.getAbsoluteLowValue()) {
                            flag = false;
                            appMgs.append(temii.getBelowAbsoluteWarning()).append("\n");
                        }
                    }

                }

            }
        }
        bm.setFlag(flag);
        bm.setMessage(appMgs.toString());
        return bm;
    }

    public void sendSms() {
        Sms e = new Sms();
        e.setPending(true);
        e.setCreatedAt(new Date());
        e.setCreater(sessionController.getLoggedUser());

        e.setCreatedAt(new Date());
        e.setCreater(sessionController.getLoggedUser());

        e.setReceipientNumber(smsNumber);
        e.setSendingMessage(smsMessage);
        e.setDepartment(getSessionController().getLoggedUser().getDepartment());
        e.setInstitution(getSessionController().getLoggedUser().getInstitution());
        e.setSentSuccessfully(false);
        getSmsFacade().create(e);
    }

    public boolean checkAlreadyGeneratedPatientReportsExists(PatientInvestigation patientInvestigation) {
        boolean allowNewReport = false;
        PatientReport pr = null;
        if (patientInvestigation.getBillItem().getItem().isMultipleReportsAllowed()) {
            allowNewReport = true;
        } else {
            Map params = new HashMap<>();
            String jpql = (("SELECT r " + "FROM PatientReport r ") + " WHERE r.retired=:ret") + " and r.patientInvestigation=:pi";
            params.put("pi", patientInvestigation);
            params.put("ret", false);
            pr = getFacade().findFirstByJpql(jpql, params);
            if (pr != null) {
                allowNewReport = false;
            } else {
                allowNewReport = true;
            }
        }
        return allowNewReport;
    }

    public boolean checkAlreadyApprovedPatientReportsExists(PatientInvestigation patientInvestigation) {
        boolean allowNewReport = false;
        PatientReport pr = null;
        if (patientInvestigation.getBillItem().getItem().isMultipleReportsAllowed()) {
            allowNewReport = true;
        } else {
            Map params = new HashMap<>();
            String jpql = ((("SELECT r " + "FROM PatientReport r ") + " WHERE r.retired=:ret ") + " and r.approved=:app ") + " and r.patientInvestigation=:pi";
            params.put("pi", patientInvestigation);
            params.put("ret", false);
            params.put("app", true);
            pr = getFacade().findFirstByJpql(jpql, params);
            if (pr != null) {
                allowNewReport = false;
            } else {
                allowNewReport = true;
            }
        }
        return allowNewReport;
    }

    // TODO(body: retention_calls_stubbed_member:savePatientReport)
    public void addPatientReportGroupForMicrobiology() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPatientReportGroupForMicrobiology — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:savePatientReport)
    public void removePatientReportGroupForMicrobiology(PatientReportGroup group) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removePatientReportGroupForMicrobiology — see lower::lir's module docs");
    }

    public void prepareRenamePatientReportGroupForMicrobiology(PatientReportGroup group) {
        organismToRename = group;
        organismNewName = group == null ? null : group.getGroupName();
    }

    // TODO(body: retention_legacy_framework_type)
    public void renamePatientReportGroupForMicrobiology() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for renamePatientReportGroupForMicrobiology — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:savePatientReport)
    public PatientReportGroup addPatientReportGroup() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPatientReportGroup — see lower::lir's module docs");
    }

    private boolean validateAndPrepareGroupAddition() {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("No patient report available");
            return false;
        }
        if ((groupName == null) || groupName.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Enter a Group Name");
            return false;
        }
        return true;
    }

    // TODO(body: retention_calls_stubbed_member:generateQrCodeDetails)
    public void approvePatientReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approvePatientReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateQrCodeDetails)
    public void approveEmrPatientReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveEmrPatientReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:smsBody)
    public void sendSmsForPatientReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendSmsForPatientReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:sendEmail)
    public void sendEmailForPatientReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendEmailForPatientReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:cancelApprovalEmailMessageBody)
    public void reverseApprovalOfPatientReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reverseApprovalOfPatientReport — see lower::lir's module docs");
    }

    public void printPatientReport() {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("Nothing to approve");
            return;
        }

        if (currentPtIx == null) {
            JsfUtil.addErrorMessage("Patient investigation not found");
            return;
        }

        if (!markReportAsPrinted(sessionController.getDepartment(), sessionController.getInstitution())) {
            return;
        }

        laboratoryManagementController.addReportPrintHistory(currentPatientReport.getId());
    }

    private boolean markReportAsPrinted(Department printingDepartment, Institution printingInstitution) {
        PatientReport freshReport = getFacade().findWithoutCache(currentPatientReport.getId());
        if (freshReport == null) {
            JsfUtil.addErrorMessage("Patient report not found");
            return false;
        }

        Date printingTime = new Date();

        PatientInvestigation freshPtIx = null;
        if (currentPtIx != null && currentPtIx.getId() != null) {
            freshPtIx = getPiFacade().findWithoutCache(currentPtIx.getId());
        }
        if (freshPtIx != null) {
            freshPtIx.setPrinted(true);
            freshPtIx.setPrintingAt(printingTime);
            freshPtIx.setPrintingUser(sessionController.getLoggedUser());
            freshPtIx.setPrintingDepartment(sessionController.getDepartment());
            getPiFacade().edit(freshPtIx);
            currentPtIx = freshPtIx;
        }

        freshReport.setPrinted(Boolean.TRUE);
        freshReport.setPrintingAt(printingTime);
        freshReport.setPrintingDepartment(printingDepartment);
        freshReport.setPrintingInstitution(printingInstitution);
        freshReport.setPrintingUser(sessionController.getLoggedUser());
        getFacade().edit(freshReport);
        currentPatientReport = freshReport;
        return true;
    }

    public void reportExport() {
        laboratoryManagementController.addReportExportHistory(currentPatientReport.getId());
    }

    public void printUnapprovedReport() {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("Nothing to print");
            return;
        }
        laboratoryManagementController.addUnapprovedReportPrintHistory(currentPatientReport.getId());
    }

    public void exportUnapprovedReport() {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("Nothing to export");
            return;
        }
        laboratoryManagementController.addUnapprovedReportExportHistory(currentPatientReport.getId());
    }

    public void printPatientLabReport() {
        if (currentPatientReport == null) {
            JsfUtil.addErrorMessage("Nothing to approve");
            return;
        }
        markReportAsPrinted(getSessionController().getLoggedUser().getDepartment(),
                getSessionController().getLoggedUser().getInstitution());
    }

    public void createPDF() {
    }

    public String getSelectText() {
        return selectText;
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    private PatientReportFacade getFacade() {
        return ejbFacade;
    }

    public PatientInvestigation getCurrentPtIx() {
        if (currentPtIx == null) {
            if (currentPatientReport != null) {
                currentPtIx = currentPatientReport.getPatientInvestigation();
            }
        }
        updateRecipientEmail();
        return currentPtIx;
    }

    private void updateRecipientEmail() {
        receipientEmail = null;
        if (currentPtIx == null) {
            return;
        }
        BillItem bi = currentPtIx.getBillItem();
        if (bi == null) {
            return;
        }
        Bill bill = bi.getBill();
        if (bill == null) {
            return;
        }
        Patient patient = bill.getPatient();
        if (patient == null) {
            return;
        }
        Person person = patient.getPerson();
        if (person != null) {
            receipientEmail = person.getEmail();
        }
    }

    public PatientReport createNewPatientReportForRequests(PatientInvestigation pi, Investigation ix) {
        PatientReport r = null;
        if (pi != null && ix != null) {
            r = new PatientReport();
            Patient pt = patientFacade.findWithoutCache(pi.getPatient().getId());

            r.setPatientName(pt.getPerson().getNameWithTitle());
            r.setPatientAge(pt.getAgeOnBilledDate(pi.getBillItem().getBill().getCreatedAt()));
            r.setPatientGender(pt.getPerson().getSex().getLabel());
            r.setCreatedAt(Calendar.getInstance(TimeZone.getTimeZone("IST")).getTime());
            r.setCreater(getSessionController().getLoggedUser());
            r.setItem(ix);
            r.setDataEntryDepartment(sessionController.getLoggedUser().getDepartment());
            r.setDataEntryInstitution(sessionController.getLoggedUser().getInstitution());
            getFacade().create(r);
            r.setPatientInvestigation(pi);
            getPrBean().addPatientReportItemValuesForReport(r);
//            getEjbFacade().edit(r);
//            setCurrentPatientReport(r);
            pi.getPatientReports().add(r);
            getPiFacade().edit(pi);
//            getCommonReportItemController().setCategory(ix.getReportFormat());
        } else {
            JsfUtil.addErrorMessage("No ptIx or Ix selected to add");
        }
        return r;
    }

    public PatientReport getUnapprovedPatientReport(PatientInvestigation pi) {
        String j = (("select r from PatientReport r " + " where r.patientInvestigation = :pi ") + " and (r.approved = :a or r.approved is null) ") + " order by r.id desc";
        Map m = new HashMap();
        m.put("pi", pi);
        m.put("a", false);
        PatientReport r = getFacade().findFirstByJpql(j, m);
        return r;
    }

    public PatientReport createNewPatientReport(PatientInvestigation pi, Investigation ix) {
        String sampleIDs = "";
        List<PatientSampleComponant> pscs = patientInvestigationController.getPatientSampleComponentsByInvestigation(pi);
        if (pscs != null) {
            for (PatientSampleComponant psc : pscs) {
                if (!psc.getPatientSample().getSampleRejected()) {
                    sampleIDs += psc.getPatientSample().getIdStr() + " ";
                }

            }
        }
        return createNewPatientReport(pi, ix, sampleIDs);
    }

    public boolean hasWarningFlagInPatientReport() {
        List<PatientReportItemValue> reportItems = getCurrentPatientReport().getPatientReportItemValues();

        if (reportItems == null || reportItems.isEmpty()) {
            return false;
        }

        return reportItems.stream().anyMatch(item -> item.getInvestigationItem() != null
                && item.getInvestigationItem().getIxItemType() == InvestigationItemType.WarningFlag);
    }

    public PatientReport createNewPatientReportForUpload(PatientInvestigation pi, Investigation ix) {
        String sampleIDs = "";
        List<PatientSampleComponant> pscs = patientInvestigationController.getPatientSampleComponentsByInvestigation(pi);
        if (pscs != null) {
            for (PatientSampleComponant psc : pscs) {
                sampleIDs += psc.getPatientSample().getIdStr() + " ";
            }
        }
        return createNewPatientReportForUpload(pi, ix, sampleIDs);
    }

    public PatientReport createNewPatientReport(PatientInvestigation pi, Investigation ix, String sampleIds) {
        PatientReport r = null;
        if (pi != null && pi.getId() != null && ix != null) {
            r = new PatientReport();
            Patient pt = patientFacade.findWithoutCache(pi.getPatient().getId());

            r.setPatientName(pt.getPerson().getNameWithTitle());
            r.setPatientAge(pt.getAgeOnBilledDate(pi.getBillItem().getBill().getCreatedAt()));
            r.setPatientGender(pt.getPerson().getSex().getLabel());
            r.setReportType(ReportType.GENARATE);
            r.setSampleIDs(sampleIds);
            r.setRequiresImmediateDoctorReview(false);
            r.setCreatedAt(new Date());
            r.setCreater(getSessionController().getLoggedUser());
            r.setItem(ix);
            r.setDataEntryDepartment(sessionController.getLoggedUser().getDepartment());
            r.setDataEntryInstitution(sessionController.getLoggedUser().getInstitution());
            if (r.getTransInvestigation() != null) {
                if (r.getTransInvestigation().getReportFormat() != null) {
                    r.setReportFormat(r.getTransInvestigation().getReportFormat());
                } else {
                    ReportFormat nrf = reportFormatController.getValidReportFormat();
                    r.setReportFormat(nrf);
                }
            }

            r.setPatientInvestigation(pi);
            getFacade().create(r);
            getPrBean().addPatientReportItemValuesForReport(r);
            getFacade().edit(r);
            setCurrentPatientReport(r);
            pi.getPatientReports().add(r);
            pi.setStatus(PatientInvestigationStatus.SAMPLE_INTERFACED);
            pi.setPerformed(true);
            pi.setPerformDepartment(sessionController.getDepartment());
            pi.setPerformInstitution(sessionController.getInstitution());
            pi.setPerformedAt(new Date());
            pi.setPerformedUser(sessionController.getLoggedUser());

            pi.setPrinted(false);
            pi.setPrintingAt(null);
            pi.setPrintingDepartment(null);
            pi.setPrintingInstitution(null);
            pi.setPrintingUser(null);

            piFacade.edit(pi);
            getCommonReportItemController().setCategory(ix.getReportFormat());
        } else {
            JsfUtil.addErrorMessage("No ptIx or Ix selected to add");
        }
        return r;
    }

    public PatientReport createNewPatientReportForUpload(PatientInvestigation pi, Investigation ix, String sampleIds) {
        PatientReport r = null;
        if (pi != null && pi.getId() != null && ix != null) {
            r = new PatientReport();
            Patient pt = patientFacade.findWithoutCache(pi.getPatient().getId());

            r.setPatientName(pt.getPerson().getNameWithTitle());
            r.setPatientAge(pt.getAgeOnBilledDate(pi.getBillItem().getBill().getCreatedAt()));
            r.setPatientGender(pt.getPerson().getSex().getLabel());
            r.setSampleIDs(sampleIds);
            r.setReportType(ReportType.UPLOAD);
            r.setCreatedAt(Calendar.getInstance(TimeZone.getTimeZone("IST")).getTime());
            r.setCreater(getSessionController().getLoggedUser());
            r.setItem(ix);
            r.setDataEntryDepartment(sessionController.getLoggedUser().getDepartment());
            r.setDataEntryInstitution(sessionController.getLoggedUser().getInstitution());
            if (r.getTransInvestigation() != null) {
                if (r.getTransInvestigation().getReportFormat() != null) {
                    r.setReportFormat(r.getTransInvestigation().getReportFormat());
                } else {
                    ReportFormat nrf = reportFormatController.getValidReportFormat();
                    r.setReportFormat(nrf);
                }
            }
            getFacade().create(r);
            r.setPatientInvestigation(pi);
            getFacade().edit(r);
            setCurrentPatientReport(r);
            pi.getPatientReports().add(r);
            pi.setStatus(PatientInvestigationStatus.SAMPLE_INTERFACED);
            pi.setPerformed(true);
            pi.setPerformDepartment(sessionController.getDepartment());
            pi.setPerformInstitution(sessionController.getInstitution());
            pi.setPerformedAt(new Date());
            pi.setPerformedUser(sessionController.getLoggedUser());

            pi.setPrinted(false);
            pi.setPrintingAt(null);
            pi.setPrintingDepartment(null);
            pi.setPrintingInstitution(null);
            pi.setPrintingUser(null);

            piFacade.edit(pi);
            getCommonReportItemController().setCategory(ix.getReportFormat());
        } else {
            JsfUtil.addErrorMessage("No ptIx or Ix selected to add");
        }
        return r;
    }

    public PatientReport createNewPatientTemplateReport(PatientInvestigation pi, Investigation ix) {
        //System.err.println("creating a new patient report");
        PatientReport r = null;
        if (pi != null && pi.getId() != null && ix != null) {
            r = new PatientReport();
            Patient pt = patientFacade.findWithoutCache(pi.getPatient().getId());

            r.setPatientName(pt.getPerson().getNameWithTitle());
            r.setPatientAge(pt.getAgeOnBilledDate(pi.getBillItem().getBill().getCreatedAt()));
            r.setPatientGender(pt.getPerson().getSex().getLabel());
            r.setCreatedAt(Calendar.getInstance(TimeZone.getTimeZone("IST")).getTime());
            r.setCreater(getSessionController().getLoggedUser());
            r.setItem(ix);
            r.setDataEntryDepartment(sessionController.getLoggedUser().getDepartment());
            r.setDataEntryInstitution(sessionController.getLoggedUser().getInstitution());
            if (r.getTransInvestigation() != null) {
                if (r.getTransInvestigation().getReportFormat() != null) {
                    r.setReportFormat(r.getTransInvestigation().getReportFormat());
                } else {
                    ReportFormat nrf = reportFormatController.getValidReportFormat();
                    r.setReportFormat(nrf);
                }
            }
            getFacade().create(r);
            r.setPatientInvestigation(pi);
            getPrBean().addPatientReportItemValuesForTemplateReport(r);
//            getEjbFacade().edit(r);
            setCurrentPatientReport(r);
            pi.getPatientReports().add(r);
            getCommonReportItemController().setCategory(ix.getReportFormat());
        } else {
            JsfUtil.addErrorMessage("No ptIx or Ix selected to add");
        }
        return r;
    }

    public PatientReport createNewMicrobiologyReport(PatientInvestigation pi, Investigation ix) {
        PatientReport r = null;
        if (pi != null && pi.getId() != null && ix != null) {
            r = new PatientReport();
            Patient pt = patientFacade.findWithoutCache(pi.getPatient().getId());

            r.setPatientName(pt.getPerson().getNameWithTitle());
            r.setPatientAge(pt.getAgeOnBilledDate(pi.getBillItem().getBill().getCreatedAt()));
            r.setPatientGender(pt.getPerson().getSex().getLabel());
            r.setCreatedAt(Calendar.getInstance(TimeZone.getTimeZone("IST")).getTime());
            r.setReportType(ReportType.GENARATE);
            r.setCreater(getSessionController().getLoggedUser());
            r.setItem(ix);
            if (r.getTransInvestigation() != null) {
                r.setReportFormat(r.getTransInvestigation().getReportFormat());
            } else {
                ReportFormat nrf = reportFormatController.getValidReportFormat();
                r.setReportFormat(nrf);
            }
            getFacade().create(r);
            r.setPatientInvestigation(pi);
            // Only create the non-antibiotic values (memos, etc.) on navigation.
            // The antibiotic sensitivity list is added manually per group via "Add Group".
            getPrBean().addMicrobiologyNonAntibioticReportItemValuesForReport(r);

            setCurrentPatientReport(r);
            pi.getPatientReports().add(r);

            // Prefill the group name field so the user can add the first antibiotic group.
            String gName = configOptionApplicationController.getLongTextValueByKey("First Antibiotic List Group Name in Microbiology Report", "Antibiotic Sensitivity Test");
            setGroupName(gName);
            getCommonReportItemController().setCategory(ix.getReportFormat());
        } else {
            JsfUtil.addErrorMessage("No ptIx or Ix selected to add");
        }
        return r;
    }

    public void setCurrentPtIx(PatientInvestigation currentPtIx) {
        this.currentPtIx = currentPtIx;
        updateRecipientEmail();
    }

    public PatientReportBean getPrBean() {
        return prBean;
    }

    public void setPrBean(PatientReportBean prBean) {
        this.prBean = prBean;
    }

    public ReportFormatController getReportFormatController() {
        return reportFormatController;
    }

    public void setReportFormatController(ReportFormatController reportFormatController) {
        this.reportFormatController = reportFormatController;
    }

    public CommonReportItemController getCommonReportItemController() {
        return commonReportItemController;
    }

    public void setCommonReportItemController(CommonReportItemController commonReportItemController) {
        this.commonReportItemController = commonReportItemController;
    }

    public PatientReport getCurrentPatientReport() {
        return currentPatientReport;
    }

    public boolean isMultiPageEnabled() {
        return configOptionApplicationController.getBooleanValueByKey(ReportPageSettings.CONFIG_KEY_ENABLED, false);
    }

    public int getCurrentReportPageCount() {
        if (currentPatientReport == null || currentPatientReport.getItem() == null) {
            return 1;
        }
        int pages = 1;
        for (InvestigationItem ii : currentPatientReport.getItem().getReportItems()) {
            // hidden page-settings items do not make a page: only real content does
            if (ii != null && !ii.isRetired() && !ReportPageSettings.isSettingsItem(ii)) {
                pages = Math.max(pages, ReportPageSettings.pageOf(ii));
            }
        }
        return pages;
    }

    public boolean isCurrentReportMultiPage() {
        // Only General (absolute-positioned) reports can have more than one page
        if (currentPatientReport == null
                || !(currentPatientReport.getItem() instanceof Investigation)
                || ((Investigation) currentPatientReport.getItem()).getReportType() != InvestigationReportType.General) {
            return false;
        }
        return isMultiPageEnabled() && getCurrentReportPageCount() > 1;
    }

    public List<PatientReportItemValue> getPageOneItemValues() {
        return getItemValuesForPage(1);
    }

    public List<PatientReportItemValue> getItemValuesForPage(int page) {
        if (currentPatientReport == null) {
            return new ArrayList<>();
        }
        List<PatientReportItemValue> all = currentPatientReport.getPatientReportItemValues();
        if (!isCurrentReportMultiPage()) {
            return page == 1 ? all : new ArrayList<>();
        }
        List<PatientReportItemValue> onPage = new ArrayList<>();
        for (PatientReportItemValue v : all) {
            if (v.getInvestigationItem() == null || ReportPageSettings.pageOf(v.getInvestigationItem()) == page) {
                onPage.add(v);
            }
        }
        return onPage;
    }

    public List<InvestigationItem> getPageOneReportItems() {
        return getReportItemsForPage(1);
    }

    public List<InvestigationItem> getReportItemsForPage(int page) {
        if (currentPatientReport == null || currentPatientReport.getItem() == null) {
            return new ArrayList<>();
        }
        List<InvestigationItem> all = currentPatientReport.getItem().getReportItems();
        if (!isCurrentReportMultiPage()) {
            return page == 1 ? all : new ArrayList<>();
        }
        List<InvestigationItem> onPage = new ArrayList<>();
        for (InvestigationItem ii : all) {
            if (ReportPageSettings.pageOf(ii) == page && !ReportPageSettings.isSettingsItem(ii)) {
                onPage.add(ii);
            }
        }
        return onPage;
    }

    public List<Integer> getExtraPageNumbers() {
        List<Integer> extra = new ArrayList<>();
        if (isCurrentReportMultiPage()) {
            int pages = getCurrentReportPageCount();
            for (int p = 2; p <= pages; p++) {
                extra.add(p);
            }
        }
        return extra;
    }

    public InvestigationItem getPageSettingsItem(int page) {
        if (currentPatientReport == null || currentPatientReport.getItem() == null) {
            return null;
        }
        for (InvestigationItem ii : currentPatientReport.getItem().getReportItems()) {
            if (!ii.isRetired() && ReportPageSettings.isSettingsItem(ii) && ReportPageSettings.pageOf(ii) == page) {
                return ii;
            }
        }
        return null;
    }

    public ReportPageSettings getPageSettings(int page) {
        InvestigationItem ii = getPageSettingsItem(page);
        return ii == null ? new ReportPageSettings() : ReportPageSettings.fromJson(ii.getHtmltext());
    }

    public String getPageNumberText(int page) {
        if (!isCurrentReportMultiPage()) {
            return "";
        }
        ReportPageSettings s = getPageSettings(page);
        return s.isPageNumber() ? s.formatPageNumber(page, getCurrentReportPageCount()) : "";
    }

    public String getPageNumberStyle(int page) {
        InvestigationItem ii = getPageSettingsItem(page);
        if ((ii != null) && ((ii.getRiLeft() != 0) || (ii.getRiTop() != 0))) {
            return ii.getCssStyle() + "; position:absolute; z-index:1000;";
        }
        return "position:absolute; bottom:8mm; left:0; width:100%; text-align:center; font-size:9pt; z-index:1000;";
    }

    public PatientReport getLastPatientReport(Investigation ix) {
        String j;
        PatientReport pr;
        Map m = new HashMap();
        if (ix.getReportedAs() == null) {
            m.put("ix", ix);
        } else {
            Investigation ixr = (Investigation) (ix.getReportedAs());
            m.put("ix", ixr);
        }
        j = ("select pr from PatientReport pr" + " where pr.item=:ix ") + " order by pr.id desc";
        pr = getFacade().findFirstByJpql(j, m);
        return pr;
    }

    public String navigateToCreatedPatientReport(PatientInvestigation pi) {
        String link;
        if (pi == null) {
            JsfUtil.addErrorMessage("No Patient Investigation");
            return null;
        }
        if (pi.getInvestigation().isAlternativeReportAllowed()) {
            link = patientInvestigationController.navigateToAlternativeReportSelector(pi);
        } else {
            link = navigateToNewlyCreatedPatientReport(pi);
        }
        if (pi.getInvestigation().isCalculatedRequerd()) {
            calculatedRequerd = true;
        } else {
            calculatedRequerd = false;
        }
        return link;
    }

    public String navigateToCreatedPatientReport(Long patientInvestigationId) {
        if (patientInvestigationId == null) {
            JsfUtil.addErrorMessage("Error in PatientInvestigation ID");
            return "";
        }
        PatientInvestigation pi = piFacade.findWithoutCache(patientInvestigationId);
        if (pi == null) {
            JsfUtil.addErrorMessage("Error in Patient Investigation");
            return "";
        }
        Patient pt = patientFacade.findWithoutCache(pi.getBillItem().getBill().getPatient().getId());
        if (pt == null) {
            JsfUtil.addErrorMessage("Patient is Invalid");
            return "";
        }
        if (pt.getPerson().getDob() == null) {
            JsfUtil.addErrorMessage("Patient Age is Invalid or Missing");
            return "";
        }
        if (pt.getPerson().getSex() == null) {
            JsfUtil.addErrorMessage("Patient Gender is Invalid or Missing");
            return "";
        }
        laboratoryManagementController.setReportHandoverStaff(null);
        return navigateToCreatedPatientReport(pi);
    }

    public String navigateToUploadNewPatientReport(PatientInvestigation pi) {
        if (pi == null) {
            JsfUtil.addErrorMessage("No Patient Investigation");
            return null;
        }
        Investigation ix = null;
        if (pi.getInvestigation() == null) {
            JsfUtil.addErrorMessage("No Investigation for Patient Report");
            return null;
        } else {
            ix = (Investigation) pi.getInvestigation();
        }
        if (ix.getReportedAs() != null) {
            ix = (Investigation) pi.getInvestigation().getReportedAs();
        }
        if (!checkAlreadyGeneratedPatientReportsExists(pi)) {
            JsfUtil.addErrorMessage("Already Created Report for this Investigation");
            return null;
        }

        currentReportInvestigation = ix;
        currentPtIx = pi;
        PatientReport newlyCreatedReport = null;

        newlyCreatedReport = createNewPatientReportForUpload(pi, ix);

        if (newlyCreatedReport == null) {
            JsfUtil.addErrorMessage("Error");
            return null;
        }
        currentPatientReport = newlyCreatedReport;

        getCommonReportItemController().setCategory(ix.getReportFormat());

        patientReportUploadController.setReportUpload(null);
        patientReportUploadController.setPatientInvestigation(pi);

        return "/lab/upload_patient_report?faces-redirect=true";
    }

    public String patientReportPageFor(PatientReport patientReport) {
        if (((patientReport != null) && (patientReport.getTransInvestigation() != null)) && (patientReport.getTransInvestigation().getReportType() == InvestigationReportType.Microbiology)) {
            return "/lab/microbiology_patient_report";
        }
        return "/lab/patient_report";
    }

    public String navigateToNewlyCreatedPatientReport(PatientInvestigation pi) {
        if (pi == null) {
            JsfUtil.addErrorMessage("No Patient Report");
            return null;
        }

        if (!checkAlreadyGeneratedPatientReportsExists(pi)) {
            JsfUtil.addErrorMessage("Another Report of this Investigation has been Approved");
            return null;
        }

        Investigation ix = null;
        if (pi.getInvestigation() == null) {
            JsfUtil.addErrorMessage("No Investigation for Patient Report");
            return null;
        } else {
            ix = (Investigation) pi.getInvestigation();
        }
        if (ix.getReportedAs() != null) {
            ix = (Investigation) pi.getInvestigation().getReportedAs();
        }

        currentReportInvestigation = ix;
        currentPtIx = pi;
        PatientReport newlyCreatedReport = null;
        if (ix.getReportType() == InvestigationReportType.Microbiology) {
            newlyCreatedReport = createNewMicrobiologyReport(pi, ix);
        } else {
            newlyCreatedReport = createNewPatientReport(pi, ix);
        }

        if (newlyCreatedReport == null) {
            JsfUtil.addErrorMessage("Error");
            return null;
        }

        if (configOptionApplicationController.getBooleanValueByKey("Lab Test History Enabled", false)) {
            labTestHistoryController.addCreateReportHistory(currentPtIx, currentPatientReport);
        }

        currentPatientReport = newlyCreatedReport;
        getCommonReportItemController().setCategory(ix.getReportFormat());

        fillReportFormats(currentPatientReport);

        return patientReportPageFor(currentPatientReport) + "?faces-redirect=true";
    }

    public List<ReportFormat> fillReportFormats(PatientReport patientReport) {
        avalilableReportFormats = new ArrayList<>();
        if (!patientReport.getApproved()) {
            if (configOptionApplicationController.getBooleanValueByKey("Obtaining the report format related to the logged-in department's site.", false)) {
                avalilableReportFormats = reportFormatController.fillReportFormatsForLoggedDepartmentSite(patientReport);

                if (!avalilableReportFormats.isEmpty()) {
                    if (avalilableReportFormats.size() >= 1) {
                        patientReport.setReportFormat(avalilableReportFormats.get(0));
                    }
                } else {
                    ReportFormat currentPatientReportFormat = (ReportFormat) patientReport.getPatientInvestigation().getInvestigation().getReportFormat();
                    avalilableReportFormats.add(currentPatientReportFormat);
                    patientReport.setReportFormat(currentPatientReportFormat);
                }
            } else {
                avalilableReportFormats = reportFormatController.getParentFormat();
            }
        } else {
            avalilableReportFormats.add((ReportFormat) patientReport.getReportFormat());
        }

        return avalilableReportFormats;
    }

    public void createNewReport(PatientInvestigation pi) {
        if (pi == null) {
            JsfUtil.addErrorMessage("No Patient Report");
            return;
        }
        Investigation ix = null;
        if (pi.getInvestigation() == null) {
            JsfUtil.addErrorMessage("No Investigation for Patient Report");
            return;
        } else {
            ix = (Investigation) pi.getInvestigation();
        }
        if (ix.getReportedAs() != null) {
            ix = (Investigation) pi.getInvestigation().getReportedAs();
        }

        currentReportInvestigation = ix;
        currentPtIx = pi;
        if (ix.getReportType() == InvestigationReportType.Microbiology) {
            createNewMicrobiologyReport(pi, ix);
        } else if (ix.getReportType() == InvestigationReportType.HtmlTemplate) {
            createNewPatientTemplateReport(pi, ix);
        } else {
            createNewPatientReport(pi, ix);
        }
        getCommonReportItemController().setCategory(ix.getReportFormat());
    }

    public String enterNewReportFormat(PatientInvestigation pi, Investigation ix) {
        currentReportInvestigation = ix;
        currentPtIx = pi;

        createNewPatientReport(pi, ix);
        getCommonReportItemController().setCategory(ix.getReportFormat());
        return patientReportPageFor(currentPatientReport);
    }

    public String enterNewAlternativeReportFormat(PatientInvestigation pi) {
        currentPtIx = pi;
        String sampleId = null;

        if (currentPatientSampleComponant != null
                && currentPatientSampleComponant.getPatientSample() != null) {
            sampleId = currentPatientSampleComponant.getPatientSample().getIdStr();
        }

        createNewPatientReport(pi, currentReportInvestigation, sampleId);
        if (currentReportInvestigation != null) {
            getCommonReportItemController().setCategory(currentReportInvestigation.getReportFormat());
        }

        return patientReportPageFor(currentPatientReport) + "?faces-redirect=true";
    }

    public List<PatientReport> getCustomerReports() {
        return customerReports;
    }

    public void setCustomerReports(List<PatientReport> customerReports) {
        this.customerReports = customerReports;
    }

    public void setCurrentPatientReport(PatientReport currentPatientReport) {
        this.currentPatientReport = currentPatientReport;
        if (currentPatientReport != null) {
            getCommonReportItemController().setCategory(currentPatientReport.getItem().getReportFormat());
            currentPtIx = currentPatientReport.getPatientInvestigation();
        }
    }

    public TestFlagFacade getTestFlagFacade() {
        return testFlagFacade;
    }

    public void setTestFlagFacade(TestFlagFacade testFlagFacade) {
        this.testFlagFacade = testFlagFacade;
    }

    public TransferController getTransferController() {
        return transferController;
    }

    public void setTransferController(TransferController transferController) {
        this.transferController = transferController;
    }

    public InvestigationItem getInvestigationItem() {
        return investigationItem;
    }

    public void setInvestigationItem(InvestigationItem investigationItem) {
        this.investigationItem = investigationItem;
    }

    public List<Selectable> getSelectables() {
        return selectables;
    }

    public String getReceipientEmail() {
        if (receipientEmail == null) {
            updateRecipientEmail();
        }
        return receipientEmail;
    }

    public void setReceipientEmail(String receipientEmail) {
        this.receipientEmail = receipientEmail;
    }

    public void setSelectables(List<Selectable> selectables) {
        this.selectables = selectables;
    }

    public InvestigationItemController getInvestigationItemController() {
        return investigationItemController;
    }

    public ApplicationController getApplicationController() {
        return applicationController;
    }

    public SecurityController getSecurityController() {
        return securityController;
    }

    public EmailFacade getEmailFacade() {
        return emailFacade;
    }

    public EmailManagerEjb getEmailManagerEjb() {
        return emailManagerEjb;
    }

    public String getEncryptedExpiary() {
        return encryptedExpiary;
    }

    public void setEncryptedExpiary(String encryptedExpiary) {
        this.encryptedExpiary = encryptedExpiary;
    }

    public List<PatientReport> getRecentReportsOrderedByDoctor() {
        return recentReportsOrderedByDoctor;
    }

    public void setRecentReportsOrderedByDoctor(List<PatientReport> recentReportsOrderedByDoctor) {
        this.recentReportsOrderedByDoctor = recentReportsOrderedByDoctor;
    }

    public String getSmsNumber() {
        return smsNumber;
    }

    public void setSmsNumber(String smsNumber) {
        this.smsNumber = smsNumber;
    }

    public String getSmsMessage() {
        return smsMessage;
    }

    public void setSmsMessage(String smsMessage) {
        this.smsMessage = smsMessage;
    }

    public boolean isShowBackground() {
        return showBackground;
    }

    public void setShowBackground(boolean showBackground) {
        this.showBackground = showBackground;
    }

    public ClinicalFindingValue getClinicalFindingValue() {
        return clinicalFindingValue;
    }

    public void setClinicalFindingValue(ClinicalFindingValue clinicalFindingValue) {
        this.clinicalFindingValue = clinicalFindingValue;
    }

    public String getComment() {
        if (comment == null) {
            comment = "";
        }
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public PatientSample getCurrentPatientSample() {
        return currentPatientSample;
    }

    public void setCurrentPatientSample(PatientSample currentPatientSample) {
        this.currentPatientSample = currentPatientSample;
    }

    public PatientSampleComponant getCurrentPatientSampleComponant() {
        return currentPatientSampleComponant;
    }

    public void setCurrentPatientSampleComponant(PatientSampleComponant currentPatientSampleComponant) {
        this.currentPatientSampleComponant = currentPatientSampleComponant;
    }

    public List<ReportFormat> getAvalilableReportFormats() {
        return avalilableReportFormats;
    }

    public void setAvalilableReportFormats(List<ReportFormat> avalilableReportFormats) {
        this.avalilableReportFormats = avalilableReportFormats;
    }

    public ConfigOptionApplicationController getConfigOptionApplicationController() {
        return configOptionApplicationController;
    }

    public void setConfigOptionApplicationController(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public PatientReportGroup getOrganismToRename() {
        return organismToRename;
    }

    public void setOrganismToRename(PatientReportGroup organismToRename) {
        this.organismToRename = organismToRename;
    }

    public String getOrganismNewName() {
        return organismNewName;
    }

    public void setOrganismNewName(String organismNewName) {
        this.organismNewName = organismNewName;
    }

    public boolean isCalculatedRequerd() {
        return calculatedRequerd;
    }

    public void setCalculatedRequerd(boolean calculatedRequerd) {
        this.calculatedRequerd = calculatedRequerd;
    }

    public String getEncryptedPatientReportId() {
        return encryptedPatientReportId;
    }

    public void setEncryptedPatientReportId(String encryptedPatientReportId) {
        this.encryptedPatientReportId = encryptedPatientReportId;
    }

    public SmsManagerEjb getSmsManager() {
        return smsManager;
    }

    public void setSmsManager(SmsManagerEjb smsManager) {
        this.smsManager = smsManager;
    }

    public SmsFacade getSmsFacade() {
        return smsFacade;
    }

    public void setSmsFacade(SmsFacade smsFacade) {
        this.smsFacade = smsFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PatientReportControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
