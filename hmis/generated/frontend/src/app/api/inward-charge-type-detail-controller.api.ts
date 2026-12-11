// Typed client of the REST endpoints that replace the JSF backing bean `inwardChargeTypeDetailController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, InwardChargeType, InwardChargeTypeDetailControllerReportRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardChargeTypeDetailControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardChargeTypeDetailController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/inwardChargeTypeDetailController/admissionStatus');
  }

  /** GET /api/inwardChargeTypeDetailController/allChargeTypes */
  getAllChargeTypes(): Observable<InwardChargeType[]> {
    return this.http.get<InwardChargeType[]>('/api/inwardChargeTypeDetailController/allChargeTypes');
  }

  /** GET /api/inwardChargeTypeDetailController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/inwardChargeTypeDetailController/dateBasis');
  }

  /** GET /api/inwardChargeTypeDetailController/errorMessage */
  getErrorMessage(): Observable<string> {
    return this.http.get<string>('/api/inwardChargeTypeDetailController/errorMessage');
  }

  /** GET /api/inwardChargeTypeDetailController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardChargeTypeDetailController/fromDate');
  }

  /** POST /api/inwardChargeTypeDetailController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/inwardChargeTypeDetailController/makeNull', null);
  }

  /** GET /api/inwardChargeTypeDetailController/reportRows */
  getReportRows(): Observable<InwardChargeTypeDetailControllerReportRowsView[]> {
    return this.http.get<InwardChargeTypeDetailControllerReportRowsView[]>('/api/inwardChargeTypeDetailController/reportRows');
  }

  /** GET /api/inwardChargeTypeDetailController/selectedChargeType */
  getSelectedChargeType(): Observable<InwardChargeType> {
    return this.http.get<InwardChargeType>('/api/inwardChargeTypeDetailController/selectedChargeType');
  }

  /** GET /api/inwardChargeTypeDetailController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardChargeTypeDetailController/toDate');
  }

  /** GET /api/inwardChargeTypeDetailController/totalDiscount */
  getTotalDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardChargeTypeDetailController/totalDiscount');
  }

  /** GET /api/inwardChargeTypeDetailController/totalGross */
  getTotalGross(): Observable<number> {
    return this.http.get<number>('/api/inwardChargeTypeDetailController/totalGross');
  }

  /** GET /api/inwardChargeTypeDetailController/totalNet */
  getTotalNet(): Observable<number> {
    return this.http.get<number>('/api/inwardChargeTypeDetailController/totalNet');
  }
}
