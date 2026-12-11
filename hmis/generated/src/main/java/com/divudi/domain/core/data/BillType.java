package com.divudi.domain.core.data;

import java.util.ArrayList;
import java.util.List;

public enum BillType {
    ChannelCashFlow(null),
    ChannelCreditFlow(null),
    OpdBathcBill,
    OpdBathcBillPre,
    OpdProfessionalFeePayment,
    SurgeryBill,
    LabBill,
    CollectingCentreBill,
    CollectingCentreAgentPayment,
    CollectingCentreAgentPaymentCancel,
    CollectingCentreBatchBill,
    PaymentBill,
    OpdBill,
    OpdPreBill,
    InwardPaymentBill,
    PostFinalBillInwardPayment,
    InwardFinalBill,
    InwardOriginalFinalBill,
    InwardProvisionalBill,
    InwardFinalBillCCPayment,
    InwardAppointmentBill,
    InwardBill,
    InwardProfessional,
    InwardProfessionalEstimates,
    InwardIntrimBill,
    InwardAdditionalBill,
    InwardOutSideBill,
    AdmissionBill,
    CashRecieveBill,
    PettyCash,
    PettyCashReturn,
    PettyCashCancelApprove,
    IouIssue,
    IouSettle,
    AgentPaymentReceiveBill,
    AgentCreditNoteBill,
    AgentDebitNoteBill,
    PatientPaymentReceiveBill,
    PatientPaymentRefundBill,
    PatientPaymentCanceldBill,
    CollectingCentrePaymentReceiveBill,
    CollectingCentrePaymentMadeBill,
    CollectingCentreCreditNoteBill,
    CollectingCentreDebitNoteBill,
    PharmacyBill,
    PharmacySale,
    PharmacySaleWithoutStock,
    PharmacyWholeSale,
    SandryGrn,
    PharmacyIssue,
    PharmacyDisposalIssue,
    PharmacyBhtIssue,
    PharmacyBhtPre,
    InwardPharmacyRequest,
    InwardServiceItemRequest,
    StoreBhtIssue,
    StoreBhtPre,
    StoreIssue,
    StoreTransferIssue,
    StoreTransferReceive,
    StoreTransferRequest,
    PharmacyPre,
    PharmacyWholesalePre,
    PharmacyOrder,
    PharmacyOrderApprove,
    PharmacyGrnBill,
    PharmacyGrnBillImport,
    PharmacyGrnReturn,
    PharmacyReturnWithoutTraising,
    GrnPayment,
    GrnPaymentPreparation,
    GrnPaymentPre,
    PharmacyPurchaseBill,
    PurchaseReturn,
    PharmacyDonationBill,
    PharmacyTransferRequest,
    PharmacyTransferIssue,
    PharmacyDirectIssue,
    PharmacyTransferReceive,
    PharmacyDirectReceive,
    PharmacyAdjustment,
    PharmacyAdjustmentDepartmentStock,
    PharmacyAdjustmentDepartmentSingleStock,
    PharmacyAdjustmentStaffStock,
    PharmacyAdjustmentSaleRate,
    PharmacyAdjustmentWholeSaleRate,
    PharmacyAdjustmentPurchaseRate,
    PharmacyAdjustmentCostRate,
    PharmacyAdjustmentExpiryDate,
    PharmacyAddtoStock,
    DrawerAdjustment,
    PharmacyMajorAdjustment,
    PharmacySnapshotBill,
    PharmacyPhysicalCountBill,
    PharmacyStockAdjustmentBill,
    PharmacyAdjustmentApprovalRequest,
    ChannelCash(ChannelCashFlow),
    ChannelPaid(ChannelCashFlow),
    ChannelAgent(ChannelCashFlow),
    ChannelOnCall(ChannelCreditFlow),
    ChannelStaff(ChannelCreditFlow),
    ChannelResheduleWithOutPayment(ChannelCreditFlow),
    ChannelResheduleWithPayment(ChannelCashFlow),
    ChannelProPayment,
    ChannelAgencyPayment,
    ChannelAgencyCommission,
    ChannelOnlineBookingAgentPaidToHospital,
    ChannelOnlineBookingAgentPaidToHospitalBillCancellation,
    gpBooking,
    gpSettling,
    Appointment,
    GrnPaymentBill,
    GrnPaymentReturn,
    GrnPaymentCancell,
    GrnPaymentCancellReturn,
    CashIn,
    CashOut,
    ChannelCredit,
    ClinicalOpdBooking,
    StorePurchase,
    StoreGrnBill,
    StoreAdjustment,
    StoreSale,
    StoreOrderApprove,
    StoreGrnReturn,
    StorePre,
    StoreOrder,
    StorePurchaseReturn,
    ChannelCashOld,
    ChannelPaidOld,
    ChannelAgentOld,
    ChannelOnCallOld,
    ChannelStaffOld,
    ChannelIncomeBill,
    ChannelExpenesBill,
    Channel,
    XrayScan,
    ShiftStartFundBill,
    ShiftEndFundBill,
    CashHandoverCreateBill,
    CashHandoverAcceptBill,
    RecordShiftEndCash,
    FundTransferBill,
    FundTransferReceivedBill,
    FundTransferRequestBill,
    DepositFundBill,
    WithdrawalFundBill,
    ShiftShortage,
    ShiftShortageSettlement,
    ShiftExcess,
    HandoverProofMissing,
    HandoverProofMissingSettlement,
    PaymentSettlementBill,
    PaymentTransfer,
    TransactionHandoverBill,
    TransactionVerificationBill,
    FinancialReconciliationBill,
    FinancialAuditingBill,
    StaffCreditSettle,
    FUND_SHIFT_COMPONANT_HANDOVER_CREATE,
    FUND_SHIFT_COMPONANT_HANDOVER_ACCEPT,
    SUPPLEMENTARY_INCOME,
    SUPPLEMENTARY_INCOME_CANCELLED,
    OPERATIONAL_EXPENSES,
    OPERATIONAL_EXPENSES_CANCELLED,
    CHEQUE_PAID,
    CHEQUE_REALIZED,
    PharmacyAdjustmentBatchChange,
    InwardDirectIssueReturnRequest,
    ;

