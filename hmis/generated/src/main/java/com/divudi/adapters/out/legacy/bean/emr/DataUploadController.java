package com.divudi.adapters.out.legacy.bean.emr;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import com.divudi.core.entity.Area; import com.divudi.core.entity.Category; import com.divudi.core.entity.Consultant; import com.divudi.core.entity.Department; import com.divudi.core.entity.Doctor; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item; import com.divudi.core.entity.ItemFee; import com.divudi.core.entity.Patient; import com.divudi.core.entity.PatientEncounter; import com.divudi.core.entity.Route; import com.divudi.core.entity.Staff;
import java.util.*;
import org.apache.poi.ss.usermodel.*;

import com.divudi.adapters.out.legacy.bean.clinical.ClinicalEntityController;
import com.divudi.adapters.out.legacy.bean.clinical.DiagnosisController;
import com.divudi.adapters.out.legacy.bean.clinical.PatientEncounterController;
import com.divudi.adapters.out.legacy.bean.common.AgencyController;
import com.divudi.bean.common.AreaController;
import com.divudi.bean.common.CategoryController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConsultantController;
import com.divudi.adapters.out.legacy.bean.common.CreditCompanyController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.DoctorController;
import com.divudi.bean.common.DoctorSpecialityController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.FeeValueController;
import com.divudi.bean.common.InstitutionController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.ItemFeeController;
import com.divudi.bean.common.ItemFeeManager;
import com.divudi.bean.common.PatientController;
import com.divudi.bean.common.RelationController;
import com.divudi.bean.common.RouteController;
import com.divudi.bean.common.ServiceController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.SpecialityController;
import com.divudi.adapters.out.legacy.bean.hr.StaffController;
import com.divudi.adapters.out.legacy.bean.lab.CollectingCentreController;
import com.divudi.adapters.out.legacy.bean.lab.InvestigationCategoryController;
import com.divudi.adapters.out.legacy.bean.lab.InvestigationController;
import com.divudi.adapters.out.legacy.bean.lab.InvestigationTubeController;
import com.divudi.adapters.out.legacy.bean.lab.MachineController;
import com.divudi.adapters.out.legacy.bean.lab.SampleController;
import com.divudi.adapters.out.legacy.bean.membership.MembershipSchemeController;
import com.divudi.adapters.out.legacy.bean.pharmacy.AmpController;
import com.divudi.adapters.out.legacy.bean.pharmacy.AtmController;
import com.divudi.adapters.out.legacy.bean.pharmacy.MeasurementUnitController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyDirectPurchaseController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyPurchaseController;
import com.divudi.adapters.out.legacy.bean.pharmacy.VmpController;
import com.divudi.adapters.out.legacy.bean.pharmacy.VtmController;
import com.divudi.domain.core.data.CollectingCentrePaymentMethod;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.EncounterType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.InstitutionType;
import com.divudi.core.data.ItemLight;
import com.divudi.domain.core.data.Sex;
import com.divudi.domain.core.data.SymanticHyrachi;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.dataStructure.PharmacyImportCol;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.clinical.ClinicalEntity;
import com.divudi.core.entity.inward.InwardService;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationTube;
import com.divudi.core.entity.lab.Machine;
import com.divudi.core.entity.lab.Sample;
import com.divudi.core.entity.membership.MembershipScheme;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.Atm;
import com.divudi.core.entity.pharmacy.MeasurementUnit;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemType;
import com.divudi.core.entity.pharmacy.VirtualProductIngredient;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.core.entity.pharmacy.Vmpp;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade;
import com.divudi.adapters.out.legacy.core.facade.AmppFacade;
import com.divudi.adapters.out.legacy.core.facade.AtmFacade;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.FamilyFacade;
import com.divudi.adapters.out.legacy.core.facade.FamilyMemberFacade;
import com.divudi.adapters.out.legacy.core.facade.FeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.VmpFacade;
import com.divudi.adapters.out.legacy.core.facade.VmppFacade;
import com.divudi.adapters.out.legacy.core.facade.VtmFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.inject.Named;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.Serializable;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.ss.util.CellRangeAddressList;
import org.apache.poi.xssf.usermodel.XSSFDataValidation;
import org.apache.poi.xssf.usermodel.XSSFDataValidationHelper;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(field: ui_component_library_type_not_emitted: templateForItemWithFeeUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForCollectingCentreUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForsupplierUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForInvestigationUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForDiagnosisUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForPatientUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForVisitUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForVtmUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForAtmUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForVmpUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForAmpUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForAmpMinimalUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForCreditCompanyUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForItemFeeUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForDepartmentUpload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForPharmacyItemImport: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForPharmacyItemImportWithStock: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: templateForPharmacyItemImportWithoutStock: StreamedContent)
@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class DataUploadController implements Serializable {

    private final MembershipSchemeController membershipSchemeController;

    private final PatientController patientController;

    private final ItemController itemController;

    private final SessionController sessionController;

    private final VtmController vtmController;

    private final AtmController atmController;

    private final AmpController ampController;

    private final CategoryController categoryController;

    private final MeasurementUnitController measurementUnitController;

    private final InstitutionController institutionController;

    private final VmpController vmpController;

    private final DiagnosisController diagnosisController;

    private final RelationController relationController;

    private final PatientEncounterController patientEncounterController;

    private final ServiceController serviceController;

    private final InvestigationController investigationController;

    private final DepartmentController departmentController;

    private final EnumController enumController;

    private final SampleController sampleController;

    private final InvestigationTubeController investigationTubeController;

    private final MachineController machineController;

    private final InvestigationCategoryController investigationCategoryController;

    private final ItemFeeManager itemFeeManager;

    private final ItemFeeController itemFeeController;

    private final CollectingCentreController collectingCentreController;

    private final AgencyController agencyController;

    private final RouteController routeController;

    private final DoctorSpecialityController doctorSpecialityController;

    private final ConsultantController consultantController;

    private final SpecialityController specialityController;

    private final StaffController staffController;

    private final AreaController areaController;

    private final CreditCompanyController creditCompanyController;

    private final DoctorController doctorController;

    private final ClinicalEntityController clinicalEntityController;

    private final FeeValueController feeValueController;

    private final PharmacyPurchaseController pharmacyPurchaseController;

    private final PharmacyDirectPurchaseController pharmacyDirectPurchaseController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    PatientFacade patientFacade;

    @Autowired
    @Lazy
    FamilyMemberFacade familyMemberFacade;

    @Autowired
    @Lazy
    FamilyFacade familyFacade;

    @Autowired
    @Lazy
    PersonFacade personFacade;

    @Autowired
    @Lazy
    private VtmFacade vtmFacade;

    @Autowired
    @Lazy
    ItemFeeFacade itemFeeFacade;

    @Autowired
    @Lazy
    FeeFacade feeFacade;

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    @Autowired
    @Lazy
    CategoryFacade categoryFacade;

    @Autowired
    @Lazy
    private AtmFacade atmFacade;

    @Autowired
    @Lazy
    private AmpFacade ampFacade;

    @Autowired
    @Lazy
    private VmpFacade vmpFacade;

    @Autowired
    @Lazy
    private AmppFacade amppFacade;

    @Autowired
    @Lazy
    private VmppFacade vmppFacade;

    private Institution institution;

    private Department department;

    private String outputString;

    private List<Item> items;

    private List<ItemFee> itemFees;

    private Category selectedFeeList;

    private List<String> uploadErrors;

    private String uploadErrorDetails;

    private List<Institution> collectingCentres;

    private List<Institution> agencies;

    private List<Institution> suppliers;

    private List<Department> departments;

    private List<Area> areas;

    private List<Route> routes;

    List<Item> itemsToSave;

    List<Item> itemsSaved;

    List<Item> itemsSkipped;

    private List<Item> itemsUpdated;

    List<Item> masterItemsToSave;

    List<ItemFee> itemFeesToSave;

    List<Category> categoriesSaved;

    List<Institution> institutionsSaved;

    List<Department> departmentsSaved;

    private List<Consultant> consultantsToSave;

    private List<Institution> creditCompanies;

    private List<Doctor> doctorsTosave;

    private List<Staff> staffToSave;

    private List<Patient> savedPatients;

    private boolean pollActive;

    private boolean uploadComplete;

    private List<ClinicalEntity> surgeries;

    private List<ClinicalEntity> surgeriesToSave;

    private List<ClinicalEntity> surgeriesToSkiped;

    private int number = 0;

    private int catCol = 1;

    private int ampCol = 2;

    private int codeCol = 3;

    private int barcodeCol = 4;

    private int vtmCol = 5;

    private int strengthOfIssueUnitCol = 6;

    private int strengthUnitCol = 7;

    private int issueUnitsPerPackCol = 8;

    private int issueUnitCol = 9;

    private int packUnitCol = 10;

    private int distributorCol = 11;

    private int manufacturerCol = 12;

    private int importerCol = 13;

    private int departmentTypeCol = 14;

    private int doeCol = 15;

    private int batchCol = 16;

    private int stockQtyCol = 17;

    private int pruchaseRateCol = 17;

    private int saleRateCol = 18;

    private List<PharmacyImportCol> itemNotPresent;

    private List<String> itemsWithDifferentGenericName;

    private List<String> itemsWithDifferentCode;

    private List<ItemFee> uploadeditemFees;

    private List<ItemLight> rejecteditemFees;

    private int startRow = 1;

    private boolean skipDepartmentTypeColumn;

    private DepartmentType defaultDepartmentType = DepartmentType.Pharmacy;

    public DataUploadController(MembershipSchemeController membershipSchemeController, PatientController patientController, ItemController itemController, SessionController sessionController, VtmController vtmController, AtmController atmController, AmpController ampController, CategoryController categoryController, MeasurementUnitController measurementUnitController, InstitutionController institutionController, VmpController vmpController, DiagnosisController diagnosisController, RelationController relationController, PatientEncounterController patientEncounterController, ServiceController serviceController, InvestigationController investigationController, DepartmentController departmentController, EnumController enumController, SampleController sampleController, InvestigationTubeController investigationTubeController, MachineController machineController, InvestigationCategoryController investigationCategoryController, ItemFeeManager itemFeeManager, ItemFeeController itemFeeController, CollectingCentreController collectingCentreController, AgencyController agencyController, RouteController routeController, DoctorSpecialityController doctorSpecialityController, ConsultantController consultantController, SpecialityController specialityController, StaffController staffController, AreaController areaController, CreditCompanyController creditCompanyController, DoctorController doctorController, ClinicalEntityController clinicalEntityController, FeeValueController feeValueController, PharmacyPurchaseController pharmacyPurchaseController, PharmacyDirectPurchaseController pharmacyDirectPurchaseController, ConfigOptionApplicationController configOptionApplicationController) {
        this.membershipSchemeController = membershipSchemeController;
        this.patientController = patientController;
        this.itemController = itemController;
        this.sessionController = sessionController;
        this.vtmController = vtmController;
        this.atmController = atmController;
        this.ampController = ampController;
        this.categoryController = categoryController;
        this.measurementUnitController = measurementUnitController;
        this.institutionController = institutionController;
        this.vmpController = vmpController;
        this.diagnosisController = diagnosisController;
        this.relationController = relationController;
        this.patientEncounterController = patientEncounterController;
        this.serviceController = serviceController;
        this.investigationController = investigationController;
        this.departmentController = departmentController;
        this.enumController = enumController;
        this.sampleController = sampleController;
        this.investigationTubeController = investigationTubeController;
        this.machineController = machineController;
        this.investigationCategoryController = investigationCategoryController;
        this.itemFeeManager = itemFeeManager;
        this.itemFeeController = itemFeeController;
        this.collectingCentreController = collectingCentreController;
        this.agencyController = agencyController;
        this.routeController = routeController;
        this.doctorSpecialityController = doctorSpecialityController;
        this.consultantController = consultantController;
        this.specialityController = specialityController;
        this.staffController = staffController;
        this.areaController = areaController;
        this.creditCompanyController = creditCompanyController;
        this.doctorController = doctorController;
        this.clinicalEntityController = clinicalEntityController;
        this.feeValueController = feeValueController;
        this.pharmacyPurchaseController = pharmacyPurchaseController;
        this.pharmacyDirectPurchaseController = pharmacyDirectPurchaseController;
        this.configOptionApplicationController = configOptionApplicationController;
    }
    // TODO(methods_dropped_legacy_signature: getFile, setFile, getTemplateForDepartmentUpload, getTemplateForItemFeeUpload, getTemplateForItemWithFeeUpload, getTemplateForPharmacyItemImportWithStock, getTemplateForPharmacyItemImportWithoutStock, getTemplateForPharmacyItemImport, getTemplateForInvestigationUpload, getTemplateForVisitUpload, getTemplateForVtmUpload, getTemplateForAmpUpload, getTemplateForAtmUpload, getTemplateForAmpMinimalUpload, getTemplateForVmpUpload, getTemplateForPatientUpload, getTemplateForDiagnosisUpload, getTemplateForCollectingCentreItemWithFeeUpload, getTemplateForItemFeeUploadToSite, getTemplateForItemAndFeeUpload, getTemplateForCollectingCentreSpecialFeeUpload, getTemplateForOutSourceItemWithFeeUpload, getTemplateForCreditCompanyUpload, getTemplateForCollectingCentreUpload, getTemplateForSupplierUpload, getTemplateForSupplierExtendedUpload, getTemplateForsupplierUpload, setTemplateForsupplierCentreUpload)

    public String navigateToRouteUpload() {
        uploadComplete = false;
        return "/admin/institutions/route_upload?faces-redirect=true";
    }

    public String navigateToCollectingCenterUpload() {
        uploadComplete = false;
        return "/admin/institutions/collecting_centre_upload?faces-redirect=true";
    }

    public String navigateToAgencyUpload() {
        uploadComplete = false;
        return "/admin/institutions/agency_upload?faces-redirect=true";
    }

    public String navigateToDepartmentUpload() {
        uploadComplete = false;
        return "/admin/institutions/department_upload?faces-redirect=true";
    }

    public String navigateToUploadMembers() {
        uploadComplete = false;
        return "/membership/upload_members?faces-redirect=true";
    }

    public String navigateToSupplierUpload() {
        uploadComplete = false;
        return "/admin/institutions/supplier_upload?faces-redirect=true";
    }

    public String navigateToSupplierUploadExtended() {
        uploadComplete = false;
        return "/admin/institutions/supplier_upload_extended?faces-redirect=true";
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importToExcelWithStock() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importToExcelWithStock — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importToExcelWithStockNewDirectPurchase() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importToExcelWithStockNewDirectPurchase — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importStockForDirectPurchaseSimplified() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importStockForDirectPurchaseSimplified — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String checkStockUploadErrors() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkStockUploadErrors — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String uploadStockSkipErrors() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadStockSkipErrors — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importFromExcelWithoutStock() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importFromExcelWithoutStock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private String getStringCellValue(Cell cell) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringCellValue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private String getCellValueAsString(Cell cell) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCellValueAsString — see lower::lir's module docs");
    }

    public String importFromExcelWithoutStockLab() {
        skipDepartmentTypeColumn = true;
        defaultDepartmentType = DepartmentType.Lab;
        return importFromExcelWithoutStock();
    }

    public String importFromExcelWithoutStockStore() {
        skipDepartmentTypeColumn = true;
        defaultDepartmentType = DepartmentType.Store;
        return importFromExcelWithoutStock();
    }

    private double parseDouble(String value) {
        try {
            return Double.parseDouble(value);
        } catch (NumberFormatException e) {
            return 0.0;
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private Date parseDate(String value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseDate — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadRoutes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadRoutes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Route> readRoutesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readRoutesFromExcel — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadPatientAreas() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadPatientAreas — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadInstitutionItemFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadInstitutionItemFees — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Area> readAreasFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readAreasFromExcel — see lower::lir's module docs");
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String navigateToUploadCollectingCentreFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToUploadCollectingCentreFees — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String navigateToUploadItemAndFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToUploadItemAndFees — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String navigateToUploadItemAndFeesWithForeginerFee() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToUploadItemAndFeesWithForeginerFee — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String navigateToUploadOutSourceInvestigationFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToUploadOutSourceInvestigationFees — see lower::lir's module docs");
    }

    public String navigateToUploadOpdItemsAndHospitalFees() {
        pollActive = false;
        return "/admin/items/opd_items_and_hospital_fee_upload?faces-redirect=true";
    }

    public String navigateToUploadToCorrectCode() {
        pollActive = false;
        return "/admin/items/opd_items_upload_to_correct_code?faces-redirect=true";
    }

    public String navigateToUploadOpdItemsAndDoctorFees() {
        pollActive = false;
        return "/admin/items/opd_items_and_doctor_fee_upload?faces-redirect=true";
    }

    public String navigateToCollectingCentreSpecialFeeUpload() {
        pollActive = false;
        return "/admin/items/collecting_centre_special_fee_upload?faces-redirect=true";
    }

    public String navigateToUploadAndAddProfessionalFees() {
        pollActive = false;
        return "/admin/items/upload_add_professional_fees?faces-redirect=true";
    }

    public String navigateToUploadDiagnoses() {
        return "/emr/admin/upload_diagnoses?faces-redirect=true";
    }

    public String navigateToUploadVisits() {
        return "/emr/admin/upload_visits?faces-redirect=true";
    }

    public String navigateToUploadConsultants() {
        return "/admin/staff/upload_consultants?faces-redirect=true";
    }

    public String navigateToUploadDoctors() {
        return "/admin/staff/upload_doctors?faces-redirect=true";
    }

    public String navigateToUploadStaff() {
        return "/admin/staff/upload_staff?faces-redirect=true";
    }

    public String toUploadPatients() {
        return "/emr/admin/upload_patients?faces-redirect=true";
    }

    public String toUploadVtms() {
        return "/pharmacy/admin/upload_vtms?faces-redirect=true";
    }

    public String toUploadAtms() {
        return "/pharmacy/admin/upload_atms?faces-redirect=true";
    }

    public String toUploadAmps() {
        return "/pharmacy/admin/upload_amps?faces-redirect=true";
    }

    public String toUploadAmpsMin() {
        return "/pharmacy/admin/upload_amps_minimal?faces-redirect=true";
    }

    public String toUploadVmps() {
        return "/pharmacy/admin/upload_vmps?faces-redirect=true";
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadPatients() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadPatients — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadVisits() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadVisits — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadVtms() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadVtms — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadAtms() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadAtms — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadAmps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadAmps — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadItemsAndHospitalFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadItemsAndHospitalFees — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadItemsAndDoctorFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadItemsAndDoctorFees — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadSurgeries() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadSurgeries — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadAddProfessionalFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadAddProfessionalFees — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ItemFee> addProfessionalFeesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addProfessionalFeesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Double getCellValueAsDouble(Cell cell) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCellValueAsDouble — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadAddReplaceFeesFromId() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadAddReplaceFeesFromId — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadCollectingCentreItemsAndFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadCollectingCentreItemsAndFees — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadItemsAndFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadItemsAndFees — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadItemsAndFeesWithForeignerFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadItemsAndFeesWithForeignerFees — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Item> readItemsAndFeesFromExcelWithForeginerFees(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readItemsAndFeesFromExcelWithForeginerFees — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Item> readItemsAndFeesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readItemsAndFeesFromExcel — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadCollectingCentreSpecialFeeUpload() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadCollectingCentreSpecialFeeUpload — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadOutSourceDepartmentItemsAndFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadOutSourceDepartmentItemsAndFees — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadConsultants() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadConsultants — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadDoctors() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadDoctors — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadStaff — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadMembers() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadMembers — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadFeeListItemFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadFeeListItemFees — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Category> readFeeListTypesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readFeeListTypesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ItemFee> readFeeListItemFeesFromExcel(InputStream inputStream, Category selectedFeeList) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readFeeListItemFeesFromExcel — see lower::lir's module docs");
    }

    private boolean isFemaleTitle(Title title) {
        if (title == null) {
            return false;
        }
        switch (title) {
            case Mrs:
            case Miss:
            case Ms:
            case DrMrs:
            case DrMs:
            case DrMiss:
            case ProfMrs:
                return true;
            default:
                return false;
        }
    }

    private String readCellAsString(Cell cell) {
        if (cell == null) {
            return "";
        }
        DataFormatter formatter = new DataFormatter(Locale.ENGLISH);
        FormulaEvaluator evaluator = cell.getSheet().getWorkbook().getCreationHelper().createFormulaEvaluator();
        return formatter.formatCellValue(cell, evaluator).trim();
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Consultant> readConsultantsFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readConsultantsFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Doctor> readDoctorsFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readDoctorsFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Staff> readStaffFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readStaffFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Patient> readMembersFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readMembersFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Date getDateFromCell(Cell cell) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDateFromCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Date parseDateString(String dateString) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseDateString — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private static Long getNumericCellAsLong(Cell cell) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getNumericCellAsLong — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private static String getStringOrNumericCellValue(Cell cell) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringOrNumericCellValue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void saveConsultants() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveConsultants — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void saveDoctors() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveDoctors — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void saveStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveStaff — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void saveDepartments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveDepartments — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadCorrectItemCodes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadCorrectItemCodes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void processExcelFile(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processExcelFile — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Item> readOpdItemsAndFeesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readOpdItemsAndFeesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Double extractHospitalFee(Cell hospitalFeeTypeCell) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for extractHospitalFee — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Item createItem(Row row, String code, String name, Institution institution, Department department) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Item createItem(Row row, String code, String name, Institution institution, Department department, Category category, Category financialCategory) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Item> readOpdItemsAndDoctorFeesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readOpdItemsAndDoctorFeesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ClinicalEntity> readSurgeriesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readSurgeriesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ItemFee> replaceFeesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for replaceFeesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ItemFee> replaceFeesFromExcelForCollectingCentreSpecificFees(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for replaceFeesFromExcelForCollectingCentreSpecificFees — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Item> readCollectingCentreItemsAndFeesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readCollectingCentreItemsAndFeesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ItemFee> readCollectingCentreSpecialFeeUploadFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readCollectingCentreSpecialFeeUploadFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Item> readOutSourceDepartmentItemsAndFeesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readOutSourceDepartmentItemsAndFeesFromExcel — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadCollectingCentres() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadCollectingCentres — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadAgencies() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadAgencies — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadSuppliers() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadSuppliers — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadSuppliersExtended() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadSuppliersExtended — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadDepartments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadDepartments — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadCreditCOmpanies() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadCreditCOmpanies — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Institution> readCollectingCentresFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readCollectingCentresFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Institution> readAgenciesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readAgenciesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public boolean isRowEmpty(Row row) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isRowEmpty — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Institution> readSuppliersFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readSuppliersFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Institution> readSuppliersExtendedFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readSuppliersExtendedFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ItemFee> readCollectingCentrePriceListFromXcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readCollectingCentrePriceListFromXcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ItemFee> readInstitutionItemFeeFromXcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readInstitutionItemFeeFromXcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Department> readDepartmentFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readDepartmentFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Institution> readCreditCOmpanyFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readCreditCOmpanyFromExcel — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadItemFeesToUpdateFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadItemFeesToUpdateFees — see lower::lir's module docs");
    }

    // getTemplateForDepartmentUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForDepartmentUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForDepartmentUpload — see lower::lir's module docs");
    }

    // getTemplateForItemFeeUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForItemFeeUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForItemFeeUpload — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadCollectingCentrePriceList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadCollectingCentrePriceList — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadInvestigations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadInvestigations — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadToFixItemCategoriesByCode() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadToFixItemCategoriesByCode — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadDiagnoses() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadDiagnoses — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadVmps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadVmps — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<PatientEncounter> readVisitDataFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readVisitDataFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Patient> readPatientDataFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readPatientDataFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Vtm> readVtmsFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readVtmsFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Atm> readAtmsFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readAtmsFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ClinicalEntity> readDiagnosesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readDiagnosesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ItemFee> replaceItemFeesFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for replaceItemFeesFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Item> fixItemCategoriesFromCode(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fixItemCategoriesFromCode — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Investigation> readInvestigationsFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readInvestigationsFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Amp> readAmpsFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readAmpsFromExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Vmp> readVmpsFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readVmpsFromExcel — see lower::lir's module docs");
    }

    private LocalDate parseDate(String dateString, List<String> patterns) {
        for (String pattern : patterns) {
            try {
                DateTimeFormatter formatter = DateTimeFormatter.ofPattern(pattern);
                return LocalDate.parse(dateString, formatter);
            } catch (DateTimeParseException e) {
                // Ignore exception and try the next pattern
            }
        }
        throw new IllegalArgumentException("No matching date format found for: " + dateString);
    }

    // getTemplateForItemWithFeeUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForInvestigationUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForInvestigationUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForVisitUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForVisitUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForDiagnosisUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForDiagnosisUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForVtmUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForVtmUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForAtmUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForAtmUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForVmpUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForVmpUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForAmpUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForAmpUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForAmpMinimalUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForAmpMinimalUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForPatientUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForPatientUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForPharmacyItemImport() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForPharmacyItemImport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForPharmacyItemImportWithStock() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForPharmacyItemImportWithStock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForPharmacyItemImportWithoutStock() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForPharmacyItemImportWithoutStock — see lower::lir's module docs");
    }

    // getTemplateForPharmacyItemImportWithStock() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForPharmacyItemImportWithoutStock() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForPharmacyItemImport() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForInvestigationUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForVisitUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForVtmUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForAmpUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForAtmUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForAmpMinimalUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForVmpUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForPatientUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForDiagnosisUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForItemWithFeeUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForItemWithFeeUpload — see lower::lir's module docs");
    }

    // getTemplateForCollectingCentreItemWithFeeUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForItemFeeUploadToSite() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForItemFeeUploadToSite() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForItemFeeUploadToSite — see lower::lir's module docs");
    }

    // getTemplateForItemAndFeeUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForItemandFeeUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForItemandFeeUpload — see lower::lir's module docs");
    }

    // getTemplateForCollectingCentreSpecialFeeUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForOutSourceItemWithFeeUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForCollectingCentreItemWithFeeUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForCollectingCentreItemWithFeeUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForCollectingCentreSpecialFeeUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForCollectingCentreSpecialFeeUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForOutSourceItemWithFeeUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForOutSourceItemWithFeeUpload — see lower::lir's module docs");
    }

    // getTemplateForCreditCompanyUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForCreditCOmpanyUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForCreditCOmpanyUpload — see lower::lir's module docs");
    }

    // getTemplateForCollectingCentreUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForSupplierUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getTemplateForSupplierExtendedUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForCollectingCentreUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForCollectingCentreUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForSupplierUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForSupplierUpload — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createTemplateForSupplierExtendedUpload() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTemplateForSupplierExtendedUpload — see lower::lir's module docs");
    }

    public String getOutputString() {
        return outputString;
    }

    public void setOutputString(String outputString) {
        this.outputString = outputString;
    }

    public List<Item> getItems() {
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }

    public List<ItemFee> getItemFees() {
        return itemFees;
    }

    public void setItemFees(List<ItemFee> itemFees) {
        this.itemFees = itemFees;
    }

    public List<Institution> getCollectingCentres() {
        return collectingCentres;
    }

    public void setCollectingCentres(List<Institution> collectingCentres) {
        this.collectingCentres = collectingCentres;
    }

    public List<Item> getItemsToSave() {
        return itemsToSave;
    }

    public void setItemsToSave(List<Item> itemsToSave) {
        this.itemsToSave = itemsToSave;
    }

    public List<Item> getItemsSkipped() {
        return itemsSkipped;
    }

    public void setItemsSkipped(List<Item> itemsSkipped) {
        this.itemsSkipped = itemsSkipped;
    }

    public List<Category> getCategoriesSaved() {
        return categoriesSaved;
    }

    public void setCategoriesSaved(List<Category> categoriesSaved) {
        this.categoriesSaved = categoriesSaved;
    }

    public List<Institution> getInstitutionsSaved() {
        return institutionsSaved;
    }

    public void setInstitutionsSaved(List<Institution> institutionsSaved) {
        this.institutionsSaved = institutionsSaved;
    }

    public List<Department> getDepartmentsSaved() {
        return departmentsSaved;
    }

    public void setDepartmentsSaved(List<Department> departmentsSaved) {
        this.departmentsSaved = departmentsSaved;
    }

    public boolean isPollActive() {
        return pollActive;
    }

    public void setPollActive(boolean pollActive) {
        this.pollActive = pollActive;
    }

    public List<Consultant> getConsultantsToSave() {
        return consultantsToSave;
    }

    public void setConsultantsToSave(List<Consultant> consultantsToSave) {
        this.consultantsToSave = consultantsToSave;
    }

    public List<Staff> getStaffToSave() {
        return staffToSave;
    }

    public void setStaffToSave(List<Staff> staffToSave) {
        this.staffToSave = staffToSave;
    }

    public List<Institution> getCreditCompanies() {
        return creditCompanies;
    }

    public void setCreditCompanies(List<Institution> creditCompanies) {
        this.creditCompanies = creditCompanies;
    }

    public List<Doctor> getDoctorsTosave() {
        return doctorsTosave;
    }

    public void setDoctorsTosave(List<Doctor> doctorsTosave) {
        this.doctorsTosave = doctorsTosave;
    }

    public boolean isUploadComplete() {
        return uploadComplete;
    }

    public void setUploadComplete(boolean uploadComplete) {
        this.uploadComplete = uploadComplete;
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

    public List<Department> getDepartments() {
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public List<ClinicalEntity> getSurgeries() {
        return surgeries;
    }

    public void setSurgeries(List<ClinicalEntity> surgeries) {
        this.surgeries = surgeries;
    }

    public List<ClinicalEntity> getSurgeriesToSave() {
        return surgeriesToSave;
    }

    public void setSurgeriesToSave(List<ClinicalEntity> surgeriesToSave) {
        this.surgeriesToSave = surgeriesToSave;
    }

    public List<ClinicalEntity> getSurgeriesToSkiped() {
        return surgeriesToSkiped;
    }

    public void setSurgeriesToSkiped(List<ClinicalEntity> surgeriesToSkiped) {
        this.surgeriesToSkiped = surgeriesToSkiped;
    }

    public List<Institution> getSuppliers() {
        return suppliers;
    }

    public void setSuppliers(List<Institution> suppliers) {
        this.suppliers = suppliers;
    }

    // getTemplateForsupplierUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // setTemplateForsupplierCentreUpload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public List<Route> getRoutes() {
        return routes;
    }

    public void setRoutes(List<Route> routes) {
        this.routes = routes;
    }

    public List<Institution> getAgencies() {
        return agencies;
    }

    public void setAgencies(List<Institution> agencies) {
        this.agencies = agencies;
    }

    public int getStartRow() {
        return startRow;
    }

    public void setStartRow(int startRow) {
        this.startRow = startRow;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public VtmFacade getVtmFacade() {
        return vtmFacade;
    }

    public AtmFacade getAtmFacade() {
        return atmFacade;
    }

    public AmpFacade getAmpFacade() {
        return ampFacade;
    }

    public VmpFacade getVmpFacade() {
        return vmpFacade;
    }

    public AmppFacade getAmppFacade() {
        return amppFacade;
    }

    public VmppFacade getVmppFacade() {
        return vmppFacade;
    }

    public PharmacyPurchaseController getPharmacyPurchaseController() {
        return pharmacyPurchaseController;
    }

    public PharmacyDirectPurchaseController getPharmacyDirectPurchaseController() {
        return pharmacyDirectPurchaseController;
    }

    public InstitutionController getInstitutionController() {
        return institutionController;
    }

    public List<Patient> getSavedPatients() {
        return savedPatients;
    }

    public void setSavedPatients(List<Patient> savedPatients) {
        this.savedPatients = savedPatients;
    }

    public List<Item> getItemsUpdated() {
        return itemsUpdated;
    }

    public void setItemsUpdated(List<Item> itemsUpdated) {
        this.itemsUpdated = itemsUpdated;
    }

    public List<ItemFee> getUploadeditemFees() {
        return uploadeditemFees;
    }

    public void setUploadeditemFees(List<ItemFee> uploadeditemFees) {
        this.uploadeditemFees = uploadeditemFees;
    }

    public List<ItemLight> getRejecteditemFees() {
        return rejecteditemFees;
    }

    public void setRejecteditemFees(List<ItemLight> rejecteditemFees) {
        this.rejecteditemFees = rejecteditemFees;
    }

    public boolean isSkipDepartmentTypeColumn() {
        return skipDepartmentTypeColumn;
    }

    public void setSkipDepartmentTypeColumn(boolean skipDepartmentTypeColumn) {
        this.skipDepartmentTypeColumn = skipDepartmentTypeColumn;
    }

    public DepartmentType getDefaultDepartmentType() {
        return defaultDepartmentType;
    }

    public void setDefaultDepartmentType(DepartmentType defaultDepartmentType) {
        this.defaultDepartmentType = defaultDepartmentType;
    }

    public Category getSelectedFeeList() {
        return selectedFeeList;
    }

    public void setSelectedFeeList(Category selectedFeeList) {
        this.selectedFeeList = selectedFeeList;
    }

    public List<String> getUploadErrors() {
        return uploadErrors;
    }

    public void setUploadErrors(List<String> uploadErrors) {
        this.uploadErrors = uploadErrors;
    }

    public String getUploadErrorDetails() {
        return uploadErrorDetails;
    }

    public void setUploadErrorDetails(String uploadErrorDetails) {
        this.uploadErrorDetails = uploadErrorDetails;
    }

    public void clearUploadErrors() {
        this.uploadErrors = null;
        this.uploadErrorDetails = null;
    }

    private static class ValidatedStockRow {
        int rowNumber;
        Amp amp;
        java.math.BigDecimal quantity;
        java.math.BigDecimal purchaseRate;
        java.math.BigDecimal saleRate;
        Date dateOfExpiry;
        String batch;
        String rawItemName;
        String rawItemCode;
        String rawDoe;
        String rawQty;
        String rawPurchaseRate;
        String rawSaleRate;
        String errorMessage;
    }
}
