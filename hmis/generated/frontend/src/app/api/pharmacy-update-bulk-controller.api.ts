// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyUpdateBulkController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyUpdateBulkControllerAmpsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyUpdateBulkControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyUpdateBulkController/amps */
  getAmps(): Observable<PharmacyUpdateBulkControllerAmpsView[]> {
    return this.http.get<PharmacyUpdateBulkControllerAmpsView[]>('/api/pharmacyUpdateBulkController/amps');
  }

  /** POST /api/pharmacyUpdateBulkController/calerAll */
  calerAll(): Observable<void> {
    return this.http.post<void>('/api/pharmacyUpdateBulkController/calerAll', null);
  }

  /** POST /api/pharmacyUpdateBulkController/fillPharmacyDiscountDisAllowedItems */
  fillPharmacyDiscountDisAllowedItems(): Observable<void> {
    return this.http.post<void>('/api/pharmacyUpdateBulkController/fillPharmacyDiscountDisAllowedItems', null);
  }

  /** POST /api/pharmacyUpdateBulkController/updatePharmacyItemDiscountAllowed */
  updatePharmacyItemDiscountAllowed(): Observable<void> {
    return this.http.post<void>('/api/pharmacyUpdateBulkController/updatePharmacyItemDiscountAllowed', null);
  }
}
