package com.divudi.adapters.out.legacy.bean.clinical;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.lab.CommonReportItemController;
import com.divudi.adapters.out.legacy.bean.lab.PatientReportController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.OptionValueType;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.domain.core.data.clinical.ClinicalFindingValueType;
import com.divudi.domain.core.data.clinical.DocumentTemplateType;
import com.divudi.adapters.out.legacy.core.data.clinical.IssuableMedicineSuggestion;
import com.divudi.domain.core.data.clinical.PrescriptionTemplateType;
import com.divudi.domain.core.data.inward.PatientEncounterType;
import com.divudi.domain.core.data.lab.InvestigationResultForGraph;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.ConfigOption;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.clinical.ClinicalEntity;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.clinical.DocumentTemplate;
import com.divudi.core.entity.clinical.ItemUsage;
import com.divudi.core.entity.clinical.Prescription;
import com.divudi.core.entity.clinical.PrescriptionTemplate;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationItem;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientReportItemValue;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.ClinicalEntityFacade;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import com.divudi.adapters.out.legacy.core.facade.ConfigOptionFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemUsageFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.PrescriptionFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.bean.clinical.ClinicalField;

// TODO(field: ui_component_library_type_not_emitted: bloodPressureChartModel: LineChartModel)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PatientEncounterController implements Serializable {

    public PatientEncounterController() {
    }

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
    PatientInvestigationFacade piFacade;

    @Autowired
    @Lazy
    private ItemUsageFacade itemUsageFacade;

    @Autowired
    @Lazy
    private PrescriptionFacade prescriptionFacade;

    @Autowired
    @Lazy
    InvestigationItemFacade investigationItemFacade;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    ConfigOptionFacade configOptionFacade;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    @Inject
    PharmacySaleController pharmacySaleController;

    @Inject
    BillController billController;

    @Inject
    DocumentTemplateController documentTemplateController;

    @Inject
    SearchController searchController;

    @Inject
    CommonReportItemController commonReportItemController;

    @Inject
    private PatientReportController patientReportController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Inject
    DepartmentController departmentController;

    List<String> completeStrings = null;

    private static final long serialVersionUID = 1L;

    private List<PatientEncounter> selectedItems;

    private PatientEncounter current;

    private List<PatientEncounter> items = null;

    List<PatientEncounter> encounters;

    @Inject
    private FavouriteController favouriteController;

    private Patient patient;

    private List<DocumentTemplate> userDocumentTemplates;

    private DocumentTemplate selectedDocumentTemplate;

    private Date medicalCertificateFromDate;

    private Date medicalCertificateToDate;

    private ClinicalFindingValue patientAllergy;

    private ClinicalFindingValue patientMedicine;

    private ClinicalFindingValue patientImage;

    private ClinicalFindingValue patientDiagnosis;

    private ClinicalFindingValue patientProcedure;

    private ClinicalFindingValue patientDiagnosticImage;

    private ClinicalFindingValue removingClinicalFindingValue;

    private List<ClinicalFindingValue> patientClinicalFindingValues;

    private List<ClinicalFindingValue> patientAllergies;

    private List<ClinicalFindingValue> patientMedicines;

    private List<ClinicalFindingValue> patientImages;

    private List<ClinicalFindingValue> patientDiagnoses;

    private List<ClinicalFindingValue> patientProcedures;

    private List<ClinicalFindingValue> patientDiagnosticImages;

    private ClinicalFindingValue encounterMedicine;

    private ClinicalFindingValue encounterDiagnosticImage;

    private ClinicalFindingValue encounterDiagnosis;

    private ClinicalFindingValue encounterImage;

    private ClinicalFindingValue encounterInvestigation;

    private ClinicalFindingValue encounterProcedure;

    private ClinicalFindingValue encounterMedicalFitnessCertificate;

    private ClinicalFindingValue encounterMedicalCertificate;

    private ClinicalFindingValue encounterReferral;

    private ClinicalFindingValue encounterPrescreption;

    private ClinicalFindingValue encounterPlanOfAction;

    private ClinicalFindingValue encounterInvestigationResult;

    private List<ClinicalFindingValue> encounterMedicines;

    private List<ClinicalFindingValue> encounterDiagnosticImages;

    private List<ClinicalFindingValue> encounterDiagnoses;

    private List<ClinicalFindingValue> encounterImages;

    private List<ClinicalFindingValue> encounterInvestigations;

    private List<ClinicalFindingValue> encounterProcedures;

    private List<ClinicalFindingValue> encounterDocuments;

    private List<ClinicalFindingValue> encounterPrescreptions;

    private List<ClinicalFindingValue> encounterFindingValues;

    private List<ClinicalFindingValue> encounterPlanOfActions;

    private List<ClinicalFindingValue> encounterInvestigationResults;

    private PatientInvestigation currentPtIx;

    private ClinicalFindingValue currentEIResult;

    private PatientReport currentPatientReport;

    private Investigation currentReportInvestigation;

    private BillItem currentBillItem;

    private Bill bill;

    private List<ClinicalFindingValue> pastPatientMedicineHistory;

    private List<ItemUsage> currentEncounterMedicines;

    private List<ItemUsage> currentEncounterDiagnosis;

    private List<Bill> patientBills;

    private List<Bill> opdBills;

    private List<Bill> opdVisits;

    private List<Bill> pharmacyBills;

    private List<Bill> channelBills;

    private List<PatientInvestigation> investigations;

    private List<PatientInvestigation> patientInvestigations;

    private String selectText = "";

    private Item diagnosis;

    private String diagnosisComments;

    private Investigation investigation;

    private ClinicalFindingValue removingCfv;

    private List<IssuableMedicineSuggestion> issuableSuggestions;

    private Department defaultOutdoorPharmacy;

    private Department defaultIndoorPharmacy;

    private List<Department> pharmacyDepartments;

    private PatientEncounter encounterToDisplay;

    private PatientEncounter startedEncounter;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Department department;

    private Doctor doctor;

    private Institution referralInstitution;

    private Staff referralDoctor;

    private String chartNameSeries;

    private String chartDataSeries1;

    private String chartDataSeries2;

    private String chartName;

    private String values1Name;

    private String values2Name;

    private String chartString;

    private InvestigationItem graphInvestigationItem;

    private static final String CARD_BR = "\u0001";

    private List<Object[]> bmiWeightData = new ArrayList<>();

    private List<Object[]> investigationChartData = new ArrayList<>();

    private InvestigationItem selectedInvestigationItem;

    private Long patientJourneyTimelinePatientId;

    private Date patientRegistrationDate;

    private List<Object[]> opdVisitEvents = new ArrayList<>();

    private List<Object[]> admissionStartEvents = new ArrayList<>();

    private List<Object[]> admissionEndEvents = new ArrayList<>();

    private List<Object[]> labEvents = new ArrayList<>();

    private List<Object[]> surgeryEvents = new ArrayList<>();
    // TODO(methods_dropped_legacy_signature: getImage, downloadAsWordDocument, uploadPhoto, oncaptureVisitPhoto, getUploadedFile, setUploadedFile, getBloodPressureChartModel, setBloodPressureChartModel)

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("emr/opd_visit");
        metadata.setPageName("OPD Visit");
        metadata.setDescription("OPD patient encounter and prescription management");
        metadata.setControllerClass("PatientEncounterController");
        metadata.addConfigOption(new ConfigOptionInfo("Default Outdoor Pharmacy Department", "Default pharmacy department for resolving issuable outdoor medicines during prescription", OptionScope.DEPARTMENT));
        metadata.addConfigOption(new ConfigOptionInfo("Default Indoor Pharmacy Department", "Default pharmacy department for resolving issuable indoor medicines during prescription", OptionScope.DEPARTMENT));
        metadata.addConfigOption(new ConfigOptionInfo("Long Date Format", "Date format pattern used for displaying dates", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to page configuration", "Config button visibility"));
        pageMetadataRegistry.registerPage(metadata);
    }

    public List<ClinicalFindingValue> getEncounterPlanOfActions() {
        return encounterPlanOfActions;
    }

    public void setEncounterPlanOfActions(List<ClinicalFindingValue> encounterPlanOfActions) {
        this.encounterPlanOfActions = encounterPlanOfActions;
    }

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

    public void addPlanOfAction() {
        if (current == null) {
            JsfUtil.addErrorMessage("Please select a visit");
            return;
        }
        if (encounterPlanOfAction == null) {
            JsfUtil.addErrorMessage("Please select a plan of action");
            return;
        }
        if (encounterPlanOfAction.getItemValue() == null) {
            JsfUtil.addErrorMessage("Please select a plan of action");
            return;
        }
        if (encounterPlanOfAction.getId() == null) {
            clinicalFindingValueFacade.create(encounterPlanOfAction);
        } else {
            clinicalFindingValueFacade.edit(encounterPlanOfAction);
        }

        current.getClinicalFindingValues().add(encounterPlanOfAction);
        getFacade().edit(current);

        getEncounterFindingValues().add(encounterPlanOfAction);
        setEncounterPlanOfActions(fillPlanOfAction(current));

        encounterPlanOfAction = null;

        JsfUtil.addSuccessMessage("Plan of Action added");
    }

    public void saveEncounterReferral() {
        if (encounterReferral == null) {
            JsfUtil.addErrorMessage("Nothing to save");
            return;
        }
        // Shown unescaped on the visit and card pages: keep formatting only
        encounterReferral.setLobValue(com.divudi.adapters.out.legacy.core.util.CardHtmlSanitizer.sanitizeExistingForStorage(encounterReferral.getLobValue()));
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
        encounterReferral.setLobValue(com.divudi.adapters.out.legacy.core.util.CardHtmlSanitizer.sanitizeExistingForStorage(encounterReferral.getLobValue()));
        encounterReferral.setRetired(true);
        encounterDocuments.remove(encounterReferral);
        if (encounterReferral.getId() == null) {
            clinicalFindingValueFacade.create(encounterReferral);
            JsfUtil.addSuccessMessage("Removed");
        } else {
            clinicalFindingValueFacade.edit(encounterReferral);
            JsfUtil.addSuccessMessage("Removed");
        }
    }

    // downloadAsWordDocument() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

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

    public void createNewResultReport(ClinicalFindingValue pf) {
        currentPtIx = createPatientInvestigation(pf);
        patientReportController.setCurrentPtIx(currentPtIx);
        patientReportController.createNewReport(currentPtIx);
        pf.setPatientReport(patientReportController.getCurrentPatientReport());
    }

    public void addEncounterInvestigationResults() {
        if (current == null) {
            JsfUtil.addErrorMessage("Please select a visit");
            return;
        }
        if (encounterInvestigationResult == null) {
            JsfUtil.addErrorMessage("Please select a test");
            return;
        }
        if (encounterInvestigationResult.getItemValue() == null) {
            JsfUtil.addErrorMessage("Please select an investigation");
            return;
        }
        if (encounterInvestigationResult.getId() == null) {
            clinicalFindingValueFacade.create(encounterInvestigationResult);
        } else {
            clinicalFindingValueFacade.edit(encounterInvestigationResult);
        }
        current.getClinicalFindingValues().add(encounterInvestigationResult);
        getFacade().edit(current);

        getEncounterFindingValues().add(encounterInvestigationResult);
        setEncounterInvestigationResults(fillEncounterInvestigationResults(current));
        createNewResultReport(encounterInvestigationResult);
        clinicalFindingValueFacade.edit(encounterInvestigationResult);
        encounterInvestigationResult = null;
        JsfUtil.addSuccessMessage("Investigation Report added");
    }

    public PatientInvestigation createPatientInvestigation(ClinicalFindingValue pf) {
        PatientInvestigation pi = new PatientInvestigation();
        if (pf.getClinicalFindingValueType() != ClinicalFindingValueType.VisitInvestigationResult) {
            return pi;
        }
        pi.setCreatedAt(Calendar.getInstance().getTime());
        pi.setCreater(sessionController.getLoggedUser());
        pi.setApproved(Boolean.FALSE);
        pi.setCancelled(Boolean.FALSE);
        pi.setCollected(Boolean.TRUE);
        pi.setReceived(Boolean.TRUE);
        pi.setDataEntered(Boolean.FALSE);
        pi.setInvestigation((Investigation) pf.getItemValue());
        pi.setOutsourced(Boolean.FALSE);
        pi.setEncounter(pf.getEncounter());
        pi.setPatient(pf.getPatient());
        pi.setPerformed(Boolean.FALSE);
        pi.setPrinted(Boolean.FALSE);
        pi.setPrinted(Boolean.FALSE);
        pi.setReceived(Boolean.TRUE);
        pi.setRetired(false);
//        createBillItemForPatientInvestigation(pi);
        if (pi.getId() == null) {
            getPiFacade().create(pi);
        }

        return pi;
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
        ClinicalFindingValue dx = new ClinicalFindingValue();
        dx.setItemValue(diagnosis);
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

    // TODO(body: retention_calls_stubbed_member:updateOrGeneratePrescription)
    public void fillMedicines(Patient patient) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillMedicines — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateOrGeneratePrescription)
    public void addFavouriteMedicines(Patient patient) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addFavouriteMedicines — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateOrGeneratePrescription)
    public void addFavouriteDiagnosis() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addFavouriteDiagnosis — see lower::lir's module docs");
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

    // TODO(body: retention_calls_stubbed_member:fillBills)
    public void fillCurrentPatientLists(Patient patient) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillCurrentPatientLists — see lower::lir's module docs");
    }

    public void fillCurrentEncounterLists(PatientEncounter encounter) {
        encounterFindingValues = fillCurrentEncounterFindingValues(encounter, null);
        encounterMedicines = fillEncounterMedicines(encounter);
        encounterInvestigations = fillEncounterInvestigations(encounter);
        encounterProcedures = fillEncounterProcedures(encounter);
        encounterDiagnoses = fillEncounterDiagnoses(encounter);
        encounterImages = fillEncounterImages(encounter);
        encounterDiagnosticImages = fillEncounterDiadnosticImages(encounter);
        encounterDocuments = fillEncounterDocuments(encounter);
        encounterPrescreptions = fillEncounterPrescreptions(encounter);
        encounterPlanOfActions = fillPlanOfAction(encounter);
        encounterInvestigationResults = fillEncounterInvestigationResults(encounter);
        defaultOutdoorPharmacy = null;
        defaultIndoorPharmacy = null;
        pharmacyDepartments = null;
        refreshIssuableSuggestions();
    }

    // TODO(body: retention_unresolved_qualified_name)
    private static String cardText(String s) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cardText — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:cardText)
    public String generateDocumentFromTemplate(DocumentTemplate t, PatientEncounter e) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDocumentFromTemplate — see lower::lir's module docs");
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
        Map<String, Object> before = allergyAuditMap(getRemovingClinicalFindingValue());
        getRemovingClinicalFindingValue().setRetired(true);
        clinicalFindingValueFacade.edit(getRemovingClinicalFindingValue());
        auditService.logAudit(before, allergyAuditMap(getRemovingClinicalFindingValue()), sessionController.getLoggedUser(),
                "ClinicalFindingValue", "Patient Allergy Removed", getRemovingClinicalFindingValue().getId());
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

    public void removePatientProcedure() {
        if (getRemovingClinicalFindingValue() == null) {
            JsfUtil.addErrorMessage("Select Procedure");
            return;
        }
        getRemovingClinicalFindingValue().setRetired(true);
        clinicalFindingValueFacade.edit(getRemovingClinicalFindingValue());
        getPatientProcedures().remove(getRemovingClinicalFindingValue());
        setRemovingClinicalFindingValue(null);
    }

    private Map<String, Object> allergyAuditMap(ClinicalFindingValue pa) {
        Map<String, Object> m = new HashMap<>();
        if (pa == null) {
            return m;
        }
        m.put("allergyType", pa.getAllergyTypeLabel());
        m.put("allergy", pa.getAllergyName());
        m.put("value", pa.getAllergyRemark());
        m.put("retired", pa.isRetired());
        if (pa.getPatient() != null) {
            m.put("patientId", pa.getPatient().getId());
        }
        return m;
    }

    public void addPatientAllergy() {
        String allergyError = getPatientAllergy().validateAllergyInputs();
        if (allergyError != null) {
            JsfUtil.addErrorMessage(allergyError);
            return;
        }
        getPatientAllergy().applyAllergyInputs();
        getPatientAllergy().setPatient(patient);
        clinicalFindingValueFacade.createAndFlush(getPatientAllergy());
        auditService.logAudit(null, allergyAuditMap(getPatientAllergy()), sessionController.getLoggedUser(),
                "ClinicalFindingValue", "Patient Allergy Added", getPatientAllergy().getId());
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

    public void addPatientProcedure() {
        if (getPatientProcedure().getItemValue() == null) {
            JsfUtil.addErrorMessage("Select Surgery");
            return;
        }
        getPatientProcedure().setPatient(patient);
        getPatientProcedure().setClinicalFindingValueType(ClinicalFindingValueType.PatientProcedure);
        clinicalFindingValueFacade.create(getPatientProcedure());
        getPatientProcedures().add(getPatientProcedure());
        setPatientProcedure(null);
        JsfUtil.addSuccessMessage("Added");
    }

    public void addPatientMedicine() {
        if (getPatientMedicine().getPrescription().getItem() == null) {
            JsfUtil.addErrorMessage("Select Medicine");
            return;
        }
        getPatientMedicine().setPatient(patient);
        getPatientMedicine().setClinicalFindingValueType(ClinicalFindingValueType.PatientMedicine);
        prescriptionFacade.create(getPatientMedicine().getPrescription());
        clinicalFindingValueFacade.create(getPatientMedicine());
        getPatientMedicines().add(getPatientMedicine());
        setPatientMedicine(null);
        JsfUtil.addSuccessMessage("Added");
    }

    // TODO(body: retention_calls_stubbed_member:updateOrGeneratePrescription)
    public void addEncounterMedicine() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addEncounterMedicine — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateOrGeneratePrescription)
    public void refreshPrescription() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refreshPrescription — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateDocumentFromTemplate)
    private void updateOrGeneratePrescription() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateOrGeneratePrescription — see lower::lir's module docs");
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
        removingCfv.setRetired(true);
        clinicalFindingValueFacade.edit(removingCfv);

        saveSelected();

        getEncounterFindingValues().remove(removingCfv);
        fillCurrentEncounterLists(current);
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

    public void removeEncounterInvestigationResult() {
        removeCfv();
        encounterInvestigations = fillEncounterInvestigationResults(current);
    }

    public void removeEncounterMedicine() {
        removeCfv();
        encounterMedicines = fillEncounterMedicines(current);
        refreshIssuableSuggestions();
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

    // TODO(body: retention_legacy_framework_type)
    public void generateBloodPressureChart() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBloodPressureChart — see lower::lir's module docs");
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

    public void refreshIssuableSuggestions() {
        issuableSuggestions = new ArrayList<>();
        Department outdoorPharmacy = resolveDefaultOutdoorPharmacy();
        Department indoorPharmacy = resolveDefaultIndoorPharmacy();
        if (outdoorPharmacy == null && indoorPharmacy == null) {
            return;
        }
        if (encounterMedicines == null || encounterMedicines.isEmpty()) {
            return;
        }
        for (ClinicalFindingValue cfv : encounterMedicines) {
            if (cfv == null || cfv.getPrescription() == null || cfv.getPrescription().getItem() == null) {
                continue;
            }
            Prescription rx = cfv.getPrescription();
            boolean indoor = rx.isIndoor();
            Department pharmacy = indoor ? indoorPharmacy : outdoorPharmacy;
            if (pharmacy == null) {
                continue;
            }
            Item prescribedItem = rx.getItem();
            List<Amp> amps = pharmacyBean.resolveAmps(prescribedItem);
            if (amps == null || amps.isEmpty()) {
                continue;
            }
            for (Amp amp : amps) {
                IssuableMedicineSuggestion suggestion = new IssuableMedicineSuggestion();
                suggestion.setAmp(amp);
                suggestion.setSourceCfv(cfv);
                suggestion.setIssueUnit(amp.getIssueUnit());
                double qty = pharmacyBean.calculateIssueQuantity(rx, amp);
                suggestion.setCalculatedIssueQty(qty);
                double stock = pharmacyBean.getItemStockQty(amp, pharmacy);
                suggestion.setAvailableStock(stock);
                suggestion.setInStock(stock > 0);
                boolean sameDf = false;
                if (prescribedItem.getDosageForm() != null && amp.getDosageForm() != null) {
                    sameDf = prescribedItem.getDosageForm().equals(amp.getDosageForm());
                }
                suggestion.setSameDosageForm(sameDf);
                String display = amp.getName();
                if (prescribedItem.getName() != null) {
                    display = prescribedItem.getName() + " → " + amp.getName();
                }
                suggestion.setDisplayText(display);
                suggestion.setSelected(false);
                issuableSuggestions.add(suggestion);
            }
        }
        // Sort: same dosage form first, then in-stock first
        issuableSuggestions.sort((a, b) -> {
            if (a.isSameDosageForm() != b.isSameDosageForm()) {
                return a.isSameDosageForm() ? -1 : 1;
            }
            if (a.isInStock() != b.isInStock()) {
                return a.isInStock() ? -1 : 1;
            }
            return Double.compare(b.getAvailableStock(), a.getAvailableStock());
        });
        // Auto-select the best (first in-stock, same dosage form) per source CFV
        java.util.Set<Long> selectedCfvIds = new java.util.HashSet<>();
        for (IssuableMedicineSuggestion s : issuableSuggestions) {
            if (s.getSourceCfv() != null && s.getSourceCfv().getId() != null) {
                Long cfvId = s.getSourceCfv().getId();
                if (!selectedCfvIds.contains(cfvId) && s.isInStock() && s.isSameDosageForm()) {
                    s.setSelected(true);
                    selectedCfvIds.add(cfvId);
                }
            }
        }
    }

    private Department resolvePharmacyFromConfig(String configKey) {
        Department currentDept = sessionController.getDepartment();
        if (currentDept == null) {
            return null;
        }
        ConfigOption option = configOptionController
                .getOptionValueByKeyForDepartment(configKey, currentDept);
        if (option != null && option.getOptionValue() != null && !option.getOptionValue().trim().isEmpty()) {
            try {
                Long deptId = Long.parseLong(option.getOptionValue().trim());
                return departmentFacade.find(deptId);
            } catch (NumberFormatException e) {
                // Invalid config value
            }
        }
        return null;
    }

    public Department resolveDefaultOutdoorPharmacy() {
        if (defaultOutdoorPharmacy == null) {
            defaultOutdoorPharmacy = resolvePharmacyFromConfig("Default Outdoor Pharmacy Department");
        }
        return defaultOutdoorPharmacy;
    }

    public Department resolveDefaultIndoorPharmacy() {
        if (defaultIndoorPharmacy == null) {
            defaultIndoorPharmacy = resolvePharmacyFromConfig("Default Indoor Pharmacy Department");
        }
        return defaultIndoorPharmacy;
    }

    public void saveDefaultOutdoorPharmacy() {
        savePharmacyConfig("Default Outdoor Pharmacy Department", defaultOutdoorPharmacy);
        issuableSuggestions = null;
        refreshIssuableSuggestions();
        JsfUtil.addSuccessMessage("Default outdoor pharmacy saved");
        debugIssuableSuggestions();
    }

    public void saveDefaultIndoorPharmacy() {
        savePharmacyConfig("Default Indoor Pharmacy Department", defaultIndoorPharmacy);
        issuableSuggestions = null;
        refreshIssuableSuggestions();
        JsfUtil.addSuccessMessage("Default indoor pharmacy saved");
        debugIssuableSuggestions();
    }

    private void debugIssuableSuggestions() {
        if (encounterMedicines == null || encounterMedicines.isEmpty()) {
            JsfUtil.addWarningMessage("Debug: No encounter medicines found");
            return;
        }
        for (ClinicalFindingValue cfv : encounterMedicines) {
            if (cfv == null || cfv.getPrescription() == null || cfv.getPrescription().getItem() == null) {
                JsfUtil.addWarningMessage("Debug: CFV with null prescription/item");
                continue;
            }
            Prescription rx = cfv.getPrescription();
            Item item = rx.getItem();
            List<Amp> amps = pharmacyBean.resolveAmps(item);
            JsfUtil.addWarningMessage("Debug: " + item.getName() + " (" + item.getClass().getSimpleName()
                    + ") indoor=" + rx.isIndoor() + " → " + (amps != null ? amps.size() : 0) + " AMPs");
        }
        JsfUtil.addWarningMessage("Debug: issuableSuggestions size=" + (issuableSuggestions != null ? issuableSuggestions.size() : "null"));
    }

    private void savePharmacyConfig(String configKey, Department dept) {
        Department currentDept = sessionController.getDepartment();
        if (currentDept == null) {
            return;
        }
        ConfigOption option = configOptionController
                .getOptionValueByKeyForDepartment(configKey, currentDept);
        if (option == null) {
            option = new ConfigOption();
            option.setOptionKey(configKey);
            option.setScope(OptionScope.DEPARTMENT);
            option.setDepartment(currentDept);
            option.setValueType(OptionValueType.LONG);
            option.setCreatedAt(new java.util.Date());
            option.setCreater(sessionController.getLoggedUser());
        }
        option.setOptionValue(dept != null ? String.valueOf(dept.getId()) : "");
        if (option.getId() == null) {
            configOptionFacade.create(option);
        } else {
            configOptionFacade.edit(option);
        }
    }

    public List<Department> getPharmacyDepartments() {
        if (pharmacyDepartments == null) {
            pharmacyDepartments = departmentController.getInstitutionDepatrments(sessionController.getInstitution(), DepartmentType.Pharmacy);
        }
        return pharmacyDepartments;
    }

    public List<IssuableMedicineSuggestion> getIssuableSuggestions() {
        return issuableSuggestions;
    }

    public void setIssuableSuggestions(List<IssuableMedicineSuggestion> issuableSuggestions) {
        this.issuableSuggestions = issuableSuggestions;
    }

    public Department getDefaultOutdoorPharmacy() {
        if (defaultOutdoorPharmacy == null) {
            resolveDefaultOutdoorPharmacy();
        }
        return defaultOutdoorPharmacy;
    }

    public void setDefaultOutdoorPharmacy(Department defaultOutdoorPharmacy) {
        this.defaultOutdoorPharmacy = defaultOutdoorPharmacy;
    }

    public Department getDefaultIndoorPharmacy() {
        if (defaultIndoorPharmacy == null) {
            resolveDefaultIndoorPharmacy();
        }
        return defaultIndoorPharmacy;
    }

    public void setDefaultIndoorPharmacy(Department defaultIndoorPharmacy) {
        this.defaultIndoorPharmacy = defaultIndoorPharmacy;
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

    public Institution getReferralInstitution() {
        return referralInstitution;
    }

    public void setReferralInstitution(Institution referralInstitution) {
        this.referralInstitution = referralInstitution;
    }

    public Staff getReferralDoctor() {
        return referralDoctor;
    }

    public void setReferralDoctor(Staff referralDoctor) {
        this.referralDoctor = referralDoctor;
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
        clearPatientJourneyTimeline();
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

    public ClinicalFindingValue getEncounterMedicine() {
        if (encounterMedicine == null) {
            encounterMedicine = new ClinicalFindingValue();
            encounterMedicine.setClinicalFindingValueType(ClinicalFindingValueType.VisitMedicine);
            Prescription p = new Prescription();
            encounterMedicine.setPrescription(p);
        }
        return encounterMedicine;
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

    private List<ClinicalFindingValue> fillEncounterInvestigationResults(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitInvestigationResult);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    private List<ClinicalFindingValue> fillEncounterProcedures(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.VisitProcedure);
        return loadCurrentEncounterFindingValues(encounter, clinicalFindingValueTypes);
    }

    public List<ClinicalFindingValue> fillEncounterDiagnoses(PatientEncounter encounter) {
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
        List<ClinicalFindingValue> vs = new ArrayList<>();
        if (encounterFindingValues == null) {
            encounterFindingValues = fillEncounterFindingValues(encounter);
        }
        if (encounterFindingValues == null) {
            encounterFindingValues = new ArrayList<>();
        }
        for (ClinicalFindingValue v : encounterFindingValues) {
            if (v == null) {
                continue;
            }
            if (v.getClinicalFindingValueType() == ClinicalFindingValueType.VisitPrescription) {
                vs.add(v);
                continue;
            }
            // Legacy prescriptions were persisted with a null or VisitDocument type;
            // recognise them through their document template type instead.
            boolean legacyType = v.getClinicalFindingValueType() == null
                    || v.getClinicalFindingValueType() == ClinicalFindingValueType.VisitDocument;
            if (legacyType && v.getDocumentTemplate() != null
                    && v.getDocumentTemplate().getType() == DocumentTemplateType.Prescription) {
                vs.add(v);
            }
        }
        return vs;
    }

    private List<ClinicalFindingValue> fillPlanOfAction(PatientEncounter encounter) {
        List<ClinicalFindingValueType> clinicalFindingValueTypes = new ArrayList<>();
        clinicalFindingValueTypes.add(ClinicalFindingValueType.PlanOfAction);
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

    public String getEncounterReferralContentForDisplay() {
        if (encounterReferral == null || encounterReferral.getLobValue() == null) {
            return "";
        }
        // Old wholly-escaped documents are decoded once; markup documents keep escaped text as text
        return com.divudi.adapters.out.legacy.core.util.CardHtmlSanitizer.sanitize(
                com.divudi.adapters.out.legacy.core.util.CardHtmlSanitizer.decodeLegacy(encounterReferral.getLobValue()));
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

    public ClinicalFindingValue getEncounterPlanOfAction() {
        if (encounterPlanOfAction == null) {
            encounterPlanOfAction = new ClinicalFindingValue();
            encounterPlanOfAction.setEncounter(current);
            encounterPlanOfAction.setClinicalFindingValueType(ClinicalFindingValueType.PlanOfAction);
            if (current != null) {
                encounterPlanOfAction.setPatient(current.getPatient());
            }
            if (current.getPatient() != null) {
                encounterPlanOfAction.setPerson(current.getPatient().getPerson());
            }
        }
        return encounterPlanOfAction;
    }

    public void setEncounterPlanOfAction(ClinicalFindingValue encounterPlanOfAction) {
        this.encounterPlanOfAction = encounterPlanOfAction;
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
        if (userDocumentTemplates == null) {
            userDocumentTemplates = documentTemplateController.fillAllItems(sessionController.getLoggedUser());
        }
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

    public Date getMedicalCertificateFromDate() {
        return medicalCertificateFromDate;
    }

    public void setMedicalCertificateFromDate(Date medicalCertificateFromDate) {
        this.medicalCertificateFromDate = medicalCertificateFromDate;
    }

    public Date getMedicalCertificateToDate() {
        return medicalCertificateToDate;
    }

    public void setMedicalCertificateToDate(Date medicalCertificateToDate) {
        this.medicalCertificateToDate = medicalCertificateToDate;
    }

    public void refreshUserDocumentTemplates() {
        userDocumentTemplates = null;
        userDocumentTemplates = documentTemplateController.fillAllItems(sessionController.getLoggedUser());
        JsfUtil.addSuccessMessage("Document templates refreshed successfully");
    }

    public boolean isSelectedTemplateMedicalCertificate() {
        if ((selectedDocumentTemplate == null) || (selectedDocumentTemplate.getType() == null)) {
            return false;
        }
        return selectedDocumentTemplate.getType() == DocumentTemplateType.MedicalCertificate;
    }

    public boolean isSelectedTemplateReferral() {
        if ((selectedDocumentTemplate == null) || (selectedDocumentTemplate.getType() == null)) {
            return false;
        }
        return selectedDocumentTemplate.getType() == DocumentTemplateType.Referral;
    }

    public boolean hasDefaultPrescriptionTemplate() {
        if (userDocumentTemplates == null) {
            return false;
        }
        for (DocumentTemplate dt : userDocumentTemplates) {
            if (dt.isDefaultTemplate() && dt.getType() == DocumentTemplateType.Prescription) {
                return true;
            }
        }
        return false;
    }

    public String getPrescriptionWarningMessage() {
        if (!hasDefaultPrescriptionTemplate()) {
            return "No default prescription template is configured. Please set up a default prescription template in EMR Settings.";
        }
        return null;
    }

    public ClinicalFindingValue getEncounterInvestigationResult() {
        if (encounterInvestigationResult == null) {
            encounterInvestigationResult = new ClinicalFindingValue();
            encounterInvestigationResult.setEncounter(current);
            encounterInvestigationResult.setClinicalFindingValueType(ClinicalFindingValueType.VisitInvestigationResult);
            if (current != null) {
                encounterInvestigationResult.setPatient(current.getPatient());
            }
            if (current.getPatient() != null) {
                encounterInvestigationResult.setPerson(current.getPatient().getPerson());
            }
        }
        if (getCurrentBillItem().getItem() == null) {
            getCurrentBillItem().setItem(encounterInvestigationResult.getItemValue());
        }
        return encounterInvestigationResult;
    }

    public void setEncounterInvestigationResult(ClinicalFindingValue encounterInvestigationResult) {
        this.encounterInvestigationResult = encounterInvestigationResult;
    }

    public List<ClinicalFindingValue> getEncounterInvestigationResults() {
        return encounterInvestigationResults;
    }

    public void setEncounterInvestigationResults(List<ClinicalFindingValue> encounterInvestigationResults) {
        this.encounterInvestigationResults = encounterInvestigationResults;
    }

    public PatientInvestigation getCurrentPtIx() {
        return currentPtIx;
    }

    public void setCurrentPtIx(PatientInvestigation currentPtIx) {
        if (currentPtIx == null) {
            if (currentPatientReport != null) {
                currentPtIx = currentPatientReport.getPatientInvestigation();
            }
        }
        this.currentPtIx = currentPtIx;
    }

    public PatientReport getCurrentPatientReport() {
        return currentPatientReport;
    }

    public void setCurrentPatientReport(PatientReport currentPatientReport) {
        this.currentPatientReport = currentPatientReport;
    }

    public CommonReportItemController getCommonReportItemController() {
        return commonReportItemController;
    }

    public void setCommonReportItemController(CommonReportItemController commonReportItemController) {
        this.commonReportItemController = commonReportItemController;
    }

    public PatientReportController getPatientReportController() {
        return patientReportController;
    }

    public void setPatientReportController(PatientReportController patientReportController) {
        this.patientReportController = patientReportController;
    }

    public Investigation getCurrentReportInvestigation() {
        return currentReportInvestigation;
    }

    public void setCurrentReportInvestigation(Investigation currentReportInvestigation) {
        this.currentReportInvestigation = currentReportInvestigation;
    }

    public ClinicalFindingValue getCurrentEIResult() {
        if (currentEIResult == null) {
            currentEIResult = getEncounterInvestigationResult();
        }
        return currentEIResult;
    }

    public void setCurrentEIResult(ClinicalFindingValue currentEIResult) {
        this.currentEIResult = currentEIResult;
    }

    public List<ClinicalFindingValue> fillPastPatientDiagnosisHistory(PatientEncounter encounter) {
        List<ClinicalFindingValue> vs;
        Map<String, Object> m = new HashMap<>();
        m.put("p", encounter);
        m.put("ret", false);
        m.put("ts", ClinicalFindingValueType.VisitDiagnosis);
        String sql;
        sql = ((("Select e " + " from ClinicalFindingValue e ") + " where e.encounter = :p ") + " and e.retired = :ret ") + " and e.clinicalFindingValueType = :ts ";
        sql += " order by e.orderNo";
        vs = clinicalFindingValueFacade.findByJpql(sql, m);
        if (vs == null) {
            vs = new ArrayList<>();
        }
        return vs;
    }

    public List<ClinicalFindingValue> fillPastPatientPlanOfActionHistory(PatientEncounter encounter) {
        List<ClinicalFindingValue> vs;
        Map<String, Object> m = new HashMap<>();
        m.put("p", encounter);
        m.put("ret", false);
        m.put("ts", ClinicalFindingValueType.PlanOfAction);
        String sql;
        sql = ((("Select e " + " from ClinicalFindingValue e ") + " where e.encounter = :p ") + " and e.retired = :ret ") + " and e.clinicalFindingValueType = :ts ";
        sql += " order by e.orderNo";
        vs = clinicalFindingValueFacade.findByJpql(sql, m);
        if (vs == null) {
            vs = new ArrayList<>();
        }
        return vs;
    }

    public List<ClinicalFindingValue> fillPastPatientInvestigationsHistory(PatientEncounter encounter) {
        List<ClinicalFindingValue> vs;
        Map<String, Object> m = new HashMap<>();
        m.put("p", encounter);
        m.put("ret", false);
        m.put("ts", ClinicalFindingValueType.VisitInvestigation);
        String sql;
        sql = ((("Select e " + " from ClinicalFindingValue e ") + " where e.encounter = :p ") + " and e.retired = :ret ") + " and e.clinicalFindingValueType = :ts ";
        sql += " order by e.orderNo";
        vs = clinicalFindingValueFacade.findByJpql(sql, m);
        if (vs == null) {
            vs = new ArrayList<>();
        }
        return vs;
    }

    public List<ClinicalFindingValue> fillPastPatientMedicineHistory(PatientEncounter encounter) {
        Map<String, Object> m = new HashMap<>();
        m.put("p", encounter);
        m.put("ret", false);
        m.put("ts", ClinicalFindingValueType.VisitMedicine);
        String sql;
        sql = ((("Select e " + " from ClinicalFindingValue e ") + " where e.encounter = :p ") + " and e.retired = :ret ") + " and e.clinicalFindingValueType = :ts ";
        sql += " order by e.orderNo";
        pastPatientMedicineHistory = clinicalFindingValueFacade.findByJpql(sql, m);
        if (pastPatientMedicineHistory == null) {
            pastPatientMedicineHistory = new ArrayList<>();
        }
        return pastPatientMedicineHistory;
    }

    // TODO(body: retention_calls_stubbed_member:updateOrGeneratePrescription)
    public void fillMedicinesFromPastVisitHistory() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillMedicinesFromPastVisitHistory — see lower::lir's module docs");
    }

    public List<ClinicalFindingValue> getPastPatientMedicineHistory() {
        return pastPatientMedicineHistory;
    }

    public void setPastPatientMedicineHistory(List<ClinicalFindingValue> pastPatientMedicineHistory) {
        this.pastPatientMedicineHistory = pastPatientMedicineHistory;
    }

    // TODO(body: retention_calls_stubbed_member:updateOrGeneratePrescription)
    public void fillMedicinesFromPastVisitHistory(ClinicalFindingValue cli) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillMedicinesFromPastVisitHistory — see lower::lir's module docs");
    }

    public BillItem getCurrentBillItem() {
        if (currentBillItem == null) {
            currentBillItem = new BillItem();
            currentBillItem.setQty(1.0);
        }
        return currentBillItem;
    }

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
    }

    public Bill getBill() {
        if (bill == null) {
            bill = new Bill();
            Bill b = new Bill();
            bill.setBilledBill(b);
        }
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public List<PatientInvestigation> getPatientInvestigations() {
        if (patientInvestigations == null) {
            patientInvestigations = new ArrayList<>();
        }
        return patientInvestigations;
    }

    public void setPatientInvestigations(List<PatientInvestigation> patientInvestigations) {
        this.patientInvestigations = patientInvestigations;
    }

    public ClinicalFindingValue getPatientProcedure() {
        if (patientProcedure == null) {
            patientProcedure = new ClinicalFindingValue();
            patientProcedure.setClinicalFindingValueType(ClinicalFindingValueType.PatientProcedure);
        }
        return patientProcedure;
    }

    public void setPatientProcedure(ClinicalFindingValue patientProcedure) {
        this.patientProcedure = patientProcedure;
    }

    public List<ClinicalFindingValue> getPatientProcedures() {
        if (patientProcedures == null) {
            patientProcedures = new ArrayList<>();
        }
        return patientProcedures;
    }

    public void setPatientProcedures(List<ClinicalFindingValue> patientProcedures) {
        this.patientProcedures = patientProcedures;
    }

    public List<Object[]> getBloodPressureData() {
        if ((current == null) || (current.getPatient() == null)) {
            return new ArrayList<>();
        }
        Map<String, Object> params = new HashMap<>();
        params.put("patient", current.getPatient());
        String jpql = (("SELECT e.encounterDate, e.sbp, e.dbp FROM PatientEncounter e " + "WHERE e.patient = :patient ") + "AND (e.sbp IS NOT NULL OR e.dbp IS NOT NULL) ") + "ORDER BY e.encounterDate ASC";
        return ejbFacade.findObjectArrayByJpql(jpql, params, null);
    }

    public void generateBmiWeightChart() {
        if ((current == null) || (current.getPatient() == null)) {
            return;
        }
        Map<String, Object> params = new HashMap<>();
        params.put("patient", current.getPatient());
        String jpql = (("SELECT e.encounterDate, e.weight, e.bmi FROM PatientEncounter e " + "WHERE e.patient = :patient ") + "AND (e.weight IS NOT NULL OR e.bmi IS NOT NULL) ") + "ORDER BY e.encounterDate ASC";
        bmiWeightData = ejbFacade.findObjectArrayByJpql(jpql, params, null);
    }

    public List<Object[]> getBmiWeightData() {
        return bmiWeightData;
    }

    public void generateInvestigationChart() {
        if (current == null || current.getPatient() == null || selectedInvestigationItem == null) {
            investigationChartData = new ArrayList<>();
            return;
        }

        // High-performance DTO query using selected InvestigationItem
        Map<String, Object> params = new HashMap<>();
        params.put("pt", current.getPatient().getId());
        params.put("invItem", selectedInvestigationItem.getId());

        String jpql = "SELECT priv.doubleValue, priv.strValue, priv.patientReport.approveAt "
                + "FROM PatientReportItemValue priv "
                + "WHERE priv.patient.id = :pt "
                + "AND priv.investigationItem.id = :invItem "
                + "AND priv.patientReport.approveAt IS NOT NULL "
                + "AND (priv.doubleValue IS NOT NULL OR priv.strValue IS NOT NULL) "
                + "ORDER BY priv.patientReport.approveAt ASC";

        try {
            List<Object[]> rawData = ejbFacade.findObjectArrayByJpql(jpql, params, null);
            investigationChartData = new ArrayList<>();

            for (Object[] row : rawData) {
                try {
                    Double doubleVal = (Double) row[0];
                    String strVal = (String) row[1];
                    Date approveDate = (Date) row[2];

                    // Get numeric value with fallback logic
                    Double finalValue = null;
                    if (doubleVal != null) {
                        finalValue = doubleVal;
                    } else if (strVal != null && !strVal.trim().isEmpty()) {
                        try {
                            finalValue = Double.valueOf(strVal.trim());
                        } catch (NumberFormatException e) {
                            continue; // Skip non-numeric string values
                        }
                    }

                    // Add to chart data if value and date are available
                    if (finalValue != null && approveDate != null) {
                        Object[] chartRecord = {approveDate, finalValue};
                        investigationChartData.add(chartRecord);
                    }
                } catch (Exception e) {
                    // Skip problematic records
                    continue;
                }
            }
        } catch (Exception e) {
            investigationChartData = new ArrayList<>();
        }
    }

    public List<Object[]> getInvestigationChartData() {
        return investigationChartData;
    }

    public InvestigationItem getSelectedInvestigationItem() {
        return selectedInvestigationItem;
    }

    public void setSelectedInvestigationItem(InvestigationItem selectedInvestigationItem) {
        this.selectedInvestigationItem = selectedInvestigationItem;
    }

    private void clearPatientJourneyTimeline() {
        patientJourneyTimelinePatientId = null;
        patientRegistrationDate = null;
        opdVisitEvents = new ArrayList<>();
        admissionStartEvents = new ArrayList<>();
        admissionEndEvents = new ArrayList<>();
        labEvents = new ArrayList<>();
        surgeryEvents = new ArrayList<>();
    }

    public void generatePatientJourneyTimeline() {
        clearPatientJourneyTimeline();

        if (patient == null) {
            return;
        }

        patientJourneyTimelinePatientId = patient.getId();
        patientRegistrationDate = patient.getCreatedAt();

        Map<String, Object> patientOnlyParams = new HashMap<>();
        patientOnlyParams.put("patient", patient);

        Map<String, Object> opdParams = new HashMap<>(patientOnlyParams);
        opdParams.put("patientEncounterType", PatientEncounterType.OpdVisit);
        String opdJpql = "SELECT e.encounterDate, e.id FROM PatientEncounter e "
                + "WHERE e.patient = :patient AND e.patientEncounterType = :patientEncounterType "
                + "AND e.retired = false AND e.encounterDate IS NOT NULL ORDER BY e.encounterDate ASC";
        List<Object[]> opd = ejbFacade.findObjectArrayByJpql(opdJpql, opdParams, null);
        if (opd != null) {
            opdVisitEvents = opd;
        }

        String admJpql = "SELECT a.dateOfAdmission, a.timeOfAdmission, a.fromTime, "
                + "a.dateOfDischarge, a.timeOfDischarge, a.toTime, a.bhtNo "
                + "FROM Admission a "
                + "WHERE a.patient = :patient AND a.retired = false "
                + "ORDER BY coalesce(a.dateOfAdmission, a.timeOfAdmission, a.fromTime) ASC";
        List<Object[]> admissions = ejbFacade.findObjectArrayByJpql(admJpql, patientOnlyParams, null);
        if (admissions != null) {
            for (Object[] row : admissions) {
                Date startDate = firstNonNullDate((Date) row[0], (Date) row[1], (Date) row[2]);
                Date endDate   = firstNonNullDate((Date) row[3], (Date) row[4], (Date) row[5]);
                String bhtNo   = (String) row[6];
                if (startDate != null) {
                    admissionStartEvents.add(new Object[]{startDate, bhtNo});
                }
                if (endDate != null) {
                    admissionEndEvents.add(new Object[]{endDate, bhtNo});
                }
            }
        }

        String labJpql = "SELECT pi.sampledAt, pi.orderedAt, pi.createdAt, pi.id "
                + "FROM PatientInvestigation pi WHERE pi.patient = :patient AND pi.retired = false "
                + "AND (pi.cancelled = false OR pi.cancelled IS NULL) "
                + "ORDER BY coalesce(pi.sampledAt, pi.orderedAt, pi.createdAt) ASC";
        List<Object[]> labs = ejbFacade.findObjectArrayByJpql(labJpql, patientOnlyParams, null);
        if (labs != null) {
            for (Object[] row : labs) {
                Date labDate = firstNonNullDate((Date) row[0], (Date) row[1], (Date) row[2]);
                if (labDate != null) {
                    labEvents.add(new Object[]{labDate, row[3]});
                }
            }
        }

        Map<String, Object> surgeryParams = new HashMap<>(patientOnlyParams);
        surgeryParams.put("billType", BillType.SurgeryBill);
        String surgJpql = "SELECT b.createdAt, b.billDate, b.id FROM Bill b "
                + "WHERE b.patient = :patient AND b.billType = :billType "
                + "AND b.retired = false AND b.cancelled = false "
                + "ORDER BY coalesce(b.createdAt, b.billDate) ASC";
        List<Object[]> surgs = ejbFacade.findObjectArrayByJpql(surgJpql, surgeryParams, null);
        if (surgs != null) {
            for (Object[] row : surgs) {
                Date surgeryDate = firstNonNullDate((Date) row[0], (Date) row[1]);
                if (surgeryDate != null) {
                    surgeryEvents.add(new Object[]{surgeryDate, row[2]});
                }
            }
        }

        // Registration must be the earliest point on the timeline: clamp to the
        // earliest dated event across all categories when createdAt is missing/later.
        Date earliestEvent = minDate(
                earliestEventDate(opdVisitEvents),
                earliestEventDate(admissionStartEvents),
                earliestEventDate(admissionEndEvents),
                earliestEventDate(labEvents),
                earliestEventDate(surgeryEvents));
        if (earliestEvent != null && (patientRegistrationDate == null || earliestEvent.before(patientRegistrationDate))) {
            patientRegistrationDate = earliestEvent;
        }
    }

    private static Date earliestEventDate(List<Object[]> events) {
        if (events == null || events.isEmpty() || events.get(0)[0] == null) {
            return null;
        }
        return (Date) events.get(0)[0];
    }

    private static Date minDate(Date... dates) {
        Date min = null;
        if (dates == null) {
            return null;
        }
        for (Date d : dates) {
            if (d != null && (min == null || d.before(min))) {
                min = d;
            }
        }
        return min;
    }

    private static Date firstNonNullDate(Date... dates) {
        if (dates == null) {
            return null;
        }
        for (Date d : dates) {
            if (d != null) {
                return d;
            }
        }
        return null;
    }

    public boolean isPatientJourneyTimelineReadyForCurrentPatient() {
        return (((patient != null) && (patient.getId() != null)) && patient.getId().equals(patientJourneyTimelinePatientId)) && (patientRegistrationDate != null);
    }

    public Date getPatientRegistrationDate() {
        return patientRegistrationDate;
    }

    public List<Object[]> getOpdVisitEvents() {
        return opdVisitEvents;
    }

    public List<Object[]> getAdmissionStartEvents() {
        return admissionStartEvents;
    }

    public List<Object[]> getAdmissionEndEvents() {
        return admissionEndEvents;
    }

    public List<Object[]> getLabEvents() {
        return labEvents;
    }

    public List<Object[]> getSurgeryEvents() {
        return surgeryEvents;
    }

    public List<InvestigationItem> completeInvestigationItems(String query) {
        if (query == null || query.trim().length() < 2) {
            return new ArrayList<>();
        }

        Map<String, Object> params = new HashMap<>();
        params.put("query", "%" + query.trim().toUpperCase() + "%");

        // Select only Value, Calculation for ixitvts
        List<InvestigationItemType> ixitvts = new ArrayList<>();
        ixitvts.add(InvestigationItemType.Value);
        ixitvts.add(InvestigationItemType.Calculation);
        params.put("ixitvts", ixitvts);

        String jpql = "SELECT i "
                + "FROM InvestigationItem i "
                + "WHERE i.retired = false "
                + "AND UPPER(i.name) LIKE :query "
                + "AND i.ixItemType IN :ixitvts "
                + "AND i.item IS NOT NULL "
                + "ORDER BY i.name";

        try {
            List<InvestigationItem> results = investigationItemFacade.findByJpql(jpql, params);

            if (results != null && results.size() > 20) {
                return results.subList(0, 20);
            }

            return results != null ? results : new ArrayList<>();
        } catch (Exception e) {
            return new ArrayList<>();
        }
    }

    // getBloodPressureChartModel() not reproduced: its real signature needs org.primefaces.model.charts.line.LineChartModel — no equivalent in the target stack.

    // setBloodPressureChartModel() not reproduced: its real signature needs org.primefaces.model.charts.line.LineChartModel — no equivalent in the target stack.

    // TODO(nested_supertype_dropped: Converter)
    public static class PatientEncounterConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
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
