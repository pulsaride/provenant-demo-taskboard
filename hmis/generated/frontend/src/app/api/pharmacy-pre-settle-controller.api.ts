// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyPreSettleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyPreSettleControllerBackToSearchWithoutSettlingRequest, PharmacyPreSettleControllerSettlePaymentAndNavigateToPrintRequest, PharmacyPreSettleControllerUpdateTotalsRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyPreSettleControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/pharmacyPreSettleController/backToSearchWithoutSettling */
  backToSearchWithoutSettling(body: PharmacyPreSettleControllerBackToSearchWithoutSettlingRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyPreSettleController/backToSearchWithoutSettling', body);
  }

  /** GET /api/pharmacyPreSettleController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacyPreSettleController/cashPaid');
  }

  /** POST /api/pharmacyPreSettleController/settlePaymentAndNavigateToPrint */
  settlePaymentAndNavigateToPrint(body: PharmacyPreSettleControllerSettlePaymentAndNavigateToPrintRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyPreSettleController/settlePaymentAndNavigateToPrint', body);
  }

  /** POST /api/pharmacyPreSettleController/updateTotals */
  updateTotals(body: PharmacyPreSettleControllerUpdateTotalsRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyPreSettleController/updateTotals', body);
  }
}
