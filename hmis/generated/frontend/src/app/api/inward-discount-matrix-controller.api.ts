// Typed client of the REST endpoints that replace the JSF backing bean `inwardDiscountMatrixController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ItemScope, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardDiscountMatrixControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardDiscountMatrixController/allSetupScopes */
  getAllSetupScopes(): Observable<ItemScope[]> {
    return this.http.get<ItemScope[]>('/api/inwardDiscountMatrixController/allSetupScopes');
  }

  /** GET /api/inwardDiscountMatrixController/discountPercent */
  getDiscountPercent(): Observable<number> {
    return this.http.get<number>('/api/inwardDiscountMatrixController/discountPercent');
  }

  /** GET /api/inwardDiscountMatrixController/legacyCategoryCount */
  getLegacyCategoryCount(): Observable<number> {
    return this.http.get<number>('/api/inwardDiscountMatrixController/legacyCategoryCount');
  }

  /** POST /api/inwardDiscountMatrixController/navigateToDiscountMatrixPharmacy */
  navigateToDiscountMatrixPharmacy(): Observable<void> {
    return this.http.post<void>('/api/inwardDiscountMatrixController/navigateToDiscountMatrixPharmacy', null);
  }

  /** POST /api/inwardDiscountMatrixController/navigateToDiscountMatrixRoomCharges */
  navigateToDiscountMatrixRoomCharges(): Observable<void> {
    return this.http.post<void>('/api/inwardDiscountMatrixController/navigateToDiscountMatrixRoomCharges', null);
  }

  /** POST /api/inwardDiscountMatrixController/navigateToDiscountMatrixServiceInvestigation */
  navigateToDiscountMatrixServiceInvestigation(): Observable<void> {
    return this.http.post<void>('/api/inwardDiscountMatrixController/navigateToDiscountMatrixServiceInvestigation', null);
  }

  /** GET /api/inwardDiscountMatrixController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardDiscountMatrixController/paymentMethod');
  }

  /** GET /api/inwardDiscountMatrixController/roomChargeTypeNames */
  getRoomChargeTypeNames(): Observable<string[]> {
    return this.http.get<string[]>('/api/inwardDiscountMatrixController/roomChargeTypeNames');
  }

  /** GET /api/inwardDiscountMatrixController/setupScopeNames */
  getSetupScopeNames(): Observable<string[]> {
    return this.http.get<string[]>('/api/inwardDiscountMatrixController/setupScopeNames');
  }
}