    private BillType(BillType parent) {
        this.parent = parent;
        if (this.parent != null) {
            this.parent.addChild(this);
        }
    }

    private BillType() {
    }

    private BillType parent = null;

    private final List<BillType> children = new ArrayList<>();

    public String getLabel() {
        switch (this) {
            case PaymentSettlementBill:
                return "Payment Settlement Bill";
            case OpdBill:
                return "OPD Bill";
            case PaymentBill:
                return "Professional Payment Bill";
            case PettyCash:
                return "Petty Cash Payment Bill";
            case CashRecieveBill:
                return "Credit Company Payment Receive Bill";
            case AgentPaymentReceiveBill:
                return "Agent Payment Receive Bill";
            case InwardPaymentBill:
                return "Inward Payment Receive Bill";
            case PostFinalBillInwardPayment:
                return "Post Final Bill Inward Payment Receive Bill";
            case PharmacyOrder:
                return "Purchase Order Request";
            case PharmacyWholeSale:
                return "Pharmacy Wholesale";
            case PharmacyWholesalePre:
                return "Purchase Wholsesale (Pre)";
            case PharmacyOrderApprove:
                return "Purchase Order Aproval";
            case PharmacyGrnBill:
                return "Good Receive Note";
            case PharmacyGrnReturn:
                return "Good Receive Note Return";
            case PharmacyReturnWithoutTraising:
                return "Pharmacy Return Without Traising";
            case PharmacyPurchaseBill:
                return "Pharmacy Direct Purchase";
            case PurchaseReturn:
                return "Pharmacy Purchase Return";
            case PharmacyDonationBill:
                return "Pharmacy Donation Bill";
            case PharmacySale:
                return "Pharmacy Sale Bill";

            case PharmacyPre:
                return "Pharmacy Sale Bill for Cashier";
            case PharmacyAdjustment:
                return "Pharmacy Adjustment";
            case PharmacySnapshotBill:
                return "Snapshot Bill";
            case PharmacyPhysicalCountBill:
                return "Physical Count Bill";
            case PharmacyStockAdjustmentBill:
                return "Stock Adjustment Bill";
            case PharmacyAdjustmentApprovalRequest:
                return "Pharmacy Adjustment Approval Request";
            case GrnPayment:
                return "Grn Payment";
            case GrnPaymentPre:
                return "Grn Payment";
            case PharmacyTransferRequest:
                return "Pharmacy Transfer Request";
            case PharmacyTransferIssue:
                return "Pharmacy Transfer Issue";
            case PharmacyTransferReceive:
                return "Pharmacy Transfer Receive";
            case CashIn:
                return "Cash In Transaction";
            case CashOut:
                return "Cash Out Transaction";
            case ChannelAgent:
                return "Channel Agent";
            case ChannelCash:
                return "Channel Cash";
            case ChannelOnCall:
                return "Channel On Call";
            case ChannelStaff:
                return "Channel Staff";
            case StoreOrder:
                return "Store Order Request";
            case ChannelPaid:
                return "Channel Settle";
            case StoreOrderApprove:
                return "Store Order Aproved";
            case StoreGrnBill:
                return "Store Good Receive Note";
            case StoreGrnReturn:
                return "Store Good Receive Note Return";
            case StorePurchase:
                return "Store Purchase";
            case StorePurchaseReturn:
                return "Store Purchase Return";
            case StoreSale:
                return "Store Sale Bill";
            case StorePre:
                return "Store Sale Bill (Pre)";
            case StoreAdjustment:
                return "Store Adjustment";
            case StoreTransferRequest:
                return "Store Transfer Request";
            case StoreTransferIssue:
                return "Store Transfer Issue";
            case PharmacyIssue:
                return "Pharmacy Transfer Issue";
            case PharmacyDisposalIssue:
                return "Pharmacy Disposal Issue";
            case PharmacyBhtPre:
                return "Pharmacy BHT Issue (Pre)";
            case OpdPreBill:
                return "OPD Bills To Pay";
            case OpdBathcBill:
                return "OPD Accepet Payment";
            case CollectingCentrePaymentReceiveBill:
                return "Collecting Centre Payment Receive";
            case ChannelProPayment:
                return "Channel Professional Payment Bill";
            case ChannelIncomeBill:
                return "Channel Income Bill";
            case ChannelExpenesBill:
                return "Channel Expenses Bill";
            case Channel:
                return "Channel";
            case XrayScan:
                return "X-Ray and Scan";
            case InwardFinalBill:
                return "Inward Final Bill";
            case ShiftStartFundBill:
                return "Initial Fund Bill";
            case FundTransferBill:
                return "Shift Balance Transfer Bill";
            case TransactionHandoverBill:
                return "Transaction Handover Bill";
            case TransactionVerificationBill:
                return "Transaction Verification Bill";
            case DepositFundBill:
                return "Deposit Processing Bill";
            case WithdrawalFundBill:
                return "Withdrawal Processing Bill";
            case FinancialReconciliationBill:
                return "Financial Reconciliation Bill";
            case FinancialAuditingBill:
                return "Financial Auditing Bill";
            case FundTransferReceivedBill:
                return "Fund Transfer Received Bill";
            case FundTransferRequestBill:
                return "Fund Transfer Request Bill";
            case RecordShiftEndCash:
                return "Shift End Cash Record";
            case PharmacySaleWithoutStock:
                return "Pharmacy Sale Without Stock";
            case PharmacyAddtoStock:
                return "Pharmacy Add to Stock";
            case PharmacyBill:
                return "Pharmacy Bill";
            case PharmacyGrnBillImport:
                return "Pharmacy GRN Import";
            case PharmacyDirectIssue:
                return "Pharmacy Direct Issue";
            case PharmacyDirectReceive:
                return "Pharmacy Direct Receive";
            case PharmacyBhtIssue:
                return "Pharmacy BHT Issue";
            case PharmacyAdjustmentDepartmentStock:
                return "Pharmacy Adjustment - Department Stock";
            case PharmacyAdjustmentDepartmentSingleStock:
                return "Pharmacy Adjustment - Department Single Stock";
            case PharmacyAdjustmentStaffStock:
                return "Pharmacy Adjustment - Staff Stock";
            case PharmacyAdjustmentSaleRate:
                return "Pharmacy Adjustment - Sale Rate";
            case PharmacyAdjustmentWholeSaleRate:
                return "Pharmacy Adjustment - Wholesale Rate";
            case PharmacyAdjustmentPurchaseRate:
                return "Pharmacy Adjustment - Purchase Rate";
            case PharmacyAdjustmentCostRate:
                return "Pharmacy Adjustment - Cost Rate";
            case PharmacyAdjustmentExpiryDate:
                return "Pharmacy Adjustment - Expiry Date";
            case PharmacyAdjustmentBatchChange:
                return "Pharmacy Adjustment - Batch Change";
            case PharmacyMajorAdjustment:
                return "Pharmacy Major Adjustment";
            default:
                return this.toString();
        }
    }

    public String getCode() {
        switch (this) {
            case OpdBathcBill:
                return "OBB";
            case CollectingCentreBill:
                return "CCB";
            default:
                String originalString = this.getLabel();
                String[] words = originalString.split(" ");

                for (int i = 0; i < words.length && i < 3; i++) {
                    words[i] = words[i].substring(0, 1).toUpperCase() + words[i].substring(1);
                }

                return String.join("", words);
        }
    }

    public BillType getParent() {
        return parent;
    }

    public void setParent(BillType parent) {
        this.parent = parent;
    }

    public BillType[] children() {
        return children.toArray(new BillType[children.size()]);
    }

    public BillType[] allChildren() {
        List<BillType> list = new ArrayList<>();
        addChildren(this, list);
        return list.toArray(new BillType[list.size()]);
    }

    private static void addChildren(BillType root, List<BillType> list) {
        list.addAll(root.children);
        for (BillType child : root.children) {
            addChildren(child, list);
        }
    }

    private void addChild(BillType child) {
        this.children.add(child);
    }

    public boolean is(BillType other) {
        if (other == null) {
            return false;
        }

        for (BillType t = this; t != null; t = t.parent) {
            if (other == t) {
                return true;
            }
        }
        return false;
    }
}
