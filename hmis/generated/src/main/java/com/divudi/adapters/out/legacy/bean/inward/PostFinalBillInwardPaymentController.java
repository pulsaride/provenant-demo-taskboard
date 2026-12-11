package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithMultiplePayments;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BilledBillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.service.PaymentService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PostFinalBillInwardPaymentController implements Serializable, ControllerWithMultiplePayments {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private BilledBillFacade billedBillFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.inward.InwardPaymentService inwardPaymentService;

    @Autowired
    @Lazy
    CashTransactionBean cashTransactionBean;

    @Autowired
    @Lazy
    PatientFacade patientFacade;

    @Inject
    private InwardBeanController inwardBean;

    @Inject
    private AdmissionController admissionController;

    @Inject
    private BillBeanController billBean;

    @Inject
    private SessionController sessionController;

    @Inject
    private PaymentSchemeController paymentSchemeController;

    @Inject
    private FinancialTransactionController financialTransactionController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    private BilledBill current;

    private RefundBill refundCurrent;

    private double paidAmount;

    private boolean printPreview;

    String comment;

    private PaymentMethod paymentMethod;

    private double total;

    private Patient patient;

    private PaymentMethodData paymentMethodData;

    private List<Bill> eligiblePostFinalPaymentBills;

    private List<Bill> postFinalPaymentBillsForCurrentEncounter;

    private Bill originalBillToRefund;

    private Map<Long, Double> remainingRefundableAmountCache;

    public PaymentMethod[] getPaymentMethods() {
        return PaymentMethod.values();
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToPostFinalPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPostFinalPayment — see lower::lir's module docs");
    }

    private boolean isFinalBillReadyForPostFinalPayment(PatientEncounter pe) {
        if (pe == null) {
            return false;
        }
        Bill finalBill = pe.getFinalBill();
        if (finalBill == null) {
            return false;
        }
        if (finalBill.isCancelled()) {
            return false;
        }
        return finalBill.isConfirmedFinalBill();
    }

    public void bhtListener() {
        if (current.getPatientEncounter() == null) {
            JsfUtil.addErrorMessage("Select BHT");
            return;
        }
        if (!isFinalBillReadyForPostFinalPayment(current.getPatientEncounter())) {
            JsfUtil.addErrorMessage("No confirmed final bill found for this admission. Post final bill payments can only be recorded after the final bill is confirmed.");
            current.setPatientEncounter(null);
            return;
        }
        postFinalPaymentBillsForCurrentEncounter = null;
        paymentListener();
    }

    public void paymentListener() {
        patient = current.getPatientEncounter().getPatient();
        paymentMethod = null;
        paymentMethodData = new PaymentMethodData();
    }

    public double getLiveBalanceDue() {
        if (getCurrent().getPatientEncounter() == null) {
            return 0.0;
        }
        PatientEncounter pe = getCurrent().getPatientEncounter();
        Bill finalBill = pe.getFinalBill();
        if (finalBill == null) {
            return 0.0;
        }
        double alreadyPaidPostFinal = getPostFinalPaymentTotal(pe);
        double balance = (finalBill.getNetTotal() - finalBill.getPaidAmount()) - alreadyPaidPostFinal;
        return Math.max(0.0, balance);
    }

    private double getPostFinalPaymentTotal(PatientEncounter pe) {
        String sql = (("Select sum(b.netTotal) From Bill b where" + " b.retired=false ") + " and b.billType=:btp ") + " and b.patientEncounter=:pe";
        HashMap hm = new HashMap();
        hm.put("btp", BillType.PostFinalBillInwardPayment);
        hm.put("pe", pe);
        return getBillFacade().findDoubleByJpql(sql, hm);
    }

    public double getFinalBillNetTotalForBill(Bill bill) {
        Bill finalBill = resolveFinalBill(bill);
        return finalBill != null ? finalBill.getNetTotal() : 0.0;
    }

    public double getPaidPreviouslyForBill(Bill bill) {
        if (bill == null || bill.getPatientEncounter() == null) {
            return 0.0;
        }
        Bill finalBill = resolveFinalBill(bill);
        double finalBillPaidAmount = finalBill != null ? finalBill.getPaidAmount() : 0.0;
        return finalBillPaidAmount + getPostFinalPaymentTotalBefore(bill.getPatientEncounter(), bill.getId());
    }

    public double getDuePreviouslyForBill(Bill bill) {
        return getFinalBillNetTotalForBill(bill) - getPaidPreviouslyForBill(bill);
    }

    public double getBalanceForBill(Bill bill) {
        if (bill == null) {
            return 0.0;
        }
        return getDuePreviouslyForBill(bill) - bill.getNetTotal();
    }

    private Bill resolveFinalBill(Bill bill) {
        if ((bill == null) || (bill.getPatientEncounter() == null)) {
            return null;
        }
        return bill.getPatientEncounter().getFinalBill();
    }

    private double getPostFinalPaymentTotalBefore(PatientEncounter pe, Long billId) {
        String sql = ((("Select sum(b.netTotal) From Bill b where" + " b.retired=false ") + " and b.billType=:btp ") + " and b.patientEncounter=:pe ") + " and b.id < :billId";
        HashMap hm = new HashMap();
        hm.put("btp", BillType.PostFinalBillInwardPayment);
        hm.put("pe", pe);
        hm.put("billId", billId);
        return getBillFacade().findDoubleByJpql(sql, hm);
    }

    // TODO(body: retention_calls_stubbed_member:navigateToInpatientDashboard)
    public String navigateToInpationDashbord() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInpationDashbord — see lower::lir's module docs");
    }

    private boolean errorCheck() {
        if (getCurrent().getPatientEncounter() == null) {
            JsfUtil.addErrorMessage("Select BHT");
            return true;
        }

        if (!isFinalBillReadyForPostFinalPayment(getCurrent().getPatientEncounter())) {
            JsfUtil.addErrorMessage("No confirmed final bill found for this admission. Post final bill payments can only be recorded after the final bill is confirmed.");
            return true;
        }

        if (paymentMethod == null) {
            JsfUtil.addErrorMessage("Please Select a Payment Method");
            return true;
        }

        if (checkErrorsInPaymentMethod(paymentMethod, paymentMethodData)) {
            return true;
        }

        double liveBalanceDue = getLiveBalanceDue();
        if (getCurrent().getTotal() > liveBalanceDue + 0.01) {
            JsfUtil.addErrorMessage("Payment amount exceeds the outstanding balance due (" + liveBalanceDue + "). Please enter a valid amount.");
            return true;
        }

        return false;
    }

    private boolean checkErrorsInPaymentMethod(PaymentMethod method, PaymentMethodData methodData) {
        if (method == null) {
            JsfUtil.addErrorMessage("Please Select a Payment Method");
            return true;
        }
        double amountToCheck = 0.0;

        if (method == PaymentMethod.Cash) {
            amountToCheck = getCurrent().getTotal();
            if (amountToCheck <= 0.0) {
                JsfUtil.addErrorMessage("Please enter a payment amount");
                return true;
            }
        } else {
            if (methodData == null) {
                JsfUtil.addErrorMessage("Error in Payment Data.");
                return true;
            }

            switch (method) {
                case Card:
                    if (methodData.getCreditCard() == null) {
                        JsfUtil.addErrorMessage("Error in card payment Details");
                        return true;
                    } else {
                        if (methodData.getCreditCard().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the card payment amount");
                            return true;
                        }
                        if (methodData.getCreditCard().getInstitution() == null || methodData.getCreditCard().getNo() == null) {
                            JsfUtil.addErrorMessage("Please Fill Credit Card Number and Bank.");
                            return true;
                        }
                        amountToCheck = methodData.getCreditCard().getTotalValue();
                    }
                    break;

                case Cheque:
                    if (methodData.getCheque() == null) {
                        JsfUtil.addErrorMessage("Error in Cheque payment Details");
                        return true;
                    } else {
                        if (methodData.getCheque().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the cheque payment amount");
                            return true;
                        }
                        if (methodData.getCheque().getInstitution() == null || methodData.getCheque().getNo() == null || methodData.getCheque().getDate() == null) {
                            JsfUtil.addErrorMessage("Please select Cheque Number, Bank and Cheque Date.");
                            return true;
                        }
                        amountToCheck = methodData.getCheque().getTotalValue();
                    }
                    break;

                case Slip:
                    if (methodData.getSlip() == null) {
                        JsfUtil.addErrorMessage("Error in Slip payment Details");
                        return true;
                    } else {
                        if (methodData.getSlip().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the slip payment details");
                            return true;
                        }
                        if (methodData.getSlip().getInstitution() == null || methodData.getSlip().getDate() == null) {
                            JsfUtil.addErrorMessage("Please Fill Bank and Slip Date.");
                            return true;
                        }
                        amountToCheck = methodData.getSlip().getTotalValue();
                    }
                    break;

                case ewallet:
                    if (methodData.getEwallet() == null) {
                        JsfUtil.addErrorMessage("Error in eWallet payment Details");
                        return true;
                    } else {
                        if (methodData.getEwallet().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the eWallet payment Amount");
                            return true;
                        }
                        if (methodData.getEwallet().getInstitution() == null || ((methodData.getEwallet().getReferenceNo() == null || methodData.getEwallet().getReferenceNo().trim().isEmpty()) && (methodData.getEwallet().getNo() == null || methodData.getEwallet().getNo().trim().isEmpty()))) {
                            JsfUtil.addErrorMessage("Please Fill eWallet Reference Number and Bank.");
                            return true;
                        }
                        amountToCheck = methodData.getEwallet().getTotalValue();
                    }
                    break;

                case OnlineSettlement:
                    if (methodData.getOnlineSettlement() == null) {
                        JsfUtil.addErrorMessage("Error in Online Settlement Details");
                        return true;
                    } else {
                        if (methodData.getOnlineSettlement().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the Online Settlement payment Amount");
                            return true;
                        }
                        if (methodData.getOnlineSettlement().getInstitution() == null || methodData.getOnlineSettlement().getReferenceNo() == null || methodData.getOnlineSettlement().getReferenceNo().trim().isEmpty() || methodData.getOnlineSettlement().getDate() == null) {
                            JsfUtil.addErrorMessage("Please Fill Online Settlement Reference Number, Date and Bank.");
                            return true;
                        }
                        amountToCheck = methodData.getOnlineSettlement().getTotalValue();
                    }
                    break;

                case MultiplePaymentMethods:
                    if (methodData.getPaymentMethodMultiple() == null || methodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null || methodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty()) {
                        JsfUtil.addErrorMessage("Please configure payment amounts");
                        return true;
                    }

                    List<ComponentDetail> paymentDetailsList = methodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails();

                    if (paymentDetailsList.isEmpty()) {
                        JsfUtil.addErrorMessage("Please select the first payment method.");
                        return true;
                    }

                    if (paymentDetailsList.size() == 1) {
                        JsfUtil.addErrorMessage("You can't use only one payment method.");
                        return true;
                    }

                    double multipleTotal = 0.0;
                    for (ComponentDetail cd : paymentDetailsList) {
                        if (cd != null && cd.getPaymentMethodData() != null) {
                            Double checkAmount = 0.0;
                            switch (cd.getPaymentMethod()) {
                                case Cash:
                                    if (cd.getPaymentMethodData().getCash() == null) {
                                        JsfUtil.addErrorMessage("Please enter the amount to be paid from Cash.");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getCash().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter a cash amount");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;

                                case Card:
                                    if (cd.getPaymentMethodData().getCreditCard() == null) {
                                        JsfUtil.addErrorMessage("Error in card payment Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getCreditCard().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Card.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getCreditCard().getInstitution() == null || cd.getPaymentMethodData().getCreditCard().getNo() == null) {
                                            JsfUtil.addErrorMessage("Please Fill Credit Card Number and Bank.");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;

                                case Cheque:
                                    if (cd.getPaymentMethodData().getCheque() == null) {
                                        JsfUtil.addErrorMessage("Error in Cheque payment Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getCheque().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Cheque.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getCheque().getInstitution() == null || cd.getPaymentMethodData().getCheque().getNo() == null || cd.getPaymentMethodData().getCheque().getDate() == null) {
                                            JsfUtil.addErrorMessage("Please select Cheque Number, Bank and Cheque Date.");
                                            return true;
                                        }

                                        multipleTotal += checkAmount;
                                    }
                                    break;

                                case Slip:
                                    if (cd.getPaymentMethodData().getSlip() == null) {
                                        JsfUtil.addErrorMessage("Error in Slip payment Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getSlip().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Back Slip.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getSlip().getInstitution() == null || cd.getPaymentMethodData().getSlip().getDate() == null) {
                                            JsfUtil.addErrorMessage("Please Fill Bank and Slip Date.");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;
                                case OnlineSettlement:
                                    if (cd.getPaymentMethodData().getOnlineSettlement() == null) {
                                        JsfUtil.addErrorMessage("Error in Online Settlement Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getOnlineSettlement().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Online Settlement.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getOnlineSettlement().getInstitution() == null || cd.getPaymentMethodData().getOnlineSettlement().getReferenceNo() == null || cd.getPaymentMethodData().getOnlineSettlement().getReferenceNo().trim().isEmpty() || cd.getPaymentMethodData().getOnlineSettlement().getDate() == null) {
                                            JsfUtil.addErrorMessage("Please Fill Online Settlement Reference Number, Date and Bank.");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;
                                case Staff_Welfare:
                                    if (cd.getPaymentMethodData().getStaffWelfare() == null) {
                                        JsfUtil.addErrorMessage("Error in Staff Welfare Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getStaffWelfare().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Staff Welfare.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getStaffWelfare().getToStaff() == null) {
                                            JsfUtil.addErrorMessage("Please Fill Welfare Staff Name");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;

                                case ewallet:
                                    if (cd.getPaymentMethodData().getEwallet() == null) {
                                        JsfUtil.addErrorMessage("Error in eWallet payment Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getEwallet().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from eWallet.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getEwallet().getInstitution() == null || ((cd.getPaymentMethodData().getEwallet().getReferenceNo() == null || cd.getPaymentMethodData().getEwallet().getReferenceNo().trim().isEmpty()) && (cd.getPaymentMethodData().getEwallet().getNo() == null || cd.getPaymentMethodData().getEwallet().getNo().trim().isEmpty()))) {
                                            JsfUtil.addErrorMessage("Please Fill eWallet Reference Number and Bank.");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;
                                default:
                                    JsfUtil.addErrorMessage("Payment method " + cd.getPaymentMethod() + " is not supported for post final bill payments.");
                                    return true;
                            }
                        }
                    }

                    if (multipleTotal <= 0.0) {
                        JsfUtil.addErrorMessage("Please enter valid payment amounts");
                        return true;
                    }
                    amountToCheck = multipleTotal;
                    break;
                default:
                    JsfUtil.addErrorMessage("Payment method " + method + " is not supported for post final bill payments.");
                    return true;
            }
        }

        getCurrent().setTotal(amountToCheck);
        getCurrent().setNetTotal(amountToCheck);

        return false;
    }

    // TODO(body: ejb_exception_inspection_not_carried)
    public synchronized void pay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pay — see lower::lir's module docs");
    }

    public String navigateToViewPostFinalPayment(Bill bill) {
        if (bill == null || bill.getId() == null) {
            JsfUtil.addErrorMessage("No bill is selected");
            return "";
        }
        if (!(bill instanceof BilledBill)) {
            JsfUtil.addErrorMessage("Only a post final payment bill can be viewed here");
            return "";
        }
        current = (BilledBill) bill;
        printPreview = false;
        postFinalPaymentBillsForCurrentEncounter = null;
        return "/inward/inward_reprint_bill_post_final_payment?faces-redirect=true";
    }

    public List<Bill> getPostFinalPaymentBillsForCurrentEncounter() {
        if (postFinalPaymentBillsForCurrentEncounter == null) {
            postFinalPaymentBillsForCurrentEncounter = new ArrayList<>();
            PatientEncounter pe = getCurrent().getPatientEncounter();
            if (pe != null) {
                for (Bill b : getInwardBean().fetchPostFinalPaymentBill(pe, null)) {
                    if (b instanceof BilledBill) {
                        postFinalPaymentBillsForCurrentEncounter.add(b);
                    }
                }
                postFinalPaymentBillsForCurrentEncounter.sort((a, b) -> Long.compare(b.getId(), a.getId()));
            }
        }
        return postFinalPaymentBillsForCurrentEncounter;
    }

    private void saveBill() {
        prepareBill();
        if (getCurrent().getId() == null) {
            getBilledBillFacade().create(getCurrent());
        }
    }

    private void prepareBill() {
        getCurrent().setInstitution(getSessionController().getInstitution());
        getCurrent().setDepartment(getSessionController().getDepartment());
        getCurrent().setBillType(BillType.PostFinalBillInwardPayment);
        getCurrent().setBillTypeAtomic(BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT);
        getCurrent().setPaymentMethod(paymentMethod);

        AdmissionType admissionTypeForBillNumber = getCurrent().getPatientEncounter() != null
                ? getCurrent().getPatientEncounter().getAdmissionType() : null;
        boolean uniqueSerialPerAdmissionType = admissionTypeForBillNumber != null
                && configOptionApplicationController.getBooleanValueByKey(
                        "Bill Number Generation Strategy - Unique Serial Per Admission Type for Inward Payments", false);
        if (isYearlyBillNumberForPostFinalPayments()) {
            getCurrent().setDeptId(getBillNumberBean().departmentInwardPaymentBillNumberGenerator(getSessionController().getDepartment(), getCurrent().getBillTypeAtomic(), admissionTypeForBillNumber));
            getCurrent().setInsId(getBillNumberBean().institutionInwardPaymentBillNumberGenerator(getSessionController().getInstitution(), getCurrent().getBillTypeAtomic(), admissionTypeForBillNumber));
        } else if (uniqueSerialPerAdmissionType) {
            getCurrent().setDeptId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getDepartment(), getCurrent().getBillType(), BillClassType.BilledBill, BillNumberSuffix.INWPFP, admissionTypeForBillNumber));
            getCurrent().setInsId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getInstitution(), getCurrent().getBillType(), BillClassType.BilledBill, BillNumberSuffix.INWPFP, admissionTypeForBillNumber));
        } else {
            getCurrent().setDeptId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getDepartment(), getCurrent().getBillType(), BillClassType.BilledBill, BillNumberSuffix.INWPFP));
            getCurrent().setInsId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getInstitution(), getCurrent().getBillType(), BillClassType.BilledBill, BillNumberSuffix.INWPFP));
        }
        getCurrent().setBillDate(new Date());
        getCurrent().setBillTime(new Date());
        getCurrent().setPatient(getCurrent().getPatientEncounter().getPatient());

        getCurrent().setCreatedAt(new Date());
        getCurrent().setCreater(getSessionController().getLoggedUser());
        getCurrent().setComments(comment);
    }

    private boolean isYearlyBillNumberForPostFinalPayments() {
        return configOptionApplicationController.getBooleanValueByKey("Inward Payment Bill Numbers - Use Yearly Generator for Post Final Payments", false);
    }

    private void saveBillItem() {
        BillItem temBi = new BillItem();
        temBi.setBill(getCurrent());
        temBi.setGrossValue(getCurrent().getTotal());
        temBi.setNetValue(getCurrent().getTotal());
        temBi.setCreatedAt(new Date());
        temBi.setCreater(getSessionController().getLoggedUser());

        if (temBi.getId() == null) {
            getBillItemFacade().create(temBi);
        }
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public void cancelPostFinalPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelPostFinalPayment — see lower::lir's module docs");
    }

    private CancelledBill createCancelPostFinalPaymentBill() {
        CancelledBill cb = new CancelledBill();
        cb.copy(getCurrent());
        cb.setBackwardReferenceBill(getCurrent());
        cb.setBillType(BillType.PostFinalBillInwardPayment);
        cb.setBillTypeAtomic(BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_CANCELLATION);
        cb.setInstitution(getSessionController().getInstitution());
        cb.setDepartment(getSessionController().getDepartment());
        if (isYearlyBillNumberForPostFinalPayments()) {
            AdmissionType admissionTypeForBillNumber = getCurrent().getPatientEncounter() != null
                    ? getCurrent().getPatientEncounter().getAdmissionType() : null;
            cb.setDeptId(getBillNumberBean().departmentInwardPaymentBillNumberGenerator(getSessionController().getDepartment(), cb.getBillTypeAtomic(), admissionTypeForBillNumber));
            cb.setInsId(getBillNumberBean().institutionInwardPaymentBillNumberGenerator(getSessionController().getInstitution(), cb.getBillTypeAtomic(), admissionTypeForBillNumber));
        } else {
            cb.setDeptId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getDepartment(), cb.getBillType(), BillClassType.CancelledBill, BillNumberSuffix.CAN));
            cb.setInsId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getInstitution(), cb.getBillType(), BillClassType.CancelledBill, BillNumberSuffix.CAN));
        }
        cb.setBillDate(new Date());
        cb.setBillTime(new Date());
        cb.setTotal(0 - getCurrent().getTotal());
        cb.setNetTotal(0 - getCurrent().getNetTotal());
        cb.setCreatedAt(new Date());
        cb.setCreater(getSessionController().getLoggedUser());
        return cb;
    }

    private void cancelBillItems(CancelledBill cb) {
        String sql = "Select bi From BillItem bi where bi.retired=false and bi.bill=:bill";
        HashMap hm = new HashMap();
        hm.put("bill", getCurrent());
        List<BillItem> billItems = getBillItemFacade().findByJpql(sql, hm);
        for (BillItem bi : billItems) {
            BillItem cbi = new BillItem();
            cbi.setBill(cb);
            cbi.copy(bi);
            cbi.invertValue(bi);
            cbi.setCreatedAt(new Date());
            cbi.setCreater(getSessionController().getLoggedUser());
            if (cbi.getId() == null) {
                getBillItemFacade().create(cbi);
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public void refundPostFinalPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refundPostFinalPayment — see lower::lir's module docs");
    }

    public String navigateToPostFinalPaymentRefund() {
        refundCurrent = null;
        paidAmount = 0.0;
        printPreview = false;
        eligiblePostFinalPaymentBills = null;
        originalBillToRefund = null;
        remainingRefundableAmountCache = null;
        financialTransactionController.findNonClosedShiftStartFundBillIsAvailable();
        if (financialTransactionController.getNonClosedShiftStartFundBill() == null) {
            JsfUtil.addStartShiftFirstMessageForRedirect();
            return "/cashier/index?faces-redirect=true";
        }
        return "/inward/inward_bill_post_final_payment_refund?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToRefundFromPostFinalPaymentBill(Bill originPaymentBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToRefundFromPostFinalPaymentBill — see lower::lir's module docs");
    }

    public void selectBhtListenerForRefund() {
        if (getRefundCurrent().getPatientEncounter() == null) {
            JsfUtil.addErrorMessage("Select BHT");
            return;
        }
        paidAmount = getPostFinalPaymentTotal(getRefundCurrent().getPatientEncounter());
        loadEligiblePostFinalPaymentBills();
    }

    private void loadEligiblePostFinalPaymentBills() {
        eligiblePostFinalPaymentBills = new ArrayList<>();
        originalBillToRefund = null;
        remainingRefundableAmountCache = new HashMap<>();
        for (Bill b : getInwardBean().fetchPostFinalPaymentBill(getRefundCurrent().getPatientEncounter(), null)) {
            if (b instanceof BilledBill && !b.isCancelled() && computeRemainingRefundableAmount(b) > 0.01) {
                eligiblePostFinalPaymentBills.add(b);
            }
        }
    }

    public double getRemainingRefundableAmount(Bill originalBill) {
        if (originalBill == null) {
            return 0.0;
        }
        if ((remainingRefundableAmountCache != null) && (originalBill.getId() != null)) {
            Double cached = remainingRefundableAmountCache.get(originalBill.getId());
            if (cached != null) {
                return cached;
            }
        }
        return computeRemainingRefundableAmount(originalBill);
    }

    private double computeRemainingRefundableAmount(Bill originalBill) {
        double remaining = calculateFreshRemainingRefundableAmount(originalBill);
        if (((remainingRefundableAmountCache != null) && (originalBill != null)) && (originalBill.getId() != null)) {
            remainingRefundableAmountCache.put(originalBill.getId(), remaining);
        }
        return remaining;
    }

    public double calculateFreshRemainingRefundableAmount(Bill originalBill) {
        if ((originalBill == null) || (originalBill.getId() == null)) {
            return 0.0;
        }
        String sql = "select sum(b.netTotal) from Bill b where b.referenceBill=:orig and b.retired=false";
        Map<String, Object> hm = new HashMap<>();
        hm.put("orig", originalBill);
        double refundedSoFar = getBillFacade().findDoubleByJpql(sql, hm, true);
        return originalBill.getNetTotal() + refundedSoFar;
    }

    public void selectBillToRefundListener() {
        if (getOriginalBillToRefund() == null) {
            JsfUtil.addErrorMessage("Select a Payment Bill to Refund");
            return;
        }
        getRefundCurrent().setTotal(getRemainingRefundableAmount(getOriginalBillToRefund()));
    }

    public void clearSelectedBillToRefund() {
        originalBillToRefund = null;
        getRefundCurrent().setTotal(0);
    }

    public List<Bill> getEligiblePostFinalPaymentBills() {
        if (eligiblePostFinalPaymentBills == null) {
            eligiblePostFinalPaymentBills = new ArrayList<>();
        }
        return eligiblePostFinalPaymentBills;
    }

    public void setEligiblePostFinalPaymentBills(List<Bill> eligiblePostFinalPaymentBills) {
        this.eligiblePostFinalPaymentBills = eligiblePostFinalPaymentBills;
    }

    public Bill getOriginalBillToRefund() {
        return originalBillToRefund;
    }

    public void setOriginalBillToRefund(Bill originalBillToRefund) {
        this.originalBillToRefund = originalBillToRefund;
    }

    private boolean errorCheckForRefund() {
        if (getRefundCurrent().getPatientEncounter() == null) {
            JsfUtil.addErrorMessage("Select BHT");
            return true;
        }
        if (getOriginalBillToRefund() == null) {
            JsfUtil.addErrorMessage("Select a Payment Bill to Refund");
            return true;
        }
        if (getOriginalBillToRefund().isCancelled()) {
            JsfUtil.addErrorMessage("This bill has been cancelled and cannot be refunded.");
            return true;
        }
        if (getRefundCurrent().getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Select Payment Method");
            return true;
        }
        if (getPaymentSchemeController().checkPaymentMethodError(getRefundCurrent().getPaymentMethod(), paymentMethodData)) {
            return true;
        }
        double remaining = calculateFreshRemainingRefundableAmount(getOriginalBillToRefund());
        if (Math.abs(remaining) < getRefundCurrent().getTotal()) {
            double different = Math.abs(Math.abs(remaining) - Math.abs(getRefundCurrent().getTotal()));
            if (different > 0.1) {
                JsfUtil.addErrorMessage("Check Refunding Amount");
                return true;
            }
        }
        return false;
    }

    private void saveRefundBill() {
        getBillBean().setPaymentMethodData(getRefundCurrent(), getRefundCurrent().getPaymentMethod(), getPaymentMethodData());
        getRefundCurrent().setBillType(BillType.PostFinalBillInwardPayment);
        getRefundCurrent().setBillDate(new Date());
        getRefundCurrent().setBillTime(new Date());
        getRefundCurrent().setInstitution(getSessionController().getInstitution());
        getRefundCurrent().setDepartment(getSessionController().getDepartment());
        getRefundCurrent().setReferenceBill(getOriginalBillToRefund());
        if (isYearlyBillNumberForPostFinalPayments()) {
            // The refund's BillTypeAtomic is only stamped after this save, in refundPostFinalPayment().
            AdmissionType admissionTypeForBillNumber = getRefundCurrent().getPatientEncounter() != null
                    ? getRefundCurrent().getPatientEncounter().getAdmissionType() : null;
            getRefundCurrent().setDeptId(getBillNumberBean().departmentInwardPaymentBillNumberGenerator(getSessionController().getDepartment(), BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_REFUND, admissionTypeForBillNumber));
            getRefundCurrent().setInsId(getBillNumberBean().institutionInwardPaymentBillNumberGenerator(getSessionController().getInstitution(), BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_REFUND, admissionTypeForBillNumber));
        } else {
            getRefundCurrent().setDeptId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getDepartment(), getRefundCurrent().getBillType(), BillClassType.RefundBill, BillNumberSuffix.INWREF));
            getRefundCurrent().setInsId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getInstitution(), getRefundCurrent().getBillType(), BillClassType.RefundBill, BillNumberSuffix.INWREF));
        }

        double dbl = Math.abs(getRefundCurrent().getTotal());

        getRefundCurrent().setTotal(0 - dbl);
        getRefundCurrent().setNetTotal(0 - dbl);
        getRefundCurrent().setCreatedAt(new Date());
        getRefundCurrent().setCreater(getSessionController().getLoggedUser());

        if (getRefundCurrent().getId() == null) {
            getBillFacade().create(getRefundCurrent());
        }
    }

    private void saveRefundBillItem() {
        BillItem temBi = new BillItem();
        temBi.setBill(getRefundCurrent());
        temBi.setGrossValue(0 - getRefundCurrent().getTotal());
        temBi.setNetValue(0 - getRefundCurrent().getTotal());
        temBi.setCreatedAt(new Date());
        temBi.setCreater(getSessionController().getLoggedUser());

        if (temBi.getId() == null) {
            getBillItemFacade().create(temBi);
        }
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    public void updatePaymentData() {
    }

    public void changePaymentMethodChange() {
        if (getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().clear();
        } else {
            listnerForPaymentMethodChange();
        }
    }

    public void listnerForPaymentMethodChange() {
        if (getPaymentMethod() == PaymentMethod.Card) {
            getPaymentMethodData().getCreditCard().setTotalValue(getCurrent().getTotal());
        }
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public void makeNull() {
        current = null;
        printPreview = false;
        postFinalPaymentBillsForCurrentEncounter = null;
        comment = null;
        paymentMethod = null;
        total = 0.0;
        paymentMethodData = null;
    }

    @Override
    public double calculatRemainForMultiplePaymentTotal() {
        double multiplePaymentMethodTotalValue = 0.0;
        if (getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {

            if (paymentMethodData != null && paymentMethodData.getPaymentMethodMultiple() != null && paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() != null) {
                for (ComponentDetail cd : paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                    if (cd == null || cd.getPaymentMethodData() == null) {
                        continue;
                    }
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCash().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCreditCard().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCheque().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getEwallet().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getSlip().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getStaffCredit().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getStaffWelfare().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getOnlineSettlement().getTotalValue();
                }
            }
            getCurrent().setTotal(multiplePaymentMethodTotalValue);
            getCurrent().setNetTotal(multiplePaymentMethodTotalValue);
        }
        return multiplePaymentMethodTotalValue;
    }

    @Override
    public void recieveRemainAmountAutomatically() {
        calculatRemainForMultiplePaymentTotal();
        if (getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {

            if (paymentMethodData == null
                    || paymentMethodData.getPaymentMethodMultiple() == null
                    || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null
                    || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty()) {
                return;
            }

            int arrSize = paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().size();
            ComponentDetail pm = paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().get(arrSize - 1);

            switch (pm.getPaymentMethod()) {
                case Cash:
                    if (pm.getPaymentMethodData().getCash().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getCash().setTotalValue(0.0);
                    }
                    break;
                case Card:
                    if (pm.getPaymentMethodData().getCreditCard().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getCreditCard().setTotalValue(0.0);
                    }
                    break;
                case Cheque:
                    if (pm.getPaymentMethodData().getCheque().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getCheque().setTotalValue(0.0);
                    }
                    break;
                case Slip:
                    if (pm.getPaymentMethodData().getSlip().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getSlip().setTotalValue(0.0);
                    }
                    break;
                case ewallet:
                    if (pm.getPaymentMethodData().getEwallet().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getEwallet().setTotalValue(0.0);
                    }
                    break;
                case Credit:
                    if (pm.getPaymentMethodData().getCredit().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getCredit().setTotalValue(0.0);
                    }
                    break;
                case Staff:
                    if (pm.getPaymentMethodData().getStaffCredit().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getStaffCredit().setTotalValue(0.0);
                    }
                    break;
                case Staff_Welfare:
                    if (pm.getPaymentMethodData().getStaffWelfare().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getStaffWelfare().setTotalValue(0.0);
                    }
                    break;
                case OnlineSettlement:
                    if (pm.getPaymentMethodData().getOnlineSettlement().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getOnlineSettlement().setTotalValue(0.0);
                    }
                    break;
                default:
                    throw new IllegalArgumentException("Unexpected value: " + pm.getPaymentMethod());
            }
        }
    }

    @Override
    public boolean isLastPaymentEntry(ComponentDetail cd) {
        if (cd == null
                || paymentMethodData == null
                || paymentMethodData.getPaymentMethodMultiple() == null
                || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null
                || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty()) {
            return false;
        }

        List<ComponentDetail> details = paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails();
        int lastIndex = details.size() - 1;
        int currentIndex = details.indexOf(cd);
        return currentIndex != -1 && currentIndex == lastIndex;
    }

    public BilledBillFacade getBilledBillFacade() {
        return billedBillFacade;
    }

    public void setBilledBillFacade(BilledBillFacade billedBillFacade) {
        this.billedBillFacade = billedBillFacade;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public RefundBill getRefundCurrent() {
        if (refundCurrent == null) {
            refundCurrent = new RefundBill();
            refundCurrent.setBillType(BillType.PostFinalBillInwardPayment);
        }
        return refundCurrent;
    }

    public void setRefundCurrent(RefundBill refundCurrent) {
        this.refundCurrent = refundCurrent;
    }

    public double getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(double paidAmount) {
        this.paidAmount = paidAmount;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public BilledBill getCurrent() {
        if (current == null) {
            current = new BilledBill();
            current.setBillType(BillType.PostFinalBillInwardPayment);
        }
        return current;
    }

    public void setCurrent(BilledBill current) {
        this.current = current;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController paymentSchemeController) {
        this.paymentSchemeController = paymentSchemeController;
    }

    @Override
    public PaymentMethodData getPaymentMethodData() {
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        return paymentMethodData;
    }

    @Override
    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }
}
