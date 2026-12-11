// Typed client of the REST endpoints that replace the JSF backing bean `laborataryReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LaborataryReportControllerBillLightsView, LaborataryReportControllerCancelledLabBillsView, LaborataryReportControllerDownloadInvestigationPriceListExcelRequest, LaborataryReportControllerGenerateInvestigationPriceListRequest, LaborataryReportControllerInvestigationPriceListView, LaborataryReportControllerItemListView, LaborataryReportControllerProcessLaboratoryAllIncomeSummaryRequest, LaborataryReportControllerTestWiseCountDtosView, LaborataryReportControllerTestWiseCountsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LaborataryReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/laborataryReportController/billLights */
  getBillLights(): Observable<LaborataryReportControllerBillLightsView[]> {
    return this.http.get<LaborataryReportControllerBillLightsView[]>('/api/laborataryReportController/billLights');
  }

  /** GET /api/laborataryReportController/cancelledLabBills */
  getCancelledLabBills(): Observable<LaborataryReportControllerCancelledLabBillsView[]> {
    return this.http.get<LaborataryReportControllerCancelledLabBillsView[]>('/api/laborataryReportController/cancelledLabBills');
  }

  /** GET /api/laborataryReportController/cancelledLabBillsCount */
  getCancelledLabBillsCount(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/cancelledLabBillsCount');
  }

  /** GET /api/laborataryReportController/cancelledLabBillsProcessedAt */
  getCancelledLabBillsProcessedAt(): Observable<string> {
    return this.http.get<string>('/api/laborataryReportController/cancelledLabBillsProcessedAt');
  }

  /** GET /api/laborataryReportController/cancelledLabBillsProcessedBy */
  getCancelledLabBillsProcessedBy(): Observable<string> {
    return this.http.get<string>('/api/laborataryReportController/cancelledLabBillsProcessedBy');
  }

  /** GET /api/laborataryReportController/cancelledLabBillsTotalAmount */
  getCancelledLabBillsTotalAmount(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/cancelledLabBillsTotalAmount');
  }

  /** GET /api/laborataryReportController/ccLabBills */
  getCcLabBills(): Observable<boolean> {
    return this.http.get<boolean>('/api/laborataryReportController/ccLabBills');
  }

  /** POST /api/laborataryReportController/downloadInvestigationPriceListExcel */
  downloadInvestigationPriceListExcel(body: LaborataryReportControllerDownloadInvestigationPriceListExcelRequest): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/downloadInvestigationPriceListExcel', body);
  }

  /** GET /api/laborataryReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/laborataryReportController/fromDate');
  }

  /** POST /api/laborataryReportController/generateInvestigationPriceList */
  generateInvestigationPriceList(body: LaborataryReportControllerGenerateInvestigationPriceListRequest): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/generateInvestigationPriceList', body);
  }

  /** GET /api/laborataryReportController/inpatientLabBills */
  getInpatientLabBills(): Observable<boolean> {
    return this.http.get<boolean>('/api/laborataryReportController/inpatientLabBills');
  }

  /** GET /api/laborataryReportController/investigationPriceList */
  getInvestigationPriceList(): Observable<LaborataryReportControllerInvestigationPriceListView[]> {
    return this.http.get<LaborataryReportControllerInvestigationPriceListView[]>('/api/laborataryReportController/investigationPriceList');
  }

  /** GET /api/laborataryReportController/itemList */
  getItemList(): Observable<LaborataryReportControllerItemListView[]> {
    return this.http.get<LaborataryReportControllerItemListView[]>('/api/laborataryReportController/itemList');
  }

  /** POST /api/laborataryReportController/navigateToBillItemListForCreditCompany */
  navigateToBillItemListForCreditCompany(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToBillItemListForCreditCompany', null);
  }

  /** POST /api/laborataryReportController/navigateToInvestigationPriceListFromLabAnalytics */
  navigateToInvestigationPriceListFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToInvestigationPriceListFromLabAnalytics', null);
  }

  /** POST /api/laborataryReportController/navigateToLabCancelledBillListFromLabAnalytics */
  navigateToLabCancelledBillListFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToLabCancelledBillListFromLabAnalytics', null);
  }

  /** POST /api/laborataryReportController/navigateToLaborataryCardIncomeReportFromLabAnalytics */
  navigateToLaborataryCardIncomeReportFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToLaborataryCardIncomeReportFromLabAnalytics', null);
  }

  /** POST /api/laborataryReportController/navigateToLaborataryIncomeReportFromLabAnalytics */
  navigateToLaborataryIncomeReportFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToLaborataryIncomeReportFromLabAnalytics', null);
  }

  /** POST /api/laborataryReportController/navigateToLaborataryInwardOrderReportFromLabAnalytics */
  navigateToLaborataryInwardOrderReportFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToLaborataryInwardOrderReportFromLabAnalytics', null);
  }

  /** POST /api/laborataryReportController/navigateToLaboratarySummaryFromLabAnalytics */
  navigateToLaboratarySummaryFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToLaboratarySummaryFromLabAnalytics', null);
  }

  /** POST /api/laborataryReportController/navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics */
  navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics', null);
  }

  /** POST /api/laborataryReportController/navigateToLaborataryTestWiseCountReportFromLabAnalytics */
  navigateToLaborataryTestWiseCountReportFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToLaborataryTestWiseCountReportFromLabAnalytics', null);
  }

  /** POST /api/laborataryReportController/navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics */
  navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics', null);
  }

  /** GET /api/laborataryReportController/opdLabBills */
  getOpdLabBills(): Observable<boolean> {
    return this.http.get<boolean>('/api/laborataryReportController/opdLabBills');
  }

  /** POST /api/laborataryReportController/processLaboratoryAllIncomeSummary */
  processLaboratoryAllIncomeSummary(body: LaborataryReportControllerProcessLaboratoryAllIncomeSummaryRequest): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/processLaboratoryAllIncomeSummary', body);
  }

  /** POST /api/laborataryReportController/reset9BData */
  reset9BData(): Observable<void> {
    return this.http.post<void>('/api/laborataryReportController/reset9BData', null);
  }

  /** GET /api/laborataryReportController/testWiseCountDtos */
  getTestWiseCountDtos(): Observable<LaborataryReportControllerTestWiseCountDtosView[]> {
    return this.http.get<LaborataryReportControllerTestWiseCountDtosView[]>('/api/laborataryReportController/testWiseCountDtos');
  }

  /** GET /api/laborataryReportController/testWiseCounts */
  getTestWiseCounts(): Observable<LaborataryReportControllerTestWiseCountsView[]> {
    return this.http.get<LaborataryReportControllerTestWiseCountsView[]>('/api/laborataryReportController/testWiseCounts');
  }

  /** GET /api/laborataryReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/laborataryReportController/toDate');
  }

  /** GET /api/laborataryReportController/totalAdditionCardValue */
  getTotalAdditionCardValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionCardValue');
  }

  /** GET /api/laborataryReportController/totalAdditionCashValue */
  getTotalAdditionCashValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionCashValue');
  }

  /** GET /api/laborataryReportController/totalAdditionCreditValue */
  getTotalAdditionCreditValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionCreditValue');
  }

  /** GET /api/laborataryReportController/totalAdditionDiscountValue */
  getTotalAdditionDiscountValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionDiscountValue');
  }

  /** GET /api/laborataryReportController/totalAdditionInwardCreditValue */
  getTotalAdditionInwardCreditValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionInwardCreditValue');
  }

  /** GET /api/laborataryReportController/totalAdditionOnlineSettlementValue */
  getTotalAdditionOnlineSettlementValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionOnlineSettlementValue');
  }

  /** GET /api/laborataryReportController/totalAdditionOtherValue */
  getTotalAdditionOtherValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionOtherValue');
  }

  /** GET /api/laborataryReportController/totalAdditionServiceChargeValue */
  getTotalAdditionServiceChargeValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionServiceChargeValue');
  }

  /** GET /api/laborataryReportController/totalAdditionTotalValue */
  getTotalAdditionTotalValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionTotalValue');
  }

  /** GET /api/laborataryReportController/totalAdditionalFee */
  getTotalAdditionalFee(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalAdditionalFee');
  }

  /** GET /api/laborataryReportController/totalCCFee */
  getTotalCCFee(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalCCFee');
  }

  /** GET /api/laborataryReportController/totalCount */
  getTotalCount(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalCount');
  }

  /** GET /api/laborataryReportController/totalDeductionCardValue */
  getTotalDeductionCardValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionCardValue');
  }

  /** GET /api/laborataryReportController/totalDeductionCashValue */
  getTotalDeductionCashValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionCashValue');
  }

  /** GET /api/laborataryReportController/totalDeductionCreditValue */
  getTotalDeductionCreditValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionCreditValue');
  }

  /** GET /api/laborataryReportController/totalDeductionDiscountValue */
  getTotalDeductionDiscountValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionDiscountValue');
  }

  /** GET /api/laborataryReportController/totalDeductionInwardCreditValue */
  getTotalDeductionInwardCreditValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionInwardCreditValue');
  }

  /** GET /api/laborataryReportController/totalDeductionOnlineSettlementValue */
  getTotalDeductionOnlineSettlementValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionOnlineSettlementValue');
  }

  /** GET /api/laborataryReportController/totalDeductionOtherValue */
  getTotalDeductionOtherValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionOtherValue');
  }

  /** GET /api/laborataryReportController/totalDeductionServiceChargeValue */
  getTotalDeductionServiceChargeValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionServiceChargeValue');
  }

  /** GET /api/laborataryReportController/totalDeductionTotalValue */
  getTotalDeductionTotalValue(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDeductionTotalValue');
  }

  /** GET /api/laborataryReportController/totalDiscount */
  getTotalDiscount(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalDiscount');
  }

  /** GET /api/laborataryReportController/totalHosFee */
  getTotalHosFee(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalHosFee');
  }

  /** GET /api/laborataryReportController/totalHospitalFee */
  getTotalHospitalFee(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalHospitalFee');
  }

  /** GET /api/laborataryReportController/totalNetHosFee */
  getTotalNetHosFee(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalNetHosFee');
  }

  /** GET /api/laborataryReportController/totalNetTotal */
  getTotalNetTotal(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalNetTotal');
  }

  /** GET /api/laborataryReportController/totalOtherFee */
  getTotalOtherFee(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalOtherFee');
  }

  /** GET /api/laborataryReportController/totalProFee */
  getTotalProFee(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalProFee');
  }

  /** GET /api/laborataryReportController/totalReagentFee */
  getTotalReagentFee(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalReagentFee');
  }

  /** GET /api/laborataryReportController/totalServiceCharge */
  getTotalServiceCharge(): Observable<number> {
    return this.http.get<number>('/api/laborataryReportController/totalServiceCharge');
  }

  /** GET /api/laborataryReportController/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/laborataryReportController/visitType');
  }
}
