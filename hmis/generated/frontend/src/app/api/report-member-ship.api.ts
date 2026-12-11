// Typed client of the REST endpoints that replace the JSF backing bean `reportMemberShip`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportMemberShipApi {
  private readonly http = inject(HttpClient);

  /** POST /api/reportMemberShip/createCreditInstitutionInwardPriceAdjustments */
  createCreditInstitutionInwardPriceAdjustments(): Observable<void> {
    return this.http.post<void>('/api/reportMemberShip/createCreditInstitutionInwardPriceAdjustments', null);
  }

  /** POST /api/reportMemberShip/createMemberShipCreditInstitution */
  createMemberShipCreditInstitution(): Observable<void> {
    return this.http.post<void>('/api/reportMemberShip/createMemberShipCreditInstitution', null);
  }

  /** POST /api/reportMemberShip/createMemberShipInwardPriceAdjustments */
  createMemberShipInwardPriceAdjustments(): Observable<void> {
    return this.http.post<void>('/api/reportMemberShip/createMemberShipInwardPriceAdjustments', null);
  }

  /** POST /api/reportMemberShip/createOpdPriceAdjustments */
  createOpdPriceAdjustments(): Observable<void> {
    return this.http.post<void>('/api/reportMemberShip/createOpdPriceAdjustments', null);
  }

  /** POST /api/reportMemberShip/createPaymentMethodInwardPriceAdjustments */
  createPaymentMethodInwardPriceAdjustments(): Observable<void> {
    return this.http.post<void>('/api/reportMemberShip/createPaymentMethodInwardPriceAdjustments', null);
  }
}
