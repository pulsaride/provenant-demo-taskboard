// Typed client of the REST endpoints that replace the JSF backing bean `wardPharmacyReturnToPharmacyController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WardPharmacyReturnToPharmacyControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/wardPharmacyReturnToPharmacyController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/wardPharmacyReturnToPharmacyController/comment');
  }

  /** POST /api/wardPharmacyReturnToPharmacyController/navigateToReturnAllPatients */
  navigateToReturnAllPatients(): Observable<void> {
    return this.http.post<void>('/api/wardPharmacyReturnToPharmacyController/navigateToReturnAllPatients', null);
  }

  /** GET /api/wardPharmacyReturnToPharmacyController/pharmacies */
  getPharmacies(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/wardPharmacyReturnToPharmacyController/pharmacies');
  }

  /** GET /api/wardPharmacyReturnToPharmacyController/selectedReceiveBill */
  getSelectedReceiveBill(): Observable<WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView> {
    return this.http.get<WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView>('/api/wardPharmacyReturnToPharmacyController/selectedReceiveBill');
  }
}
