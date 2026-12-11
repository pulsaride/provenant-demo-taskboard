// Typed client of the REST endpoints that replace the JSF backing bean `medicationAdministrationStockSettlementController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MedicationAdministrationStockSettlementControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/medicationAdministrationStockSettlementController/loadPendingRecords */
  loadPendingRecords(): Observable<void> {
    return this.http.post<void>('/api/medicationAdministrationStockSettlementController/loadPendingRecords', null);
  }

  /** POST /api/medicationAdministrationStockSettlementController/navigateToSettle */
  navigateToSettle(): Observable<void> {
    return this.http.post<void>('/api/medicationAdministrationStockSettlementController/navigateToSettle', null);
  }

  /** POST /api/medicationAdministrationStockSettlementController/settle */
  settle(): Observable<void> {
    return this.http.post<void>('/api/medicationAdministrationStockSettlementController/settle', null);
  }
}
