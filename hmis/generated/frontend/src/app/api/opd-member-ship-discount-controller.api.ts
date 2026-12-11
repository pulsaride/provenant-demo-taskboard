// Typed client of the REST endpoints that replace the JSF backing bean `opdMemberShipDiscountController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdMemberShipDiscountControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/opdMemberShipDiscountController/margin */
  getMargin(): Observable<number> {
    return this.http.get<number>('/api/opdMemberShipDiscountController/margin');
  }

  /** GET /api/opdMemberShipDiscountController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/opdMemberShipDiscountController/paymentMethod');
  }

  /** POST /api/opdMemberShipDiscountController/recreateModel */
  recreateModel(): Observable<void> {
    return this.http.post<void>('/api/opdMemberShipDiscountController/recreateModel', null);
  }

  /** POST /api/opdMemberShipDiscountController/toManageDiscountMatrixForChannellingByDepartment */
  toManageDiscountMatrixForChannellingByDepartment(): Observable<void> {
    return this.http.post<void>('/api/opdMemberShipDiscountController/toManageDiscountMatrixForChannellingByDepartment', null);
  }

  /** POST /api/opdMemberShipDiscountController/toManageDiscountMatrixForOpdByDepartment */
  toManageDiscountMatrixForOpdByDepartment(): Observable<void> {
    return this.http.post<void>('/api/opdMemberShipDiscountController/toManageDiscountMatrixForOpdByDepartment', null);
  }

  /** POST /api/opdMemberShipDiscountController/toManageDiscountMatrixForPharmacyByDepartmentAndCategory */
  toManageDiscountMatrixForPharmacyByDepartmentAndCategory(): Observable<void> {
    return this.http.post<void>('/api/opdMemberShipDiscountController/toManageDiscountMatrixForPharmacyByDepartmentAndCategory', null);
  }
}
