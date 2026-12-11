package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.adapters.out.legacy.bean.clinical.DocumentTemplateController; import com.divudi.adapters.out.legacy.bean.clinical.FavouriteController;

import com.divudi.bean.common.BillController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.MedicationAdministrationStatus;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.domain.core.data.clinical.ClinicalFindingValueType;
import com.divudi.domain.core.data.clinical.DocumentTemplateType;
import com.divudi.domain.core.data.clinical.PrescriptionTemplateType;
import com.divudi.domain.core.data.inward.PatientEncounterType;
import com.divudi.domain.core.data.lab.InvestigationResultForGraph;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.EncounterCreditCompany;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.clinical.ClinicalEntity;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.clinical.DocumentTemplate;
import com.divudi.core.entity.clinical.ItemUsage;
import com.divudi.core.entity.clinical.MedicationAdministrationRecord;
import com.divudi.core.entity.clinical.Prescription;
import com.divudi.core.entity.clinical.PrescriptionTemplate;
import com.divudi.core.entity.inward.EncounterComponent;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationItem;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReportItemValue;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.MeasurementUnit;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.ClinicalEntityFacade;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import com.divudi.adapters.out.legacy.core.facade.EncounterComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.EncounterCreditCompanyFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemUsageFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.PrescriptionFacade;
import com.divudi.adapters.out.legacy.core.util.CardHtmlSanitizer;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PrescriptionService;
import com.divudi.adapters.out.legacy.service.AnthropicApiService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.apache.poi.xwpf.usermodel.XWPFRun;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.bean.inward.ClinicalField;

