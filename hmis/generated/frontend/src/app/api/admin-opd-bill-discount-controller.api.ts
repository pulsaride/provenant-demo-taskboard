// Typed client of the REST endpoints that replace the JSF backing bean `adminOpdBillDiscountController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdminOpdBillDiscountControllerApplyDiscountSchemeRequest, AdminOpdBillDiscountControllerCalculatePreviewRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdminOpdBillDiscountControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/adminOpdBillDiscountController/adminComment */
  getAdminComment(): Observable<string> {
    return this.http.get<string>('/api/adminOpdBillDiscountController/adminComment');
  }

  /** POST /api/adminOpdBillDiscountController/applyDiscountScheme */
  applyDiscountScheme(body: AdminOpdBillDiscountControllerApplyDiscountSchemeRequest): Observable<void> {
    return this.http.post<void>('/api/adminOpdBillDiscountController/applyDiscountScheme', body);
  }

  /** POST /api/adminOpdBillDiscountController/calculatePreview */
  calculatePreview(body: AdminOpdBillDiscountControllerCalculatePreviewRequest): Observable<void> {
    return this.http.post<void>('/api/adminOpdBillDiscountController/calculatePreview', body);
  }

  /** POST /api/adminOpdBillDiscountController/navigateToApplyDiscount */
  navigateToApplyDiscount(): Observable<void> {
    return this.http.post<void>('/api/adminOpdBillDiscountController/navigateToApplyDiscount', null);
  }
}
