package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.BillBeanController; import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.bean.common.EnumController; import com.divudi.bean.common.NotificationController; import com.divudi.bean.common.PatientDepositController; import com.divudi.bean.common.RequestController; import com.divudi.bean.common.SessionController; import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.AppEmail; import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillComponent; import com.divudi.core.entity.BillEntry; import com.divudi.core.entity.BillFee; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.BilledBill; import com.divudi.core.entity.CancelledBill; import com.divudi.core.entity.Doctor; import com.divudi.core.entity.Patient; import com.divudi.core.entity.PatientEncounter; import com.divudi.core.entity.Payment; import com.divudi.core.entity.Person; import com.divudi.core.entity.RefundBill; import com.divudi.core.entity.Request; import com.divudi.core.entity.WebUser;

import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.adapters.out.legacy.bean.lab.LabTestHistoryController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.domain.core.data.BillCategory;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.EmailAttachment;
import com.divudi.domain.core.data.MessageType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.core.data.dto.InwardBillReceiptDTO;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.domain.core.data.inward.SurgeryBillType;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.entity.PatientItem;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.EncounterComponent;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.EncounterComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.domain.core.util.FinalBillPdfSnapshotCacheEntry;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.ejb.EjbApplication;
import com.divudi.adapters.out.legacy.ejb.FinalBillLockBean;
import com.divudi.adapters.out.legacy.service.PaymentService;
import com.divudi.adapters.out.legacy.service.RequestService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Base64;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: ejbApplication: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InwardSearch implements Serializable {

    public InwardSearch() {
    }

    private static final Logger LOGGER = Logger.getLogger(InwardSearch.class.getName());

    @Autowired
    @Lazy
    PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacede;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillComponentFacade billCommponentFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    PersonFacade personFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    @Autowired
    @Lazy
    private PatientItemFacade patientItemFacade;

    @Inject
    private NotificationController notificationController;

    @Inject
    private InwardRawTextReceiptController inwardRawTextReceiptController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.EmailFacade emailFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.ejb.EmailManagerEjb emailManagerEjb;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.BillService billService;

    @Inject
    private com.divudi.adapters.out.legacy.service.FinalBillPdfSnapshotService finalBillPdfSnapshotService;

    @Inject
    DrawerController drawerController;

    @Inject
    private BillBeanController billBean;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private FinalBillLockBean finalBillLockBean;

    @Inject
    BhtSummeryFinalizedController bhtSummeryFinalizedController;

    @Inject
    SessionController sessionController;

    @Inject
    FinancialTransactionController financialTransactionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    PatientInvestigationController patientInvestigationController;

    @Inject
    PatientDepositController patientDepositController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    LabTestHistoryController labTestHistoryController;

    @Inject
    InwardPaymentController inwardPaymentController;

    @Inject
    InwardDepositController inwardDepositController;

    @Inject
    private AdmissionController admissionController;

    private Bill bill;

    private String postedBillId;

    private boolean printPreview = false;

    private Long appointmentReceiptBillId;

    private InwardBillReceiptDTO appointmentBillReceipt;

    private InwardBillReceiptDTO cancelledBillReceipt;

    @Temporal(value = TemporalType.TIME)
    private Date fromDate;

    @Temporal(value = TemporalType.TIME)
    private Date toDate;

    private String comment;

    WebUser user;

    List<BillEntry> billEntrys;

    List<BillItem> billItems;

    List<BillComponent> billComponents;

    List<BillFee> billFees;

    List<BillItem> refundingItems;

    private List<Bill> bills;

    private List<BillItem> tempbillItems;

    private List<Bill> finalBillVersions;

    private FinalBillPdfSnapshotCacheEntry finalBillPdfSnapshotCacheEntry;

    PaymentMethod paymentMethod;

    ReportKeyWord reportKeyWord;

    private YearMonthDay yearMonthDay;

    Patient patient;

    Sex[] sex;

    private Admission admission;

    private PaymentMethodData paymentMethodData;

    private PaymentMethodData originalBillPaymentMethodData;

    boolean showOrginalBill;

    private boolean withProfessionalFee = false;

    private boolean showZeroInwardChargeCategoryTypes = false;

    private boolean changed = false;

    private List<PaymentMethod> inwardDepositCancelationPaymentMethods;

    @Inject
    RequestController requestController;

    @Inject
    RequestService requestService;

    private Doctor referredBy;

    private Request currentRequest;

    private String emailRecipient;

    private String emailSubject;

    private String emailBody;

    private List<EmailAttachment> pendingEmailAttachments;

    private List<AppEmail> sentEmailsForBill;

    private static final int MAX_EMAIL_ATTACHMENTS = 5;

    private static final long MAX_EMAIL_ATTACHMENT_FILE_BYTES = 10_000_000L;

    private static final long MAX_EMAIL_ATTACHMENT_TOTAL_BYTES = 20_000_000L;

    @Autowired
    @Lazy
    private EncounterComponentFacade encounterComponentFacade;

    @Inject
    private EnumController enumController;

    @Inject
    private InwardBeanController inwardBean;

    @Autowired
    @Lazy
    CashTransactionBean cashTransactionBean;

    List<Bill> billsToApproveCancellation;

    List<Bill> billsApproving;

    private CancelledBill billForCancel;
    // TODO(methods_dropped_legacy_signature: getFinalBillPdfSnapshotStream, buildFinalBillPdfSnapshotStreamForBillId, uploadEmailAttachment)

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethodData loadCurrentBillPaymentMethodData(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadCurrentBillPaymentMethodData — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void populateComponentDetailFromPayment(PaymentMethodData pmd, Payment p, Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateComponentDetailFromPayment — see lower::lir's module docs");
    }

    public void refillPaymentDetail() {
        if (originalBillPaymentMethodData == null) {
            return;
        }
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        paymentMethodData.setPaymentMethod(originalBillPaymentMethodData.getPaymentMethod());
        
        copyComponentDetail(originalBillPaymentMethodData.getCash(), paymentMethodData.getCash());
        copyComponentDetail(originalBillPaymentMethodData.getCreditCard(), paymentMethodData.getCreditCard());
        copyComponentDetail(originalBillPaymentMethodData.getCheque(), paymentMethodData.getCheque());
        copyComponentDetail(originalBillPaymentMethodData.getSlip(), paymentMethodData.getSlip());
        copyComponentDetail(originalBillPaymentMethodData.getEwallet(), paymentMethodData.getEwallet());
        copyComponentDetail(originalBillPaymentMethodData.getPatient_deposit(), paymentMethodData.getPatient_deposit());
        copyComponentDetail(originalBillPaymentMethodData.getOnlineSettlement(), paymentMethodData.getOnlineSettlement());
    }

    private void copyComponentDetail(ComponentDetail from, ComponentDetail to) {
        if ((from == null) || (to == null)) {
            return;
        }
        to.setTotalValue(from.getTotalValue());
        to.setNo(from.getNo());
        to.setReferenceNo(from.getReferenceNo());
        to.setReferralNo(from.getReferralNo());
        to.setComment(from.getComment());
        to.setDate(from.getDate());
        to.setInstitution(from.getInstitution());
        to.setPatient(from.getPatient());
        to.setPatientDepost(from.getPatientDepost());
        to.setToStaff(from.getToStaff());
        to.setCreditDuration(from.getCreditDuration());
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean isCancellationBill(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isCancellationBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean isRefundBill(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isRefundBill — see lower::lir's module docs");
    }

    private boolean refuseIfCancellationBill(Bill b) {
        if (isCancellationBill(b)) {
            JsfUtil.addErrorMessage("This is a cancellation bill and cannot be cancelled. To reverse it, create the charge again.");
            return true;
        }
        return false;
    }

    public boolean isBillACancellationBill() {
        return isCancellationBill(bill);
    }

    // TODO(body: retained_name_unbound)
    public String navigateToPaymentBillCancellation() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPaymentBillCancellation — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:isCancellationBill)
    public String navigateToDepositBillCancellation() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDepositBillCancellation — see lower::lir's module docs");
    }

    public String navigateToCancelInwardServiceBillFromReprint() {
        if (refuseIfCancellationBill(getBill())) {
            return "";
        }
        if (bill == null) {
            JsfUtil.addErrorMessage("No bill is selected");
            return "";
        }
        if (bill.getCheckeAt() != null) {
            JsfUtil.addErrorMessage("This bill is already checked. A checked bill cannot be cancelled.");
            return "";
        }
        if (bill.getPatientEncounter() != null && bill.getPatientEncounter().isNursingDischarged()
                && !webUserController.hasPrivilege("InwardProcessCancelAfterNursingDischarge")) {
            JsfUtil.addErrorMessage("Cannot cancel services: nursing discharge has been confirmed for this patient.");
            return "";
        }
        return "/inward/inward_cancel_bill_service?faces-redirect=true";
    }

    public String navigateToCancelInwardProfessionalBill() {
        if (refuseIfCancellationBill(getBill())) {
            return "";
        }
        if (bill == null) {
            JsfUtil.addErrorMessage("No bill is selected");
            return "";
        }
        if (bill.getCheckeAt() != null) {
            JsfUtil.addErrorMessage("This bill is already checked. A checked bill cannot be cancelled.");
            return "";
        }
        return "/inward/inward_cancel_bill_professional?faces-redirect=true";
    }

    public String navigateToViewInwardDepositCancellationBill(Bill b) {
        if ((b == null) || (b.getCancelledBill() == null)) {
            JsfUtil.addErrorMessage("No cancellation bill found");
            return "";
        }
        bill = b;
        billItems = null;
        printPreview = true;
        return "/inward/inward_deposit_cancel_bill_payment?faces-redirect=true";
    }

    public String navigateToViewDepositBillCancellation(Bill b) {
        if ((b == null) || (b.getCancelledBill() == null)) {
            JsfUtil.addErrorMessage("No cancellation bill found");
            return "";
        }
        bill = b;
        billItems = null;
        printPreview = true;
        return "/inward/inward_cancel_bill_deposit?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToPaymentOrDepositReprint(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPaymentOrDepositReprint — see lower::lir's module docs");
    }

    public void editBillDetails() {
        Bill editedBill = bill;
        if (bill == null) {
            JsfUtil.addErrorMessage("Bill Error !");
            return;
        }
        if (referredBy == null) {
            JsfUtil.addErrorMessage("Please Select Referring Doctor !");
            return;
        }
        editedBill.setReferredBy(referredBy);
        if (bill.getId() == null) {
            billFacade.create(editedBill);
        }
        billFacade.edit(editedBill);
        JsfUtil.addSuccessMessage("Saved");
        referredBy = null;
    }

    // TODO(body: retained_name_unbound)
    public String navigateToCancelInpatientBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCancelInpatientBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void edit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for edit — see lower::lir's module docs");
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public void updatePatiantDetails() {
        if (((bill == null) || (bill.getPatient() == null)) || (bill.getPatient().getPerson() == null)) {
            JsfUtil.addErrorMessage("Error in Application. Can not update.");
            return;
        }
        personFacade.edit(getBill().getPatient().getPerson());
        JsfUtil.addSuccessMessage("Patient Details Updated.");
    }

    public String fillDataForInpatientsFinalBillHeader(String template, Bill bill) {
        if (isInvalidInput(template, bill)) {
            return "";
        }
        String output = template.replace("{ins_name}", String.valueOf(bill.getInstitution().getName())).replace("{ins_address}", String.valueOf(bill.getInstitution().getAddress())).replace("{ins_phone}", String.valueOf(bill.getInstitution().getPhone())).replace("{ins_fax}", String.valueOf(bill.getInstitution().getFax())).replace("{ins_email}", String.valueOf(bill.getInstitution().getEmail())).replace("{ins_web}", String.valueOf(bill.getInstitution().getWeb()));
        return output;
    }

    private String formatDate(Date date, SessionController sessionController) {
        return date != null ? CommonFunctions.dateToString(date, sessionController.getApplicationPreference().getLongDateFormat()) : "";
    }

    private String formatTime(Date time, SessionController sessionController) {
        return time != null ? CommonFunctions.dateToString(time, sessionController.getApplicationPreference().getLongDateFormat()) : "";
    }

    private String getAdmissionType(PatientEncounter pe) {
        return pe.getAdmissionType() != null ? pe.getAdmissionType().getName() : "";
    }

    private String getInstitutionName(PatientEncounter pe) {
        return pe.getInstitution() != null ? pe.getInstitution().getName() : "";
    }

    private String getDepartmentName(PatientEncounter pe) {
        return pe.getDepartment() != null ? pe.getDepartment().getName() : "";
    }

    private boolean isInvalidInput(String template, Bill bill) {
        return (((((template == null) || template.trim().isEmpty()) || (bill == null)) || (bill.getPatientEncounter() == null)) || (bill.getPatientEncounter().getPatient() == null)) || (bill.getPatientEncounter().getPatient().getPerson() == null);
    }

    // TODO(body: retention_unresolved_type_name)
    public void refreshFinalBillBackwordReferenceBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refreshFinalBillBackwordReferenceBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:refreshFinalBillBackwordReferenceBills)
    public void prepareFinalBillReprintFromSearch(Bill selectedBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareFinalBillReprintFromSearch — see lower::lir's module docs");
    }

    public void makeNull() {
        bill = null;
        printPreview = false;
        fromDate = null;
        toDate = null;
        comment = null;
        user = null;
        billEntrys = null;
        billItems = null;
        billComponents = null;
        billFees = null;
        refundingItems = null;
        bills = null;
        tempbillItems = null;
        sentEmailsForBill = null;
        finalBillPdfSnapshotCacheEntry = null;
    }

    public WebUser getUser() {
        return user;
    }

    public void setUser(WebUser user) {
        // recreateModel();
        this.user = user;
        recreateModel();
    }

    // TODO(body: body_reaches_dropped_member:ejbApplication)
    public EjbApplication getEjbApplication() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEjbApplication — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:ejbApplication)
    public void setEjbApplication(EjbApplication ejbApplication) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setEjbApplication — see lower::lir's module docs");
    }

    public String navigateToFinalBillForAdmission() {
        if (admission == null) {
            JsfUtil.addErrorMessage("No Admission Selected");
            return "";
        }
        finalBillVersions = null;
        List<Bill> versions = fetchFinalBillVersions(admission);
        if (versions.isEmpty()) {
            JsfUtil.addErrorMessage("No Final Bill Created");
            return "";
        }
        if (versions.size() == 1) {
            return navigateToReprintFinalBill(versions.get(0));
        }
        return "/inward/inward_final_bill_list?faces-redirect=true";
    }

    public String navigateToManageFinalBills() {
        if (admission == null) {
            JsfUtil.addErrorMessage("No Admission Selected");
            return "";
        }
        finalBillVersions = null;
        List<Bill> versions = fetchFinalBillVersions(admission);
        if (versions.isEmpty()) {
            JsfUtil.addErrorMessage("No Final Bill Created");
            return "";
        }
        return "/inward/inward_final_bill_list?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:refreshFinalBillPdfSnapshot)
    public String navigateToReprintFinalBill(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReprintFinalBill — see lower::lir's module docs");
    }

    public List<Bill> getFinalBillVersions() {
        if ((finalBillVersions == null) && (admission != null)) {
            finalBillVersions = fetchFinalBillVersions(admission);
        }
        return finalBillVersions;
    }

    private List<Bill> fetchFinalBillVersions(PatientEncounter admission) {
        String jpql = "select b from Bill b where b.patientEncounter = :pe and b.billType = :billType" + " and b.billTypeAtomic = :atomic and b.retired = false order by b.finalBillVersionSerial asc";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", admission);
        params.put("billType", BillType.InwardFinalBill);
        params.put("atomic", BillTypeAtomic.INWARD_FINAL_BILL);
        return getBillFacade().findByJpql(jpql, params);
    }

    public boolean hasAnyFinalBillVersion(PatientEncounter admission) {
        if (admission == null) {
            return false;
        }
        return !fetchFinalBillVersions(admission).isEmpty();
    }

    // TODO(body: retention_calls_stubbed_member:setAsConfirmedFinalBillInternal)
    public void setAsConfirmedFinalBill(Bill newConfirmed) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setAsConfirmedFinalBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:refreshFinalBillPdfSnapshot)
    public String navigateToApproveFinalBill(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToApproveFinalBill — see lower::lir's module docs");
    }

    public void approveFinalBillVersion(Bill b) {
        if (b == null) {
            JsfUtil.addErrorMessage("No bill selected");
            return;
        }
        if (b.getApproveAt() != null) {
            JsfUtil.addErrorMessage("Bill already approved");
            return;
        }
        b.setApproveUser(sessionController.getLoggedUser());
        b.setApproveAt(new Date());
        getBillFacade().edit(b);

        try {
            byte[] snapshotBytes = finalBillPdfSnapshotService.getOrCreateSnapshot(b);
            // Only cache into the session-scoped field if b is the same bill
            // instance currently loaded into the session; approveFinalBillVersion
            // could theoretically be called with a different Bill than whatever
            // this session's `bill` field currently holds, and we must not
            // cross-contaminate the cache with a snapshot for a different bill.
            if (b == bill) {
                finalBillPdfSnapshotCacheEntry = new FinalBillPdfSnapshotCacheEntry(b.getId(), snapshotBytes);
            }
        } catch (Exception ex) {
            // Widened from IOException: the snapshot call can also throw an
            // unchecked PersistenceException/EJBException (e.g. the
            // FINALBILLPDFSNAPSHOT table not yet existing if the WAR is
            // deployed before DDL is applied). The bill approval above has
            // already been committed via getBillFacade().edit(b), so any
            // snapshot failure here must degrade gracefully rather than
            // propagate and give the user a scary error page for an
            // approval that actually succeeded.
            java.util.logging.Logger.getLogger(InwardSearch.class.getName())
                    .log(java.util.logging.Level.SEVERE, "Final bill PDF snapshot generation failed on approval", ex);
            JsfUtil.addErrorMessage("Final bill approved, but the PDF snapshot could not be generated: " + ex.getMessage());
        }

        auditService.logEncounterAudit(b.getPatientEncounter(), "Final Bill Version Approved",
                null, b.getId(), sessionController.getLoggedUser(),
                "Bill", b.getId());
        notificationController.createInwardFinalBillNotification(b, "FinalBillApproved");

        JsfUtil.addSuccessMessage("Final Bill Approved");
        finalBillVersions = null;
    }

    // getFinalBillPdfSnapshotStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private String sanitizedFinalBillPdfFileName(String deptId, Long billId) {
        String safeName = deptId == null ? String.valueOf(billId) : deptId.replaceAll("[^A-Za-z0-9._-]", "_");
        return safeName + ".pdf";
    }

    // TODO(body: retention_legacy_framework_type)
    private Long readFinalBillIdRequestParam() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readFinalBillIdRequestParam — see lower::lir's module docs");
    }

    // buildFinalBillPdfSnapshotStreamForBillId() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_type_name)
    private void refreshFinalBillPdfSnapshot() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refreshFinalBillPdfSnapshot — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setAsConfirmedFinalBillInternal(Bill newConfirmed) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setAsConfirmedFinalBillInternal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void relinkPaymentBillsToConfirmedVersion(PatientEncounter pe, Bill newConfirmed) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for relinkPaymentBillsToConfirmedVersion — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void retireFinalBillVersion(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireFinalBillVersion — see lower::lir's module docs");
    }

    private List<Bill> fetchCreditCompanyBills(Bill finalBill) {
        String jpql = "select b from Bill b where b.referenceBill.id = :billId and b.billTypeAtomic = :bta" + " and b.retired = false and (b.cancelled = false or b.cancelled is null)";
        Map<String, Object> params = new HashMap<>();
        params.put("billId", finalBill.getId());
        params.put("bta", BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);
        return getBillFacade().findByJpql(jpql, params);
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean hasPaidCreditCompanyBill(Bill finalBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for hasPaidCreditCompanyBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void retireCreditCompanyBills(Bill finalBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireCreditCompanyBills — see lower::lir's module docs");
    }

    public String getEmailRecipient() {
        return emailRecipient;
    }

    public void setEmailRecipient(String emailRecipient) {
        this.emailRecipient = emailRecipient;
    }

    public String getEmailSubject() {
        return emailSubject;
    }

    public void setEmailSubject(String emailSubject) {
        this.emailSubject = emailSubject;
    }

    public String getEmailBody() {
        return emailBody;
    }

    public void setEmailBody(String emailBody) {
        this.emailBody = emailBody;
    }

    public List<EmailAttachment> getPendingEmailAttachments() {
        return pendingEmailAttachments;
    }

    // TODO(body: retention_unresolved_type_name)
    public String prepareEmailFinalBillVersion(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareEmailFinalBillVersion — see lower::lir's module docs");
    }

    // uploadEmailAttachment() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    public void removeEmailAttachment(EmailAttachment attachment) {
        if (pendingEmailAttachments != null) {
            pendingEmailAttachments.remove(attachment);
        }
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public void emailFinalBillVersion(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for emailFinalBillVersion — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean emailFinalBillVersionInternal(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for emailFinalBillVersionInternal — see lower::lir's module docs");
    }

    public List<AppEmail> getSentEmailsForBill() {
        if ((sentEmailsForBill == null) && (bill != null)) {
            sentEmailsForBill = fetchSentEmailsForBill(bill);
        }
        return sentEmailsForBill;
    }

    private List<AppEmail> fetchSentEmailsForBill(Bill b) {
        String jpql = "select e from AppEmail e where e.bill = :bill order by e.createdAt desc";
        Map<String, Object> params = new HashMap<>();
        params.put("bill", b);
        return emailFacade.findByJpql(jpql, params);
    }

    public String navigateToProvisionalBillForAdmission() {
        if (admission == null) {
            JsfUtil.addErrorMessage("No Admission Selected");
            return "";
        }
        String jpql;
        Map temMap = new HashMap();
        jpql = ("select b from Bill b where" + " b.billType = :billType and ") + " b.retired=false ";
        jpql += " and  b.patientEncounter=:pe ";
        temMap.put("pe", admission);
        temMap.put("billType", BillType.InwardProvisionalBill);
        jpql += " order by b.id desc ";
        bill = getBillFacade().findFirstByJpql(jpql, temMap);
        billItems = null;
        if (bill == null) {
            JsfUtil.addErrorMessage("No Provisional Bill Created");
            return "";
        }
        withProfessionalFee = false;
        return "/inward/inward_provisional_bill_edit?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateDoctorPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateDoctorPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateMakeDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateMakeDeposit — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public boolean calculateRefundTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateRefundTotal — see lower::lir's module docs");
    }

    public String navigateToProfessionalFeeList() {
        return "/inward/inward_search_professional_estimate?faces-redirect=true";
    }

    public void dateChangeListen() {
        getBill().getPatient().getPerson().setDob(CommonFunctions.guessDob(yearMonthDay));
    }

    public Patient getPatient() {
        if (patient == null) {
            patient = new Patient();
            Person p = new Person();
            patient.setPerson(p);
        }
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public YearMonthDay getYearMonthDay() {
        if (yearMonthDay == null) {
            yearMonthDay = new YearMonthDay();
        }
        return yearMonthDay;
    }

    public void setYearMonthDay(YearMonthDay yearMonthDay) {
        this.yearMonthDay = yearMonthDay;
    }

    public List<BillItem> getRefundingItems() {
        return refundingItems;
    }

    public void setRefundingItems(List<BillItem> refundingItems) {
        this.refundingItems = refundingItems;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setBillFees(List<BillFee> billFees) {
        this.billFees = billFees;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    private boolean checkInvestigation(BillItem bit) {
        HashMap hm = new HashMap();
        String sql = "SELECT p FROM PatientInvestigation p where p.retired=false and p.billItem=:bi";
        hm.put("bi", bit);
        PatientInvestigation tmp = getPatientInvestigationFacade().findFirstByJpql(sql, hm);
        if (tmp.getDataEntered()) {
            return true;
        }
        return false;
    }

    // TODO(body: retention_unresolved_type_name)
    public void calculateRefundBillFees(RefundBill rb) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateRefundBillFees — see lower::lir's module docs");
    }

    private void recreateModel() {
        billFees = null;
        billComponents = null;
        billItems = null;
        bills = null;
        printPreview = false;
        tempbillItems = null;
        comment = null;
        sentEmailsForBill = null;
    }

    // TODO(body: retention_unresolved_type_name)
    static List<BillComponent> componentsForItem(List<BillComponent> all, BillItem original) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for componentsForItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    static List<BillComponent> componentsWithoutItem(List<BillComponent> all) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for componentsWithoutItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:componentsForItem)
    private void cancelBillComponents(Bill can, BillItem bt, BillItem original, List<BillComponent> sourceComponents) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillComponents — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void copyReversedComponents(Bill can, BillItem bt, List<BillComponent> sourceComponents) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for copyReversedComponents — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void retireEncounterComponents() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireEncounterComponents — see lower::lir's module docs");
    }

    private boolean checkPaid() {
        return checkPaid(getBill());
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean checkPaid(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkPaid — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean checkPaidIndividual(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkPaidIndividual — see lower::lir's module docs");
    }

    public boolean checkCancelBill(Bill originalBill) {
        List<PatientInvestigationStatus> availableStatus = enumController.getAvailableStatusforCancel();
        boolean canCancelBill = false;
        if (availableStatus.contains(originalBill.getStatus())) {
            canCancelBill = true;
        }
        return canCancelBill;
    }

    private boolean check() {
        if (isCancellationBill(getBill())) {
            JsfUtil.addErrorMessage("This is a cancellation bill and cannot be cancelled. To reverse it, take the payment again.");
            return true;
        }
        if (getBill().isCancelled()) {
            JsfUtil.addErrorMessage("Already Cancelled. Can not cancel again");
            return true;
        }
        if (getBill().isRefunded()) {
            JsfUtil.addErrorMessage("Already Returned. Can not cancel.");
            return true;
        }
        if (getBill().getPatientEncounter() == null) {
            JsfUtil.addErrorMessage("You can't cancel Because this Bill has no BHT");
            return true;
        }
        if (getBill().getPatientEncounter().isDischarged()) {
            JsfUtil.addErrorMessage("You can't cancel. Because this BHT is Already Discharged.");
            return true;
        }
        if (getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Please select a payment Method.");
            return true;
        }
        if ((getComment() == null) || getComment().trim().equals("")) {
            JsfUtil.addErrorMessage("Please enter a comment");
            return true;
        }
        return false;
    }

    private boolean checkInvestigation() {
        return checkInvestigation(getBill());
    }

    private boolean checkInvestigation(Bill forBill) {
        String sql = "SELECT p FROM PatientInvestigation p where p.retired=false "
                + " and p.billItem.bill.id=" + forBill.getId();
        List<PatientInvestigation> tmp = getPatientInvestigationFacade().findByJpql(sql);

        for (PatientInvestigation p : tmp) {
            if (p.getDataEntered()) {
                return true;
            }
        }

        return false;
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Bill loadFreshBillOrRefuse(Long billId, Long lockEncounterId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadFreshBillOrRefuse — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelBillService() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillService — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelBillServiceUnderLock(Long billId, Long lockEncounterId, String c, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillServiceUnderLock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelInwardProfessionalFeeBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelInwardProfessionalFeeBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelTheatreProfessionalFeeBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelTheatreProfessionalFeeBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Payment> createReversalPayments(Bill cb, Bill original, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReversalPayments — see lower::lir's module docs");
    }

    private boolean hasUsablePaymentData(PaymentMethod pm, PaymentMethodData pmd) {
        if (pmd == null) {
            return false;
        }
        if (pm == PaymentMethod.MultiplePaymentMethods) {
            return pmd.getPaymentMethodMultiple() != null
                    && pmd.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() != null
                    && !pmd.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty();
        }
        return true;
    }

    // TODO(body: retention_unresolved_type_name)
    private int countNonRetiredPayments(List<Payment> payments) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for countNonRetiredPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelBillPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelDepositBillPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelDepositBillPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelInwardDepositBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelInwardDepositBill — see lower::lir's module docs");
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelBillRefund() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillRefund — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void clearOriginalRefundedFlagIfNoActiveRefunds(Bill cancelledRefund) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearOriginalRefundedFlagIfNoActiveRefunds — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public boolean cancelBillPayment(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelFinalBillPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelFinalBillPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean cancelFinalBillPaymentUnderLock(Long billId, Long encounterId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelFinalBillPaymentUnderLock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelProvisionalBillPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelProvisionalBillPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelProvisionalBillPaymentUnderLock(Long billId, Long lockEncounterId, String c, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelProvisionalBillPaymentUnderLock — see lower::lir's module docs");
    }

    private boolean checkBathcReferenceBill() {
        String sql = ((("select b from BilledBill b " + " where b.retired=false ") + " and b.cancelled=false ") + " and b.forwardReferenceBill=:bil ") + " and b.surgeryBillType!=:sbt ";
        HashMap hm = new HashMap();
        hm.put("sbt", SurgeryBillType.TimedService);
        hm.put("bil", getBill());
        Bill b = getBillFacade().findFirstByJpql(sql, hm);
        if ((b == null) && checkBathcReferenceBillTimeService()) {
            return false;
        } else {
            if (b != null) {
            }
            return true;
        }
    }

    public String getRowStyleClass(BillItem bip) {
        if (bip.getNetValue() != 0) {
            return "non-zero-value-row";
        }
        return null;
    }

    // TODO(body: retention_unresolved_type_name)
    public boolean checkBathcReferenceBillTimeService() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkBathcReferenceBillTimeService — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelSurgeryBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelSurgeryBill — see lower::lir's module docs");
    }

    private CancelledBill createCancelBill() {
        return createCancelBill(getBill(), comment, paymentMethod, BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
    }

    private CancelledBill createCancelBill(Bill source, String comments, PaymentMethod cancelPaymentMethod, BillTypeAtomic cancellationAtomic) {
        CancelledBill cb = new CancelledBill();
        cb.copy(source);
        cb.invertAndAssignValuesFromOtherBill(source);
        cb.setBilledBill(source);
        cb.setBillDate(new Date());
        cb.setBillTime(new Date());
        cb.setCreatedAt(new Date());
        cb.setCreater(getSessionController().getLoggedUser());
        cb.setComments(comments);
        cb.setPaymentMethod(cancelPaymentMethod);
        cb.setDepartment(getSessionController().getDepartment());
        cb.setInstitution(getSessionController().getInstitution());
        cb.setDeptId(getBillNumberBean().departmentBillNumberGeneratorInNewTransaction(getSessionController().getDepartment(), source.getBillType(), BillClassType.CancelledBill, BillNumberSuffix.INWCAN));
        cb.setInsId(getBillNumberBean().institutionBillNumberGeneratorInNewTransaction(getSessionController().getInstitution(), source.getBillType(), BillClassType.CancelledBill, BillNumberSuffix.INWCAN));
        cb.setBillTypeAtomic(cancellationAtomic);
        return cb;
    }

    // TODO(body: retention_unresolved_type_name)
    public CancelledBill reverseInwardServiceBill(Bill source, String comments, BillTypeAtomic cancellationAtomic) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reverseInwardServiceBill — see lower::lir's module docs");
    }

    private void retireTimedServicesOfCancelledBill(Bill source) {
        String jpql = "select i from PatientItem i"
                + " where i.retired = false"
                + " and type(i.item) = :cls"
                + " and i.billItem.bill = :bill";
        Map<String, Object> params = new HashMap<>();
        params.put("cls", com.divudi.core.entity.inward.TimedItem.class);
        params.put("bill", source);
        List<PatientItem> items = patientItemFacade.findByJpql(jpql, params);
        if (items == null) {
            return;
        }
        Date now = new Date();
        for (PatientItem pi : items) {
            Map<String, Object> before = new java.util.LinkedHashMap<>();
            before.put("item", pi.getItem() != null ? pi.getItem().getName() : null);
            before.put("fromTime", pi.getFromTime());
            before.put("toTime", pi.getToTime());
            before.put("serviceValue", pi.getServiceValue());
            pi.setRetired(true);
            pi.setRetiredAt(now);
            pi.setRetirer(getSessionController().getLoggedUser());
            pi.setRetireComments("Bill " + source.getDeptId() + " cancelled");
            patientItemFacade.edit(pi);
            Map<String, Object> after = new java.util.LinkedHashMap<>();
            after.put("retired", true);
            after.put("cancelledBill", source.getDeptId());
            auditService.logEncounterAudit(pi.getPatientEncounter(), "Timed Service Retired With Cancelled Bill",
                    before, after, getSessionController().getLoggedUser(), "PatientItem", pi.getId());
        }
    }

    public String inwardServiceBillReversalBlockedReason(Bill bill) {
        if (bill == null) {
            return "No bill to cancel";
        }
        if (bill.getCheckedBy() != null) {
            return ("Bill " + bill.getDeptId()) + " has been checked and cannot be cancelled";
        }
        if (bill.isCancelled()) {
            return null;
        }
        if (bill.isRefunded()) {
            return ("Bill " + bill.getDeptId()) + " has already been returned and cannot be cancelled";
        }
        if (checkPaid(bill)) {
            return "A doctor payment has already been made against bill " + bill.getDeptId();
        }
        return null;
    }

    // TODO(body: retention_unresolved_type_name)
    private CancelledBill createCancelDepositBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCancelDepositBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private CancelledBill createCancelInwardDepositBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCancelInwardDepositBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void listnerForPaymentMethodChange(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listnerForPaymentMethodChange — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private RefundBill createRefundCancelBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createRefundCancelBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelProfessional() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelProfessional — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelProfessionalUnderLock(Long billId, Long lockEncounterId, String c, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelProfessionalUnderLock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void approveCancellation() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveCancellation — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:ejbApplication)
    public List<Bill> getBillsToApproveCancellation() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillsToApproveCancellation — see lower::lir's module docs");
    }

    public void setBillsToApproveCancellation(List<Bill> billsToApproveCancellation) {
        this.billsToApproveCancellation = billsToApproveCancellation;
    }

    public List<Bill> getBillsApproving() {
        return billsApproving;
    }

    public void setBillsApproving(List<Bill> billsApproving) {
        this.billsApproving = billsApproving;
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelBillItems(Bill can) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private SourceRows loadSourceRowsForCancel(Bill source) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadSourceRowsForCancel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelBillItems(Bill can, SourceRows rows) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void copyCancelledBillItem(Bill can, BillItem nB, List<BillComponent> sourceComponents) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for copyCancelledBillItem — see lower::lir's module docs");
    }

    private boolean errorCheck() {
        if (getBill().isCancelled()) {
            JsfUtil.addErrorMessage("Already Cancelled. Can not cancel again");
            return true;
        }
        if (getBill().isRefunded()) {
            JsfUtil.addErrorMessage("Already Returned. Can not cancel.");
            return true;
        }
        if (checkPaid()) {
            JsfUtil.addErrorMessage("Doctor Payment Already Paid So Cant Cancel Bill");
            return true;
        }
        if (getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Please select a payment scheme.");
            return true;
        }
        if ((getComment() == null) || getComment().trim().equals("")) {
            JsfUtil.addErrorMessage("Please enter a comment");
            return true;
        }
        return false;
    }

    public List<Payment> createPayment(Bill bill, PaymentMethod pm) {
        List<Payment> pays = new ArrayList<>();
        Payment p = new Payment();
        p.setBill(bill);
        setPaymentMethodData(p, pm);
        pays.add(p);
        return pays;
    }

    public void setPaymentMethodData(Payment p, PaymentMethod pm) {
        p.setInstitution(getSessionController().getInstitution());
        p.setDepartment(getSessionController().getDepartment());
        p.setCreatedAt(new Date());
        p.setCreater(getSessionController().getLoggedUser());
        p.setPaymentMethod(pm);
        p.setPaidValue(p.getBill().getNetTotal());
        if (p.getId() == null) {
            paymentFacade.create(p);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancelPaymentBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelPaymentBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelPaymentItems(Bill pb) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelPaymentItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelBillFee(Bill can, BillItem bt, List<BillFee> tmp) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillFee — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelBillItemsPayment(Bill can) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillItemsPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void cancelBillFee(Bill can, BillItem bt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBillFee — see lower::lir's module docs");
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    // TODO(body: retention_unresolved_type_name)
    public String getExpectedBillId() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getExpectedBillId — see lower::lir's module docs");
    }

    public void setExpectedBillId(String expectedBillId) {
        this.postedBillId = expectedBillId;
    }

    // TODO(body: retention_unresolved_type_name)
    private Bill billMatchingPostedIdOrRefuse(CancelPageKind kind) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billMatchingPostedIdOrRefuse — see lower::lir's module docs");
    }

    private boolean isBillOfCancelPageKind(Bill b, CancelPageKind kind) {
        BillType bt = b.getBillType();
        boolean professional = bt == BillType.InwardProfessional || bt == BillType.InwardProfessionalEstimates;
        switch (kind) {
            case FINAL:
                return bt == BillType.InwardFinalBill;
            case PROVISIONAL:
                return bt == BillType.InwardProvisionalBill;
            case PROFESSIONAL:
                return professional;
            case SERVICE:
                return bt != BillType.InwardFinalBill
                        && bt != BillType.InwardProvisionalBill
                        && !professional;
            default:
                return false;
        }
    }

    public Bill getBill() {
        if (bill == null) {
            bill = new BilledBill();
        }
        return bill;
    }

    public Long getAppointmentReceiptBillId() {
        return appointmentReceiptBillId;
    }

    public void setAppointmentReceiptBillId(Long appointmentReceiptBillId) {
        this.appointmentReceiptBillId = appointmentReceiptBillId;
        this.appointmentBillReceipt = null;
    }

    public InwardBillReceiptDTO getAppointmentBillReceipt() {
        if (appointmentReceiptBillId == null) {
            return null;
        }
        if (appointmentBillReceipt == null) {
            appointmentBillReceipt = billFacade.findInwardBillReceiptDTO(appointmentReceiptBillId);
        }
        return appointmentBillReceipt;
    }

    // TODO(body: retention_unresolved_type_name)
    public InwardBillReceiptDTO getCancelledBillReceipt() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCancelledBillReceipt — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void markAsChecked() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for markAsChecked — see lower::lir's module docs");
    }

    public void markAsUnChecked() {
        if (bill == null) {
            return;
        }

        if (bill.getPatientEncounter() == null) {
            return;
        }

        if (bill.getPatientEncounter().isPaymentFinalized()) {
            return;
        }

        bill.setCheckeAt(null);
        bill.setCheckedBy(null);

        getBillFacade().edit(bill);

        JsfUtil.addErrorMessage("Successfully Cheked");
    }

    public void updateBillComments() {
        if (bill == null || bill.getId() == null) {
            JsfUtil.addErrorMessage("No bill selected");
            return;
        }
        getBillFacade().edit(bill);
        JsfUtil.addSuccessMessage("Comment Updated");
    }

    public void selectBillItem(BillItem billItem) {
        makeNull();
        BillItem tmp = billItemFacede.find(billItem.getId());
        bill = tmp.getBill();
    }

    public void setBill(Bill bill) {
        recreateModel();
        finalBillPdfSnapshotCacheEntry = null;
        if (bill == null) {
            return;
        }
        this.bill = billFacade.find(bill.getId());
        paymentMethod = bill.getPaymentMethod();
    }

    public void setBillActionListener(String id) {
        setBill(bill);
    }

    public List<BillEntry> getBillEntrys() {
        return billEntrys;
    }

    public void setBillEntrys(List<BillEntry> billEntrys) {
        this.billEntrys = billEntrys;
    }

    public List<BillItem> getBillItems() {
        if (billItems == null) {
            HashMap hm = new HashMap();
            String sql = "SELECT b FROM BillItem b WHERE b.retired=false and b.bill=:b ";
            hm.put("b", getBill());
            billItems = getBillItemFacede().findByJpql(sql, hm);
            if (billItems == null) {
                billItems = new ArrayList<>();
            }
        }
        return billItems;
    }

    public List<BillComponent> getBillComponents() {
        if (getBill() != null) {
            String sql = "SELECT b FROM BillComponent b WHERE b.retired=false and b.bill.id=" + getBill().getId();
            billComponents = getBillCommponentFacade().findByJpql(sql);
            if (billComponents == null) {
                billComponents = new ArrayList<>();
            }
        }
        return billComponents;
    }

    public List<BillFee> getBillFees() {
        if (getBill() != null) {
            if (billFees == null) {
                String sql = "SELECT b FROM BillFee b WHERE b.retired=false and b.bill.id=" + getBill().getId();
                billFees = getBillFeeFacade().findByJpql(sql);
                if (billFees == null) {
                    billFees = new ArrayList<>();
                }
            }
        }
        return billFees;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public void setBillComponents(List<BillComponent> billComponents) {
        this.billComponents = billComponents;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public FinalBillLockBean getFinalBillLockBean() {
        return finalBillLockBean;
    }

    public void setFinalBillLockBean(FinalBillLockBean finalBillLockBean) {
        this.finalBillLockBean = finalBillLockBean;
    }

    public BillItemFacade getBillItemFacede() {
        return billItemFacede;
    }

    public void setBillItemFacede(BillItemFacade billItemFacede) {
        this.billItemFacede = billItemFacede;
    }

    public BillComponentFacade getBillCommponentFacade() {
        return billCommponentFacade;
    }

    public void setBillCommponentFacade(BillComponentFacade billCommponentFacade) {
        this.billCommponentFacade = billCommponentFacade;
    }

    // TODO(body: retention_unresolved_type_name)
    public double calTot() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calTot — see lower::lir's module docs");
    }

    public void changeIsMade() {
        changed = true;
    }

    public void refreshBill() {
        changed = false;
    }

    // TODO(body: retention_unresolved_type_name)
    public void updateTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void updateProTotal(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateProTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void saveProvisionalBill(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveProvisionalBill — see lower::lir's module docs");
    }

    public WebUserController getWebUserController() {
        return webUserController;
    }

    public void setWebUserController(WebUserController webUserController) {
        this.webUserController = webUserController;
    }

    public CancelledBill getBillForCancel() {
        return billForCancel;
    }

    public void setBillForCancel(CancelledBill billForCancel) {
        this.billForCancel = billForCancel;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public List<BillItem> getTempbillItems() {
        if (tempbillItems == null) {
            tempbillItems = new ArrayList<BillItem>();
        }
        return tempbillItems;
    }

    public void setTempbillItems(List<BillItem> tempbillItems) {
        this.tempbillItems = tempbillItems;
    }

    public void resetLists() {
        recreateModel();
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        bills = null;
        this.toDate = toDate;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        bills = null;
        this.fromDate = fromDate;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public PatientInvestigationFacade getPatientInvestigationFacade() {
        return patientInvestigationFacade;
    }

    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        this.patientInvestigationFacade = patientInvestigationFacade;
    }

    public PaymentMethodData getPaymentMethodData() {
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        return paymentMethodData;
    }

    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public PatientEncounterFacade getPatientEncounterFacade() {
        return patientEncounterFacade;
    }

    public void setPatientEncounterFacade(PatientEncounterFacade patientEncounterFacade) {
        this.patientEncounterFacade = patientEncounterFacade;
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    public EncounterComponentFacade getEncounterComponentFacade() {
        return encounterComponentFacade;
    }

    public void setEncounterComponentFacade(EncounterComponentFacade encounterComponentFacade) {
        this.encounterComponentFacade = encounterComponentFacade;
    }

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public Admission getAdmission() {
        return admission;
    }

    public void setAdmission(Admission admission) {
        this.admission = admission;
    }

    public boolean isWithProfessionalFee() {
        return withProfessionalFee;
    }

    public void setWithProfessionalFee(boolean withProfessionalFee) {
        this.withProfessionalFee = withProfessionalFee;
    }

    public boolean isShowOrginalBill() {
        return showOrginalBill;
    }

    public void setShowOrginalBill(boolean showOrginalBill) {
        this.showOrginalBill = showOrginalBill;
    }

    public boolean isShowZeroInwardChargeCategoryTypes() {
        return showZeroInwardChargeCategoryTypes;
    }

    public void setShowZeroInwardChargeCategoryTypes(boolean showZeroInwardChargeCategoryTypes) {
        this.showZeroInwardChargeCategoryTypes = showZeroInwardChargeCategoryTypes;
    }

    public boolean isChanged() {
        return changed;
    }

    public void setChanged(boolean changed) {
        this.changed = changed;
    }

    public Doctor getReferredBy() {
        return referredBy;
    }

    public void setReferredBy(Doctor referredBy) {
        this.referredBy = referredBy;
    }

    public Request getCurrentRequest() {
        return currentRequest;
    }

    public void setCurrentRequest(Request currentRequest) {
        this.currentRequest = currentRequest;
    }

    public List<PaymentMethod> getInwardDepositCancelationPaymentMethods() {
        if (inwardDepositCancelationPaymentMethods == null) {
            inwardDepositCancelationPaymentMethods = new ArrayList<>();
        }
        return inwardDepositCancelationPaymentMethods;
    }

    public void setInwardDepositCancelationPaymentMethods(List<PaymentMethod> inwardDepositCancelationPaymentMethods) {
        this.inwardDepositCancelationPaymentMethods = inwardDepositCancelationPaymentMethods;
    }

    public PaymentMethodData getOriginalBillPaymentMethodData() {
        return originalBillPaymentMethodData;
    }

    public void setOriginalBillPaymentMethodData(PaymentMethodData originalBillPaymentMethodData) {
        this.originalBillPaymentMethodData = originalBillPaymentMethodData;
    }

    // TODO(body: retention_calls_stubbed_member:streamReprintRawText)
    public void streamReprintReceiptAsRawText() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamReprintReceiptAsRawText — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:streamReprintRawText)
    public void streamReprintOriginalReceiptAsRawText() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamReprintOriginalReceiptAsRawText — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:streamReceipt)
    private void streamReprintRawText(boolean duplicate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamReprintRawText — see lower::lir's module docs");
    }

    private static class SourceRows {

        SourceRows(List<BillItem> items, List<BillComponent> components) {
            this.items = items;
            this.components = components;
        }
        final List<BillItem> items;
        final List<BillComponent> components;
    }

    private enum CancelPageKind {
        SERVICE,
        PROFESSIONAL,
        PROVISIONAL,
        FINAL,
        ;
    }
}
