package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.UserSettingsController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhUserSettingsControllerEndpoints {

    private final ObjectProvider<UserSettingsController> userSettingsControllerProvider;

    public RhUserSettingsControllerEndpoints(ObjectProvider<UserSettingsController> userSettingsControllerProvider) {
        this.userSettingsControllerProvider = userSettingsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportNetTotalVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportnettotalvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportNetTotalVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapproveoriginalpurchasevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillItemTransferValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillitemtransfervaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillItemTransferValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnFinalizePatientVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnfinalizepatientvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnFinalizePatientVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttofinalizereturnvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillSummeryTransferValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillsummerytransfervaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillSummeryTransferValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnrequestpurchasevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnRequestPurchaseValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReturnWithouttressingItemVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreturnwithouttressingitemvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReturnWithouttressingItemVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnFinalizeCreatedAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnfinalizecreatedatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnFinalizeCreatedAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/creditCompanyOpdCreditSettleBillsBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerCreditcompanyopdcreditsettlebillsbillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompanyOpdCreditSettleBillsBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentSummaryBhtNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentsummarybhtnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentSummaryBhtNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPatientNameVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpatientnamevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPatientNameVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryAdmissionTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummaryadmissiontypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryAdmissionTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcPaymentMethodVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccpaymentmethodvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcPaymentMethodVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchCodeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchcodevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchCodeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailBillTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailbilltypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailBillTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerRefTransactionAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerreftransactionatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerRefTransactionAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalDischargedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournaldischargedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalDischargedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReturnWithouttressingExpiryVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreturnwithouttressingexpiryvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReturnWithouttressingExpiryVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReturnWithouttressingReturnValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreturnwithouttressingreturnvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReturnWithouttressingReturnValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnApprovePatientVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnapprovepatientvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnApprovePatientVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcPatientNameVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccpatientnamevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcPatientNameVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailDepositCardVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetaildepositcardvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailDepositCardVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillItemRetailValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillitemretailvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillItemRetailValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerCostRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgercostratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerCostRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersIouVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawersiouvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersIouVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapproveapprovedvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveApprovedValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailFinalBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailfinalbillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailFinalBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacySearchIssueBillForReturnBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacysearchissuebillforreturnbillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacySearchIssueBillForReturnBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveRequestedAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapproverequestedatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveRequestedAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedDischargedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetaileddischargedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedDischargedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentSummarySumPaidFeeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentsummarysumpaidfeevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentSummarySumPaidFeeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersVoucherVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawersvouchervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersVoucherVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/creditCompanyOpdCreditSettleBillsUserVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerCreditcompanyopdcreditsettlebillsuservisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompanyOpdCreditSettleBillsUserVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnFinalizeReturnValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnfinalizereturnvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnFinalizeReturnValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailDischargedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetaildischargedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailDischargedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacypurchaseorderlisttocancelrequesteddepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyPurchaseOrderListToCancelRequestedDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentSummaryFinalBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentsummaryfinalbillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentSummaryFinalBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerValueAtPurchaseRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgervalueatpurchaseratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerValueAtPurchaseRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalBhtNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournalbhtnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalBhtNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalAdmittedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournaladmittedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalAdmittedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerCategoryVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgercategoryvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerCategoryVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillItemRetailValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillitemretailvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillItemRetailValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnCompletedReturnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturncompletedreturnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnCompletedReturnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPostPaymentCreditVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpostpaymentcreditvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPostPaymentCreditVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnListForReturnGrnValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnlistforreturngrnvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnListForReturnGrnValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailAmountVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailamountvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailAmountVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersCardVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawerscardvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersCardVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacypurchaseorderlisttocancelrequestedatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyPurchaseOrderListToCancelRequestedAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportStaffCreditVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportstaffcreditvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportStaffCreditVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchCategoryVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchcategoryvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchCategoryVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryPaymentMethodVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummarypaymentmethodvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryPaymentMethodVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerValueAtCostRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgervalueatcostratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerValueAtCostRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersPatientPointsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawerspatientpointsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersPatientPointsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailbillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnApproveDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnapprovedepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnApproveDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPaymentCardVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpaymentcardvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPaymentCardVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailTotalCreditBilledVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailtotalcreditbilledvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailTotalCreditBilledVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchPurchaseValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchpurchasevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchPurchaseValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportChequeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportchequevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportChequeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportStaffWelfareVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportstaffwelfarevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportStaffWelfareVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcAdmittedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccadmittedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcAdmittedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryEwalletVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistoryewalletvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryEwalletVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillItemCostValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillitemcostvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillItemCostValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcDateTimeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccdatetimevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcDateTimeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnApproveReturnValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnapprovereturnvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnApproveReturnValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/creditCompanyOpdCreditSettleBillsPaymentMethodVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerCreditcompanyopdcreditsettlebillspaymentmethodvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompanyOpdCreditSettleBillsPaymentMethodVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportServiceChargeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportservicechargevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportServiceChargeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalTotalFinalPaymentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournaltotalfinalpaymentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalTotalFinalPaymentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnrequestpurchasedetailsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailDepositOtherVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetaildepositothervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailDepositOtherVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailCreditSettledVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailcreditsettledvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailCreditSettledVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillSaleValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillsalevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillSaleValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapproverequestedbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveRequestedByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReturnWithouttressingRetailRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreturnwithouttressingretailratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReturnWithouttressingRetailRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryDateTimeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummarydatetimevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryDateTimeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailBhtNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailbhtnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailBhtNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchtypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttofinalizesuppliervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToFinalizeSupplierVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryChequeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistorychequevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryChequeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/creditCompanyOpdCreditSettleBillsBillTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerCreditcompanyopdcreditsettlebillsbilltypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompanyOpdCreditSettleBillsBillTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnrequestpurchasenovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnRequestPurchaseNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchRetailValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchretailvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchRetailValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailReferenceNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailreferencenovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailReferenceNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentSummaryAdmittedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentsummaryadmittedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentSummaryAdmittedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersOnlineSettlementVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawersonlinesettlementvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersOnlineSettlementVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacySearchIssueBillForReturnToDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacysearchissuebillforreturntodepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacySearchIssueBillForReturnToDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailDepositCashVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetaildepositcashvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailDepositCashVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnFinalizeDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnfinalizedepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnFinalizeDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcCreditCompaniesVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithcccreditcompaniesvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcCreditCompaniesVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnRequestDistributorVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnrequestdistributorvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnRequestDistributorVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToFinalizeRequestedByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttofinalizerequestedbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToFinalizeRequestedByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalPatientNameVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournalpatientnamevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalPatientNameVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToFinalizeRequestedAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttofinalizerequestedatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToFinalizeRequestedAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchBatchNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchbatchnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchBatchNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersStaffWelfareVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawersstaffwelfarevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersStaffWelfareVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnListForReturnPoValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnlistforreturnpovaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnListForReturnPoValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerStockInQtyVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerstockinqtyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerStockInQtyVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailGrandTotalVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailgrandtotalvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailGrandTotalVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnRequestPoValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnrequestpovaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnRequestPoValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedAddedFeeValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedaddedfeevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedAddedFeeValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerExpiryDateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerexpirydatevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerExpiryDateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacySearchIssueBillForReturnIssueValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacysearchissuebillforreturnissuevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacySearchIssueBillForReturnIssueValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportOutpatientCreditVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportoutpatientcreditvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportOutpatientCreditVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryStaffWelfareVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistorystaffwelfarevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryStaffWelfareVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerBatchCodeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerbatchcodevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerBatchCodeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnCompletedCompletedByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturncompletedcompletedbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnCompletedCompletedByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccbillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportIouVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportiouvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportIouVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPaymentCreditVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpaymentcreditvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPaymentCreditVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacySearchIssueBillForReturnIssueDateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacysearchissuebillforreturnissuedatevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacySearchIssueBillForReturnIssueDateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnListForReturnGrnAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnlistforreturngrnatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnListForReturnGrnAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPaymentOtherVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpaymentothervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPaymentOtherVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/creditCompanyOpdCreditSettleBillsStatusVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerCreditcompanyopdcreditsettlebillsstatusvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompanyOpdCreditSettleBillsStatusVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportCashVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportcashvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportCashVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalTotalDepositVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournaltotaldepositvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalTotalDepositVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportDiscountVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportdiscountvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportDiscountVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailTotalPaymentsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailtotalpaymentsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailTotalPaymentsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerdepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportSlipVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportslipvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportSlipVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillItemCostValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillitemcostvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillItemCostValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnRequestGrnDetailsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnrequestgrndetailsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnRequestGrnDetailsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacypurchaseorderlisttocancelrequestedvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyPurchaseOrderListToCancelRequestedValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailPaymentMethodVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailpaymentmethodvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailPaymentMethodVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedAddedFeeDateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedaddedfeedatevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedAddedFeeDateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnrequestpreviousreturnsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnRequestPreviousReturnsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryCashVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistorycashvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryCashVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillItemCostRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillitemcostratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillItemCostRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryVoucherVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistoryvouchervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryVoucherVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersChequeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawerschequevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersChequeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacySearchIssueBillForReturnFromDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacysearchissuebillforreturnfromdepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacySearchIssueBillForReturnFromDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersSlipVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawersslipvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersSlipVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnApproveFinalizedAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnapprovefinalizedatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnApproveFinalizedAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveStatusVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapprovestatusvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveStatusVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryAdmittedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummaryadmittedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryAdmittedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailAdmissionTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailadmissiontypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailAdmissionTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedFinalBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedfinalbillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedFinalBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapproverequestedatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveRequestedAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnListForReturnPoNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnlistforreturnponovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnListForReturnPoNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerUomVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgeruomvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerUomVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReturnWithouttressingRetailValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreturnwithouttressingretailvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReturnWithouttressingRetailValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnRequestSupplierVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnrequestsuppliervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnRequestSupplierVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportPatientDepositVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportpatientdepositvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportPatientDepositVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcAdmissionTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccadmissiontypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcAdmissionTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersAgentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawersagentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersAgentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerDocumentTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerdocumenttypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerDocumentTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersCreditVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawerscreditvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersCreditVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedSpecialityVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedspecialityvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedSpecialityVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveRequestedByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapproverequestedbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveRequestedByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttofinalizeoriginalpurchasevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchCostRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchcostratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchCostRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapproveapprovedpersonvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalCreditSettlementVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournalcreditsettlementvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalCreditSettlementVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyPurchaseOrderListToCancelSupplierVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacypurchaseorderlisttocancelsuppliervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyPurchaseOrderListToCancelSupplierVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillSummeryRetailValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillsummeryretailvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillSummeryRetailValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcAmountVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccamountvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcAmountVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerToStoreVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgertostorevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerToStoreVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalCreditCompanyDueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournalcreditcompanyduevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalCreditCompanyDueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnRequestGrnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnrequestgrnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnRequestGrnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryCreditCompanyVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummarycreditcompanyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryCreditCompanyVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnCompletedPatientVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturncompletedpatientvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnCompletedPatientVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailPatientNameVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailpatientnamevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailPatientNameVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalAdmissionTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournaladmissiontypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalAdmissionTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchCostValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchcostvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchCostValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportPatientVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportpatientvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportPatientVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerFromStoreVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerfromstorevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerFromStoreVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacySearchIssueBillForReturnPatientVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacysearchissuebillforreturnpatientvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacySearchIssueBillForReturnPatientVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveReturnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapprovereturnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveReturnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnRequestInvoiceNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnrequestinvoicenovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnRequestInvoiceNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapproverequesteddepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerMrpVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgermrpvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerMrpVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerItemCodeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgeritemcodevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerItemCodeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerReferenceBillVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerreferencebillvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerReferenceBillVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentSummaryDischargedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentsummarydischargedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentSummaryDischargedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnCompletedCompletedAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturncompletedcompletedatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnCompletedCompletedAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/creditCompanyOpdCreditSettleBillsDateTimeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerCreditcompanyopdcreditsettlebillsdatetimevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompanyOpdCreditSettleBillsDateTimeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchRetailRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchretailratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchRetailRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillTransferValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebilltransfervaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillTransferValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchExpiryVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchexpiryvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchExpiryVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillPurchaseValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillpurchasevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillPurchaseValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailTotalBillValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailtotalbillvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailTotalBillValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveSupplierVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapprovesuppliervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveSupplierVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailAdmissionTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailadmissiontypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailAdmissionTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnFinalizeReturnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnfinalizereturnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnFinalizeReturnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnFinalizeCreatedByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnfinalizecreatedbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnFinalizeCreatedByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnRequestPoNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnrequestponovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnRequestPoNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToFinalizeDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttofinalizedepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToFinalizeDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedAdmittedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedadmittedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedAdmittedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerValueAtRetailRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgervalueatretailratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerValueAtRetailRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnApproveReturnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnapprovereturnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnApproveReturnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcBhtNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccbhtnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcBhtNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillItemCostRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillitemcostratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillItemCostRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnRequestGrnValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnrequestgrnvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnRequestGrnValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailTotalPostPaymentsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailtotalpostpaymentsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailTotalPostPaymentsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailDateTimeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetaildatetimevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailDateTimeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportDateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportdatevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportDateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/creditCompanyOpdCreditSettleBillsActionVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerCreditcompanyopdcreditsettlebillsactionvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompanyOpdCreditSettleBillsActionVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnListForReturnGrnByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnlistforreturngrnbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnListForReturnGrnByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcBillTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccbilltypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcBillTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedConsultantVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedconsultantvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedConsultantVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillItemTransferValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillitemtransfervaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillItemTransferValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailCreditCompanyVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailcreditcompanyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailCreditCompanyVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailTotalBalanceVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailtotalbalancevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailTotalBalanceVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerTransactionTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgertransactiontypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerTransactionTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToFinalizeReturnValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttofinalizereturnvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToFinalizeReturnValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryAmountVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummaryamountvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryAmountVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailAdmittedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailadmittedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailAdmittedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerUserVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgeruservisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerUserVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersEwalletVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawersewalletvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersEwalletVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacypurchaseorderlisttocancelrequestedbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyPurchaseOrderListToCancelRequestedByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportTotalVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereporttotalvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportTotalVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnCompletedReturnValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturncompletedreturnvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnCompletedReturnValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillCostValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillcostvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillCostValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillSummeryTransferValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillsummerytransfervaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillSummeryTransferValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportVoucherVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportvouchervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportVoucherVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedCommentsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedcommentsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedCommentsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillItemPurchaseValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillitempurchasevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillItemPurchaseValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnCompletedOriginalIssueBillVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturncompletedoriginalissuebillvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnCompletedOriginalIssueBillVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPostPaymentOtherVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpostpaymentothervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPostPaymentOtherVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedPaidFeeValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedpaidfeevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedPaidFeeValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerBillNumberVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerbillnumbervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerBillNumberVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttoapproverequestedvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToApproveRequestedValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillItemTransferRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillitemtransferratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillItemTransferRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveRequestedValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapproverequestedvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveRequestedValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcDischargedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccdischargedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcDischargedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillSummeryPurchaseValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillsummerypurchasevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillSummeryPurchaseValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerTransactionAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgertransactionatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerTransactionAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnFinalizeOriginalIssueBillVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnfinalizeoriginalissuebillvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnFinalizeOriginalIssueBillVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryAgentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistoryagentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryAgentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedBhtNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedbhtnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedBhtNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnApproveFinalizedByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnapprovefinalizedbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnApproveFinalizedByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnRequestInvoiceNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnrequestinvoicenovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnRequestInvoiceNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillItemTransferRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillitemtransferratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillItemTransferRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDepartmentStockByBatchPurchaseRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydepartmentstockbybatchpurchaseratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDepartmentStockByBatchPurchaseRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistorySlipVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistoryslipvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistorySlipVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedPaidBillNumberVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedpaidbillnumbervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedPaidBillNumberVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToFinalizeOriginalGrnVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttofinalizeoriginalgrnvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToFinalizeOriginalGrnVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnListForReturnDistributorVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnlistforreturndistributorvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnListForReturnDistributorVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveSupplierVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapprovesuppliervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveSupplierVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttofinalizereturnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttofinalizedepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillDtoPurchaseValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebilldtopurchasevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillDtoPurchaseValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttofinalizerequestedatvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillItemRetailRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillitemretailratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillItemRetailRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryTypeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummarytypevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryTypeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersCashVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawerscashvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersCashVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportActualTotalVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportactualtotalvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportActualTotalVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveApprovedValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapproveapprovedvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveApprovedValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportInpatientCreditVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportinpatientcreditvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportInpatientCreditVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerStockOutQtyVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerstockoutqtyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerStockOutQtyVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentSummarySpecialityVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentsummaryspecialityvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentSummarySpecialityVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailAdmittedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailadmittedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailAdmittedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/creditCompanyOpdCreditSettleBillsNetValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerCreditcompanyopdcreditsettlebillsnetvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCreditCompanyOpdCreditSettleBillsNetValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryReferenceNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummaryreferencenovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryReferenceNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillSummeryCostValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillsummerycostvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillSummeryCostValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryDischargedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummarydischargedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryDischargedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPaymentCashVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpaymentcashvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPaymentCashVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillItemPurchaseRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillitempurchaseratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillItemPurchaseRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveReturnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapprovereturnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveReturnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillSummerySaleValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillsummerysalevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillSummerySaleValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allDrawersPatientDepositVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAlldrawerspatientdepositvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllDrawersPatientDepositVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentSummaryConsultantVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentsummaryconsultantvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentSummaryConsultantVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerNameVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgernamevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerNameVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPostPaymentCardVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpostpaymentcardvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPostPaymentCardVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillDtoTransferValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebilldtotransfervaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillDtoTransferValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailCreditBalanceVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailcreditbalancevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailCreditBalanceVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveRequestedDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapproverequesteddepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveRequestedDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportEWalletVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportewalletvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportEWalletVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillItemPurchaseValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillitempurchasevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillItemPurchaseValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillItemPurchaseRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillitempurchaseratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillItemPurchaseRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentDetailedPaidDateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentdetailedpaiddatevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentDetailedPaidDateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillDtoCostValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebilldtocostvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillDtoCostValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryIouVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistoryiouvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryIouVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryCardVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistorycardvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryCardVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryPatientPointsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistorypatientpointsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryPatientPointsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/inwardProfessionalPaymentSummarySumAddedFeeVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardprofessionalpaymentsummarysumaddedfeevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardProfessionalPaymentSummarySumAddedFeeVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyPurchaseOrderListToCancelPoNumberVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacypurchaseorderlisttocancelponumbervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyPurchaseOrderListToCancelPoNumberVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReturnWithouttressingReturnRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreturnwithouttressingreturnratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReturnWithouttressingReturnRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnApproveOriginalIssueBillVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturnapproveoriginalissuebillvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnApproveOriginalIssueBillVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailTotalDepositsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailtotaldepositsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailTotalDepositsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerDosageFormVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerdosageformvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerDosageFormVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryCreditVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistorycreditvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryCreditVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydirectpurchasereturnlisttofinalizerequestedbyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryPatientDepositVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistorypatientdepositvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryPatientDepositVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillSummeryCostValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebillsummerycostvaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillSummeryCostValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentSummaryBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentsummarybillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentSummaryBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/allUsersDrawerHistoryOnlineSettlementVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerAllusersdrawerhistoryonlinesettlementvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAllUsersDrawerHistoryOnlineSettlementVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportAgentCreditVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportagentcreditvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportAgentCreditVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveApprovedPersonVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapproveapprovedpersonvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveApprovedPersonVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferIssueBillDtoSaleValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferissuebilldtosalevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferIssueBillDtoSaleValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnListForReturnGrnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnlistforreturngrnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnListForReturnGrnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillSummeryPurchaseValueVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillsummerypurchasevaluevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillSummeryPurchaseValueVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailPostPaymentCashVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailpostpaymentcashvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailPostPaymentCashVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReturnWithouttressingQtyVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreturnwithouttressingqtyvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReturnWithouttressingQtyVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalFinalBillNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournalfinalbillnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalFinalBillNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyReportTransferReceiveBillItemRetailRateVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyreporttransferreceivebillitemretailratevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyReportTransferReceiveBillItemRetailRateVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailBhtNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetailbhtnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailBhtNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardInvoiceJournalCreditCompanyNameVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardinvoicejournalcreditcompanynamevisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardInvoiceJournalCreditCompanyNameVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtPaymentDetailDischargedVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtpaymentdetaildischargedvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtPaymentDetailDischargedVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToFinalizeSupplierVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttofinalizesuppliervisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToFinalizeSupplierVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/inwardBhtDepositDetailWithCcReferenceNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerInwardbhtdepositdetailwithccreferencenovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isInwardBhtDepositDetailWithCcReferenceNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnRequestPoDetailsVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnrequestpodetailsvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnRequestPoDetailsVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToApproveOriginalGrnVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttoapproveoriginalgrnvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToApproveOriginalGrnVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyGrnReturnListToFinalizeReturnNoVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacygrnreturnlisttofinalizereturnnovisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyGrnReturnListToFinalizeReturnNoVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/pharmacyDisposalReturnCompletedDepartmentVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacydisposalreturncompleteddepartmentvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyDisposalReturnCompletedDepartmentVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userSettingsController/stockLedgerConsumptionDeptVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerStockledgerconsumptiondeptvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isStockLedgerConsumptionDeptVisible());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserSettingsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userSettingsController/pharmacyIncomeReportCardVisible")
    public ResponseEntity<Boolean> apiUsersettingscontrollerPharmacyincomereportcardvisible() {
        UserSettingsController bean = userSettingsControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPharmacyIncomeReportCardVisible());
    }
}
