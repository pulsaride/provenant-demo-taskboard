// Typed client of the REST endpoints that replace the JSF backing bean `userSettingsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UserSettingsControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/userSettingsController/allDrawersAgentVisible */
  getAllDrawersAgentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersAgentVisible');
  }

  /** GET /api/userSettingsController/allDrawersCardVisible */
  getAllDrawersCardVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersCardVisible');
  }

  /** GET /api/userSettingsController/allDrawersCashVisible */
  getAllDrawersCashVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersCashVisible');
  }

  /** GET /api/userSettingsController/allDrawersChequeVisible */
  getAllDrawersChequeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersChequeVisible');
  }

  /** GET /api/userSettingsController/allDrawersCreditVisible */
  getAllDrawersCreditVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersCreditVisible');
  }

  /** GET /api/userSettingsController/allDrawersEwalletVisible */
  getAllDrawersEwalletVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersEwalletVisible');
  }

  /** GET /api/userSettingsController/allDrawersIouVisible */
  getAllDrawersIouVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersIouVisible');
  }

  /** GET /api/userSettingsController/allDrawersOnlineSettlementVisible */
  getAllDrawersOnlineSettlementVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersOnlineSettlementVisible');
  }

  /** GET /api/userSettingsController/allDrawersPatientDepositVisible */
  getAllDrawersPatientDepositVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersPatientDepositVisible');
  }

  /** GET /api/userSettingsController/allDrawersPatientPointsVisible */
  getAllDrawersPatientPointsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersPatientPointsVisible');
  }

  /** GET /api/userSettingsController/allDrawersSlipVisible */
  getAllDrawersSlipVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersSlipVisible');
  }

  /** GET /api/userSettingsController/allDrawersStaffWelfareVisible */
  getAllDrawersStaffWelfareVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersStaffWelfareVisible');
  }

  /** GET /api/userSettingsController/allDrawersVoucherVisible */
  getAllDrawersVoucherVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allDrawersVoucherVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryAgentVisible */
  getAllUsersDrawerHistoryAgentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryAgentVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryCardVisible */
  getAllUsersDrawerHistoryCardVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryCardVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryCashVisible */
  getAllUsersDrawerHistoryCashVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryCashVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryChequeVisible */
  getAllUsersDrawerHistoryChequeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryChequeVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryCreditVisible */
  getAllUsersDrawerHistoryCreditVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryCreditVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryEwalletVisible */
  getAllUsersDrawerHistoryEwalletVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryEwalletVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryIouVisible */
  getAllUsersDrawerHistoryIouVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryIouVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryOnlineSettlementVisible */
  getAllUsersDrawerHistoryOnlineSettlementVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryOnlineSettlementVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryPatientDepositVisible */
  getAllUsersDrawerHistoryPatientDepositVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryPatientDepositVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryPatientPointsVisible */
  getAllUsersDrawerHistoryPatientPointsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryPatientPointsVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistorySlipVisible */
  getAllUsersDrawerHistorySlipVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistorySlipVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryStaffWelfareVisible */
  getAllUsersDrawerHistoryStaffWelfareVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryStaffWelfareVisible');
  }

  /** GET /api/userSettingsController/allUsersDrawerHistoryVoucherVisible */
  getAllUsersDrawerHistoryVoucherVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/allUsersDrawerHistoryVoucherVisible');
  }

  /** GET /api/userSettingsController/creditCompanyOpdCreditSettleBillsActionVisible */
  getCreditCompanyOpdCreditSettleBillsActionVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/creditCompanyOpdCreditSettleBillsActionVisible');
  }

  /** GET /api/userSettingsController/creditCompanyOpdCreditSettleBillsBillNoVisible */
  getCreditCompanyOpdCreditSettleBillsBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/creditCompanyOpdCreditSettleBillsBillNoVisible');
  }

  /** GET /api/userSettingsController/creditCompanyOpdCreditSettleBillsBillTypeVisible */
  getCreditCompanyOpdCreditSettleBillsBillTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/creditCompanyOpdCreditSettleBillsBillTypeVisible');
  }

  /** GET /api/userSettingsController/creditCompanyOpdCreditSettleBillsDateTimeVisible */
  getCreditCompanyOpdCreditSettleBillsDateTimeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/creditCompanyOpdCreditSettleBillsDateTimeVisible');
  }

  /** GET /api/userSettingsController/creditCompanyOpdCreditSettleBillsNetValueVisible */
  getCreditCompanyOpdCreditSettleBillsNetValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/creditCompanyOpdCreditSettleBillsNetValueVisible');
  }

  /** GET /api/userSettingsController/creditCompanyOpdCreditSettleBillsPaymentMethodVisible */
  getCreditCompanyOpdCreditSettleBillsPaymentMethodVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/creditCompanyOpdCreditSettleBillsPaymentMethodVisible');
  }

  /** GET /api/userSettingsController/creditCompanyOpdCreditSettleBillsStatusVisible */
  getCreditCompanyOpdCreditSettleBillsStatusVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/creditCompanyOpdCreditSettleBillsStatusVisible');
  }

  /** GET /api/userSettingsController/creditCompanyOpdCreditSettleBillsUserVisible */
  getCreditCompanyOpdCreditSettleBillsUserVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/creditCompanyOpdCreditSettleBillsUserVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailAdmissionTypeVisible */
  getInwardBhtDepositDetailAdmissionTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailAdmissionTypeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailAdmittedVisible */
  getInwardBhtDepositDetailAdmittedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailAdmittedVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailAmountVisible */
  getInwardBhtDepositDetailAmountVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailAmountVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailBhtNoVisible */
  getInwardBhtDepositDetailBhtNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailBhtNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailBillNoVisible */
  getInwardBhtDepositDetailBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailBillNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailBillTypeVisible */
  getInwardBhtDepositDetailBillTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailBillTypeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailDateTimeVisible */
  getInwardBhtDepositDetailDateTimeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailDateTimeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailDischargedVisible */
  getInwardBhtDepositDetailDischargedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailDischargedVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailPatientNameVisible */
  getInwardBhtDepositDetailPatientNameVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailPatientNameVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailPaymentMethodVisible */
  getInwardBhtDepositDetailPaymentMethodVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailPaymentMethodVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailReferenceNoVisible */
  getInwardBhtDepositDetailReferenceNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailReferenceNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcAdmissionTypeVisible */
  getInwardBhtDepositDetailWithCcAdmissionTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcAdmissionTypeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcAdmittedVisible */
  getInwardBhtDepositDetailWithCcAdmittedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcAdmittedVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcAmountVisible */
  getInwardBhtDepositDetailWithCcAmountVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcAmountVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcBhtNoVisible */
  getInwardBhtDepositDetailWithCcBhtNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcBhtNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcBillNoVisible */
  getInwardBhtDepositDetailWithCcBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcBillNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcBillTypeVisible */
  getInwardBhtDepositDetailWithCcBillTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcBillTypeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcCreditCompaniesVisible */
  getInwardBhtDepositDetailWithCcCreditCompaniesVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcCreditCompaniesVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcDateTimeVisible */
  getInwardBhtDepositDetailWithCcDateTimeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcDateTimeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcDischargedVisible */
  getInwardBhtDepositDetailWithCcDischargedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcDischargedVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcPatientNameVisible */
  getInwardBhtDepositDetailWithCcPatientNameVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcPatientNameVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcPaymentMethodVisible */
  getInwardBhtDepositDetailWithCcPaymentMethodVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcPaymentMethodVisible');
  }

  /** GET /api/userSettingsController/inwardBhtDepositDetailWithCcReferenceNoVisible */
  getInwardBhtDepositDetailWithCcReferenceNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtDepositDetailWithCcReferenceNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailAdmissionTypeVisible */
  getInwardBhtPaymentDetailAdmissionTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailAdmissionTypeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailAdmittedVisible */
  getInwardBhtPaymentDetailAdmittedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailAdmittedVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailBhtNoVisible */
  getInwardBhtPaymentDetailBhtNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailBhtNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailCreditBalanceVisible */
  getInwardBhtPaymentDetailCreditBalanceVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailCreditBalanceVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailCreditCompanyVisible */
  getInwardBhtPaymentDetailCreditCompanyVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailCreditCompanyVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailCreditSettledVisible */
  getInwardBhtPaymentDetailCreditSettledVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailCreditSettledVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailDepositCardVisible */
  getInwardBhtPaymentDetailDepositCardVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailDepositCardVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailDepositCashVisible */
  getInwardBhtPaymentDetailDepositCashVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailDepositCashVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailDepositOtherVisible */
  getInwardBhtPaymentDetailDepositOtherVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailDepositOtherVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailDischargedVisible */
  getInwardBhtPaymentDetailDischargedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailDischargedVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailFinalBillNoVisible */
  getInwardBhtPaymentDetailFinalBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailFinalBillNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailGrandTotalVisible */
  getInwardBhtPaymentDetailGrandTotalVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailGrandTotalVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPatientNameVisible */
  getInwardBhtPaymentDetailPatientNameVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPatientNameVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPaymentCardVisible */
  getInwardBhtPaymentDetailPaymentCardVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPaymentCardVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPaymentCashVisible */
  getInwardBhtPaymentDetailPaymentCashVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPaymentCashVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPaymentCreditVisible */
  getInwardBhtPaymentDetailPaymentCreditVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPaymentCreditVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPaymentOtherVisible */
  getInwardBhtPaymentDetailPaymentOtherVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPaymentOtherVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPostPaymentCardVisible */
  getInwardBhtPaymentDetailPostPaymentCardVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPostPaymentCardVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPostPaymentCashVisible */
  getInwardBhtPaymentDetailPostPaymentCashVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPostPaymentCashVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPostPaymentCreditVisible */
  getInwardBhtPaymentDetailPostPaymentCreditVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPostPaymentCreditVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailPostPaymentOtherVisible */
  getInwardBhtPaymentDetailPostPaymentOtherVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailPostPaymentOtherVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailTotalBalanceVisible */
  getInwardBhtPaymentDetailTotalBalanceVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailTotalBalanceVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailTotalBillValueVisible */
  getInwardBhtPaymentDetailTotalBillValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailTotalBillValueVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailTotalCreditBilledVisible */
  getInwardBhtPaymentDetailTotalCreditBilledVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailTotalCreditBilledVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailTotalDepositsVisible */
  getInwardBhtPaymentDetailTotalDepositsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailTotalDepositsVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailTotalPaymentsVisible */
  getInwardBhtPaymentDetailTotalPaymentsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailTotalPaymentsVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentDetailTotalPostPaymentsVisible */
  getInwardBhtPaymentDetailTotalPostPaymentsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentDetailTotalPostPaymentsVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryAdmissionTypeVisible */
  getInwardBhtPaymentSummaryAdmissionTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryAdmissionTypeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryAdmittedVisible */
  getInwardBhtPaymentSummaryAdmittedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryAdmittedVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryAmountVisible */
  getInwardBhtPaymentSummaryAmountVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryAmountVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryBillNoVisible */
  getInwardBhtPaymentSummaryBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryBillNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryCreditCompanyVisible */
  getInwardBhtPaymentSummaryCreditCompanyVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryCreditCompanyVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryDateTimeVisible */
  getInwardBhtPaymentSummaryDateTimeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryDateTimeVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryDischargedVisible */
  getInwardBhtPaymentSummaryDischargedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryDischargedVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryPaymentMethodVisible */
  getInwardBhtPaymentSummaryPaymentMethodVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryPaymentMethodVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryReferenceNoVisible */
  getInwardBhtPaymentSummaryReferenceNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryReferenceNoVisible');
  }

  /** GET /api/userSettingsController/inwardBhtPaymentSummaryTypeVisible */
  getInwardBhtPaymentSummaryTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardBhtPaymentSummaryTypeVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalAdmissionTypeVisible */
  getInwardInvoiceJournalAdmissionTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalAdmissionTypeVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalAdmittedVisible */
  getInwardInvoiceJournalAdmittedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalAdmittedVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalBhtNoVisible */
  getInwardInvoiceJournalBhtNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalBhtNoVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalCreditCompanyDueVisible */
  getInwardInvoiceJournalCreditCompanyDueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalCreditCompanyDueVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalCreditCompanyNameVisible */
  getInwardInvoiceJournalCreditCompanyNameVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalCreditCompanyNameVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalCreditSettlementVisible */
  getInwardInvoiceJournalCreditSettlementVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalCreditSettlementVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalDischargedVisible */
  getInwardInvoiceJournalDischargedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalDischargedVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalFinalBillNoVisible */
  getInwardInvoiceJournalFinalBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalFinalBillNoVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalPatientNameVisible */
  getInwardInvoiceJournalPatientNameVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalPatientNameVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalTotalDepositVisible */
  getInwardInvoiceJournalTotalDepositVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalTotalDepositVisible');
  }

  /** GET /api/userSettingsController/inwardInvoiceJournalTotalFinalPaymentVisible */
  getInwardInvoiceJournalTotalFinalPaymentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardInvoiceJournalTotalFinalPaymentVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedAddedFeeDateVisible */
  getInwardProfessionalPaymentDetailedAddedFeeDateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedAddedFeeDateVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedAddedFeeValueVisible */
  getInwardProfessionalPaymentDetailedAddedFeeValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedAddedFeeValueVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedAdmittedVisible */
  getInwardProfessionalPaymentDetailedAdmittedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedAdmittedVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedBhtNoVisible */
  getInwardProfessionalPaymentDetailedBhtNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedBhtNoVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedCommentsVisible */
  getInwardProfessionalPaymentDetailedCommentsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedCommentsVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedConsultantVisible */
  getInwardProfessionalPaymentDetailedConsultantVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedConsultantVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedDischargedVisible */
  getInwardProfessionalPaymentDetailedDischargedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedDischargedVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedFinalBillNoVisible */
  getInwardProfessionalPaymentDetailedFinalBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedFinalBillNoVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedPaidBillNumberVisible */
  getInwardProfessionalPaymentDetailedPaidBillNumberVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedPaidBillNumberVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedPaidDateVisible */
  getInwardProfessionalPaymentDetailedPaidDateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedPaidDateVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedPaidFeeValueVisible */
  getInwardProfessionalPaymentDetailedPaidFeeValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedPaidFeeValueVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentDetailedSpecialityVisible */
  getInwardProfessionalPaymentDetailedSpecialityVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentDetailedSpecialityVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentSummaryAdmittedVisible */
  getInwardProfessionalPaymentSummaryAdmittedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentSummaryAdmittedVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentSummaryBhtNoVisible */
  getInwardProfessionalPaymentSummaryBhtNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentSummaryBhtNoVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentSummaryConsultantVisible */
  getInwardProfessionalPaymentSummaryConsultantVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentSummaryConsultantVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentSummaryDischargedVisible */
  getInwardProfessionalPaymentSummaryDischargedVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentSummaryDischargedVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentSummaryFinalBillNoVisible */
  getInwardProfessionalPaymentSummaryFinalBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentSummaryFinalBillNoVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentSummarySpecialityVisible */
  getInwardProfessionalPaymentSummarySpecialityVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentSummarySpecialityVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentSummarySumAddedFeeVisible */
  getInwardProfessionalPaymentSummarySumAddedFeeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentSummarySumAddedFeeVisible');
  }

  /** GET /api/userSettingsController/inwardProfessionalPaymentSummarySumPaidFeeVisible */
  getInwardProfessionalPaymentSummarySumPaidFeeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/inwardProfessionalPaymentSummarySumPaidFeeVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchBatchNoVisible */
  getPharmacyDepartmentStockByBatchBatchNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchBatchNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchCategoryVisible */
  getPharmacyDepartmentStockByBatchCategoryVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchCategoryVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchCodeVisible */
  getPharmacyDepartmentStockByBatchCodeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchCodeVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchCostRateVisible */
  getPharmacyDepartmentStockByBatchCostRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchCostRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchCostValueVisible */
  getPharmacyDepartmentStockByBatchCostValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchCostValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchExpiryVisible */
  getPharmacyDepartmentStockByBatchExpiryVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchExpiryVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchPurchaseRateVisible */
  getPharmacyDepartmentStockByBatchPurchaseRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchPurchaseRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchPurchaseValueVisible */
  getPharmacyDepartmentStockByBatchPurchaseValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchPurchaseValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchRetailRateVisible */
  getPharmacyDepartmentStockByBatchRetailRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchRetailRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchRetailValueVisible */
  getPharmacyDepartmentStockByBatchRetailValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchRetailValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDepartmentStockByBatchTypeVisible */
  getPharmacyDepartmentStockByBatchTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDepartmentStockByBatchTypeVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible */
  getPharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible */
  getPharmacyDirectPurchaseReturnListToApproveApprovedValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible */
  getPharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible */
  getPharmacyDirectPurchaseReturnListToApproveRequestedAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedByVisible */
  getPharmacyDirectPurchaseReturnListToApproveRequestedByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedByVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible */
  getPharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible */
  getPharmacyDirectPurchaseReturnListToApproveRequestedValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveReturnNoVisible */
  getPharmacyDirectPurchaseReturnListToApproveReturnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveReturnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveStatusVisible */
  getPharmacyDirectPurchaseReturnListToApproveStatusVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveStatusVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveSupplierVisible */
  getPharmacyDirectPurchaseReturnListToApproveSupplierVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToApproveSupplierVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible */
  getPharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible */
  getPharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible */
  getPharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible */
  getPharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible */
  getPharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible */
  getPharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible */
  getPharmacyDirectPurchaseReturnListToFinalizeSupplierVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnRequestDistributorVisible */
  getPharmacyDirectPurchaseReturnRequestDistributorVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnRequestDistributorVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnRequestInvoiceNoVisible */
  getPharmacyDirectPurchaseReturnRequestInvoiceNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnRequestInvoiceNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible */
  getPharmacyDirectPurchaseReturnRequestPreviousReturnsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible */
  getPharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseNoVisible */
  getPharmacyDirectPurchaseReturnRequestPurchaseNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseValueVisible */
  getPharmacyDirectPurchaseReturnRequestPurchaseValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDirectPurchaseReturnRequestPurchaseValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnApproveDepartmentVisible */
  getPharmacyDisposalReturnApproveDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnApproveDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnApproveFinalizedAtVisible */
  getPharmacyDisposalReturnApproveFinalizedAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnApproveFinalizedAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnApproveFinalizedByVisible */
  getPharmacyDisposalReturnApproveFinalizedByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnApproveFinalizedByVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnApproveOriginalIssueBillVisible */
  getPharmacyDisposalReturnApproveOriginalIssueBillVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnApproveOriginalIssueBillVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnApprovePatientVisible */
  getPharmacyDisposalReturnApprovePatientVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnApprovePatientVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnApproveReturnNoVisible */
  getPharmacyDisposalReturnApproveReturnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnApproveReturnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnApproveReturnValueVisible */
  getPharmacyDisposalReturnApproveReturnValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnApproveReturnValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnCompletedCompletedAtVisible */
  getPharmacyDisposalReturnCompletedCompletedAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnCompletedCompletedAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnCompletedCompletedByVisible */
  getPharmacyDisposalReturnCompletedCompletedByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnCompletedCompletedByVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnCompletedDepartmentVisible */
  getPharmacyDisposalReturnCompletedDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnCompletedDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnCompletedOriginalIssueBillVisible */
  getPharmacyDisposalReturnCompletedOriginalIssueBillVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnCompletedOriginalIssueBillVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnCompletedPatientVisible */
  getPharmacyDisposalReturnCompletedPatientVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnCompletedPatientVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnCompletedReturnNoVisible */
  getPharmacyDisposalReturnCompletedReturnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnCompletedReturnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnCompletedReturnValueVisible */
  getPharmacyDisposalReturnCompletedReturnValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnCompletedReturnValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnFinalizeCreatedAtVisible */
  getPharmacyDisposalReturnFinalizeCreatedAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnFinalizeCreatedAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnFinalizeCreatedByVisible */
  getPharmacyDisposalReturnFinalizeCreatedByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnFinalizeCreatedByVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnFinalizeDepartmentVisible */
  getPharmacyDisposalReturnFinalizeDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnFinalizeDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnFinalizeOriginalIssueBillVisible */
  getPharmacyDisposalReturnFinalizeOriginalIssueBillVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnFinalizeOriginalIssueBillVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnFinalizePatientVisible */
  getPharmacyDisposalReturnFinalizePatientVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnFinalizePatientVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnFinalizeReturnNoVisible */
  getPharmacyDisposalReturnFinalizeReturnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnFinalizeReturnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyDisposalReturnFinalizeReturnValueVisible */
  getPharmacyDisposalReturnFinalizeReturnValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyDisposalReturnFinalizeReturnValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnListForReturnDistributorVisible */
  getPharmacyGrnListForReturnDistributorVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnListForReturnDistributorVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnListForReturnGrnAtVisible */
  getPharmacyGrnListForReturnGrnAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnListForReturnGrnAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnListForReturnGrnByVisible */
  getPharmacyGrnListForReturnGrnByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnListForReturnGrnByVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnListForReturnGrnNoVisible */
  getPharmacyGrnListForReturnGrnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnListForReturnGrnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnListForReturnGrnValueVisible */
  getPharmacyGrnListForReturnGrnValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnListForReturnGrnValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnListForReturnPoNoVisible */
  getPharmacyGrnListForReturnPoNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnListForReturnPoNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnListForReturnPoValueVisible */
  getPharmacyGrnListForReturnPoValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnListForReturnPoValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveApprovedPersonVisible */
  getPharmacyGrnReturnListToApproveApprovedPersonVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveApprovedPersonVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveApprovedValueVisible */
  getPharmacyGrnReturnListToApproveApprovedValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveApprovedValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveOriginalGrnVisible */
  getPharmacyGrnReturnListToApproveOriginalGrnVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveOriginalGrnVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveRequestedAtVisible */
  getPharmacyGrnReturnListToApproveRequestedAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveRequestedAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveRequestedByVisible */
  getPharmacyGrnReturnListToApproveRequestedByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveRequestedByVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveRequestedDepartmentVisible */
  getPharmacyGrnReturnListToApproveRequestedDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveRequestedDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveRequestedValueVisible */
  getPharmacyGrnReturnListToApproveRequestedValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveRequestedValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveReturnNoVisible */
  getPharmacyGrnReturnListToApproveReturnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveReturnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToApproveSupplierVisible */
  getPharmacyGrnReturnListToApproveSupplierVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToApproveSupplierVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToFinalizeDepartmentVisible */
  getPharmacyGrnReturnListToFinalizeDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToFinalizeDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToFinalizeOriginalGrnVisible */
  getPharmacyGrnReturnListToFinalizeOriginalGrnVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToFinalizeOriginalGrnVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToFinalizeRequestedAtVisible */
  getPharmacyGrnReturnListToFinalizeRequestedAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToFinalizeRequestedAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToFinalizeRequestedByVisible */
  getPharmacyGrnReturnListToFinalizeRequestedByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToFinalizeRequestedByVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToFinalizeReturnNoVisible */
  getPharmacyGrnReturnListToFinalizeReturnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToFinalizeReturnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToFinalizeReturnValueVisible */
  getPharmacyGrnReturnListToFinalizeReturnValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToFinalizeReturnValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnListToFinalizeSupplierVisible */
  getPharmacyGrnReturnListToFinalizeSupplierVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnListToFinalizeSupplierVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnRequestGrnDetailsVisible */
  getPharmacyGrnReturnRequestGrnDetailsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnRequestGrnDetailsVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnRequestGrnNoVisible */
  getPharmacyGrnReturnRequestGrnNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnRequestGrnNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnRequestGrnValueVisible */
  getPharmacyGrnReturnRequestGrnValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnRequestGrnValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnRequestInvoiceNoVisible */
  getPharmacyGrnReturnRequestInvoiceNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnRequestInvoiceNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnRequestPoDetailsVisible */
  getPharmacyGrnReturnRequestPoDetailsVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnRequestPoDetailsVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnRequestPoNoVisible */
  getPharmacyGrnReturnRequestPoNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnRequestPoNoVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnRequestPoValueVisible */
  getPharmacyGrnReturnRequestPoValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnRequestPoValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyGrnReturnRequestSupplierVisible */
  getPharmacyGrnReturnRequestSupplierVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyGrnReturnRequestSupplierVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportActualTotalVisible */
  getPharmacyIncomeReportActualTotalVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportActualTotalVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportAgentCreditVisible */
  getPharmacyIncomeReportAgentCreditVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportAgentCreditVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportCardVisible */
  getPharmacyIncomeReportCardVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportCardVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportCashVisible */
  getPharmacyIncomeReportCashVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportCashVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportChequeVisible */
  getPharmacyIncomeReportChequeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportChequeVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportDateVisible */
  getPharmacyIncomeReportDateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportDateVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportDiscountVisible */
  getPharmacyIncomeReportDiscountVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportDiscountVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportEWalletVisible */
  getPharmacyIncomeReportEWalletVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportEWalletVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportInpatientCreditVisible */
  getPharmacyIncomeReportInpatientCreditVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportInpatientCreditVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportIouVisible */
  getPharmacyIncomeReportIouVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportIouVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportNetTotalVisible */
  getPharmacyIncomeReportNetTotalVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportNetTotalVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportOutpatientCreditVisible */
  getPharmacyIncomeReportOutpatientCreditVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportOutpatientCreditVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportPatientDepositVisible */
  getPharmacyIncomeReportPatientDepositVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportPatientDepositVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportPatientVisible */
  getPharmacyIncomeReportPatientVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportPatientVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportServiceChargeVisible */
  getPharmacyIncomeReportServiceChargeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportServiceChargeVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportSlipVisible */
  getPharmacyIncomeReportSlipVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportSlipVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportStaffCreditVisible */
  getPharmacyIncomeReportStaffCreditVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportStaffCreditVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportStaffWelfareVisible */
  getPharmacyIncomeReportStaffWelfareVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportStaffWelfareVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportTotalVisible */
  getPharmacyIncomeReportTotalVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportTotalVisible');
  }

  /** GET /api/userSettingsController/pharmacyIncomeReportVoucherVisible */
  getPharmacyIncomeReportVoucherVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyIncomeReportVoucherVisible');
  }

  /** GET /api/userSettingsController/pharmacyPurchaseOrderListToCancelPoNumberVisible */
  getPharmacyPurchaseOrderListToCancelPoNumberVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyPurchaseOrderListToCancelPoNumberVisible');
  }

  /** GET /api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedAtVisible */
  getPharmacyPurchaseOrderListToCancelRequestedAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedAtVisible');
  }

  /** GET /api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedByVisible */
  getPharmacyPurchaseOrderListToCancelRequestedByVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedByVisible');
  }

  /** GET /api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible */
  getPharmacyPurchaseOrderListToCancelRequestedDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedValueVisible */
  getPharmacyPurchaseOrderListToCancelRequestedValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyPurchaseOrderListToCancelRequestedValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyPurchaseOrderListToCancelSupplierVisible */
  getPharmacyPurchaseOrderListToCancelSupplierVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyPurchaseOrderListToCancelSupplierVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillDtoCostValueVisible */
  getPharmacyReportTransferIssueBillDtoCostValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillDtoCostValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillDtoPurchaseValueVisible */
  getPharmacyReportTransferIssueBillDtoPurchaseValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillDtoPurchaseValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillDtoSaleValueVisible */
  getPharmacyReportTransferIssueBillDtoSaleValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillDtoSaleValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillDtoTransferValueVisible */
  getPharmacyReportTransferIssueBillDtoTransferValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillDtoTransferValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillItemCostRateVisible */
  getPharmacyReportTransferIssueBillItemCostRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillItemCostRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillItemCostValueVisible */
  getPharmacyReportTransferIssueBillItemCostValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillItemCostValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillItemPurchaseRateVisible */
  getPharmacyReportTransferIssueBillItemPurchaseRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillItemPurchaseRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillItemPurchaseValueVisible */
  getPharmacyReportTransferIssueBillItemPurchaseValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillItemPurchaseValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillItemRetailRateVisible */
  getPharmacyReportTransferIssueBillItemRetailRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillItemRetailRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillItemRetailValueVisible */
  getPharmacyReportTransferIssueBillItemRetailValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillItemRetailValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillItemTransferRateVisible */
  getPharmacyReportTransferIssueBillItemTransferRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillItemTransferRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillItemTransferValueVisible */
  getPharmacyReportTransferIssueBillItemTransferValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillItemTransferValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillSummeryCostValueVisible */
  getPharmacyReportTransferIssueBillSummeryCostValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillSummeryCostValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillSummeryPurchaseValueVisible */
  getPharmacyReportTransferIssueBillSummeryPurchaseValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillSummeryPurchaseValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillSummeryRetailValueVisible */
  getPharmacyReportTransferIssueBillSummeryRetailValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillSummeryRetailValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferIssueBillSummeryTransferValueVisible */
  getPharmacyReportTransferIssueBillSummeryTransferValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferIssueBillSummeryTransferValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillCostValueVisible */
  getPharmacyReportTransferReceiveBillCostValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillCostValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillItemCostRateVisible */
  getPharmacyReportTransferReceiveBillItemCostRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillItemCostRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillItemCostValueVisible */
  getPharmacyReportTransferReceiveBillItemCostValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillItemCostValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillItemPurchaseRateVisible */
  getPharmacyReportTransferReceiveBillItemPurchaseRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillItemPurchaseRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillItemPurchaseValueVisible */
  getPharmacyReportTransferReceiveBillItemPurchaseValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillItemPurchaseValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillItemRetailRateVisible */
  getPharmacyReportTransferReceiveBillItemRetailRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillItemRetailRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillItemRetailValueVisible */
  getPharmacyReportTransferReceiveBillItemRetailValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillItemRetailValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillItemTransferRateVisible */
  getPharmacyReportTransferReceiveBillItemTransferRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillItemTransferRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillItemTransferValueVisible */
  getPharmacyReportTransferReceiveBillItemTransferValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillItemTransferValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillPurchaseValueVisible */
  getPharmacyReportTransferReceiveBillPurchaseValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillPurchaseValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillSaleValueVisible */
  getPharmacyReportTransferReceiveBillSaleValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillSaleValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillSummeryCostValueVisible */
  getPharmacyReportTransferReceiveBillSummeryCostValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillSummeryCostValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillSummeryPurchaseValueVisible */
  getPharmacyReportTransferReceiveBillSummeryPurchaseValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillSummeryPurchaseValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillSummerySaleValueVisible */
  getPharmacyReportTransferReceiveBillSummerySaleValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillSummerySaleValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillSummeryTransferValueVisible */
  getPharmacyReportTransferReceiveBillSummeryTransferValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillSummeryTransferValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReportTransferReceiveBillTransferValueVisible */
  getPharmacyReportTransferReceiveBillTransferValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReportTransferReceiveBillTransferValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReturnWithouttressingExpiryVisible */
  getPharmacyReturnWithouttressingExpiryVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReturnWithouttressingExpiryVisible');
  }

  /** GET /api/userSettingsController/pharmacyReturnWithouttressingItemVisible */
  getPharmacyReturnWithouttressingItemVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReturnWithouttressingItemVisible');
  }

  /** GET /api/userSettingsController/pharmacyReturnWithouttressingQtyVisible */
  getPharmacyReturnWithouttressingQtyVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReturnWithouttressingQtyVisible');
  }

  /** GET /api/userSettingsController/pharmacyReturnWithouttressingRetailRateVisible */
  getPharmacyReturnWithouttressingRetailRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReturnWithouttressingRetailRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReturnWithouttressingRetailValueVisible */
  getPharmacyReturnWithouttressingRetailValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReturnWithouttressingRetailValueVisible');
  }

  /** GET /api/userSettingsController/pharmacyReturnWithouttressingReturnRateVisible */
  getPharmacyReturnWithouttressingReturnRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReturnWithouttressingReturnRateVisible');
  }

  /** GET /api/userSettingsController/pharmacyReturnWithouttressingReturnValueVisible */
  getPharmacyReturnWithouttressingReturnValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacyReturnWithouttressingReturnValueVisible');
  }

  /** GET /api/userSettingsController/pharmacySearchIssueBillForReturnBillNoVisible */
  getPharmacySearchIssueBillForReturnBillNoVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacySearchIssueBillForReturnBillNoVisible');
  }

  /** GET /api/userSettingsController/pharmacySearchIssueBillForReturnFromDepartmentVisible */
  getPharmacySearchIssueBillForReturnFromDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacySearchIssueBillForReturnFromDepartmentVisible');
  }

  /** GET /api/userSettingsController/pharmacySearchIssueBillForReturnIssueDateVisible */
  getPharmacySearchIssueBillForReturnIssueDateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacySearchIssueBillForReturnIssueDateVisible');
  }

  /** GET /api/userSettingsController/pharmacySearchIssueBillForReturnIssueValueVisible */
  getPharmacySearchIssueBillForReturnIssueValueVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacySearchIssueBillForReturnIssueValueVisible');
  }

  /** GET /api/userSettingsController/pharmacySearchIssueBillForReturnPatientVisible */
  getPharmacySearchIssueBillForReturnPatientVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacySearchIssueBillForReturnPatientVisible');
  }

  /** GET /api/userSettingsController/pharmacySearchIssueBillForReturnToDepartmentVisible */
  getPharmacySearchIssueBillForReturnToDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/pharmacySearchIssueBillForReturnToDepartmentVisible');
  }

  /** GET /api/userSettingsController/stockLedgerBatchCodeVisible */
  getStockLedgerBatchCodeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerBatchCodeVisible');
  }

  /** GET /api/userSettingsController/stockLedgerBillNumberVisible */
  getStockLedgerBillNumberVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerBillNumberVisible');
  }

  /** GET /api/userSettingsController/stockLedgerCategoryVisible */
  getStockLedgerCategoryVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerCategoryVisible');
  }

  /** GET /api/userSettingsController/stockLedgerConsumptionDeptVisible */
  getStockLedgerConsumptionDeptVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerConsumptionDeptVisible');
  }

  /** GET /api/userSettingsController/stockLedgerCostRateVisible */
  getStockLedgerCostRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerCostRateVisible');
  }

  /** GET /api/userSettingsController/stockLedgerDepartmentVisible */
  getStockLedgerDepartmentVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerDepartmentVisible');
  }

  /** GET /api/userSettingsController/stockLedgerDocumentTypeVisible */
  getStockLedgerDocumentTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerDocumentTypeVisible');
  }

  /** GET /api/userSettingsController/stockLedgerDosageFormVisible */
  getStockLedgerDosageFormVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerDosageFormVisible');
  }

  /** GET /api/userSettingsController/stockLedgerExpiryDateVisible */
  getStockLedgerExpiryDateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerExpiryDateVisible');
  }

  /** GET /api/userSettingsController/stockLedgerFromStoreVisible */
  getStockLedgerFromStoreVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerFromStoreVisible');
  }

  /** GET /api/userSettingsController/stockLedgerItemCodeVisible */
  getStockLedgerItemCodeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerItemCodeVisible');
  }

  /** GET /api/userSettingsController/stockLedgerMrpVisible */
  getStockLedgerMrpVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerMrpVisible');
  }

  /** GET /api/userSettingsController/stockLedgerNameVisible */
  getStockLedgerNameVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerNameVisible');
  }

  /** GET /api/userSettingsController/stockLedgerRateVisible */
  getStockLedgerRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerRateVisible');
  }

  /** GET /api/userSettingsController/stockLedgerRefTransactionAtVisible */
  getStockLedgerRefTransactionAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerRefTransactionAtVisible');
  }

  /** GET /api/userSettingsController/stockLedgerReferenceBillVisible */
  getStockLedgerReferenceBillVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerReferenceBillVisible');
  }

  /** GET /api/userSettingsController/stockLedgerStockInQtyVisible */
  getStockLedgerStockInQtyVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerStockInQtyVisible');
  }

  /** GET /api/userSettingsController/stockLedgerStockOutQtyVisible */
  getStockLedgerStockOutQtyVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerStockOutQtyVisible');
  }

  /** GET /api/userSettingsController/stockLedgerToStoreVisible */
  getStockLedgerToStoreVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerToStoreVisible');
  }

  /** GET /api/userSettingsController/stockLedgerTransactionAtVisible */
  getStockLedgerTransactionAtVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerTransactionAtVisible');
  }

  /** GET /api/userSettingsController/stockLedgerTransactionTypeVisible */
  getStockLedgerTransactionTypeVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerTransactionTypeVisible');
  }

  /** GET /api/userSettingsController/stockLedgerUomVisible */
  getStockLedgerUomVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerUomVisible');
  }

  /** GET /api/userSettingsController/stockLedgerUserVisible */
  getStockLedgerUserVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerUserVisible');
  }

  /** GET /api/userSettingsController/stockLedgerValueAtCostRateVisible */
  getStockLedgerValueAtCostRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerValueAtCostRateVisible');
  }

  /** GET /api/userSettingsController/stockLedgerValueAtPurchaseRateVisible */
  getStockLedgerValueAtPurchaseRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerValueAtPurchaseRateVisible');
  }

  /** GET /api/userSettingsController/stockLedgerValueAtRetailRateVisible */
  getStockLedgerValueAtRetailRateVisible(): Observable<boolean> {
    return this.http.get<boolean>('/api/userSettingsController/stockLedgerValueAtRetailRateVisible');
  }
}
