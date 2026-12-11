// Typed client of the REST endpoints that replace the JSF backing bean `inwardChargeTypeBreakdownController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, InwardChargeType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardChargeTypeBreakdownControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardChargeTypeBreakdownController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/inwardChargeTypeBreakdownController/admissionStatus');
  }

  /** GET /api/inwardChargeTypeBreakdownController/allChargeTypes */
  getAllChargeTypes(): Observable<InwardChargeType[]> {
    return this.http.get<InwardChargeType[]>('/api/inwardChargeTypeBreakdownController/allChargeTypes');
  }

  /** GET /api/inwardChargeTypeBreakdownController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/inwardChargeTypeBreakdownController/dateBasis');
  }

  /** GET /api/inwardChargeTypeBreakdownController/errorMessage */
  getErrorMessage(): Observable<string> {
    return this.http.get<string>('/api/inwardChargeTypeBreakdownController/errorMessage');
  }

  /** GET /api/inwardChargeTypeBreakdownController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardChargeTypeBreakdownController/fromDate');
  }

  /** GET /api/inwardChargeTypeBreakdownController/grandTotal */
  getGrandTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardChargeTypeBreakdownController/grandTotal');
  }

  /** POST /api/inwardChargeTypeBreakdownController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/inwardChargeTypeBreakdownController/makeNull', null);
  }

  /** GET /api/inwardChargeTypeBreakdownController/selectedChargeType */
  getSelectedChargeType(): Observable<InwardChargeType> {
    return this.http.get<InwardChargeType>('/api/inwardChargeTypeBreakdownController/selectedChargeType');
  }

  /** GET /api/inwardChargeTypeBreakdownController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardChargeTypeBreakdownController/toDate');
  }
}
