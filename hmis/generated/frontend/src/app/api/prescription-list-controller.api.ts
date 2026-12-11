// Typed client of the REST endpoints that replace the JSF backing bean `prescriptionListController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PrescriptionListControllerRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PrescriptionListControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/prescriptionListController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/prescriptionListController/fromDate');
  }

  /** POST /api/prescriptionListController/navigateToPrescriptionList */
  navigateToPrescriptionList(): Observable<void> {
    return this.http.post<void>('/api/prescriptionListController/navigateToPrescriptionList', null);
  }

  /** GET /api/prescriptionListController/onlyWithoutDoctor */
  getOnlyWithoutDoctor(): Observable<boolean> {
    return this.http.get<boolean>('/api/prescriptionListController/onlyWithoutDoctor');
  }

  /** GET /api/prescriptionListController/rows */
  getRows(): Observable<PrescriptionListControllerRowsView[]> {
    return this.http.get<PrescriptionListControllerRowsView[]>('/api/prescriptionListController/rows');
  }

  /** GET /api/prescriptionListController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/prescriptionListController/toDate');
  }
}