// TODO(field: ui_component_library_type_not_emitted: wardMedicineTimelineModel: TimelineModel<WardMedicineTimelineEntry, String>)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InpatientClinicalDataController implements Serializable {

    public InpatientClinicalDataController() {
    }

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    @Autowired
    @Lazy
    private PatientEncounterFacade ejbFacade;

    @Autowired
    @Lazy
    ClinicalEntityFacade clinicalFindingItemFacade;

    @Autowired
    @Lazy
    private ClinicalFindingValueFacade clinicalFindingValueFacade;

    @Autowired
    @Lazy
    PersonFacade personFacade;

    @Autowired
    @Lazy
    PatientFacade patientFacade;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    EncounterComponentFacade encounterComponentFacade;

    @Autowired
    @Lazy
    PatientInvestigationFacade piFacade;

    @Autowired
    @Lazy
    private ItemUsageFacade itemUsageFacade;

    @Autowired
    @Lazy
    private PrescriptionFacade prescriptionFacade;

    @Autowired
    @Lazy
    private AnthropicApiService anthropicApiService;

    @Autowired
    @Lazy
    private PrescriptionService prescriptionService;

    @Autowired
    @Lazy
    private EncounterCreditCompanyFacade encounterCreditCompanyFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.EmailFacade emailFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.ejb.EmailManagerEjb emailManagerEjb;

    @Inject
    SessionController sessionController;

    @Inject
    PharmacySaleController pharmacySaleController;

    @Inject
    BillController billController;

    @Inject
    DocumentTemplateController documentTemplateController;

    @Inject
    SearchController searchController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyRequestForBhtController pharmacyRequestForBhtController;

    @Inject
    com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleBhtController pharmacySaleBhtController;

    @Inject
    com.divudi.bean.common.NotificationController notificationController;

    @Inject
    private MedicationAdministrationController medicationAdministrationController;

    @Inject
    private WebUserController webUserController;

    List<String> completeStrings = null;

    private String diagnosisCardText;

    private static final long serialVersionUID = 1L;

    private List<PatientEncounter> selectedItems;

    private PatientEncounter current;

    private List<PatientEncounter> items = null;

    List<PatientEncounter> encounters;

    private PatientEncounter parentAdmission;

    private List<PatientEncounter> clinicalAssessments;

    private boolean viewOnly;

    private PatientEncounter clinicalDischargeRecord;

    @Inject
    private FavouriteController favouriteController;

    private Patient patient;

    private List<DocumentTemplate> userDocumentTemplates;

    private List<DocumentTemplate> diagnosisCardTemplates;

    private List<DocumentTemplate> letterTemplates;

    private DocumentTemplate selectedDocumentTemplate;

    private boolean editingDiagnosisCard;

    private String emailRecipient;

    private List<EncounterCreditCompany> encounterCreditCompanies;

    private Long selectedEncounterCreditCompanyId;

    private ClinicalFindingValue patientAllergy;

    private ClinicalFindingValue patientMedicine;

    private ClinicalFindingValue patientImage;

    private ClinicalFindingValue patientDiagnosis;

    private ClinicalFindingValue patientDiagnosticImage;

    private ClinicalFindingValue removingClinicalFindingValue;

    private List<ClinicalFindingValue> patientClinicalFindingValues;

    private List<ClinicalFindingValue> patientAllergies;

    private List<ClinicalFindingValue> patientMedicines;

    private List<ClinicalFindingValue> patientImages;

    private List<ClinicalFindingValue> patientDiagnoses;

    private List<ClinicalFindingValue> patientDiagnosticImages;

    private ClinicalFindingValue encounterMedicine;

    private ClinicalFindingValue dischargeMedicine;

    private ClinicalFindingValue encounterDiagnosticImage;

    private ClinicalFindingValue encounterDiagnosis;

    private ClinicalFindingValue encounterImage;

    private ClinicalFindingValue encounterInvestigation;

    private ClinicalFindingValue encounterProcedure;

    private ClinicalFindingValue encounterMedicalFitnessCertificate;

    private ClinicalFindingValue encounterMedicalCertificate;

    private ClinicalFindingValue encounterReferral;

    private ClinicalFindingValue encounterPrescreption;

    private List<ClinicalFindingValue> encounterMedicines;

    private List<ClinicalFindingValue> dischargeMedicines;

    private List<ClinicalFindingValue> encounterDiagnosticImages;

    private List<ClinicalFindingValue> encounterDiagnoses;

    private List<ClinicalFindingValue> encounterImages;

    private List<ClinicalFindingValue> encounterInvestigations;

    private List<ClinicalFindingValue> encounterProcedures;

    private List<ClinicalFindingValue> encounterDocuments;

    private List<ClinicalFindingValue> encounterPrescreptions;

    private List<ClinicalFindingValue> encounterFindingValues;

    private ClinicalFindingValue admissionWardMedicine;

    private List<ClinicalFindingValue> admissionWardMedicines;

    private List<ClinicalFindingValue> activeWardMedicines;

    private List<ClinicalFindingValue> pastWardMedicines;

    private ClinicalFindingValue selectedWardMedicineToOmit;

    private String omissionReason;

    private ClinicalFindingValue[] selectedWardMedicinesToRequest;

    private ClinicalFindingValue[] selectedDischargeMedicinesToIssue;

    private ClinicalFindingValue selectedWardMedicineToChange;

    private Double newDose;

    private MeasurementUnit newDoseUnit;

    private MeasurementUnit newFrequencyUnit;

    private ClinicalFindingValue selectedTimelineMedicine;

    private MedicationAdministrationRecord selectedTimelineAdministration;

    private boolean hasWardMedicineTimelineEvents;

    private List<ItemUsage> currentEncounterMedicines;

    private List<ItemUsage> currentEncounterDiagnosis;

    private List<Bill> patientBills;

    private List<Bill> opdBills;

    private List<Bill> opdVisits;

    private List<Bill> pharmacyBills;

    private List<Bill> channelBills;

    private List<PatientInvestigation> investigations;

    private String selectText = "";

    private Item diagnosis;

    private String diagnosisComments;

    private Investigation investigation;

    private ClinicalFindingValue removingCfv;

    private PatientEncounter encounterToDisplay;

    private PatientEncounter startedEncounter;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Department department;

    private Doctor doctor;

    private String chartNameSeries;

    private String chartDataSeries1;

    private String chartDataSeries2;

    private String chartName;

    private String values1Name;

    private String values2Name;

    private String chartString;

    private InvestigationItem graphInvestigationItem;

    private int inpatientClinicalDataTabIndex;

    private Upload selectedDiagnosisCardTemplate;

    private Upload selectedDiagnosisCard;

    private static final String SAMPLE_DIAGNOSIS_CARD_TEMPLATE = "<table style=\"width:100%; border:1px solid #333; border-collapse:collapse; font-family:Arial,sans-serif; font-size:12px;\">\n"
            + "<tr><td colspan=\"4\" style=\"text-align:center; padding:10px; border-bottom:2px solid #333;\">\n"
            + "<div style=\"font-size:16px; font-weight:bold;\">HOSPITAL NAME</div>\n"
            + "<div style=\"font-size:14px; font-weight:bold; text-decoration:underline; margin-top:6px;\">DIAGNOSIS &amp; TREATMENT CARD</div>\n"
            + "</td></tr>\n"
            + "<tr><td style=\"padding:4px 8px; font-weight:bold;\">Name:</td><td colspan=\"3\">{name}</td></tr>\n"
            + "<tr><td style=\"padding:4px 8px; font-weight:bold;\">Age:</td><td>{age}</td><td style=\"font-weight:bold;\">Sex:</td><td>{sex}</td></tr>\n"
            + "<tr><td style=\"padding:4px 8px; font-weight:bold;\">BHT:</td><td>{bht}</td><td style=\"font-weight:bold;\">DOA:</td><td>{doa}</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"border-top:2px solid #333;\"></td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"padding:6px 8px;\"><b>VITAL SIGNS</b><br/>BP, PR, RR, SpO2, Height, Weight, BMI</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"padding:6px 8px;\"><b>DIAGNOSIS</b><br/>{dx}</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"padding:6px 8px;\"><b>PAST MEDICAL HISTORY</b><br/>{past-dx}</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"padding:6px 8px;\"><b>ALLERGIES</b><br/>{allergies}</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"padding:6px 8px;\"><b>INVESTIGATIONS</b><br/>{ix}</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"padding:6px 8px;\"><b>PROCEDURES</b><br/>{procedures}</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"padding:6px 8px;\"><b>TREATMENT (Rx)</b><br/>{rx}</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"padding:6px 8px;\"><b>DISCHARGE TREATMENT (DRx)</b><br/>{drx}</td></tr>\n"
            + "<tr><td colspan=\"4\" style=\"border-top:2px solid #333; padding:8px;\">Date: {visit-date}</td></tr>\n"
            + "</table>";
    // TODO(methods_dropped_legacy_signature: downloadSampleWordFile, getImage, onTimelineSelect, getWardMedicineTimelineModel, uploadPhoto, oncaptureVisitPhoto, getUploadedFile, setUploadedFile, downloadAsPdf)

    @Deprecated
    public void calculateBmi() {
        if (current == null) {
            return;
        }
        if (current.getHeight() == null) {
            return;
        }
        if (current.getWeight() == null) {
            return;
        }
        Double htInMeters = current.getHeight() / 100;
        Double wtInKgs = current.getWeight();
        Double bmi = wtInKgs / Math.pow(htInMeters, 2);
        current.setBmi(bmi);
    }

    public void createDiagnosisCard() {
        if ((selectedDiagnosisCardTemplate == null) || (selectedDiagnosisCardTemplate.getComments() == null)) {
            return;
        }
        Map<String, String> replacements = createReplacementsMap(current);
        selectedDiagnosisCard = findAndReplaceText(selectedDiagnosisCardTemplate, replacements);
        diagnosisCardText = selectedDiagnosisCard.getComments();
    }

    // downloadSampleWordFile() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:formatDate)
    public Map<String, String> createReplacementsMap(PatientEncounter encounter) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReplacementsMap — see lower::lir's module docs");
    }

    public Upload createSimpleWordDocument(Upload upload) throws IOException {
        if (upload == null) {
            throw new IllegalArgumentException("Upload object cannot be null.");
        }

        // Create a new document
        XWPFDocument document = new XWPFDocument();

        // Create a new paragraph
        XWPFParagraph paragraph = document.createParagraph();
        XWPFRun run = paragraph.createRun();
        run.setText("This is a sample Word document with some dummy text.");

        // Write the document to a ByteArrayOutputStream
        try ( ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            document.write(outputStream);
            upload.setBaImage(outputStream.toByteArray());
        }

        // Optionally set the filename, if your Upload object supports this
        upload.setFileName("sample.docx");

        return upload;
    }

    public Upload findAndReplaceText(Upload upload, Map<String, String> replacements) {
        if (upload == null || upload.getComments() == null || upload.getComments().trim().isEmpty()) {
            return null;
        }

        String updatedComments = upload.getComments();
        for (Map.Entry<String, String> replacement : replacements.entrySet()) {
            updatedComments = updatedComments.replace(replacement.getKey(), replacement.getValue());
        }
        upload.setComments(updatedComments);

        return upload;
    }

    // TODO(body: retention_calls_stubbed_member:escapeHtmlText)
    public String generateDocumentFromTemplate(DocumentTemplate t, PatientEncounter e) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDocumentFromTemplate — see lower::lir's module docs");
    }

    private double fetchCreditCompanyCommitment(PatientEncounter e, Institution company) {
        if (((e == null) || (company == null)) || (e.getFinalBill() == null)) {
            return 0;
        }
        String jpql = ((("select sum(b.netTotal) from Bill b " + " where b.retired = false and b.cancelled = false ") + " and b.billTypeAtomic = :bta ") + " and b.referenceBill = :fb ") + " and b.creditCompany = :cc";
        Map<String, Object> m = new HashMap<>();
        m.put("bta", BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);
        m.put("fb", e.getFinalBill());
        m.put("cc", company);
        return billFacade.findDoubleByJpql(jpql, m);
    }

    // getImage() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public void updateEncounterImages() {
    }

    public void listInstitutionEncounters() {
        String jpql = (((("select e " + " from PatientEncounter e ") + " where e.retired=:ret ") + " and e.institution=:ins ") + " and e.encounterDate between :fd and :td ") + "order by e.id";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("ins", sessionController.getInstitution());
        m.put("fd", fromDate);
        m.put("td", toDate);
        items = getFacade().findByJpql(jpql, m);
    }

    public List<String> completeClinicalComments(String qry) {
        if (current == null || current.getComments() == null) {
            completeRx(qry);
            return completeStrings;
        }
        String c = current.getComments();
        int intHx = c.lastIndexOf(getSessionController().getUserPreference().getAbbreviationForHistory());
        int intEx = c.lastIndexOf(getSessionController().getUserPreference().getAbbreviationForExamination());
        int intIx = c.lastIndexOf(getSessionController().getUserPreference().getAbbreviationForInvestigations());
        int intRx = c.lastIndexOf(getSessionController().getUserPreference().getAbbreviationForTreatments());
        int intMx = c.lastIndexOf(getSessionController().getUserPreference().getAbbreviationForManagement());

        //   ////// // System.out.println("intHx = " + intHx);
        //   ////// // System.out.println("intEx = " + intEx);
        //   ////// // System.out.println("intIx = " + intIx);
        //   ////// // System.out.println("intRx = " + intRx);
        //   ////// // System.out.println("intMx = " + intMx);
        ClinicalField lastField = ClinicalField.History;
        int lastValue = intHx;

        if (intEx > lastValue) {
            lastField = ClinicalField.Examination;
            lastValue = intEx;
        }

        if (intIx > lastValue) {
            lastField = ClinicalField.Investigations;
            lastValue = intIx;
        }

        if (intRx > lastValue) {
            lastField = ClinicalField.Treatments;
            lastValue = intRx;
        }

        if (intMx > lastValue) {
            lastField = ClinicalField.Management;
            lastValue = intMx;
        }

        switch (lastField) {
            case History:
                completeHx(qry);
                break;
            case Examination:
                completeEx(qry);
                break;
            case Investigations:
                completeIx(qry);
                break;
            case Treatments:
                completeRx(qry);
                break;
            default:
                completeStrings = completeItem(qry);
        }

        return completeStrings;
    }

    public List<String> completeItem(String qry) {
        if (qry == null) {
            qry = "";
        }
        String sql;
        sql = ("select c.name from Item c where c.retired=false and " + "(c.name) like :q ") + "order by c.name";
        Map tmpMap = new HashMap();
        tmpMap.put("q", qry.toUpperCase() + "%");
        return getFacade().findString(sql, tmpMap);
    }

    public String createInvestigationChart() {
        String s = "";
        int i = 0;
        SimpleDateFormat format = new SimpleDateFormat("yy-MM-dd");
        String val = "";

        List<PatientReportItemValue> privs = fillPatientReportItemValue(current.getPatient(), graphInvestigationItem);
        List<InvestigationResultForGraph> grs = new ArrayList<>();

        for (PatientReportItemValue v : privs) {
            boolean dateFound = false;
            Double dblVal = null;
            try {
                if (v.getDoubleValue() != null) {
                    dblVal = v.getDoubleValue();
                } else if (v.getStrValue() != null) {
                    dblVal = Double.parseDouble(v.getStrValue());
                }
                if (dblVal != null) {

                    i++;

                    dateFound = true;

                    s += "'" + format.format(v.getPatientReport().getPatientInvestigation().getSampledAt()) + "'";
                    if (i != getEncounters().size()) {
                        s += ", ";
                    }

                    val += dblVal + "";
                    if (i != getEncounters().size()) {
                        val += ", ";
                    }
                }

            } catch (Exception e) {

            }
            for (InvestigationResultForGraph g : grs) {
                if (g.getDates().equals(v.getPatientReport().getApproveAt())) {

                }
            }

        }

        setChartNameSeries(s);
        setChartDataSeries1(val);
        setValues1Name(graphInvestigationItem.getName());
        setChartName(graphInvestigationItem.getName() + " Chart");
        setChartString(getSingleLineChartString());
        return "/emr/chart";
    }

    public List<PatientReportItemValue> fillPatientReportItemValue(Patient patient, InvestigationItem ii) {
        Map m = new HashMap();
        m.put("p", patient);
        m.put("it", ii);
        String sql;
        sql = (((("Select v " + " from PatientReportItemValue v ") + " where ") + " v.patientReport.patientInvestigation.patient=:p ") + " and v.investigationItem=:it ") + " order by v.patientReport.patientInvestigation.id";
        return getPiFacade().findByJpql(sql, m);
    }

    public void completeHx(String qry) {
        //   ////// // System.out.println("complete hx");
        if (qry == null) {
            qry = "";
        }
        String sql;
        sql = "select c.name from Item c where c.retired=false and "
                + "type(c)= :cls and "
                + "c.symanticType=:st and "
                + "(c.name) like :q "
                + "order by c.name";
        Map tmpMap = new HashMap();
        tmpMap.put("cls", ClinicalEntity.class);
        tmpMap.put("st", SymanticType.Symptom);
        tmpMap.put("q", qry.toUpperCase() + "%");
        completeStrings = getFacade().findString(sql, tmpMap, TemporalType.TIMESTAMP);
    }

    public void completeEx(String qry) {
        //   ////// // System.out.println("complete ex");
        if (qry == null) {
            qry = "";
        }
        String sql;
        sql = "select c.name from Item c where c.retired=false and "
                + "type(c)= :cls and "
                + "c.symanticType=:st and "
                + "(c.name) like :q "
                + "order by c.name";
        Map tmpMap = new HashMap();
        tmpMap.put("cls", ClinicalEntity.class);
        tmpMap.put("st", SymanticType.Sign);
        tmpMap.put("q", qry.toUpperCase() + "%");
        completeStrings = getFacade().findString(sql, tmpMap, TemporalType.TIMESTAMP);
    }

    public void completeIx(String qry) {
        if (qry == null) {
            qry = "";
        }
        String sql;
        sql = ("select c.name from Investigation c where c.retired=false and " + "(c.name) like :q ") + "order by c.name";
        Map tmpMap = new HashMap();
        tmpMap.put("q", qry.toUpperCase() + "%");
        completeStrings = getFacade().findString(sql, tmpMap, TemporalType.TIMESTAMP);
    }

    public void completeRx(String qry) {
        //   ////// // System.out.println("complete rx");
        //   ////// // System.out.println("qry = " + qry);
        if (qry == null) {
            qry = "";
        }
        String sql;
        sql = "select c.name from Item c where c.retired=false and "
                + "(type(c)= :amp or type(c)= :vmp or "
                + "type(c)= :vtm or "
                + "(type(c)= :ce and c.symanticType=:st)) "
                + "and (c.name) like :q "
                + "order by c.name";
        //////// // System.out.println(sql);
        Map tmpMap = new HashMap();
        tmpMap.put("amp", Amp.class);
        tmpMap.put("vmp", Vmp.class);
        tmpMap.put("vtm", Vmp.class);
        tmpMap.put("ce", ClinicalEntity.class);
        tmpMap.put("st", SymanticType.Pharmacologic_Substance);
        tmpMap.put("q", qry.toUpperCase() + "%");
        completeStrings = getFacade().findString(sql, tmpMap);
    }

    public String navigateToListInstitutionEncounters() {
        items = null;
        return "/emr/reports/visits";
    }

    // TODO(body: retention_calls_stubbed_member:generateDocumentFromTemplate)
    public void generateAndAddDocumentFromTemplate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateAndAddDocumentFromTemplate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private static String escapeHtmlText(String s) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for escapeHtmlText — see lower::lir's module docs");
    }

    private static String sanitizeCardHtml(String html) {
        return html == null ? "" : CardHtmlSanitizer.sanitize(html);
    }

    public boolean isAiConfigured() {
        String apiKey = configOptionApplicationController.getShortTextValueByKey("AI Chat - Claude API Key", "");
        return apiKey != null && !apiKey.trim().isEmpty();
    }

    // TODO(body: retention_calls_stubbed_member:generateDocumentFromTemplate)
    public void createDiagnosisCardManually() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDiagnosisCardManually — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:buildClinicalDataSummary)
    public void generateDiagnosisCardWithAi() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDiagnosisCardWithAi — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:buildLetterDataSummary)
    public void generateLetterWithAi() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateLetterWithAi — see lower::lir's module docs");
    }

    private String buildLetterSystemPrompt() {
        return (((((((((((("You are a medical correspondence formatter for a hospital information system. " + "Your task is to generate a professional formal letter in HTML format based on the patient and admission data provided.\n\n") + "RULES:\n") + "1. Output ONLY the HTML markup. No markdown fencing, no explanations, no preamble.\n") + "2. Use inline CSS styles on every element. The output must be self-contained and suitable for printing.\n") + "3. Format as a formal letter: sender block (hospital/institution), date, recipient block (credit company or patient), salutation, body paragraphs, closing.\n") + "4. OMIT any field that has no meaningful data.\n") + "5. NEVER fabricate, infer, or add clinical or financial data that is not provided. Only use the data given.\n") + "6. The letter should fit on an A4 page when printed.\n") + "7. The INSTITUTION name must appear prominently in the header.\n") + "8. If credit company information is provided, address the letter to the credit company.\n") + "9. Include BHT number, admission date, patient name and diagnosis in the letter body.\n") + "10. The letter date must be today's date as provided in the data.\n") + "11. If a final bill value is provided, include it when referring to the outstanding/total amount.\n";
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private String buildLetterDataSummary(PatientEncounter e) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildLetterDataSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private String buildClinicalDataSummary(PatientEncounter e) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildClinicalDataSummary — see lower::lir's module docs");
    }

    private String buildDiagnosisCardSystemPrompt() {
        return (((((((((((((("You are a clinical document formatter for a hospital information system. " + "Your task is to generate a professional Diagnosis & Treatment Card in HTML format based on the clinical data provided.\n\n") + "RULES:\n") + "1. Output ONLY the HTML table markup. No markdown fencing, no explanations, no preamble.\n") + "2. Use inline CSS styles on every element. The output must be self-contained and suitable for printing.\n") + "3. Use a single <table> layout similar to the sample template below, but adapt sections as appropriate for the case.\n") + "4. OMIT any section that has no meaningful data (do not show empty sections).\n") + "5. NEVER fabricate, infer, or add clinical data that is not provided. Only use the data given.\n") + "6. Use professional medical formatting: proper headings, clean borders, readable font sizes.\n") + "7. The card should fit on an A4 page when printed.\n") + "8. The INSTITUTION name (if provided) must appear prominently in the header in bold.\n") + "9. Procedure/surgery names must always be rendered in <b>bold</b>.\n") + "10. Surgeon and Anaesthetist names (if provided) must appear clearly labelled under the surgery section.\n") + "11. DOD must be taken from the clinical discharge record date; if it shows '(still admitted)' render it in a distinct colour (e.g. orange).\n\n") + "SAMPLE TEMPLATE STRUCTURE (adapt loosely, do not copy verbatim):\n") + SAMPLE_DIAGNOSIS_CARD_TEMPLATE;
    }

    public String listAllEncounters() {
        Date startTime = new Date();
        String jpql;
        Map m = new HashMap();
        jpql = "select pe from PatientEncounter pe where pe.retired=false and pe.createdAt between :fd and :td ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        if (institution != null) {
            jpql = jpql + " and pe.department.institution=:ins ";
            m.put("ins", institution);
        } else {
            if (department != null) {
                jpql = jpql + " and pe.department=:dep ";
                m.put("dep", department);
            }
        }
        if (doctor != null) {
            jpql = jpql + " and pe.opdDoctor=:doc ";
            m.put("doc", doctor);
        }
        items = getFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP);
        return "/clinical/clinical_reports_all_opd_visits?faces-redirect=true";
    }

    public void listPeriodEncounters() {
        String jpql;
        Map m = new HashMap();
        jpql = "select pe from PatientEncounter pe where pe.retired=false and pe.createdAt between :fd and :td ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        if (institution != null) {
            jpql = jpql + " and pe.department.institution=:ins ";
            m.put("ins", institution);
        } else {
            if (department != null) {
                jpql = jpql + " and pe.department=:dep ";
                m.put("dep", department);
            }
        }
        if (doctor != null) {
            jpql = jpql + " and pe.opdDoctor=:doc ";
            m.put("doc", doctor);
        }
        items = getFacade().findByJpql(jpql, m);
    }

    public void addEncounterProcedure() {
        if (current == null) {
            JsfUtil.addErrorMessage("Please select a visit");
            return;
        }
        if (encounterProcedure == null) {
            JsfUtil.addErrorMessage("Please select a procedure");
            return;
        }
        if (encounterProcedure.getItemValue() == null) {
            JsfUtil.addErrorMessage("Please select a procedure");
            return;
        }
        saveNewClinicalAssessmentBeforeAddingFindings();
        if (encounterProcedure.getId() == null) {
            clinicalFindingValueFacade.create(encounterProcedure);
        } else {
            clinicalFindingValueFacade.edit(encounterProcedure);
        }

        current.getClinicalFindingValues().add(encounterProcedure);
        getFacade().edit(current);

        getEncounterFindingValues().add(encounterProcedure);
        setEncounterProcedures(fillEncounterProcedures(current));

        encounterProcedure = null;

        JsfUtil.addSuccessMessage("Procedure added");
    }

    public void saveEncounterReferral() {
        if (encounterReferral == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        encounterReferral.setLobValue(sanitizeCardHtml(encounterReferral.getLobValue()));
        if (encounterReferral.getId() == null) {
            clinicalFindingValueFacade.create(encounterReferral);
            JsfUtil.addSuccessMessage("Saved");
        } else {
            clinicalFindingValueFacade.edit(encounterReferral);
            JsfUtil.addSuccessMessage("Saved");
        }
    }

    public void removeEncounterReferral() {
        if (encounterReferral == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        encounterReferral.setRetired(true);
        if (encounterReferral.getLobValue() != null) {
            encounterReferral.setLobValue(sanitizeCardHtml(encounterReferral.getLobValue()));
        }
        encounterDocuments.remove(encounterReferral);
        if (encounterReferral.getId() == null) {
            clinicalFindingValueFacade.create(encounterReferral);
            JsfUtil.addSuccessMessage("Removed");
        } else {
            clinicalFindingValueFacade.edit(encounterReferral);
            JsfUtil.addSuccessMessage("Removed");
        }
    }

    public void addEncounterInvestigation() {
        if (current == null) {
            JsfUtil.addErrorMessage("Please select a visit");
            return;
        }
        if (encounterInvestigation == null) {
            JsfUtil.addErrorMessage("Please select a procedure");
            return;
        }
        if (encounterInvestigation.getItemValue() == null) {
            JsfUtil.addErrorMessage("Please select an investigation");
            return;
        }
        if (encounterInvestigation.getId() == null) {
            clinicalFindingValueFacade.create(encounterInvestigation);
        } else {
            clinicalFindingValueFacade.edit(encounterInvestigation);
        }
        current.getClinicalFindingValues().add(encounterInvestigation);
        getFacade().edit(current);

        getEncounterFindingValues().add(encounterInvestigation);
        setEncounterInvestigations(fillEncounterInvestigations(current));

        encounterInvestigation = null;

        JsfUtil.addSuccessMessage("Investigation added");
    }

    public void addDx() {
        if (diagnosis == null) {
            JsfUtil.addErrorMessage("Please select a diagnosis");
            return;
        }
        if (current == null) {
            JsfUtil.addErrorMessage("Please select a visit");
            return;
        }
        saveNewClinicalAssessmentBeforeAddingFindings();
        ClinicalFindingValue dx = new ClinicalFindingValue();
        dx.setItemValue(diagnosis);
//        dx.setClinicalEntity(diagnosis);
        dx.setClinicalFindingValueType(ClinicalFindingValueType.VisitDiagnosis);
        dx.setEncounter(current);
        dx.setPerson(current.getPatient().getPerson());
        dx.setStringValue(diagnosis.getName());
        dx.setLobValue(diagnosisComments);
        clinicalFindingValueFacade.create(dx);
        encounterFindingValues.add(dx);
        diagnosis = null;
        diagnosisComments = "";
        encounterDiagnoses = fillEncounterDiagnoses(current);
        JsfUtil.addSuccessMessage("Diagnosis added");
    }

    public void addDxAndRx() {
        if (diagnosis == null) {
            JsfUtil.addErrorMessage("Please select a diagnosis");
            return;
        }
        if (current == null) {
            JsfUtil.addErrorMessage("Please select a visit");
            return;
        }
        ClinicalFindingValue dx = new ClinicalFindingValue();
        dx.setItemValue(diagnosis);
//        dx.setClinicalEntity(diagnosis);
        dx.setEncounter(current);
        dx.setPerson(current.getPatient().getPerson());
        dx.setStringValue(diagnosis.getName());
        dx.setLobValue(diagnosisComments);
        current.getClinicalFindingValues().add(dx);
        getFacade().edit(current);

        List<PrescriptionTemplate> dxitems;

        if (getCurrent().getWeight() != null && getCurrent().getWeight() > 0.1) {
            dxitems = favouriteController.listFavouriteItems(diagnosis, PrescriptionTemplateType.FavouriteDiagnosis, current.getWeight());
        } else if (getCurrent().getPatient() != null && getCurrent().getPatient().getAgeInDays() != null) {
            Long ageInDays = getCurrent().getPatient().getAgeInDays();
            dxitems = favouriteController.listFavouriteItems(diagnosis, PrescriptionTemplateType.FavouriteDiagnosis, null, ageInDays);
        } else {
            return;
        }
        if (dxitems == null) {
            return;
        }
        if (dxitems.isEmpty()) {
            return;
        }
        for (PrescriptionTemplate iu : dxitems) {
            if (iu.getItem() == null) {
                continue;
            }

            List<PrescriptionTemplate> availableFavouriteMedicines = null;
            PrescriptionTemplate addingMedicine;

            if (getCurrent().getWeight() != null && getCurrent().getWeight() > 0.1) {
                availableFavouriteMedicines = favouriteController.listFavouriteItems(iu.getItem(), PrescriptionTemplateType.FavouriteMedicine, current.getWeight());
            } else if (getCurrent().getPatient() != null && getCurrent().getPatient().getAgeInDays() != null) {
                Long ageInDays = getCurrent().getPatient().getAgeInDays();
//                availableFavouriteMedicines = favouriteController.listFavouriteItems(iu.getItem(), PrescriptionTemplate.FavouriteMedicine, null, ageInDays);
            }

            if (availableFavouriteMedicines == null) {
                continue;
            }

            if (availableFavouriteMedicines.isEmpty()) {
                continue;
            }

            if (availableFavouriteMedicines.size() > 1) {
                //TODO: Need to select the best out of the available
                addingMedicine = availableFavouriteMedicines.get(0);
            } else {
                addingMedicine = availableFavouriteMedicines.get(0);

            }
            Prescription p = new Prescription();
            p.setItem(addingMedicine.getItem());
            p.setCategory(addingMedicine.getCategory());
            p.setDepartment(sessionController.getDepartment());
            p.setInstitution(sessionController.getInstitution());
            p.setDose(addingMedicine.getDose());
            p.setDoseUnit(addingMedicine.getDoseUnit());
            p.setDuration(addingMedicine.getDuration());
            p.setDurationUnit(addingMedicine.getDurationUnit());
            p.setEncounter(getCurrent());
            p.setFrequencyUnit(addingMedicine.getFrequencyUnit());
            p.setIssue(addingMedicine.getIssue());
            p.setIssueUnit(addingMedicine.getIssueUnit());
            //to do
            p.setOrderNo((double) getCurrent().getClinicalFindingValues().size() + 1);
            p.setPatient(getCurrent().getPatient());
            p.setWebUser(sessionController.getLoggedUser());

            p.setCreatedAt(new Date());
            p.setCreater(sessionController.getLoggedUser());
            try {

            } catch (Exception e) {

            }

            encounterMedicine.setPrescription(p);
            encounterMedicine.setClinicalFindingValueType(ClinicalFindingValueType.VisitMedicine);
            clinicalFindingValueFacade.create(encounterMedicine);
            //TO Do

        }

        save(getCurrent());

        getEncounterFindingValues().add(dx);
        fillEncounterDiagnoses(current);

        diagnosis = null;
        diagnosisComments = "";
        JsfUtil.addSuccessMessage("Diagnosis and Medicines added");
//        setCurrent(getFacade().find(current.getId()));
    }

    public void save(PatientEncounter encounter) {
        if (encounter.getId() != null) {
            getFacade().edit(encounter);
        } else {
            getFacade().create(encounter);
        }
    }

    public void addRxWithoutDx() {
    }

    public List<PatientEncounter> getEncounters() {
        return encounters;
    }

    public List<PatientEncounter> fillCurrentPatientEncounters(PatientEncounter pe) {
        Map m = new HashMap();
        m.put("p", pe.getPatient());
        m.put("pe", pe);
        String sql;
        sql = "Select e from PatientEncounter e where e.patient=:p and e!=:pe order by e.id desc";
        return getFacade().findByJpql(sql, m);
    }

    public List<ClinicalFindingValue> fillPatientAllergies(Patient patient) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>(ClinicalFindingValueType.patientAllergyTypes());
        return fillCurrentPatientClinicalFindingValues(patient, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillPatientDiagnoses(Patient patient) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.PatientDiagnosis);
        return fillCurrentPatientClinicalFindingValues(patient, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillPatientMedicines(Patient patient) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.PatientMedicine);
        return fillCurrentPatientClinicalFindingValues(patient, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillEncounterMedicines(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitMedicine);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillDischargeMedicines(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitDischargeMedicine);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillPatientImages(Patient patient) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.PatientImage);
        return fillCurrentPatientClinicalFindingValues(patient, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillPatientDiadnosticImages(Patient patient) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.PatientDiagnosticImage);
        return fillCurrentPatientClinicalFindingValues(patient, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillCurrentPatientClinicalFindingValues(Patient patient) {
        return fillCurrentPatientClinicalFindingValues(patient, null);
    }

    public List<ClinicalFindingValue> fillCurrentPatientClinicalFindingValues(Patient patient, List<ClinicalFindingValueType> clinicalFindingValueTypes) {
        Map m = new HashMap();
        m.put("p", patient);
        m.put("ret", false);
        String jpql;
        ClinicalFindingValue e = new ClinicalFindingValue();
        e.getPatient();
        jpql = (("Select e " + " from ClinicalFindingValue e ") + " where e.patient=:p ") + " and e.retired=:ret ";
        if (clinicalFindingValueTypes != null) {
            m.put("ts", clinicalFindingValueTypes);
            jpql += " and e.clinicalFindingValueType in :ts ";
        }
        jpql += " order by e.orderNo";
        return clinicalFindingValueFacade.findByJpql(jpql, m);
    }

    public List<ClinicalFindingValue> fillCurrentEncounterFindingValues(PatientEncounter encounter, List<ClinicalFindingValueType> clinicalFindingValueTypes) {
        List<ClinicalFindingValue> vs;
        Map m = new HashMap();
        m.put("e", encounter);
        m.put("ret", false);
        String sql;
        ClinicalFindingValue e = new ClinicalFindingValue();
        e.getPatient();
        sql = (("Select e " + " from ClinicalFindingValue e ") + " where e.encounter=:e ") + " and e.retired=:ret ";
        if (clinicalFindingValueTypes != null) {
            sql += " and e.clinicalFindingValueType in :ts ";
            m.put("ts", clinicalFindingValueTypes);
        }
        sql += " order by e.orderNo";
        vs = clinicalFindingValueFacade.findByJpql(sql, m);
        if (vs == null) {
            vs = new ArrayList<>();
        }
        return vs;
    }

    public List<ClinicalFindingValue> loadCurrentEncounterFindingValues(PatientEncounter encounter, List<ClinicalFindingValueType> clinicalFindingValueTypes) {
        List<ClinicalFindingValue> vs = new ArrayList<>();
        if (encounterFindingValues == null) {
            encounterFindingValues = fillEncounterFindingValues(current);
        }
        if (encounterFindingValues == null) {
            encounterFindingValues = new ArrayList<>();
        }
        for (ClinicalFindingValue v : encounterFindingValues) {
            if (v == null) {
                continue;
            }
            boolean canAdd = false;
            for (ClinicalFindingValueType t : clinicalFindingValueTypes) {
                if (v.getClinicalFindingValueType() != null) {
                    if (v.getClinicalFindingValueType() == t) {
                        canAdd = true;
                    }
                }
            }
            if (canAdd) {
                vs.add(v);
            }
        }
        return vs;
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToOldOpdVisitFromSearch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToOldOpdVisitFromSearch — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToEncounterClinicalData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToEncounterClinicalData — see lower::lir's module docs");
    }

    public String navigateToAssessmentList(PatientEncounter admission) {
        this.parentAdmission = admission;
        fillClinicalAssessments();
        return "/inward/inward_clinical_assessment_list?faces-redirect=true";
    }

    public void fillClinicalAssessments() {
        if (parentAdmission == null) {
            clinicalAssessments = new ArrayList<>();
            return;
        }
        Map<String, Object> m = new HashMap<>();
        m.put("parent", parentAdmission);
        m.put("type", PatientEncounterType.ClinicalAssessment);
        m.put("ret", false);
        String sql = ((("select e from PatientEncounter e " + "where e.parentEncounter=:parent ") + "and e.patientEncounterType=:type ") + "and e.retired=:ret ") + "order by e.encounterDateTime desc";
        clinicalAssessments = ejbFacade.findByJpql(sql, m);
        if (clinicalAssessments == null) {
            clinicalAssessments = new ArrayList<>();
        }
    }

    private void resetAssessmentFormState() {
        diagnosis = null;
        diagnosisComments = "";
        encounterProcedure = null;
        removingCfv = null;
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String newClinicalAssessment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for newClinicalAssessment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String viewClinicalAssessment(PatientEncounter exam) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for viewClinicalAssessment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String editClinicalAssessment(PatientEncounter exam) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for editClinicalAssessment — see lower::lir's module docs");
    }

    private void saveNewClinicalAssessmentBeforeAddingFindings() {
        if (current == null || current.getId() != null) {
            return;
        }
        if (current.getPatientEncounterType() != PatientEncounterType.ClinicalAssessment
                && current.getPatientEncounterType() != PatientEncounterType.ClinicalDischarge) {
            return;
        }
        current.setDepartment(sessionController.getDepartment());
        current.setCreatedAt(new Date());
        current.setCreater(sessionController.getLoggedUser());
        getFacade().create(current);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getFlash)
    public String saveClinicalAssessment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveClinicalAssessment — see lower::lir's module docs");
    }

    public String navigateToAssessmentListFromCapturePage() {
        fillClinicalAssessments();
        return "/inward/inward_clinical_assessment_list?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToCurrentAssessment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCurrentAssessment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToAssessmentInwardMedicines() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAssessmentInwardMedicines — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToAssessmentDischargeMedicines() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAssessmentDischargeMedicines — see lower::lir's module docs");
    }

    public String navigateToInwardMedicinesFromAdmission(PatientEncounter admission) {
        if (admission == null) {
            JsfUtil.addErrorMessage("No admission selected.");
            return "";
        }
        this.parentAdmission = admission;
        this.current = admission;
        this.patient = admission.getPatient();
        this.admissionWardMedicine = null;
        this.selectedWardMedicineToOmit = null;
        this.omissionReason = null;
        this.selectedWardMedicinesToRequest = null;
        this.selectedWardMedicineToChange = null;
        this.newDose = null;
        this.newDoseUnit = null;
        this.newFrequencyUnit = null;
        fillAdmissionWardMedicines(admission);
        return "/inward/inward_ward_medicines?faces-redirect=true";
    }

    public void fillAdmissionWardMedicines(PatientEncounter admission) {
        Map<String, Object> m = new HashMap<>();
        m.put("admission", admission);
        m.put("type", ClinicalFindingValueType.VisitMedicine);
        m.put("ret", false);
        String sql = "SELECT e FROM ClinicalFindingValue e "
                + " WHERE (e.encounter = :admission OR e.encounter.parentEncounter = :admission) "
                + " AND e.clinicalFindingValueType = :type "
                + " AND e.retired = :ret "
                + " ORDER BY e.id DESC";
        admissionWardMedicines = clinicalFindingValueFacade.findByJpql(sql, m);
        if (admissionWardMedicines == null) {
            admissionWardMedicines = new ArrayList<>();
        }
        splitActiveAndPastMedicines();
    }

    private void splitActiveAndPastMedicines() {
        activeWardMedicines = new ArrayList<>();
        pastWardMedicines = new ArrayList<>();
        Date now = new Date();
        for (ClinicalFindingValue cfv : admissionWardMedicines) {
            Prescription rx = cfv.getPrescription();
            if (rx != null && ((rx.getOmittedAt() != null && rx.getOmittedAt().before(now))
                    || (rx.getPrescribedTo() != null && rx.getPrescribedTo().before(now)))) {
                pastWardMedicines.add(cfv);
            } else {
                activeWardMedicines.add(cfv);
            }
        }
    }

    private String getAllergyWarning(Item prescribedItem) {
        return getAllergyWarning(prescribedItem, patient);
    }

    private String getAllergyWarning(Item prescribedItem, Patient forPatient) {
        if (prescribedItem == null) {
            return null;
        }
        List<ClinicalFindingValue> allergies = forPatient == null ? patientAllergies : fillPatientAllergies(forPatient);
        // Refresh the session list only when it belongs to the same patient
        if (forPatient != null && patient != null && forPatient.getId() != null
                && forPatient.getId().equals(patient.getId())) {
            patientAllergies = allergies;
        }
        if (allergies == null || allergies.isEmpty()) {
            return null;
        }
        Set<Long> prescribedVtmIds = collectVtmIds(prescribedItem);
        for (ClinicalFindingValue allergy : allergies) {
            if (allergy == null || allergy.getItemValue() == null) {
                continue;
            }
            Item allergen = allergy.getItemValue();
            if (allergen.getId() == null) {
                continue;
            }
            // Direct match: the exact item is recorded as an allergy.
            if (allergen.getId().equals(prescribedItem.getId())) {
                return prescribedItem.getName() + " matches recorded allergy: " + allergen.getName();
            }
            // VTM-level match: any VTM the prescribed item resolves to is the allergen.
            if (prescribedVtmIds.contains(allergen.getId())) {
                return prescribedItem.getName() + " matches recorded allergy: " + allergen.getName();
            }
        }
        return null;
    }

    private Set<Long> collectVtmIds(Item prescribedItem) {
        Set<Long> vtmIds = new HashSet<>();
        if (prescribedItem == null) {
            return vtmIds;
        }
        if (prescribedItem.getVtm() != null && prescribedItem.getVtm().getId() != null) {
            vtmIds.add(prescribedItem.getVtm().getId());
        }
        if (prescribedItem instanceof Amp) {
            Vmp vmp = ((Amp) prescribedItem).getVmp();
            if (vmp != null && vmp.getVtm() != null && vmp.getVtm().getId() != null) {
                vtmIds.add(vmp.getVtm().getId());
            }
        }
        return vtmIds;
    }

    public void addAdmissionWardMedicine() {
        if (parentAdmission == null || parentAdmission.getId() == null) {
            JsfUtil.addErrorMessage("No admission selected.");
            return;
        }
        if (getAdmissionWardMedicine().getPrescription().getItem() == null) {
            JsfUtil.addErrorMessage("Select Medicine");
            return;
        }
        String allergyWarning = getAllergyWarning(getAdmissionWardMedicine().getPrescription().getItem(), parentAdmission.getPatient());
        if (allergyWarning != null) {
            JsfUtil.addWarningMessage("ALLERGY ALERT: " + allergyWarning);
        }
        Prescription rx = getAdmissionWardMedicine().getPrescription();
        rx.setEncounter(parentAdmission);
        rx.setPatient(parentAdmission.getPatient());
        rx.setIndoor(true);
        rx.setPrescribedAt(new Date());
        rx.setPrescribedBy(sessionController.getLoggedUser());
        rx.setPrescribingDepartment(sessionController.getDepartment());
        rx.setPrescribedFrom(new Date());
        if (rx.getDuration() != null && rx.getDuration() > 0 && rx.getDurationUnit() == null) {
            JsfUtil.addErrorMessage("Please select a duration unit.");
            return;
        }
        if (rx.getDuration() != null && rx.getDuration() > 0 && rx.getDurationUnit() != null) {
            Date endDate = prescriptionService.calculateToDateFromDuration(
                    rx.getPrescribedFrom(), rx.getDuration(), rx.getDurationUnit());
            if (endDate != null) {
                rx.setPrescribedTo(endDate);
            }
        }
        getAdmissionWardMedicine().setEncounter(parentAdmission);
        getAdmissionWardMedicine().setClinicalFindingValueType(ClinicalFindingValueType.VisitMedicine);
        if (rx.getId() == null) {
            prescriptionFacade.create(rx);
        } else {
            prescriptionFacade.edit(rx);
        }
        if (getAdmissionWardMedicine().getId() == null) {
            clinicalFindingValueFacade.create(getAdmissionWardMedicine());
        } else {
            clinicalFindingValueFacade.edit(getAdmissionWardMedicine());
        }
        admissionWardMedicine = null;
        fillAdmissionWardMedicines(parentAdmission);
        JsfUtil.addSuccessMessage("Medicine Added");
    }

    public void omitAdmissionWardMedicine() {
        if (selectedWardMedicineToOmit == null || selectedWardMedicineToOmit.getPrescription() == null) {
            JsfUtil.addErrorMessage("No medicine selected to omit.");
            return;
        }
        if (omissionReason == null || omissionReason.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Enter an omission reason.");
            return;
        }
        Prescription rx = selectedWardMedicineToOmit.getPrescription();
        rx.setOmittedAt(new Date());
        rx.setOmittedBy(sessionController.getLoggedUser());
        rx.setOmittingDepartment(sessionController.getDepartment());
        rx.setOmissionReason(omissionReason.trim());
        prescriptionFacade.edit(rx);
        selectedWardMedicineToOmit = null;
        omissionReason = null;
        fillAdmissionWardMedicines(parentAdmission);
        JsfUtil.addSuccessMessage("Medicine Omitted");
    }

    public String requestSelectedWardMedicinesFromPharmacy() {
        if (parentAdmission == null || parentAdmission.getId() == null) {
            JsfUtil.addErrorMessage("No admission selected.");
            return "";
        }
        if (selectedWardMedicinesToRequest == null || selectedWardMedicinesToRequest.length == 0) {
            JsfUtil.addErrorMessage("Select at least one medicine to request.");
            return "";
        }
        if (parentAdmission.isDischarged()) {
            JsfUtil.addErrorMessage("Sorry, patient is discharged.");
            return "";
        }

        pharmacyRequestForBhtController.resetAll();
        pharmacyRequestForBhtController.setPatientEncounter(parentAdmission);

        Long admissionId = parentAdmission.getId();
        int added = 0;
        int skippedOtherAdmission = 0;
        for (ClinicalFindingValue cfv : selectedWardMedicinesToRequest) {
            if (cfv == null || cfv.getPrescription() == null || cfv.getEncounter() == null) {
                continue;
            }
            // Guard against a stale (session-scoped) selection carried over from
            // a previously-viewed admission: only request medicines that belong
            // to the current admission. Mirrors the fillAdmissionWardMedicines
            // query (encounter == admission OR encounter.parentEncounter == admission).
            Long encounterId = cfv.getEncounter().getId();
            Long parentEncounterId = cfv.getEncounter().getParentEncounter() != null
                    ? cfv.getEncounter().getParentEncounter().getId()
                    : null;
            if (!admissionId.equals(encounterId) && !admissionId.equals(parentEncounterId)) {
                skippedOtherAdmission++;
                continue;
            }
            if (pharmacyRequestForBhtController.addBillItemFromPrescription(cfv.getPrescription())) {
                added++;
            }
        }

        if (added == 0) {
            selectedWardMedicinesToRequest = null;
            if (skippedOtherAdmission > 0) {
                JsfUtil.addErrorMessage("The selected medicines do not belong to this admission. Please re-select.");
            } else {
                JsfUtil.addErrorMessage("Could not add any of the selected medicines to the request.");
            }
            return "";
        }

        // Intentionally do NOT pre-set the requesting pharmacy here. Setting
        // it would hide the department-pick panel on the request page (which
        // renders only while department is null) and lock the pharmacy
        // autocomplete, so the user could not change it without starting a
        // new bill and losing these prefilled medicines. Instead the request
        // page surfaces the ward's default + recent pharmacies as one-click
        // chips (default first), leaving the choice explicit and changeable.
        selectedWardMedicinesToRequest = null;
        return "/ward/ward_pharmacy_bht_issue_request_bill?faces-redirect=true";
    }

    public ClinicalFindingValue[] getSelectedWardMedicinesToRequest() {
        return selectedWardMedicinesToRequest;
    }

    public void setSelectedWardMedicinesToRequest(ClinicalFindingValue[] selectedWardMedicinesToRequest) {
        this.selectedWardMedicinesToRequest = selectedWardMedicinesToRequest;
    }

    public String createDischargeIssueBillFromSelected() {
        // The discharge issue bill must be attributed to the admission. When the
        // page is reached from the assessment list, current is the assessment
        // encounter and parentAdmission holds the admission; from the dashboard
        // both are the admission. Prefer parentAdmission, fall back to current.
        PatientEncounter admission = parentAdmission != null ? parentAdmission : current;
        if (admission == null || admission.getId() == null) {
            JsfUtil.addErrorMessage("No admission selected.");
            return "";
        }
        if (selectedDischargeMedicinesToIssue == null || selectedDischargeMedicinesToIssue.length == 0) {
            JsfUtil.addErrorMessage("Select at least one discharge medicine to issue.");
            return "";
        }

        Long admissionId = admission.getId();
        List<ClinicalFindingValue> currentDischargeMedicines = getDischargeMedicines();
        List<com.divudi.core.entity.clinical.Prescription> prescriptions = new ArrayList<>();
        int skippedOtherAdmission = 0;
        int skippedStale = 0;
        for (ClinicalFindingValue cfv : selectedDischargeMedicinesToIssue) {
            if (cfv == null || cfv.getPrescription() == null || cfv.getEncounter() == null) {
                continue;
            }
            // Selection is session-scoped: reject any row that was deleted/retired
            // (removed from the current discharge list) since it was selected, so a
            // stale tick can never be converted into an issue line.
            if (cfv.isRetired() || !currentDischargeMedicines.contains(cfv)) {
                skippedStale++;
                continue;
            }
            // Guard against a stale (session-scoped) selection carried over from a
            // previously-viewed admission: only issue medicines that belong to the
            // current admission.
            Long encounterId = cfv.getEncounter().getId();
            Long parentEncounterId = cfv.getEncounter().getParentEncounter() != null
                    ? cfv.getEncounter().getParentEncounter().getId()
                    : null;
            if (!admissionId.equals(encounterId) && !admissionId.equals(parentEncounterId)) {
                skippedOtherAdmission++;
                continue;
            }
            prescriptions.add(cfv.getPrescription());
        }
        if (skippedStale > 0) {
            JsfUtil.addWarningMessage(skippedStale
                    + " selected medicine(s) were removed from the list and were skipped.");
        }

        if (prescriptions.isEmpty()) {
            selectedDischargeMedicinesToIssue = null;
            if (skippedOtherAdmission > 0) {
                JsfUtil.addErrorMessage("The selected medicines do not belong to this admission. Please re-select.");
            } else {
                JsfUtil.addErrorMessage("Could not add any of the selected discharge medicines.");
            }
            return "";
        }

        String outcome = pharmacySaleBhtController.prepareDischargeIssueFromPrescriptions(admission, prescriptions);
        selectedDischargeMedicinesToIssue = null;
        return outcome;
    }

    public ClinicalFindingValue[] getSelectedDischargeMedicinesToIssue() {
        return selectedDischargeMedicinesToIssue;
    }

    public void setSelectedDischargeMedicinesToIssue(ClinicalFindingValue[] selectedDischargeMedicinesToIssue) {
        this.selectedDischargeMedicinesToIssue = selectedDischargeMedicinesToIssue;
    }

    // TODO(body: retention_calls_stubbed_member:buildWardMedicineTimeline)
    public String navigateToWardMedicinesTimeline(PatientEncounter admission) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToWardMedicinesTimeline — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    private void buildWardMedicineTimeline() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildWardMedicineTimeline — see lower::lir's module docs");
    }

    private String administrationStyleClass(MedicationAdministrationStatus status) {
        if (status == null) {
            return "mar-given";
        }
        switch (status) {
            case REFUSED:
                return "mar-refused";
            case HELD:
                return "mar-held";
            default:
                return "mar-given";
        }
    }

    private String administrationTitle(MedicationAdministrationRecord mar) {
        StringBuilder sb = new StringBuilder();
        sb.append(mar.getStatus() != null ? mar.getStatus().getLabel() : "Administered");
        if (mar.getQty() != null && mar.getItem() != null) {
            sb.append(" - ").append(mar.getQty()).append(" ").append(mar.getItem().getName());
        }
        if (mar.getItemBatch() != null && mar.getItemBatch().getBatchNo() != null) {
            sb.append(" (Batch ").append(mar.getItemBatch().getBatchNo()).append(")");
        }
        if (mar.getAdministeredBy() != null && mar.getAdministeredBy().getPerson() != null
                && mar.getAdministeredBy().getPerson().getName() != null) {
            sb.append(" by ").append(mar.getAdministeredBy().getPerson().getName());
        }
        return sb.toString();
    }

    // onTimelineSelect() not reproduced: its real signature needs org.primefaces.event.timeline.TimelineSelectEvent — no equivalent in the target stack.

    // getWardMedicineTimelineModel() not reproduced: its real signature needs org.primefaces.model.timeline.TimelineModel — no equivalent in the target stack.

    public MedicationAdministrationRecord getSelectedTimelineAdministration() {
        return selectedTimelineAdministration;
    }

    public void setSelectedTimelineAdministration(MedicationAdministrationRecord selectedTimelineAdministration) {
        this.selectedTimelineAdministration = selectedTimelineAdministration;
    }

    public ClinicalFindingValue getSelectedTimelineMedicine() {
        return selectedTimelineMedicine;
    }

    public void setSelectedTimelineMedicine(ClinicalFindingValue selectedTimelineMedicine) {
        this.selectedTimelineMedicine = selectedTimelineMedicine;
    }

    public boolean isHasWardMedicineTimelineEvents() {
        return hasWardMedicineTimelineEvents;
    }

    public void prepareChangeDoseFrequency(ClinicalFindingValue cfv) {
        if ((cfv == null) || (cfv.getPrescription() == null)) {
            return;
        }
        selectedWardMedicineToChange = cfv;
        Prescription rx = cfv.getPrescription();
        newDose = rx.getDose();
        newDoseUnit = rx.getDoseUnit();
        newFrequencyUnit = rx.getFrequencyUnit();
    }

    public void changeDoseFrequencyWardMedicine() {
        if (selectedWardMedicineToChange == null || selectedWardMedicineToChange.getPrescription() == null) {
            JsfUtil.addErrorMessage("No medicine selected to change.");
            return;
        }
        Prescription originalRx = selectedWardMedicineToChange.getPrescription();

        // Clone original prescription for the new record
        Prescription newRx = originalRx.cloneForNewEntity();
        newRx.setParent(originalRx);
        newRx.setDose(newDose);
        newRx.setDoseUnit(newDoseUnit);
        newRx.setFrequencyUnit(newFrequencyUnit);
        newRx.setPrescribedAt(new Date());
        newRx.setPrescribedBy(sessionController.getLoggedUser());
        newRx.setPrescribingDepartment(sessionController.getDepartment());
        newRx.setPrescribedFrom(new Date());
        // Carry over duration: recalculate prescribedTo from new start date
        if (newRx.getDuration() != null && newRx.getDuration() > 0 && newRx.getDurationUnit() != null) {
            Date endDate = prescriptionService.calculateToDateFromDuration(
                    newRx.getPrescribedFrom(), newRx.getDuration(), newRx.getDurationUnit());
            if (endDate != null) {
                newRx.setPrescribedTo(endDate);
            }
        }
        // Clear omission fields on the new prescription
        newRx.setOmittedAt(null);
        newRx.setOmittedBy(null);
        newRx.setOmittingDepartment(null);
        newRx.setOmissionReason(null);

        // Auto-omit the original prescription
        originalRx.setOmittedAt(new Date());
        originalRx.setOmittedBy(sessionController.getLoggedUser());
        originalRx.setOmittingDepartment(sessionController.getDepartment());
        originalRx.setOmissionReason("Dose/frequency changed");

        prescriptionFacade.create(newRx);
        prescriptionFacade.edit(originalRx);

        // Create new ClinicalFindingValue for the new prescription
        ClinicalFindingValue newCfv = new ClinicalFindingValue();
        newCfv.setEncounter(parentAdmission);
        newCfv.setClinicalFindingValueType(ClinicalFindingValueType.VisitMedicine);
        newCfv.setPrescription(newRx);
        clinicalFindingValueFacade.create(newCfv);

        selectedWardMedicineToChange = null;
        newDose = null;
        newDoseUnit = null;
        newFrequencyUnit = null;
        fillAdmissionWardMedicines(parentAdmission);
        JsfUtil.addSuccessMessage("Dose/Frequency Changed");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToDischargeMedicinesFromAdmission(PatientEncounter admission) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDischargeMedicinesFromAdmission — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToClinicalDischargeFromAdmission(PatientEncounter admission) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToClinicalDischargeFromAdmission — see lower::lir's module docs");
    }

    private PatientEncounter findOrCreateClinicalDischargeRecord(PatientEncounter admission) {
        Map<String, Object> m = new HashMap<>();
        m.put("parent", admission);
        m.put("type", PatientEncounterType.ClinicalDischarge);
        m.put("ret", false);
        String sql = "select e from PatientEncounter e "
                + "where e.parentEncounter=:parent "
                + "and e.patientEncounterType=:type "
                + "and e.retired=:ret "
                + "order by e.id desc";
        List<PatientEncounter> existing = ejbFacade.findByJpql(sql, m, 1);
        if (existing != null && !existing.isEmpty()) {
            return existing.get(0);
        }
        PatientEncounter record = new PatientEncounter();
        record.setParentEncounter(admission);
        record.setPatient(admission.getPatient());
        record.setPatientEncounterType(PatientEncounterType.ClinicalDischarge);
        record.setEncounterDateTime(new Date());
        record.setInstitution(sessionController.getInstitution());
        record.setDepartment(sessionController.getDepartment());
        return record;
    }

    public void saveClinicalDischarge() {
        if (clinicalDischargeRecord == null) {
            JsfUtil.addErrorMessage("No clinical discharge record found.");
            return;
        }
        clinicalDischargeRecord.setDepartment(sessionController.getDepartment());
        if (clinicalDischargeRecord.getId() != null) {
            getFacade().edit(clinicalDischargeRecord);
            JsfUtil.addSuccessMessage("Clinical discharge details saved.");
        } else {
            clinicalDischargeRecord.setCreatedAt(new Date());
            clinicalDischargeRecord.setCreater(sessionController.getLoggedUser());
            getFacade().create(clinicalDischargeRecord);
            JsfUtil.addSuccessMessage("Clinical discharge record created.");
        }
        fillCurrentEncounterLists(clinicalDischargeRecord);
    }

    public void confirmClinicalDischarge() {
        if (clinicalDischargeRecord == null) {
            JsfUtil.addErrorMessage("No clinical discharge record found.");
            return;
        }
        saveClinicalDischarge();
        java.util.Map<String, Object> before = clinicalDischargeStateMap();
        parentAdmission.setClinicallyDischarged(Boolean.TRUE);
        parentAdmission.setClinicalDischargeDateTime(new Date());
        parentAdmission.setClinicalDischargedBy(sessionController.getLoggedUser());
        getFacade().edit(parentAdmission);
        auditService.logEncounterAudit(parentAdmission, "Clinical Discharge",
                before, clinicalDischargeStateMap(), sessionController.getLoggedUser());
        notificationController.createNotification(parentAdmission, "ClinicalDischarge");
        JsfUtil.addSuccessMessage("Clinical discharge confirmed.");
    }

    private java.util.Map<String, Object> clinicalDischargeStateMap() {
        java.util.Map<String, Object> m = new java.util.LinkedHashMap<>();
        if (parentAdmission == null) {
            return m;
        }
        m.put("clinicallyDischarged", parentAdmission.isClinicallyDischarged());
        m.put("clinicalDischargeDateTime", parentAdmission.getClinicalDischargeDateTime());
        m.put("clinicalDischargedBy", parentAdmission.getClinicalDischargedBy() != null
                ? parentAdmission.getClinicalDischargedBy().getName() : null);
        return m;
    }

    public void cancelClinicalDischarge() {
        if (parentAdmission == null) {
            JsfUtil.addErrorMessage("No admission found.");
            return;
        }
        java.util.Map<String, Object> before = clinicalDischargeStateMap();
        parentAdmission.setClinicallyDischarged(Boolean.FALSE);
        parentAdmission.setClinicalDischargeDateTime(null);
        parentAdmission.setClinicalDischargedBy(null);
        getFacade().edit(parentAdmission);
        auditService.logEncounterAudit(parentAdmission, "Clinical Discharge Cancelled",
                before, clinicalDischargeStateMap(), sessionController.getLoggedUser());
        JsfUtil.addSuccessMessage("Clinical discharge cancelled.");
    }

    public PatientEncounter getClinicalDischargeRecord() {
        return clinicalDischargeRecord;
    }

    public void setClinicalDischargeRecord(PatientEncounter clinicalDischargeRecord) {
        this.clinicalDischargeRecord = clinicalDischargeRecord;
    }

    public PatientEncounter getParentAdmission() {
        return parentAdmission;
    }

    public void setParentAdmission(PatientEncounter parentAdmission) {
        this.parentAdmission = parentAdmission;
    }

    public List<PatientEncounter> getClinicalAssessments() {
        return clinicalAssessments;
    }

    public void setClinicalAssessments(List<PatientEncounter> clinicalAssessments) {
        this.clinicalAssessments = clinicalAssessments;
    }

    public boolean isViewOnly() {
        return viewOnly;
    }

    public void setViewOnly(boolean viewOnly) {
        this.viewOnly = viewOnly;
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToDiagnosisCard() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDiagnosisCard — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToImages() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToImages — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToInvestigations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInvestigations — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillBills)
    public void fillCurrentPatientLists(Patient patient) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillCurrentPatientLists — see lower::lir's module docs");
    }

    public void fillCurrentEncounterLists(PatientEncounter encounter) {
        encounterFindingValues = fillCurrentEncounterFindingValues(encounter, null);
        encounterMedicines = fillEncounterMedicines(encounter);
        dischargeMedicines = fillDischargeMedicines(encounter);
        encounterInvestigations = fillEncounterInvestigations(encounter);
        encounterProcedures = fillEncounterProcedures(encounter);
        encounterDiagnoses = fillEncounterDiagnoses(encounter);
        encounterImages = fillEncounterImages(encounter);
        encounterDiagnosticImages = fillEncounterDiadnosticImages(encounter);
        encounterDocuments = fillEncounterDocuments(encounter);
        encounterPrescreptions = fillEncounterPrescreptions(encounter);
    }

    // TODO(body: retention_calls_stubbed_member:generateDocumentFromTemplate)
    public void generateDocumentsFromDocumentTemplates(PatientEncounter encounter) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDocumentsFromDocumentTemplates — see lower::lir's module docs");
    }

    public void removeClinicalFindingValueForComposite(List<ClinicalFindingValue> cfvs, ClinicalFindingValue cfv) {
        if ((cfvs == null) || (cfv == null)) {
            JsfUtil.addErrorMessage("Error");
            return;
        }
        cfv.setRetired(true);
        clinicalFindingValueFacade.edit(cfv);
        cfvs.remove(cfv);
        JsfUtil.addSuccessMessage("Removed");
    }

    public void removePatientAllergy() {
        if (getRemovingClinicalFindingValue() == null) {
            JsfUtil.addErrorMessage("Select Allergy");
            return;
        }
        getRemovingClinicalFindingValue().setRetired(true);
        clinicalFindingValueFacade.edit(getRemovingClinicalFindingValue());
        getPatientAllergies().remove(getRemovingClinicalFindingValue());
        setRemovingClinicalFindingValue(null);
    }

    public void removePatientMedicine() {
        if (getRemovingClinicalFindingValue() == null) {
            JsfUtil.addErrorMessage("Select Allergy");
            return;
        }
        getRemovingClinicalFindingValue().setRetired(true);
        clinicalFindingValueFacade.edit(getRemovingClinicalFindingValue());
        getPatientMedicines().remove(getRemovingClinicalFindingValue());
        setRemovingClinicalFindingValue(null);
    }

    public void removePatientDiagnosis() {
        if (getRemovingClinicalFindingValue() == null) {
            JsfUtil.addErrorMessage("Select Allergy");
            return;
        }
        getRemovingClinicalFindingValue().setRetired(true);
        clinicalFindingValueFacade.edit(getRemovingClinicalFindingValue());
        getPatientDiagnoses().remove(getRemovingClinicalFindingValue());
        setRemovingClinicalFindingValue(null);
    }

    public void addPatientAllergy() {
        String allergyError = getPatientAllergy().validateAllergyInputs();
        if (allergyError != null) {
            JsfUtil.addErrorMessage(allergyError);
            return;
        }
        getPatientAllergy().applyAllergyInputs();
        getPatientAllergy().setPatient(patient);
        clinicalFindingValueFacade.create(getPatientAllergy());
        getPatientAllergies().add(getPatientAllergy());
        setPatientAllergy(null);
        JsfUtil.addSuccessMessage("Added");
    }

    public void addPatientDiagnosis() {
        if (getPatientDiagnosis().getItemValue() == null) {
            JsfUtil.addErrorMessage("Select Allergy");
            return;
        }
        getPatientDiagnosis().setPatient(patient);
        getPatientDiagnosis().setClinicalFindingValueType(ClinicalFindingValueType.PatientDiagnosis);
        clinicalFindingValueFacade.create(getPatientDiagnosis());
        getPatientDiagnoses().add(getPatientDiagnosis());
        setPatientDiagnosis(null);
        JsfUtil.addSuccessMessage("Added");
    }

    public void addPatientMedicine() {
        if (getPatientMedicine().getPrescription().getItem() == null) {
            JsfUtil.addErrorMessage("Select Medicine");
            return;
        }
        String allergyWarning = getAllergyWarning(getPatientMedicine().getPrescription().getItem());
        if (allergyWarning != null) {
            JsfUtil.addWarningMessage("ALLERGY ALERT: " + allergyWarning);
        }
        getPatientMedicine().setPatient(patient);
        getPatientMedicine().setClinicalFindingValueType(ClinicalFindingValueType.PatientMedicine);
        prescriptionFacade.create(getPatientMedicine().getPrescription());
        clinicalFindingValueFacade.create(getPatientMedicine());
        getPatientMedicines().add(getPatientMedicine());
        setPatientMedicine(null);
        JsfUtil.addSuccessMessage("Added");
    }

    public void addEncounterMedicine() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Save the assessment before adding medicines.");
            return;
        }
        boolean nursingDischarged = current.isNursingDischarged()
                || (current.getParentEncounter() != null && current.getParentEncounter().isNursingDischarged());
        if (nursingDischarged && !webUserController.hasPrivilege("InwardAddChargesAfterNursingDischarge")) {
            JsfUtil.addErrorMessage("Cannot add charges: nursing discharge has been confirmed for this patient.");
            return;
        }
        if (getEncounterMedicine().getPrescription().getItem() == null) {
            JsfUtil.addErrorMessage("Select Medicine");
            return;
        }
        String allergyWarning = getAllergyWarning(getEncounterMedicine().getPrescription().getItem(), current.getPatient());
        if (allergyWarning != null) {
            JsfUtil.addWarningMessage("ALLERGY ALERT: " + allergyWarning);
        }
        getEncounterMedicine().setEncounter(current);
        getEncounterMedicine().setClinicalFindingValueType(ClinicalFindingValueType.VisitMedicine);
        Prescription erx = getEncounterMedicine().getPrescription();
        erx.setEncounter(current);
        erx.setPatient(current.getPatient());
        erx.setIndoor(true);
        erx.setPrescribedAt(new Date());
        erx.setPrescribedBy(sessionController.getLoggedUser());
        erx.setPrescribingDepartment(sessionController.getDepartment());
        erx.setPrescribedFrom(new Date());
        if (erx.getDuration() != null && erx.getDuration() > 0 && erx.getDurationUnit() == null) {
            JsfUtil.addErrorMessage("Please select a duration unit.");
            return;
        }
        if (erx.getDuration() != null && erx.getDuration() > 0 && erx.getDurationUnit() != null) {
            Date endDate = prescriptionService.calculateToDateFromDuration(
                    erx.getPrescribedFrom(), erx.getDuration(), erx.getDurationUnit());
            if (endDate != null) {
                erx.setPrescribedTo(endDate);
            }
        }
        if (erx.getId() == null) {
            prescriptionFacade.create(erx);
        } else {
            prescriptionFacade.edit(erx);
        }
        if (getEncounterMedicine().getId() == null) {
            clinicalFindingValueFacade.create(getEncounterMedicine());
        } else {
            clinicalFindingValueFacade.edit(getEncounterMedicine());
        }
        getEncounterFindingValues().add(getEncounterMedicine());
        encounterMedicines = fillEncounterMedicines(current);
        setEncounterMedicine(null);
        saveSelected();
        JsfUtil.addSuccessMessage("Added");
    }

    public void addDischargeMedicine() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Save the assessment before adding medicines.");
            return;
        }
        if (getDischargeMedicine().getPrescription().getItem() == null) {
            JsfUtil.addErrorMessage("Select Medicine");
            return;
        }
        getDischargeMedicine().setEncounter(current);
        getDischargeMedicine().setClinicalFindingValueType(ClinicalFindingValueType.VisitDischargeMedicine);
        if (getDischargeMedicine().getPrescription().getId() == null) {
            prescriptionFacade.create(getDischargeMedicine().getPrescription());
        } else {
            prescriptionFacade.edit(getDischargeMedicine().getPrescription());
        }
        if (getDischargeMedicine().getId() == null) {
            clinicalFindingValueFacade.create(getDischargeMedicine());
        } else {
            clinicalFindingValueFacade.edit(getDischargeMedicine());
        }

        getEncounterFindingValues().add(getDischargeMedicine());
        dischargeMedicines = fillDischargeMedicines(current);

        setDischargeMedicine(null);

        // Persist the assessment quietly. saveSelected() emits its own generic
        // messages ("Updated Successfully." + "Saved"), which together with the
        // line below produced three confusing messages for a single add.
        current.setDepartment(sessionController.getDepartment());
        if (current.getEncounterDate() == null) {
            current.setEncounterDate(new Date());
        }
        getFacade().edit(current);

        JsfUtil.addSuccessMessage("Discharge medicine added");
    }

    public List<Bill> fillPatientBills(Patient patient) {
        return fillPatientBills(patient, null, null);
    }

    public List<Bill> fillPatientBills(Patient patient, List<BillType> bts, Integer count) {
        Map m = new HashMap();
        m.put("p", patient);
        m.put("ret", false);
        String jpql;
        Bill b = new Bill();
        b.getBillType();
        jpql = (("Select e " + " from Bill e ") + " where e.patient=:p ") + " and e.retired=:ret ";
        if (bts == null) {
            jpql += " and e.billType in :bts";
            m.put("bts", bts);
        }
        jpql += " order by e.id desc";
        if (count != null) {
            return getBillFacade().findByJpql(jpql, m, count);
        } else {
            return getBillFacade().findByJpql(jpql, m);
        }
    }

    public List<Bill> fillPatientPharmacyBills(Patient patient) {
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacySale);
        return fillPatientBills(patient, bts, 10);
    }

    public List<Bill> fillPatientOpdBills(Patient patient) {
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.OpdBill);
        return fillPatientBills(patient, bts, 10);
    }

    public List<Bill> fillPatientChannellingBills(Patient patient) {
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.Channel);
        return fillPatientBills(patient, bts, 10);
    }

    public List<Bill> fillPatientChannelBills(Patient patient) {
        Map m = new HashMap();
        m.put("p", patient);
        BillType[] bts = {BillType.ChannelCash, BillType.ChannelAgent, BillType.ChannelStaff, BillType.ChannelOnCall};
        List<BillType> billTypes = Arrays.asList(bts);
        m.put("bts", billTypes);
        String sql;
        sql = "Select b from Bill b where b.patient=:p and b.billType in :bts order by b.id desc";
        return getBillFacade().findByJpql(sql, m, 10);
    }

    public List<PatientInvestigation> fillPatientInvestigations(Patient patient) {
        Map m = new HashMap();
        m.put("p", patient);
        m.put("ret", false);
        String sql;
        sql = ((("Select e " + " from PatientInvestigation e ") + " where e.patient=:p ") + " and e.retired=:ret ") + "order by e.id desc";
        return getPiFacade().findByJpql(sql, m, 10);
    }

    public List<PatientEncounter> fillPatientEncounters(Patient patient, Integer count) {
        Map m = new HashMap();
        m.put("p", patient);
        String sql;
        sql = "Select e from PatientEncounter e where e.patient=:p order by e.id desc";
        if (count != null) {
            return getFacade().findByJpql(sql, m, count);
        } else {
            return getFacade().findByJpql(sql, m);
        }
    }

    public List<PatientEncounter> fillPatientEncounters(Patient patient) {
        return fillPatientEncounters(patient, null);
    }

    public void removeCfv() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Patient Encounter");
            return;
        }
        if (removingCfv == null) {
            JsfUtil.addErrorMessage("No Finding selected to remove");
            return;
        }
        current.getClinicalFindingValues().remove(removingCfv);
        // Removing it from the list alone leaves the row in the database, so retire it
        // (same as PatientEncounterController.removeCfv).
        if (removingCfv.getId() != null) {
            removingCfv.setRetired(true);
            clinicalFindingValueFacade.edit(removingCfv);
        }
        saveSelected();
        getEncounterFindingValues().remove(removingCfv);
        JsfUtil.addSuccessMessage("Removed");
    }

    public void removeEncounterProcedure() {
        removeCfv();
        encounterProcedures = fillEncounterProcedures(current);
    }

    public void removeEncounterInvestigation() {
        removeCfv();
        encounterInvestigations = fillEncounterInvestigations(current);
    }

    public void removeEncounterMedicine() {
        removeCfv();
        encounterMedicines = fillEncounterMedicines(current);
    }

    public void removeEncounterDiagnosticImage() {
        removeCfv();
        encounterDiagnosticImages = fillEncounterImages(current);
    }

    public void removeEncounterDiagnoses() {
        removeCfv();
        encounterDiagnoses = fillEncounterDiagnoses(current);
    }

    public void removeEncounterImage() {
        removeCfv();
        encounterImages = fillEncounterImages(current);
    }

    public void removeEncounterDocument() {
        removeCfv();
        encounterDocuments = fillEncounterDocuments(current);
    }

    public void removeEncounterPrescription() {
        removeCfv();
        encounterPrescreptions = fillEncounterPrescreptions(current);
    }

    public Item getDiagnosis() {
        return diagnosis;
    }

    public void setDiagnosis(Item diagnosis) {
        this.diagnosis = diagnosis;
    }

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        this.investigation = investigation;
    }

    public void prepareAdd() {
        setCurrent(new PatientEncounter());
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public String createWtChart() {
        setChartNameSeries(getCurrentPatientEncountersDateStrings());
        setChartDataSeries1(getCurrentPatientEncountersWeightStrings());
        setValues1Name("Weight");
        setChartName("Weight Chart");
        setChartString(getSingleLineChartString());
        return "/chart";
    }

    public String getSingleLineChartString() {
        String s = ((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((("<br/>" + "\t\tvar MONTHS = [N1N1N1N1N1N1N1N1];\n") + "\t\tvar config = {\n") + "\t\t\ttype: 'line',\n") + "\t\t\tdata: {\n") + "\t\t\t\tlabels: [N1N1N1N1N1N1N1N1],\n") + "\t\t\t\tdatasets: [{\n") + "\t\t\t\t\tlabel: 'My First dataset',\n") + "\t\t\t\t\tbackgroundColor: window.chartColors.red,\n") + "\t\t\t\t\tborderColor: window.chartColors.red,\n") + "\t\t\t\t\tdata: [\n") + "\t\t\t\t\t\tD1D1D1D1D1D1D1D1 \n") + "\t\t\t\t\t],\n") + "\t\t\t\t\tfill: false,\n") + "\t\t\t\t}]\n") + "\t\t\t},\n") + "\t\t\toptions: {\n") + "\t\t\t\tresponsive: true,\n") + "\t\t\t\ttitle: {\n") + "\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\ttext: 'Chart.js Line Chart'\n") + "\t\t\t\t},\n") + "\t\t\t\ttooltips: {\n") + "\t\t\t\t\tmode: 'index',\n") + "\t\t\t\t\tintersect: false,\n") + "\t\t\t\t},\n") + "\t\t\t\thover: {\n") + "\t\t\t\t\tmode: 'nearest',\n") + "\t\t\t\t\tintersect: true\n") + "\t\t\t\t},\n") + "\t\t\t\tscales: {\n") + "\t\t\t\t\txAxes: [{\n") + "\t\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\t\tscaleLabel: {\n") + "\t\t\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\t\t\tlabelString: 'Month'\n") + "\t\t\t\t\t\t}\n") + "\t\t\t\t\t}],\n") + "\t\t\t\t\tyAxes: [{\n") + "\t\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\t\tscaleLabel: {\n") + "\t\t\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\t\t\tlabelString: 'Value'\n") + "\t\t\t\t\t\t}\n") + "\t\t\t\t\t}]\n") + "\t\t\t\t}\n") + "\t\t\t}\n") + "\t\t};\n") + "<br/>") + "\t\twindow.onload = function() {\n") + "\t\t\tvar ctx = document.getElementById('canvas').getContext('2d');\n") + "\t\t\twindow.myLine = new Chart(ctx, config);\n") + "\t\t};\n") + "<br/>") + "\t\tdocument.getElementById('randomizeData').addEventListener('click', function() {\n") + "\t\t\tconfig.data.datasets.forEach(function(dataset) {\n") + "\t\t\t\tdataset.data = dataset.data.map(function() {\n") + "\t\t\t\t\treturn randomScalingFactor();\n") + "\t\t\t\t});\n") + "<br/>") + "\t\t\t});\n") + "<br/>") + "\t\t\twindow.myLine.update();\n") + "\t\t});\n") + "<br/>") + "\t\tvar colorNames = Object.keys(window.chartColors);\n") + "\t\tdocument.getElementById('addDataset').addEventListener('click', function() {\n") + "\t\t\tvar colorName = colorNames[config.data.datasets.length % colorNames.length];\n") + "\t\t\tvar newColor = window.chartColors[colorName];\n") + "\t\t\tvar newDataset = {\n") + "\t\t\t\tlabel: 'Dataset ' + config.data.datasets.length,\n") + "\t\t\t\tbackgroundColor: newColor,\n") + "\t\t\t\tborderColor: newColor,\n") + "\t\t\t\tdata: [],\n") + "\t\t\t\tfill: false\n") + "\t\t\t};\n") + "<br/>") + "\t\t\tfor (var index = 0; index < config.data.labels.length; ++index) {\n") + "\t\t\t\tnewDataset.data.push(randomScalingFactor());\n") + "\t\t\t}\n") + "<br/>") + "\t\t\tconfig.data.datasets.push(newDataset);\n") + "\t\t\twindow.myLine.update();\n") + "\t\t});\n") + "\t";
        s = s.replace("D1D1D1D1D1D1D1D1", getChartDataSeries1());
        s = s.replace("N1N1N1N1N1N1N1N1", getChartNameSeries());
        s = s.replace("My First dataset", getValues1Name());
        s = s.replace("Chart.js Line Chart", getChartName());
        return s;
    }

    public String getCurrentPatientEncountersDateStrings() {
        String s = "";
        int i = 0;
        SimpleDateFormat format = new SimpleDateFormat("yy-MM-dd");

        List<PatientEncounter> re = new ArrayList<>();
        re.addAll(getEncounters());
        Collections.reverse(re);

        for (PatientEncounter e : re) {
            i++;
            s += "'" + format.format(e.getCreatedAt()) + "'";
            if (i != getEncounters().size()) {
                s += ", ";
            }
        }
        return s;
    }

    public String getCurrentPatientEncountersSbpStrings() {
        String val = "";
        int i = 0;

        List<PatientEncounter> re = new ArrayList<>();
        re.addAll(getEncounters());
        Collections.reverse(re);

        for (PatientEncounter e : re) {
            i++;
            val += e.getSbp();
            if (i != getEncounters().size()) {
                val += ", ";
            }
        }
        return val;
    }

    public String getCurrentPatientEncountersDbpStrings() {
        String s = "";
        int i = 0;

        List<PatientEncounter> re = new ArrayList<>();
        re.addAll(getEncounters());
        Collections.reverse(re);

        for (PatientEncounter e : re) {
            i++;
            s += e.getDbp();
            if (i != getEncounters().size()) {
                s += ", ";
            }
        }
        return s;
    }

    public String getCurrentPatientEncountersHeightStrings() {
        String s = "";
        int i = 0;

        List<PatientEncounter> re = new ArrayList<>();
        re.addAll(getEncounters());
        Collections.reverse(re);

        for (PatientEncounter e : re) {
            i++;
            s += e.getHeight();
            if (i != getEncounters().size()) {
                s += ", ";
            }
        }
        return s;
    }

    public String getCurrentPatientEncountersWeightStrings() {
        String s = "";
        int i = 0;

        List<PatientEncounter> re = new ArrayList<>();
        re.addAll(getEncounters());
        Collections.reverse(re);

        for (PatientEncounter e : re) {
            i++;
            s += e.getWeight();
            if (i != getEncounters().size()) {
                s += ", ";
            }
        }
        return s;
    }

    public String createBpChart() {
        setChartNameSeries(getCurrentPatientEncountersDateStrings());
        setChartDataSeries1(getCurrentPatientEncountersSbpStrings());
        setChartDataSeries2(getCurrentPatientEncountersDbpStrings());
        setValues1Name("SBP");
        setValues2Name("DBP");
        setChartName("Blood Pressure Chart");
        setChartString(getDoubleLineChartString());
        return "/chart";
    }

    public String getDoubleLineChartString() {
        String s = ((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((("<br/>" + "\t\tvar MONTHS = [N1N1N1N1N1N1N1N1];\n") + "\t\tvar config = {\n") + "\t\t\ttype: 'line',\n") + "\t\t\tdata: {\n") + "\t\t\t\tlabels: [N1N1N1N1N1N1N1N1],\n") + "\t\t\t\tdatasets: [{\n") + "\t\t\t\t\tlabel: 'My First dataset',\n") + "\t\t\t\t\tbackgroundColor: window.chartColors.red,\n") + "\t\t\t\t\tborderColor: window.chartColors.red,\n") + "\t\t\t\t\tdata: [\n") + "\t\t\t\t\t\tD1D1D1D1D1D1D1D1 \n") + "\t\t\t\t\t],\n") + "\t\t\t\t\tfill: false,\n") + "\t\t\t\t}, {\n") + "\t\t\t\t\tlabel: 'My Second dataset',\n") + "\t\t\t\t\tfill: false,\n") + "\t\t\t\t\tbackgroundColor: window.chartColors.blue,\n") + "\t\t\t\t\tborderColor: window.chartColors.blue,\n") + "\t\t\t\t\tdata: [\n") + "\t\t\t\t\t\tD2D2D2D2D2D2D2D2\n") + "\t\t\t\t\t],\n") + "\t\t\t\t}]\n") + "\t\t\t},\n") + "\t\t\toptions: {\n") + "\t\t\t\tresponsive: true,\n") + "\t\t\t\ttitle: {\n") + "\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\ttext: 'Chart.js Line Chart'\n") + "\t\t\t\t},\n") + "\t\t\t\ttooltips: {\n") + "\t\t\t\t\tmode: 'index',\n") + "\t\t\t\t\tintersect: false,\n") + "\t\t\t\t},\n") + "\t\t\t\thover: {\n") + "\t\t\t\t\tmode: 'nearest',\n") + "\t\t\t\t\tintersect: true\n") + "\t\t\t\t},\n") + "\t\t\t\tscales: {\n") + "\t\t\t\t\txAxes: [{\n") + "\t\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\t\tscaleLabel: {\n") + "\t\t\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\t\t\tlabelString: 'Month'\n") + "\t\t\t\t\t\t}\n") + "\t\t\t\t\t}],\n") + "\t\t\t\t\tyAxes: [{\n") + "\t\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\t\tscaleLabel: {\n") + "\t\t\t\t\t\t\tdisplay: true,\n") + "\t\t\t\t\t\t\tlabelString: 'Value'\n") + "\t\t\t\t\t\t}\n") + "\t\t\t\t\t}]\n") + "\t\t\t\t}\n") + "\t\t\t}\n") + "\t\t};\n") + "<br/>") + "\t\twindow.onload = function() {\n") + "\t\t\tvar ctx = document.getElementById('canvas').getContext('2d');\n") + "\t\t\twindow.myLine = new Chart(ctx, config);\n") + "\t\t};\n") + "<br/>") + "\t\tdocument.getElementById('randomizeData').addEventListener('click', function() {\n") + "\t\t\tconfig.data.datasets.forEach(function(dataset) {\n") + "\t\t\t\tdataset.data = dataset.data.map(function() {\n") + "\t\t\t\t\treturn randomScalingFactor();\n") + "\t\t\t\t});\n") + "<br/>") + "\t\t\t});\n") + "<br/>") + "\t\t\twindow.myLine.update();\n") + "\t\t});\n") + "<br/>") + "\t\tvar colorNames = Object.keys(window.chartColors);\n") + "\t\tdocument.getElementById('addDataset').addEventListener('click', function() {\n") + "\t\t\tvar colorName = colorNames[config.data.datasets.length % colorNames.length];\n") + "\t\t\tvar newColor = window.chartColors[colorName];\n") + "\t\t\tvar newDataset = {\n") + "\t\t\t\tlabel: 'Dataset ' + config.data.datasets.length,\n") + "\t\t\t\tbackgroundColor: newColor,\n") + "\t\t\t\tborderColor: newColor,\n") + "\t\t\t\tdata: [],\n") + "\t\t\t\tfill: false\n") + "\t\t\t};\n") + "<br/>") + "\t\t\tfor (var index = 0; index < config.data.labels.length; ++index) {\n") + "\t\t\t\tnewDataset.data.push(randomScalingFactor());\n") + "\t\t\t}\n") + "<br/>") + "\t\t\tconfig.data.datasets.push(newDataset);\n") + "\t\t\twindow.myLine.update();\n") + "\t\t});\n") + "\t";
        s = s.replace("D1D1D1D1D1D1D1D1", getChartDataSeries1());
        s = s.replace("D2D2D2D2D2D2D2D2", getChartDataSeries2());
        s = s.replace("N1N1N1N1N1N1N1N1", getChartNameSeries());
        s = s.replace("My First dataset", getValues1Name());
        s = s.replace("My Second dataset", getValues2Name());
        s = s.replace("Chart.js Line Chart", getChartName());
        return s;
    }

    public void saveSelected() {
        current.setDepartment(sessionController.getDepartment());
        if (getCurrent().getId() != null) {
            if (current.getEncounterDate() == null) {
                current.setEncounterDate(new Date());
            }
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setEncounterDate(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        JsfUtil.addSuccessMessage("Saved");
    }

    public void saveEncounter(PatientEncounter pe) {
        if (pe.getId() != null && pe.getId() > 0) {
            getFacade().edit(pe);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            getFacade().create(pe);
        }
    }

    public void updateComments() {
        //   ////// // System.out.println("updating comments");
        //   ////// // System.out.println("current.getComments() = " + current.getComments());
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
        }
    }

    public void updatePerson() {
        //   ////// // System.out.println("updating person");
        if (current == null) {
            //   ////// // System.out.println("current = " + current);
            return;
        }
        if (current.getPatient() == null) {
            //   ////// // System.out.println("current.getPatient()  = " + current.getPatient());
            return;
        }
        if (current.getPatient().getPerson() == null) {
            //   ////// // System.out.println("current.getPatient().getPerson() = " + current.getPatient().getPerson());
            return;
        }
        getPersonFacade().edit(current.getPatient().getPerson());
        getPatientFacade().edit(current.getPatient());
    }

    public String issueItems() {
        if (current == null) {
            return "";
        }
        getPharmacySaleController().setPatient(current.getPatient());
        getPharmacySaleController().setPatientSearchTab(1);
        getPharmacySaleController().setOpdEncounterComments(current.getComments());
        getPharmacySaleController().setFromOpdEncounter(true);
        getPharmacySaleController().setPatientTabId("tabSearchPt");
//        getPharmacySaleController().getBill().setPatientEncounter(current);
//        getPharmacySaleController().getBill().setPatient(current.getPatient());
        return "/clinical/clinical_pharmacy_sale";
    }

    public String issueServices() {
        if (current == null) {
            return "";
        }
        getBillController().prepareNewBill();
        getBillController().setSearchedPatient(current.getPatient());
        getBillController().setFromOpdEncounter(true);
        getBillController().setOpdEncounterComments(current.getComments());
        getBillController().setPatientSearchTab(1);
        getBillController().setPatientTabId("tabSearchPt");
        getBillController().setReferredBy(doctor);
        //        getPharmacySaleController().getBill().setPatientEncounter(current);
        //        getPharmacySaleController().getBill().setPatient(current.getPatient());
        return "/opd/opd_bill";
    }

    public PatientEncounter getEncounterToDisplay() {
        return encounterToDisplay;
    }

    public void setEncounterToDisplay(PatientEncounter encounterToDisplay) {
        this.encounterToDisplay = encounterToDisplay;
    }

    public PatientEncounter getStartedEncounter() {
        return startedEncounter;
    }

    public void setStartedEncounter(PatientEncounter startedEncounter) {
        this.startedEncounter = startedEncounter;
    }

    public String prepareToDisplayPastVisit() {
        if (current == null) {
            JsfUtil.addErrorMessage("No visit");
            return "";
        }
        if (encounterToDisplay == null) {
            JsfUtil.addErrorMessage("Select Visit");
            return "";
        }
        setCurrent(encounterToDisplay);
        return "";
    }

    public void backToStartingEncounter() {
        if (startedEncounter == null) {
            JsfUtil.addErrorMessage("No visit");
            return;
        }
        setCurrent(startedEncounter);
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public PatientEncounterFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PatientEncounterFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public PatientEncounter getCurrent() {
        if (current == null) {
            current = new PatientEncounter();
            Patient pt = new Patient();
            Person p = new Person();
            pt.setPerson(p);
            current.setPatient(pt);
        }
        return current;
    }

    public void setCurrent(PatientEncounter current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private PatientEncounterFacade getFacade() {
        return ejbFacade;
    }

    public List<PatientEncounter> getItems() {
        return items;
    }

    public String getDiagnosisComments() {
        return diagnosisComments;
    }

    public void setDiagnosisComments(String diagnosisComments) {
        this.diagnosisComments = diagnosisComments;
    }

    public ClinicalFindingValue getRemovingCfv() {
        return removingCfv;
    }

    public void setRemovingCfv(ClinicalFindingValue removingCfv) {
        this.removingCfv = removingCfv;
    }

    public PharmacySaleController getPharmacySaleController() {
        return pharmacySaleController;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = new Date();
            fromDate = CommonFunctions.getStartOfDay(fromDate);
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = new Date();
            toDate = CommonFunctions.getEndOfDay(toDate);
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Doctor getDoctor() {
        return doctor;
    }

    public void setDoctor(Doctor doctor) {
        this.doctor = doctor;
    }

    public ClinicalEntityFacade getClinicalEntityFacade() {
        return clinicalFindingItemFacade;
    }

    public BillController getBillController() {
        return billController;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public PatientInvestigationFacade getPiFacade() {
        return piFacade;
    }

    public List<Bill> getOpdBills() {
        return opdBills;
    }

    public List<PatientInvestigation> getInvestigations() {
        return investigations;
    }

    public List<String> getCompleteStrings() {
        return completeStrings;
    }

    public void setCompleteStrings(List<String> completeStrings) {
        this.completeStrings = completeStrings;
    }

    public List<Bill> getChannelBills() {
        return channelBills;
    }

    public void setChannelBills(List<Bill> channelBills) {
        this.channelBills = channelBills;
    }

    public InvestigationItem getGraphInvestigationItem() {
        return graphInvestigationItem;
    }

    public void setGraphInvestigationItem(InvestigationItem graphInvestigationItem) {
        this.graphInvestigationItem = graphInvestigationItem;
    }

    public List<PatientEncounter> getSelectedItems() {
        return selectedItems;
    }

    public void setSelectedItems(List<PatientEncounter> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public List<Bill> getPharmacyBills() {
        return pharmacyBills;
    }

    public void setPharmacyBills(List<Bill> pharmacyBills) {
        this.pharmacyBills = pharmacyBills;
    }

    public List<ItemUsage> getCurrentEncounterMedicines() {
        return currentEncounterMedicines;
    }

    public void setCurrentEncounterMedicines(List<ItemUsage> currentEncounterMedicines) {
        this.currentEncounterMedicines = currentEncounterMedicines;
    }

    public List<ItemUsage> getCurrentEncounterDiagnosis() {
        return currentEncounterDiagnosis;
    }

    public void setCurrentEncounterDiagnosis(List<ItemUsage> currentEncounterDiagnosis) {
        this.currentEncounterDiagnosis = currentEncounterDiagnosis;
    }

    public List<ClinicalFindingValue> getPatientAllergies() {
        return patientAllergies;
    }

    public void setPatientAllergies(List<ClinicalFindingValue> patientAllergies) {
        this.patientAllergies = patientAllergies;
    }

    public List<ClinicalFindingValue> getPatientMedicines() {
        return patientMedicines;
    }

    public void setPatientMedicines(List<ClinicalFindingValue> patientMedicines) {
        this.patientMedicines = patientMedicines;
    }

    public List<ClinicalFindingValue> getPatientImages() {
        return patientImages;
    }

    public void setPatientImages(List<ClinicalFindingValue> patientImages) {
        this.patientImages = patientImages;
    }

    public List<ClinicalFindingValue> getPatientDiagnoses() {
        return patientDiagnoses;
    }

    public void setPatientDiagnoses(List<ClinicalFindingValue> patientDiagnoses) {
        this.patientDiagnoses = patientDiagnoses;
    }

    public List<ClinicalFindingValue> getPatientDiagnosticImages() {
        return patientDiagnosticImages;
    }

    public void setPatientDiagnosticImages(List<ClinicalFindingValue> patientDiagnosticImages) {
        this.patientDiagnosticImages = patientDiagnosticImages;
    }

    public ClinicalFindingValue getPatientAllergy() {
        if (patientAllergy == null) {
            patientAllergy = new ClinicalFindingValue();
            patientAllergy.setClinicalFindingValueType(ClinicalFindingValueType.PatientAllergy);
        }
        return patientAllergy;
    }

    public void setPatientAllergy(ClinicalFindingValue patientAllergy) {
        this.patientAllergy = patientAllergy;
    }

    public ClinicalFindingValue getPatientMedicine() {
        if (patientMedicine == null) {
            patientMedicine = new ClinicalFindingValue();
            patientMedicine.setClinicalFindingValueType(ClinicalFindingValueType.PatientMedicine);
            Prescription p = new Prescription();
            patientMedicine.setPrescription(p);
        }
        return patientMedicine;
    }

    public void setPatientMedicine(ClinicalFindingValue patientMedicine) {
        this.patientMedicine = patientMedicine;
    }

    public ClinicalFindingValue getPatientImage() {
        if (patientImage == null) {
            patientImage = new ClinicalFindingValue();
            patientImage.setClinicalFindingValueType(ClinicalFindingValueType.PatientImage);
        }
        return patientImage;
    }

    public void setPatientImage(ClinicalFindingValue patientImage) {
        this.patientImage = patientImage;
    }

    public ClinicalFindingValue getPatientDiagnosis() {
        if (patientDiagnosis == null) {
            patientDiagnosis = new ClinicalFindingValue();
            patientDiagnosis.setClinicalFindingValueType(ClinicalFindingValueType.PatientDiagnosis);
        }
        return patientDiagnosis;
    }

    public void setPatientDiagnosis(ClinicalFindingValue patientDiagnosis) {
        this.patientDiagnosis = patientDiagnosis;
    }

    public ClinicalFindingValue getPatientDiagnosticImage() {
        if (patientDiagnosticImage == null) {
            patientDiagnosticImage = new ClinicalFindingValue();
            patientDiagnosticImage.setClinicalFindingValueType(ClinicalFindingValueType.PatientDiagnosticImage);
        }
        return patientDiagnosticImage;
    }

    public void setPatientDiagnosticImage(ClinicalFindingValue patientDiagnosticImage) {
        this.patientDiagnosticImage = patientDiagnosticImage;
    }

    public ClinicalFindingValue getRemovingClinicalFindingValue() {
        return removingClinicalFindingValue;
    }

    public void setRemovingClinicalFindingValue(ClinicalFindingValue removingClinicalFindingValue) {
        this.removingClinicalFindingValue = removingClinicalFindingValue;
        this.removingCfv = removingClinicalFindingValue;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public ClinicalFindingValueFacade getClinicalFindingValueFacade() {
        return clinicalFindingValueFacade;
    }

    public void setClinicalFindingValueFacade(ClinicalFindingValueFacade clinicalFindingValueFacade) {
        this.clinicalFindingValueFacade = clinicalFindingValueFacade;
    }

    public ItemUsageFacade getItemUsageFacade() {
        return itemUsageFacade;
    }

    public void setItemUsageFacade(ItemUsageFacade itemUsageFacade) {
        this.itemUsageFacade = itemUsageFacade;
    }

    public PrescriptionFacade getPrescriptionFacade() {
        return prescriptionFacade;
    }

    public void setPrescriptionFacade(PrescriptionFacade prescriptionFacade) {
        this.prescriptionFacade = prescriptionFacade;
    }

    public List<Bill> getOpdVisits() {
        return opdVisits;
    }

    public void setOpdVisits(List<Bill> opdVisits) {
        this.opdVisits = opdVisits;
    }

    public String getChartNameSeries() {
        return chartNameSeries;
    }

    public void setChartNameSeries(String chartNameSeries) {
        this.chartNameSeries = chartNameSeries;
    }

    public String getChartDataSeries1() {
        return chartDataSeries1;
    }

    public void setChartDataSeries1(String chartDataSeries1) {
        this.chartDataSeries1 = chartDataSeries1;
    }

    public String getChartDataSeries2() {
        return chartDataSeries2;
    }

    public void setChartDataSeries2(String chartDataSeries2) {
        this.chartDataSeries2 = chartDataSeries2;
    }

    public String getChartName() {
        return chartName;
    }

    public void setChartName(String chartName) {
        this.chartName = chartName;
    }

    public String getValues1Name() {
        return values1Name;
    }

    public void setValues1Name(String values1Name) {
        this.values1Name = values1Name;
    }

    public String getValues2Name() {
        return values2Name;
    }

    public void setValues2Name(String values2Name) {
        this.values2Name = values2Name;
    }

    public String getChartString() {
        return chartString;
    }

    public void setChartString(String chartString) {
        this.chartString = chartString;
    }

    public FavouriteController getFavouriteController() {
        return favouriteController;
    }

    public void setFavouriteController(FavouriteController favouriteController) {
        this.favouriteController = favouriteController;
    }

    public ClinicalFindingValue getAdmissionWardMedicine() {
        if (admissionWardMedicine == null) {
            admissionWardMedicine = new ClinicalFindingValue();
            admissionWardMedicine.setClinicalFindingValueType(ClinicalFindingValueType.VisitMedicine);
            Prescription p = new Prescription();
            admissionWardMedicine.setPrescription(p);
        }
        return admissionWardMedicine;
    }

    public void setAdmissionWardMedicine(ClinicalFindingValue admissionWardMedicine) {
        this.admissionWardMedicine = admissionWardMedicine;
    }

    public List<ClinicalFindingValue> getAdmissionWardMedicines() {
        return admissionWardMedicines;
    }

    public void setAdmissionWardMedicines(List<ClinicalFindingValue> admissionWardMedicines) {
        this.admissionWardMedicines = admissionWardMedicines;
    }

    public List<ClinicalFindingValue> getActiveWardMedicines() {
        return activeWardMedicines;
    }

    public void setActiveWardMedicines(List<ClinicalFindingValue> activeWardMedicines) {
        this.activeWardMedicines = activeWardMedicines;
    }

    public List<ClinicalFindingValue> getPastWardMedicines() {
        return pastWardMedicines;
    }

    public void setPastWardMedicines(List<ClinicalFindingValue> pastWardMedicines) {
        this.pastWardMedicines = pastWardMedicines;
    }

    public ClinicalFindingValue getSelectedWardMedicineToOmit() {
        return selectedWardMedicineToOmit;
    }

    public void setSelectedWardMedicineToOmit(ClinicalFindingValue selectedWardMedicineToOmit) {
        this.selectedWardMedicineToOmit = selectedWardMedicineToOmit;
    }

    public String getOmissionReason() {
        return omissionReason;
    }

    public void setOmissionReason(String omissionReason) {
        this.omissionReason = omissionReason;
    }

    public ClinicalFindingValue getSelectedWardMedicineToChange() {
        return selectedWardMedicineToChange;
    }

    public void setSelectedWardMedicineToChange(ClinicalFindingValue selectedWardMedicineToChange) {
        this.selectedWardMedicineToChange = selectedWardMedicineToChange;
    }

    public Double getNewDose() {
        return newDose;
    }

    public void setNewDose(Double newDose) {
        this.newDose = newDose;
    }

    public MeasurementUnit getNewDoseUnit() {
        return newDoseUnit;
    }

    public void setNewDoseUnit(MeasurementUnit newDoseUnit) {
        this.newDoseUnit = newDoseUnit;
    }

    public MeasurementUnit getNewFrequencyUnit() {
        return newFrequencyUnit;
    }

    public void setNewFrequencyUnit(MeasurementUnit newFrequencyUnit) {
        this.newFrequencyUnit = newFrequencyUnit;
    }

    public ClinicalFindingValue getEncounterMedicine() {
        if (encounterMedicine == null) {
            encounterMedicine = new ClinicalFindingValue();
            encounterMedicine.setClinicalFindingValueType(ClinicalFindingValueType.VisitMedicine);
            Prescription p = new Prescription();
            encounterMedicine.setPrescription(p);
        }
        return encounterMedicine;
    }

    public ClinicalFindingValue getDischargeMedicine() {
        if (dischargeMedicine == null) {
            dischargeMedicine = new ClinicalFindingValue();
            dischargeMedicine.setClinicalFindingValueType(ClinicalFindingValueType.VisitDischargeMedicine);
            Prescription p = new Prescription();
            dischargeMedicine.setPrescription(p);
        }
        return dischargeMedicine;
    }

    public void setEncounterMedicine(ClinicalFindingValue encounterMedicine) {
        this.encounterMedicine = encounterMedicine;
    }

    public List<ClinicalFindingValue> getEncounterMedicines() {
        return encounterMedicines;
    }

    public void setEncounterMedicines(List<ClinicalFindingValue> encounterMedicines) {
        this.encounterMedicines = encounterMedicines;
    }

    public List<ClinicalFindingValue> getEncounterDiagnosticImages() {
        return encounterDiagnosticImages;
    }

    public void setEncounterDiagnosticImages(List<ClinicalFindingValue> encounterDiagnosticImages) {
        this.encounterDiagnosticImages = encounterDiagnosticImages;
    }

    public List<ClinicalFindingValue> getEncounterDiagnoses() {
        if (encounterDiagnoses == null) {
            encounterDiagnoses = new ArrayList<>();
        }
        return encounterDiagnoses;
    }

    public void setEncounterDiagnoses(List<ClinicalFindingValue> encounterDiagnoses) {
        this.encounterDiagnoses = encounterDiagnoses;
    }

    public List<ClinicalFindingValue> getEncounterInvestigations() {
        return encounterInvestigations;
    }

    public void setEncounterInvestigations(List<ClinicalFindingValue> encounterInvestigations) {
        this.encounterInvestigations = encounterInvestigations;
    }

    public List<ClinicalFindingValue> getEncounterImages() {
        return encounterImages;
    }

    public void setEncounterImages(List<ClinicalFindingValue> encounterImages) {
        this.encounterImages = encounterImages;
    }

    private List<ClinicalFindingValue> fillEncounterFindingValues(PatientEncounter encounter) {
        return fillCurrentEncounterFindingValues(encounter, null);
    }

    private List<ClinicalFindingValue> fillEncounterInvestigations(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitInvestigation);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    private List<ClinicalFindingValue> fillEncounterProcedures(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitProcedure);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    private List<ClinicalFindingValue> fillEncounterDiagnoses(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitDiagnosis);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillEncounterImages(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitImage);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillEncounterDiagnosticImages(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitDiagnosticImage);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    private List<ClinicalFindingValue> fillEncounterDiadnosticImages(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitDiagnosticImage);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    private List<ClinicalFindingValue> fillEncounterDocuments(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitDocument);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    private List<ClinicalFindingValue> fillEncounterPrescreptions(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitPrescription);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    public ClinicalFindingValue getEncounterDiagnosticImage() {
        return encounterDiagnosticImage;
    }

    public void setEncounterDiagnosticImage(ClinicalFindingValue encounterDiagnosticImage) {
        this.encounterDiagnosticImage = encounterDiagnosticImage;
    }

    public ClinicalFindingValue getEncounterDiagnosis() {
        return encounterDiagnosis;
    }

    public void setEncounterDiagnosis(ClinicalFindingValue encounterDiagnosis) {
        this.encounterDiagnosis = encounterDiagnosis;
    }

    public ClinicalFindingValue getEncounterImage() {
        if (encounterImage == null) {
            encounterImage = new ClinicalFindingValue();
            encounterImage.setClinicalFindingValueType(ClinicalFindingValueType.VisitImage);
            if (current != null) {
                encounterImage.setEncounter(current);
                if (current.getPatient() != null) {
                    encounterImage.setPatient(current.getPatient());
                }
                if (current.getPatient().getPerson() != null) {
                    encounterImage.setPerson(current.getPatient().getPerson());
                }
            }
        }
        return encounterImage;
    }

    public void setEncounterImage(ClinicalFindingValue encounterImage) {
        this.encounterImage = encounterImage;
    }

    public ClinicalFindingValue getEncounterInvestigation() {
        if (encounterInvestigation == null) {
            encounterInvestigation = new ClinicalFindingValue();
            encounterInvestigation.setEncounter(current);
            encounterInvestigation.setClinicalFindingValueType(ClinicalFindingValueType.VisitInvestigation);
            if (current != null) {
                encounterInvestigation.setPatient(current.getPatient());
            }
            if (current.getPatient() != null) {
                encounterInvestigation.setPerson(current.getPatient().getPerson());
            }
        }
        return encounterInvestigation;
    }

    public void setEncounterInvestigation(ClinicalFindingValue encounterInvestigation) {
        this.encounterInvestigation = encounterInvestigation;
    }

    public ClinicalFindingValue getEncounterMedicalFitnessCertificate() {
        return encounterMedicalFitnessCertificate;
    }

    public void setEncounterMedicalFitnessCertificate(ClinicalFindingValue encounterMedicalFitnessCertificate) {
        this.encounterMedicalFitnessCertificate = encounterMedicalFitnessCertificate;
    }

    public ClinicalFindingValue getEncounterMedicalCertificate() {
        return encounterMedicalCertificate;
    }

    public void setEncounterMedicalCertificate(ClinicalFindingValue encounterMedicalCertificate) {
        this.encounterMedicalCertificate = encounterMedicalCertificate;
    }

    public ClinicalFindingValue getEncounterReferral() {
        return encounterReferral;
    }

    public void setEncounterReferral(ClinicalFindingValue encounterReferral) {
        this.encounterReferral = encounterReferral;
    }

    public ClinicalFindingValue getEncounterPrescreption() {
        return encounterPrescreption;
    }

    public void setEncounterPrescreption(ClinicalFindingValue encounterPrescreption) {
        this.encounterPrescreption = encounterPrescreption;
    }

    public List<ClinicalFindingValue> getEncounterDocuments() {
        return encounterDocuments;
    }

    public void setEncounterDocuments(List<ClinicalFindingValue> encounterDocuments) {
        this.encounterDocuments = encounterDocuments;
    }

    public List<ClinicalFindingValue> getEncounterPrescreptions() {
        return encounterPrescreptions;
    }

    public void setEncounterPrescreptions(List<ClinicalFindingValue> encounterPrescreptions) {
        this.encounterPrescreptions = encounterPrescreptions;
    }

    public List<Bill> getPatientBills() {
        return patientBills;
    }

    public void setPatientBills(List<Bill> patientBills) {
        this.patientBills = patientBills;
    }

    public List<ClinicalFindingValue> getEncounterProcedures() {
        return encounterProcedures;
    }

    public void setEncounterProcedures(List<ClinicalFindingValue> encounterProcedures) {
        this.encounterProcedures = encounterProcedures;
    }

    public ClinicalFindingValue getEncounterProcedure() {
        if (encounterProcedure == null) {
            encounterProcedure = new ClinicalFindingValue();
            encounterProcedure.setEncounter(current);
            encounterProcedure.setClinicalFindingValueType(ClinicalFindingValueType.VisitProcedure);
            if (current != null) {
                encounterProcedure.setPatient(current.getPatient());
            }
            if (current.getPatient() != null) {
                encounterProcedure.setPerson(current.getPatient().getPerson());
            }
        }
        return encounterProcedure;
    }

    public void setEncounterProcedure(ClinicalFindingValue encounterProcedure) {
        this.encounterProcedure = encounterProcedure;
    }

    public List<ClinicalFindingValue> getEncounterFindingValues() {
        if (encounterFindingValues == null) {
            encounterFindingValues = fillEncounterFindingValues(current);
            if (encounterFindingValues == null) {
                encounterFindingValues = new ArrayList<>();
            }
        }
        return encounterFindingValues;
    }

    public void setEncounterFindingValues(List<ClinicalFindingValue> encounterFindingValues) {
        this.encounterFindingValues = encounterFindingValues;
    }

    // uploadPhoto() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    // oncaptureVisitPhoto() not reproduced: its real signature needs org.primefaces.event.CaptureEvent — no equivalent in the target stack.

    // getUploadedFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setUploadedFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public List<DocumentTemplate> getUserDocumentTemplates() {
        return userDocumentTemplates;
    }

    public void setUserDocumentTemplates(List<DocumentTemplate> userDocumentTemplates) {
        this.userDocumentTemplates = userDocumentTemplates;
    }

    public DocumentTemplate getSelectedDocumentTemplate() {
        return selectedDocumentTemplate;
    }

    public void setSelectedDocumentTemplate(DocumentTemplate selectedDocumentTemplate) {
        this.selectedDocumentTemplate = selectedDocumentTemplate;
    }

    public int getInpatientClinicalDataTabIndex() {
        return inpatientClinicalDataTabIndex;
    }

    public void setInpatientClinicalDataTabIndex(int inpatientClinicalDataTabIndex) {
        this.inpatientClinicalDataTabIndex = inpatientClinicalDataTabIndex;
    }

    public List<ClinicalFindingValue> getDischargeMedicines() {
        if (dischargeMedicines == null) {
            dischargeMedicines = new ArrayList<>();
        }
        return dischargeMedicines;
    }

    public void setDischargeMedicines(List<ClinicalFindingValue> dischargeMedicines) {
        this.dischargeMedicines = dischargeMedicines;
    }

    public void setDischargeMedicine(ClinicalFindingValue dischargeMedicine) {
        this.dischargeMedicine = dischargeMedicine;
    }

    public Upload getSelectedDiagnosisCardTemplate() {
        return selectedDiagnosisCardTemplate;
    }

    public void setSelectedDiagnosisCardTemplate(Upload selectedDiagnosisCardTemplate) {
        this.selectedDiagnosisCardTemplate = selectedDiagnosisCardTemplate;
    }

    public Upload getSelectedDiagnosisCard() {
        return selectedDiagnosisCard;
    }

    public void setSelectedDiagnosisCard(Upload selectedDiagnosisCard) {
        this.selectedDiagnosisCard = selectedDiagnosisCard;
    }

    public String getDiagnosisCardText() {
        return diagnosisCardText;
    }

    public void setDiagnosisCardText(String diagnosisCardText) {
        this.diagnosisCardText = diagnosisCardText;
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToDiagnosisCards(PatientEncounter admission) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDiagnosisCards — see lower::lir's module docs");
    }

    public List<DocumentTemplate> getDiagnosisCardTemplates() {
        if (diagnosisCardTemplates == null) {
            diagnosisCardTemplates = documentTemplateController.fillByType(DocumentTemplateType.InpatientDiagnosisCard);
        }
        return diagnosisCardTemplates;
    }

    public void refreshDiagnosisCardTemplates() {
        diagnosisCardTemplates = documentTemplateController.fillByType(DocumentTemplateType.InpatientDiagnosisCard);
    }

    // TODO(body: retention_calls_stubbed_member:fillCurrentPatientLists)
    public String navigateToInpatientLetters(PatientEncounter admission) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInpatientLetters — see lower::lir's module docs");
    }

    private void clearInvalidSelectedLetterTemplate() {
        if (selectedDocumentTemplate != null
                && (letterTemplates == null || !letterTemplates.contains(selectedDocumentTemplate))) {
            selectedDocumentTemplate = null;
        }
    }

    public List<EncounterCreditCompany> getEncounterCreditCompanies() {
        if (encounterCreditCompanies == null) {
            refreshEncounterCreditCompanies();
        }
        return encounterCreditCompanies;
    }

    public void refreshEncounterCreditCompanies() {
        String jpql = ("select ecc from EncounterCreditCompany ecc " + "where ecc.retired = false and ecc.patientEncounter = :pe ") + "order by ecc.id asc";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", current);
        encounterCreditCompanies = encounterCreditCompanyFacade.findByJpql(jpql, params);
        if (encounterCreditCompanies == null) {
            encounterCreditCompanies = new ArrayList<>();
        }
        if (encounterCreditCompanies.size() == 1) {
            selectedEncounterCreditCompanyId = encounterCreditCompanies.get(0).getId();
        } else {
            selectedEncounterCreditCompanyId = null;
        }
    }

    public Long getSelectedEncounterCreditCompanyId() {
        return selectedEncounterCreditCompanyId;
    }

    public void setSelectedEncounterCreditCompanyId(Long selectedEncounterCreditCompanyId) {
        this.selectedEncounterCreditCompanyId = selectedEncounterCreditCompanyId;
    }

    private boolean requiresCreditCompanySelection() {
        return ((encounterCreditCompanies != null) && (encounterCreditCompanies.size() > 1)) && (getSelectedEncounterCreditCompany() == null);
    }

    private EncounterCreditCompany getSelectedEncounterCreditCompany() {
        if (selectedEncounterCreditCompanyId == null || encounterCreditCompanies == null) {
            return null;
        }
        for (EncounterCreditCompany ecc : encounterCreditCompanies) {
            if (ecc.getId() != null && ecc.getId().equals(selectedEncounterCreditCompanyId)) {
                return ecc;
            }
        }
        return null;
    }

    public List<DocumentTemplate> getLetterTemplates() {
        if (letterTemplates == null) {
            letterTemplates = documentTemplateController.fillByType(DocumentTemplateType.InpatientLetter);
        }
        return letterTemplates;
    }

    public void refreshLetterTemplates() {
        letterTemplates = documentTemplateController.fillByType(DocumentTemplateType.InpatientLetter);
        clearInvalidSelectedLetterTemplate();
    }

    public boolean isEditingDiagnosisCard() {
        return editingDiagnosisCard;
    }

    public void setEditingDiagnosisCard(boolean editingDiagnosisCard) {
        this.editingDiagnosisCard = editingDiagnosisCard;
    }

    public void toggleEditingDiagnosisCard() {
        editingDiagnosisCard = !editingDiagnosisCard;
    }

    private List<PatientEncounter> fillAssessmentsForEncounter(PatientEncounter encounter) {
        if (encounter == null || encounter.getId() == null) {
            return new ArrayList<>();
        }
        java.util.Map<String, Object> m = new HashMap<>();
        m.put("parent", encounter);
        m.put("type", PatientEncounterType.ClinicalAssessment);
        m.put("ret", false);
        String sql = "select e from PatientEncounter e "
                + "where e.parentEncounter=:parent "
                + "and e.patientEncounterType=:type "
                + "and e.retired=:ret "
                + "order by e.encounterDateTime asc";
        List<PatientEncounter> result = ejbFacade.findByJpql(sql, m);
        return result != null ? result : new ArrayList<>();
    }

    public String buildVitalSeries(List<PatientEncounter> assessments, Function<PatientEncounter, String> extractor) {
        if (assessments == null || assessments.isEmpty()) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        for (PatientEncounter a : assessments) {
            String val = extractor.apply(a);
            if (val != null && !val.trim().isEmpty()) {
                if (sb.length() > 0) {
                    sb.append(", ");
                }
                sb.append(val.trim());
            }
        }
        return sb.toString();
    }

    public String getEmailRecipient() {
        return emailRecipient;
    }

    public void setEmailRecipient(String emailRecipient) {
        this.emailRecipient = emailRecipient;
    }

    public void prepareDocumentEmailDialog() {
        if ((encounterReferral == null) || (encounterReferral.getLobValue() == null)) {
            JsfUtil.addErrorMessage("No document selected or document content is empty");
            return;
        }
        emailRecipient = resolveDefaultEmailRecipient();
    }

    private String resolveDefaultEmailRecipient() {
        EncounterCreditCompany selected = getSelectedEncounterCreditCompany();
        if (selected != null && selected.getInstitution() != null) {
            String e = validEmailOrNull(selected.getInstitution().getEmail());
            if (e != null) {
                return e;
            }
        }
        if (encounterCreditCompanies != null) {
            for (EncounterCreditCompany ecc : encounterCreditCompanies) {
                if (ecc.getInstitution() != null) {
                    String e = validEmailOrNull(ecc.getInstitution().getEmail());
                    if (e != null) {
                        return e;
                    }
                }
            }
        }
        if (current != null && current.getPatient() != null && current.getPatient().getPerson() != null) {
            String e = validEmailOrNull(current.getPatient().getPerson().getEmail());
            if (e != null) {
                return e;
            }
        }
        if (current != null && current.getGuardian() != null) {
            String e = validEmailOrNull(current.getGuardian().getEmail());
            if (e != null) {
                return e;
            }
        }
        return "";
    }

    private String validEmailOrNull(String value) {
        if (value == null) {
            return null;
        }
        String v = value.trim();
        return !v.isEmpty() && CommonFunctions.isValidEmail(v) ? v : null;
    }

    public com.divudi.domain.core.data.EmailAttachment toEmailAttachment(ClinicalFindingValue letterOrCard) {
        if (letterOrCard == null || letterOrCard.getLobValue() == null || letterOrCard.getLobValue().isEmpty()) {
            return null;
        }
        String name = letterOrCard.getStringValue() != null && !letterOrCard.getStringValue().trim().isEmpty()
                ? letterOrCard.getStringValue().trim() : "Document";
        name = name.replaceAll("[^a-zA-Z0-9.-]", "_");
        return new com.divudi.domain.core.data.EmailAttachment(
                name + ".html",
                "text/html",
                java.util.Base64.getEncoder().encodeToString(letterOrCard.getLobValue().getBytes(java.nio.charset.StandardCharsets.UTF_8)));
    }

    public void sendDocumentEmail() {
        if (encounterReferral == null || encounterReferral.getLobValue() == null) {
            JsfUtil.addErrorMessage("No document selected or document content is empty");
            return;
        }
        if (emailRecipient == null || emailRecipient.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter recipient email");
            return;
        }
        String recipient = emailRecipient.trim();
        if (!CommonFunctions.isValidEmail(recipient)) {
            JsfUtil.addErrorMessage("Please enter a valid email address");
            return;
        }

        String subject = encounterReferral.getStringValue() != null
                ? encounterReferral.getStringValue() : "Inpatient Document";
        String body = encounterReferral.getLobValue();

        com.divudi.core.entity.AppEmail email = new com.divudi.core.entity.AppEmail();
        email.setCreatedAt(new Date());
        email.setCreater(sessionController.getLoggedUser());
        email.setReceipientEmail(recipient);
        email.setMessageSubject(subject);
        email.setMessageBody(body);
        email.setDepartment(sessionController.getLoggedUser().getDepartment());
        email.setInstitution(sessionController.getLoggedUser().getInstitution());
        email.setPatientEncounter(current);
        email.setMessageType(com.divudi.domain.core.data.MessageType.InpatientClinicalDocument);
        email.setSentSuccessfully(false);
        email.setPending(true);
        emailFacade.create(email);

        try {
            boolean success = emailManagerEjb.sendEmail(
                    Collections.singletonList(recipient),
                    body,
                    subject,
                    true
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
            JsfUtil.addErrorMessage("Sending Email Failed");
        }
    }

    // downloadAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public static class WardMedicineTimelineEntry implements Serializable {

        public WardMedicineTimelineEntry(ClinicalFindingValue medicine) {
            this.medicine = medicine;
            this.administration = null;
        }

        public WardMedicineTimelineEntry(MedicationAdministrationRecord administration) {
            this.medicine = null;
            this.administration = administration;
        }
        private static final long serialVersionUID = 1L;
        private final ClinicalFindingValue medicine;
        private final MedicationAdministrationRecord administration;

        public ClinicalFindingValue getMedicine() {
            return medicine;
        }

        public MedicationAdministrationRecord getAdministration() {
            return administration;
        }

        public boolean isAdministrationEvent() {
            return administration != null;
        }
    }
}
