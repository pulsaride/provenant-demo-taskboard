// Typed client of the REST endpoints that replace the JSF backing bean `bhtSummeryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BhtSummeryControllerCurrentView, BhtSummeryControllerUnifiedGanttBarsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BhtSummeryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bhtSummeryController/adjustedTotal */
  getAdjustedTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/adjustedTotal');
  }

  /** GET /api/bhtSummeryController/billLevelDiscount */
  getBillLevelDiscount(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/billLevelDiscount');
  }

  /** GET /api/bhtSummeryController/chargeTypeDiscountTotal */
  getChargeTypeDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/chargeTypeDiscountTotal');
  }

  /** GET /api/bhtSummeryController/current */
  getCurrent(): Observable<BhtSummeryControllerCurrentView> {
    return this.http.get<BhtSummeryControllerCurrentView>('/api/bhtSummeryController/current');
  }

  /** GET /api/bhtSummeryController/custom2ShowAddress */
  getCustom2ShowAddress(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/custom2ShowAddress');
  }

  /** GET /api/bhtSummeryController/custom2ShowCorporateSponsor */
  getCustom2ShowCorporateSponsor(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/custom2ShowCorporateSponsor');
  }

  /** GET /api/bhtSummeryController/custom2ShowGuardian */
  getCustom2ShowGuardian(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/custom2ShowGuardian');
  }

  /** GET /api/bhtSummeryController/custom2ShowNic */
  getCustom2ShowNic(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/custom2ShowNic');
  }

  /** GET /api/bhtSummeryController/custom2ShowPhone */
  getCustom2ShowPhone(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/custom2ShowPhone');
  }

  /** GET /api/bhtSummeryController/date */
  getDate(): Observable<string> {
    return this.http.get<string>('/api/bhtSummeryController/date');
  }

  /** GET /api/bhtSummeryController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/discount');
  }

  /** GET /api/bhtSummeryController/discountComment */
  getDiscountComment(): Observable<string> {
    return this.http.get<string>('/api/bhtSummeryController/discountComment');
  }

  /** GET /api/bhtSummeryController/due */
  getDue(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/due');
  }

  /** GET /api/bhtSummeryController/duration */
  getDuration(): Observable<string> {
    return this.http.get<string>('/api/bhtSummeryController/duration');
  }

  /** GET /api/bhtSummeryController/grantTotal */
  getGrantTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/grantTotal');
  }

  /** GET /api/bhtSummeryController/grossTotal */
  getGrossTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/grossTotal');
  }

  /** GET /api/bhtSummeryController/itemDiscountTotal */
  getItemDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/itemDiscountTotal');
  }

  /** GET /api/bhtSummeryController/marginTotal */
  getMarginTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/marginTotal');
  }

  /** POST /api/bhtSummeryController/navigateToInpatientProfile */
  navigateToInpatientProfile(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryController/navigateToInpatientProfile', null);
  }

  /** POST /api/bhtSummeryController/navigateToIntrimBill */
  navigateToIntrimBill(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryController/navigateToIntrimBill', null);
  }

  /** POST /api/bhtSummeryController/navigateToIntrimBillEstimate */
  navigateToIntrimBillEstimate(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryController/navigateToIntrimBillEstimate', null);
  }

  /** POST /api/bhtSummeryController/navigateToIntrimBillFromPatientProfile */
  navigateToIntrimBillFromPatientProfile(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryController/navigateToIntrimBillFromPatientProfile', null);
  }

  /** POST /api/bhtSummeryController/navigateToIntrimBillRefresh */
  navigateToIntrimBillRefresh(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryController/navigateToIntrimBillRefresh', null);
  }

  /** POST /api/bhtSummeryController/navigateToIntrimBillRefreshFromDeposit */
  navigateToIntrimBillRefreshFromDeposit(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryController/navigateToIntrimBillRefreshFromDeposit', null);
  }

  /** POST /api/bhtSummeryController/navigateToIntrimBillRefreshFromPostFinalPayment */
  navigateToIntrimBillRefreshFromPostFinalPayment(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryController/navigateToIntrimBillRefreshFromPostFinalPayment', null);
  }

  /** POST /api/bhtSummeryController/navigateToIntrimBillRefreshFromRefund */
  navigateToIntrimBillRefreshFromRefund(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryController/navigateToIntrimBillRefreshFromRefund', null);
  }

  /** GET /api/bhtSummeryController/paid */
  getPaid(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/paid');
  }

  /** GET /api/bhtSummeryController/paidByCompany */
  getPaidByCompany(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/paidByCompany');
  }

  /** GET /api/bhtSummeryController/paidByPatient */
  getPaidByPatient(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/paidByPatient');
  }

  /** GET /api/bhtSummeryController/showBundledCustom1Format */
  getShowBundledCustom1Format(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/showBundledCustom1Format');
  }

  /** GET /api/bhtSummeryController/showCustomBill2Format */
  getShowCustomBill2Format(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/showCustomBill2Format');
  }

  /** GET /api/bhtSummeryController/showCustomBill3Format */
  getShowCustomBill3Format(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/showCustomBill3Format');
  }

  /** GET /api/bhtSummeryController/showCustomBill4Format */
  getShowCustomBill4Format(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/showCustomBill4Format');
  }

  /** GET /api/bhtSummeryController/showOrginalBill */
  getShowOrginalBill(): Observable<boolean> {
    return this.http.get<boolean>('/api/bhtSummeryController/showOrginalBill');
  }

  /** GET /api/bhtSummeryController/unifiedGanttBars */
  getUnifiedGanttBars(): Observable<BhtSummeryControllerUnifiedGanttBarsView[]> {
    return this.http.get<BhtSummeryControllerUnifiedGanttBarsView[]>('/api/bhtSummeryController/unifiedGanttBars');
  }

  /** GET /api/bhtSummeryController/vatTotal */
  getVatTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryController/vatTotal');
  }
}
