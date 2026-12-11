// Typed client of the REST endpoints that replace the JSF backing bean `labReportSearchByDepartmentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabReportSearchByDepartmentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/labReportSearchByDepartmentController/disTot */
  getDisTot(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/disTot');
  }

  /** GET /api/labReportSearchByDepartmentController/disTotB */
  getDisTotB(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/disTotB');
  }

  /** GET /api/labReportSearchByDepartmentController/disTotC */
  getDisTotC(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/disTotC');
  }

  /** GET /api/labReportSearchByDepartmentController/disTotR */
  getDisTotR(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/disTotR');
  }

  /** GET /api/labReportSearchByDepartmentController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/labReportSearchByDepartmentController/fromDate');
  }

  /** GET /api/labReportSearchByDepartmentController/hosTotB */
  getHosTotB(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/hosTotB');
  }

  /** GET /api/labReportSearchByDepartmentController/hosTotC */
  getHosTotC(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/hosTotC');
  }

  /** GET /api/labReportSearchByDepartmentController/hosTotR */
  getHosTotR(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/hosTotR');
  }

  /** GET /api/labReportSearchByDepartmentController/labHandover */
  getLabHandover(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/labHandover');
  }

  /** GET /api/labReportSearchByDepartmentController/netTot */
  getNetTot(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/netTot');
  }

  /** GET /api/labReportSearchByDepartmentController/netTotB */
  getNetTotB(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/netTotB');
  }

  /** GET /api/labReportSearchByDepartmentController/netTotC */
  getNetTotC(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/netTotC');
  }

  /** GET /api/labReportSearchByDepartmentController/netTotR */
  getNetTotR(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/netTotR');
  }

  /** GET /api/labReportSearchByDepartmentController/profTot */
  getProfTot(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/profTot');
  }

  /** GET /api/labReportSearchByDepartmentController/profTotB */
  getProfTotB(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/profTotB');
  }

  /** GET /api/labReportSearchByDepartmentController/profTotC */
  getProfTotC(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/profTotC');
  }

  /** GET /api/labReportSearchByDepartmentController/profTotR */
  getProfTotR(): Observable<number> {
    return this.http.get<number>('/api/labReportSearchByDepartmentController/profTotR');
  }

  /** GET /api/labReportSearchByDepartmentController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/labReportSearchByDepartmentController/toDate');
  }
}
