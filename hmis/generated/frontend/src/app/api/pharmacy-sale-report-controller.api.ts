// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, PharmacySaleReportControllerBhtIssuesView, PharmacySaleReportControllerBilledPaymentSummeryView, PharmacySaleReportControllerBilledSummeryView, PharmacySaleReportControllerCategoryMovementReportDtosView, PharmacySaleReportControllerCreatePharmacyIssueBHTRequest, PharmacySaleReportControllerCreatePharmacyReportRequest, PharmacySaleReportControllerFillNonMovingRequest, PharmacySaleReportControllerItemsView, PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView, PharmacySaleReportControllerPaymentSchemeSummerysView, PharmacySaleReportControllerPharmacyGrnBillItemDTOSView, PharmacySaleReportControllerSaleValuesCardView, PharmacySaleReportControllerSaleValuesCashView, PharmacySaleReportControllerSaleValuesChequeView, PharmacySaleReportControllerSaleValuesCreditView, PharmacySaleReportControllerSaleValuesSlipView, PharmacySaleReportControllerUnitIssuesView, PharmacySaleReportControllerWholeSaleValuesCardView, PharmacySaleReportControllerWholeSaleValuesCashView, PharmacySaleReportControllerWholeSaleValuesChequeView, PharmacySaleReportControllerWholeSaleValuesCreditView, PharmacySaleReportControllerWholeSaleValuesSlipView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleReportController/bhtIssues */
  getBhtIssues(): Observable<PharmacySaleReportControllerBhtIssuesView[]> {
    return this.http.get<PharmacySaleReportControllerBhtIssuesView[]>('/api/pharmacySaleReportController/bhtIssues');
  }

  /** GET /api/pharmacySaleReportController/billTotal */
  getBillTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/billTotal');
  }

  /** GET /api/pharmacySaleReportController/billTotalWholeSale */
  getBillTotalWholeSale(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/billTotalWholeSale');
  }

  /** GET /api/pharmacySaleReportController/billedPaymentSummery */
  getBilledPaymentSummery(): Observable<PharmacySaleReportControllerBilledPaymentSummeryView> {
    return this.http.get<PharmacySaleReportControllerBilledPaymentSummeryView>('/api/pharmacySaleReportController/billedPaymentSummery');
  }

  /** GET /api/pharmacySaleReportController/billedSummery */
  getBilledSummery(): Observable<PharmacySaleReportControllerBilledSummeryView> {
    return this.http.get<PharmacySaleReportControllerBilledSummeryView>('/api/pharmacySaleReportController/billedSummery');
  }

  /** GET /api/pharmacySaleReportController/canTotal */
  getCanTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/canTotal');
  }

  /** GET /api/pharmacySaleReportController/canTotalWholeSale */
  getCanTotalWholeSale(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/canTotalWholeSale');
  }

  /** GET /api/pharmacySaleReportController/categoryMovementReportDtos */
  getCategoryMovementReportDtos(): Observable<PharmacySaleReportControllerCategoryMovementReportDtosView[]> {
    return this.http.get<PharmacySaleReportControllerCategoryMovementReportDtosView[]>('/api/pharmacySaleReportController/categoryMovementReportDtos');
  }

  /** POST /api/pharmacySaleReportController/createItemListOneItemHasGreterThanOneDistributorOther */
  createItemListOneItemHasGreterThanOneDistributorOther(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/createItemListOneItemHasGreterThanOneDistributorOther', null);
  }

  /** POST /api/pharmacySaleReportController/createItemListWithOutItemDistributer */
  createItemListWithOutItemDistributer(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/createItemListWithOutItemDistributer', null);
  }

  /** POST /api/pharmacySaleReportController/createItemWithMultipleDistributor */
  createItemWithMultipleDistributor(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/createItemWithMultipleDistributor', null);
  }

  /** POST /api/pharmacySaleReportController/createItemsDistributersWithDistributer */
  createItemsDistributersWithDistributer(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/createItemsDistributersWithDistributer', null);
  }

  /** POST /api/pharmacySaleReportController/createPharmacyIssueBHT */
  createPharmacyIssueBHT(body: PharmacySaleReportControllerCreatePharmacyIssueBHTRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/createPharmacyIssueBHT', body);
  }

  /** POST /api/pharmacySaleReportController/createPharmacyReport */
  createPharmacyReport(body: PharmacySaleReportControllerCreatePharmacyReportRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/createPharmacyReport', body);
  }

  /** GET /api/pharmacySaleReportController/discountTotal */
  getDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/discountTotal');
  }

  /** POST /api/pharmacySaleReportController/fillNonMoving */
  fillNonMoving(body: PharmacySaleReportControllerFillNonMovingRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/fillNonMoving', body);
  }

  /** GET /api/pharmacySaleReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleReportController/fromDate');
  }

  /** GET /api/pharmacySaleReportController/grantCardTotal */
  getGrantCardTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/grantCardTotal');
  }

  /** GET /api/pharmacySaleReportController/grantCashTotal */
  getGrantCashTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/grantCashTotal');
  }

  /** GET /api/pharmacySaleReportController/grantCreditTotal */
  getGrantCreditTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/grantCreditTotal');
  }

  /** GET /api/pharmacySaleReportController/grantDiscount */
  getGrantDiscount(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/grantDiscount');
  }

  /** GET /api/pharmacySaleReportController/grantNetTotal */
  getGrantNetTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/grantNetTotal');
  }

  /** GET /api/pharmacySaleReportController/grantNetTotalWholeSale */
  getGrantNetTotalWholeSale(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/grantNetTotalWholeSale');
  }

  /** GET /api/pharmacySaleReportController/grantTotal */
  getGrantTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/grantTotal');
  }

  /** GET /api/pharmacySaleReportController/items */
  getItems(): Observable<PharmacySaleReportControllerItemsView[]> {
    return this.http.get<PharmacySaleReportControllerItemsView[]>('/api/pharmacySaleReportController/items');
  }

  /** GET /api/pharmacySaleReportController/labBhtIssueBilledBillTotals */
  getLabBhtIssueBilledBillTotals(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/labBhtIssueBilledBillTotals');
  }

  /** POST /api/pharmacySaleReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/makeNull', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyBillReport */
  navigatePharmacyBillReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyBillReport', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportBhtIssueBill */
  navigatePharmacyReportBhtIssueBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportBhtIssueBill', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportBhtIssueBillItem */
  navigatePharmacyReportBhtIssueBillItem(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportBhtIssueBillItem', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportBhtIssueItemWithMargin */
  navigatePharmacyReportBhtIssueItemWithMargin(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportBhtIssueItemWithMargin', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportCategoryViceMovement */
  navigatePharmacyReportCategoryViceMovement(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportCategoryViceMovement', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportCategoryViceMovementItemBach */
  navigatePharmacyReportCategoryViceMovementItemBach(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportCategoryViceMovementItemBach', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportCredit */
  navigatePharmacyReportCredit(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportCredit', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportGrnAndPurchaseDetail */
  navigatePharmacyReportGrnAndPurchaseDetail(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportGrnAndPurchaseDetail', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportGrnBillItem */
  navigatePharmacyReportGrnBillItem(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportGrnBillItem', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportGrnDetail */
  navigatePharmacyReportGrnDetail(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportGrnDetail', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportGrnDetailBySupplier */
  navigatePharmacyReportGrnDetailBySupplier(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportGrnDetailBySupplier', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportGrnPaymentDetail */
  navigatePharmacyReportGrnPaymentDetail(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportGrnPaymentDetail', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportGrnPaymentDetailBySupplier */
  navigatePharmacyReportGrnPaymentDetailBySupplier(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportGrnPaymentDetailBySupplier', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportGrnRegistory */
  navigatePharmacyReportGrnRegistory(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportGrnRegistory', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportIssueByDateSummary */
  navigatePharmacyReportIssueByDateSummary(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportIssueByDateSummary', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportPurchaseBillByDepartment */
  navigatePharmacyReportPurchaseBillByDepartment(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportPurchaseBillByDepartment', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportPurchaseDetail */
  navigatePharmacyReportPurchaseDetail(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportPurchaseDetail', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportPurchaseDetailBySupplier */
  navigatePharmacyReportPurchaseDetailBySupplier(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportPurchaseDetailBySupplier', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportStaffIssueBill */
  navigatePharmacyReportStaffIssueBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportStaffIssueBill', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportSummaryAll */
  navigatePharmacyReportSummaryAll(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportSummaryAll', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportTransferRecieveItemCount */
  navigatePharmacyReportTransferRecieveItemCount(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportTransferRecieveItemCount', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportUnitIssueBill */
  navigatePharmacyReportUnitIssueBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportUnitIssueBill', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportUnitIssueDepartmentByDepartment */
  navigatePharmacyReportUnitIssueDepartmentByDepartment(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportUnitIssueDepartmentByDepartment', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportUnitReportByItem */
  navigatePharmacyReportUnitReportByItem(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportUnitReportByItem', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyReportUnitReportByItem1 */
  navigatePharmacyReportUnitReportByItem1(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyReportUnitReportByItem1', null);
  }

  /** POST /api/pharmacySaleReportController/navigatePharmacyWholeBillReport */
  navigatePharmacyWholeBillReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigatePharmacyWholeBillReport', null);
  }

  /** POST /api/pharmacySaleReportController/navigateReportBhtIssueByItem */
  navigateReportBhtIssueByItem(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigateReportBhtIssueByItem', null);
  }

  /** POST /api/pharmacySaleReportController/navigateToMakeNullAndItemWithMultipleDistributors */
  navigateToMakeNullAndItemWithMultipleDistributors(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigateToMakeNullAndItemWithMultipleDistributors', null);
  }

  /** POST /api/pharmacySaleReportController/navigateToMakeNullAndItemsWithDistributor */
  navigateToMakeNullAndItemsWithDistributor(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigateToMakeNullAndItemsWithDistributor', null);
  }

  /** POST /api/pharmacySaleReportController/navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly */
  navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly', null);
  }

  /** POST /api/pharmacySaleReportController/navigateToMakeNullAndReportItemsWithoutDistributor */
  navigateToMakeNullAndReportItemsWithoutDistributor(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigateToMakeNullAndReportItemsWithoutDistributor', null);
  }

  /** POST /api/pharmacySaleReportController/navigateToPharmacyGrnReturn */
  navigateToPharmacyGrnReturn(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigateToPharmacyGrnReturn', null);
  }

  /** POST /api/pharmacySaleReportController/navigateToReportPharmacyRetailSaleBillList */
  navigateToReportPharmacyRetailSaleBillList(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigateToReportPharmacyRetailSaleBillList', null);
  }

  /** POST /api/pharmacySaleReportController/navigateToViewListOfPharmacyReturnWithoutTracingReceipt */
  navigateToViewListOfPharmacyReturnWithoutTracingReceipt(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleReportController/navigateToViewListOfPharmacyReturnWithoutTracingReceipt', null);
  }

  /** GET /api/pharmacySaleReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleReportController/paymentMethod');
  }

  /** GET /api/pharmacySaleReportController/paymentSchemeSummeryWholeSale */
  getPaymentSchemeSummeryWholeSale(): Observable<PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView[]> {
    return this.http.get<PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView[]>('/api/pharmacySaleReportController/paymentSchemeSummeryWholeSale');
  }

  /** GET /api/pharmacySaleReportController/paymentSchemeSummerys */
  getPaymentSchemeSummerys(): Observable<PharmacySaleReportControllerPaymentSchemeSummerysView[]> {
    return this.http.get<PharmacySaleReportControllerPaymentSchemeSummerysView[]>('/api/pharmacySaleReportController/paymentSchemeSummerys');
  }

  /** GET /api/pharmacySaleReportController/pharmacyGrnBillItemDTOS */
  getPharmacyGrnBillItemDTOS(): Observable<PharmacySaleReportControllerPharmacyGrnBillItemDTOSView[]> {
    return this.http.get<PharmacySaleReportControllerPharmacyGrnBillItemDTOSView[]>('/api/pharmacySaleReportController/pharmacyGrnBillItemDTOS');
  }

  /** GET /api/pharmacySaleReportController/refTotal */
  getRefTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/refTotal');
  }

  /** GET /api/pharmacySaleReportController/refTotalWholeSale */
  getRefTotalWholeSale(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/refTotalWholeSale');
  }

  /** GET /api/pharmacySaleReportController/saleValuesCard */
  getSaleValuesCard(): Observable<PharmacySaleReportControllerSaleValuesCardView[]> {
    return this.http.get<PharmacySaleReportControllerSaleValuesCardView[]>('/api/pharmacySaleReportController/saleValuesCard');
  }

  /** GET /api/pharmacySaleReportController/saleValuesCash */
  getSaleValuesCash(): Observable<PharmacySaleReportControllerSaleValuesCashView[]> {
    return this.http.get<PharmacySaleReportControllerSaleValuesCashView[]>('/api/pharmacySaleReportController/saleValuesCash');
  }

  /** GET /api/pharmacySaleReportController/saleValuesCheque */
  getSaleValuesCheque(): Observable<PharmacySaleReportControllerSaleValuesChequeView[]> {
    return this.http.get<PharmacySaleReportControllerSaleValuesChequeView[]>('/api/pharmacySaleReportController/saleValuesCheque');
  }

  /** GET /api/pharmacySaleReportController/saleValuesCredit */
  getSaleValuesCredit(): Observable<PharmacySaleReportControllerSaleValuesCreditView[]> {
    return this.http.get<PharmacySaleReportControllerSaleValuesCreditView[]>('/api/pharmacySaleReportController/saleValuesCredit');
  }

  /** GET /api/pharmacySaleReportController/saleValuesSlip */
  getSaleValuesSlip(): Observable<PharmacySaleReportControllerSaleValuesSlipView[]> {
    return this.http.get<PharmacySaleReportControllerSaleValuesSlipView[]>('/api/pharmacySaleReportController/saleValuesSlip');
  }

  /** GET /api/pharmacySaleReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleReportController/toDate');
  }

  /** GET /api/pharmacySaleReportController/totalBHTIssue */
  getTotalBHTIssue(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalBHTIssue');
  }

  /** GET /api/pharmacySaleReportController/totalBHTIssueBC */
  getTotalBHTIssueBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalBHTIssueBC');
  }

  /** GET /api/pharmacySaleReportController/totalBHTIssueBV */
  getTotalBHTIssueBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalBHTIssueBV');
  }

  /** GET /api/pharmacySaleReportController/totalBHTIssueNC */
  getTotalBHTIssueNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalBHTIssueNC');
  }

  /** GET /api/pharmacySaleReportController/totalBHTIssueNV */
  getTotalBHTIssueNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalBHTIssueNV');
  }

  /** GET /api/pharmacySaleReportController/totalBHTIssueRC */
  getTotalBHTIssueRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalBHTIssueRC');
  }

  /** GET /api/pharmacySaleReportController/totalBHTIssueRV */
  getTotalBHTIssueRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalBHTIssueRV');
  }

  /** GET /api/pharmacySaleReportController/totalDepartmentIssue */
  getTotalDepartmentIssue(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalDepartmentIssue');
  }

  /** GET /api/pharmacySaleReportController/totalDisposal */
  getTotalDisposal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalDisposal');
  }

  /** GET /api/pharmacySaleReportController/totalDisposalQty */
  getTotalDisposalQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalDisposalQty');
  }

  /** GET /api/pharmacySaleReportController/totalFreeQuantity */
  getTotalFreeQuantity(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalFreeQuantity');
  }

  /** GET /api/pharmacySaleReportController/totalInwardIssue */
  getTotalInwardIssue(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalInwardIssue');
  }

  /** GET /api/pharmacySaleReportController/totalMargineValue */
  getTotalMargineValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalMargineValue');
  }

  /** GET /api/pharmacySaleReportController/totalOpdSale */
  getTotalOpdSale(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalOpdSale');
  }

  /** GET /api/pharmacySaleReportController/totalPSCardBC */
  getTotalPSCardBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCardBC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCardBV */
  getTotalPSCardBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCardBV');
  }

  /** GET /api/pharmacySaleReportController/totalPSCardCC */
  getTotalPSCardCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCardCC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCardNC */
  getTotalPSCardNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCardNC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCardNV */
  getTotalPSCardNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCardNV');
  }

  /** GET /api/pharmacySaleReportController/totalPSCardRC */
  getTotalPSCardRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCardRC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCardRV */
  getTotalPSCardRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCardRV');
  }

  /** GET /api/pharmacySaleReportController/totalPSCashBC */
  getTotalPSCashBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCashBC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCashBV */
  getTotalPSCashBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCashBV');
  }

  /** GET /api/pharmacySaleReportController/totalPSCashCC */
  getTotalPSCashCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCashCC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCashNC */
  getTotalPSCashNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCashNC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCashNV */
  getTotalPSCashNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCashNV');
  }

  /** GET /api/pharmacySaleReportController/totalPSCashRC */
  getTotalPSCashRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCashRC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCashRV */
  getTotalPSCashRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCashRV');
  }

  /** GET /api/pharmacySaleReportController/totalPSChequeBC */
  getTotalPSChequeBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSChequeBC');
  }

  /** GET /api/pharmacySaleReportController/totalPSChequeBV */
  getTotalPSChequeBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSChequeBV');
  }

  /** GET /api/pharmacySaleReportController/totalPSChequeCC */
  getTotalPSChequeCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSChequeCC');
  }

  /** GET /api/pharmacySaleReportController/totalPSChequeNC */
  getTotalPSChequeNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSChequeNC');
  }

  /** GET /api/pharmacySaleReportController/totalPSChequeNV */
  getTotalPSChequeNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSChequeNV');
  }

  /** GET /api/pharmacySaleReportController/totalPSChequeRC */
  getTotalPSChequeRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSChequeRC');
  }

  /** GET /api/pharmacySaleReportController/totalPSChequeRV */
  getTotalPSChequeRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSChequeRV');
  }

  /** GET /api/pharmacySaleReportController/totalPSCreditBC */
  getTotalPSCreditBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCreditBC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCreditBV */
  getTotalPSCreditBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCreditBV');
  }

  /** GET /api/pharmacySaleReportController/totalPSCreditCC */
  getTotalPSCreditCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCreditCC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCreditNC */
  getTotalPSCreditNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCreditNC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCreditNV */
  getTotalPSCreditNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCreditNV');
  }

  /** GET /api/pharmacySaleReportController/totalPSCreditRC */
  getTotalPSCreditRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCreditRC');
  }

  /** GET /api/pharmacySaleReportController/totalPSCreditRV */
  getTotalPSCreditRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSCreditRV');
  }

  /** GET /api/pharmacySaleReportController/totalPSSlipBC */
  getTotalPSSlipBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSSlipBC');
  }

  /** GET /api/pharmacySaleReportController/totalPSSlipBV */
  getTotalPSSlipBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSSlipBV');
  }

  /** GET /api/pharmacySaleReportController/totalPSSlipCC */
  getTotalPSSlipCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSSlipCC');
  }

  /** GET /api/pharmacySaleReportController/totalPSSlipNC */
  getTotalPSSlipNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSSlipNC');
  }

  /** GET /api/pharmacySaleReportController/totalPSSlipNV */
  getTotalPSSlipNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSSlipNV');
  }

  /** GET /api/pharmacySaleReportController/totalPSSlipRC */
  getTotalPSSlipRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSSlipRC');
  }

  /** GET /api/pharmacySaleReportController/totalPSSlipRV */
  getTotalPSSlipRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPSSlipRV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCardBC */
  getTotalPWSCardBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCardBC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCardBV */
  getTotalPWSCardBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCardBV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCardCC */
  getTotalPWSCardCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCardCC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCardNC */
  getTotalPWSCardNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCardNC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCardNV */
  getTotalPWSCardNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCardNV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCardRC */
  getTotalPWSCardRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCardRC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCardRV */
  getTotalPWSCardRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCardRV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCashBC */
  getTotalPWSCashBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCashBC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCashBV */
  getTotalPWSCashBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCashBV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCashCC */
  getTotalPWSCashCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCashCC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCashNC */
  getTotalPWSCashNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCashNC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCashNV */
  getTotalPWSCashNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCashNV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCashRC */
  getTotalPWSCashRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCashRC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCashRV */
  getTotalPWSCashRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCashRV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSChequeBC */
  getTotalPWSChequeBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSChequeBC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSChequeBV */
  getTotalPWSChequeBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSChequeBV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSChequeCC */
  getTotalPWSChequeCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSChequeCC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSChequeNC */
  getTotalPWSChequeNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSChequeNC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSChequeNV */
  getTotalPWSChequeNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSChequeNV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSChequeRC */
  getTotalPWSChequeRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSChequeRC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSChequeRV */
  getTotalPWSChequeRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSChequeRV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCreditBC */
  getTotalPWSCreditBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCreditBC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCreditBV */
  getTotalPWSCreditBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCreditBV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCreditCC */
  getTotalPWSCreditCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCreditCC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCreditNC */
  getTotalPWSCreditNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCreditNC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCreditNV */
  getTotalPWSCreditNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCreditNV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCreditRC */
  getTotalPWSCreditRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCreditRC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSCreditRV */
  getTotalPWSCreditRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSCreditRV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSSlipBC */
  getTotalPWSSlipBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSSlipBC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSSlipBV */
  getTotalPWSSlipBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSSlipBV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSSlipCC */
  getTotalPWSSlipCC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSSlipCC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSSlipNC */
  getTotalPWSSlipNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSSlipNC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSSlipNV */
  getTotalPWSSlipNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSSlipNV');
  }

  /** GET /api/pharmacySaleReportController/totalPWSSlipRC */
  getTotalPWSSlipRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSSlipRC');
  }

  /** GET /api/pharmacySaleReportController/totalPWSSlipRV */
  getTotalPWSSlipRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPWSSlipRV');
  }

  /** GET /api/pharmacySaleReportController/totalPurchaseValue */
  getTotalPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalPurchaseValue');
  }

  /** GET /api/pharmacySaleReportController/totalQty */
  getTotalQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalQty');
  }

  /** GET /api/pharmacySaleReportController/totalTatalValue */
  getTotalTatalValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalTatalValue');
  }

  /** GET /api/pharmacySaleReportController/totalTransferReceive */
  getTotalTransferReceive(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalTransferReceive');
  }

  /** GET /api/pharmacySaleReportController/totalUnitIssueBC */
  getTotalUnitIssueBC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalUnitIssueBC');
  }

  /** GET /api/pharmacySaleReportController/totalUnitIssueBV */
  getTotalUnitIssueBV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalUnitIssueBV');
  }

  /** GET /api/pharmacySaleReportController/totalUnitIssueNC */
  getTotalUnitIssueNC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalUnitIssueNC');
  }

  /** GET /api/pharmacySaleReportController/totalUnitIssueNV */
  getTotalUnitIssueNV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalUnitIssueNV');
  }

  /** GET /api/pharmacySaleReportController/totalUnitIssueRC */
  getTotalUnitIssueRC(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalUnitIssueRC');
  }

  /** GET /api/pharmacySaleReportController/totalUnitIssueRV */
  getTotalUnitIssueRV(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalUnitIssueRV');
  }

  /** GET /api/pharmacySaleReportController/totalWholesale */
  getTotalWholesale(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleReportController/totalWholesale');
  }

  /** GET /api/pharmacySaleReportController/unitIssues */
  getUnitIssues(): Observable<PharmacySaleReportControllerUnitIssuesView[]> {
    return this.http.get<PharmacySaleReportControllerUnitIssuesView[]>('/api/pharmacySaleReportController/unitIssues');
  }

  /** GET /api/pharmacySaleReportController/wholeSaleValuesCard */
  getWholeSaleValuesCard(): Observable<PharmacySaleReportControllerWholeSaleValuesCardView[]> {
    return this.http.get<PharmacySaleReportControllerWholeSaleValuesCardView[]>('/api/pharmacySaleReportController/wholeSaleValuesCard');
  }

  /** GET /api/pharmacySaleReportController/wholeSaleValuesCash */
  getWholeSaleValuesCash(): Observable<PharmacySaleReportControllerWholeSaleValuesCashView[]> {
    return this.http.get<PharmacySaleReportControllerWholeSaleValuesCashView[]>('/api/pharmacySaleReportController/wholeSaleValuesCash');
  }

  /** GET /api/pharmacySaleReportController/wholeSaleValuesCheque */
  getWholeSaleValuesCheque(): Observable<PharmacySaleReportControllerWholeSaleValuesChequeView[]> {
    return this.http.get<PharmacySaleReportControllerWholeSaleValuesChequeView[]>('/api/pharmacySaleReportController/wholeSaleValuesCheque');
  }

  /** GET /api/pharmacySaleReportController/wholeSaleValuesCredit */
  getWholeSaleValuesCredit(): Observable<PharmacySaleReportControllerWholeSaleValuesCreditView[]> {
    return this.http.get<PharmacySaleReportControllerWholeSaleValuesCreditView[]>('/api/pharmacySaleReportController/wholeSaleValuesCredit');
  }

  /** GET /api/pharmacySaleReportController/wholeSaleValuesSlip */
  getWholeSaleValuesSlip(): Observable<PharmacySaleReportControllerWholeSaleValuesSlipView[]> {
    return this.http.get<PharmacySaleReportControllerWholeSaleValuesSlipView[]>('/api/pharmacySaleReportController/wholeSaleValuesSlip');
  }
}
