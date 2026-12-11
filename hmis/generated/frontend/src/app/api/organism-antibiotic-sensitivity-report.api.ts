// Typed client of the REST endpoints that replace the JSF backing bean `organismAntibioticSensitivityReport`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrganismAntibioticSensitivityReportPatientView, OrganismAntibioticSensitivityReportReportDataView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OrganismAntibioticSensitivityReportApi {
  private readonly http = inject(HttpClient);

  /** GET /api/organismAntibioticSensitivityReport/currentDate */
  getCurrentDate(): Observable<string> {
    return this.http.get<string>('/api/organismAntibioticSensitivityReport/currentDate');
  }

  /** GET /api/organismAntibioticSensitivityReport/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/organismAntibioticSensitivityReport/fromDate');
  }

  /** GET /api/organismAntibioticSensitivityReport/patient */
  getPatient(): Observable<OrganismAntibioticSensitivityReportPatientView> {
    return this.http.get<OrganismAntibioticSensitivityReportPatientView>('/api/organismAntibioticSensitivityReport/patient');
  }

  /** GET /api/organismAntibioticSensitivityReport/reportData */
  getReportData(): Observable<OrganismAntibioticSensitivityReportReportDataView[]> {
    return this.http.get<OrganismAntibioticSensitivityReportReportDataView[]>('/api/organismAntibioticSensitivityReport/reportData');
  }

  /** GET /api/organismAntibioticSensitivityReport/sensitivity */
  getSensitivity(): Observable<string> {
    return this.http.get<string>('/api/organismAntibioticSensitivityReport/sensitivity');
  }

  /** GET /api/organismAntibioticSensitivityReport/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/organismAntibioticSensitivityReport/toDate');
  }

  /** GET /api/organismAntibioticSensitivityReport/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/organismAntibioticSensitivityReport/visitType');
  }
}
