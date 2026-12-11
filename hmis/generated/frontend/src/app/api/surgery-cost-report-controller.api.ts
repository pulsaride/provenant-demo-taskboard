// Typed client of the REST endpoints that replace the JSF backing bean `surgeryCostReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TheatreOccupancyStatus } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SurgeryCostReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/surgeryCostReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/surgeryCostReportController/fromDate');
  }

  /** GET /api/surgeryCostReportController/selectedSurgeryStatus */
  getSelectedSurgeryStatus(): Observable<TheatreOccupancyStatus> {
    return this.http.get<TheatreOccupancyStatus>('/api/surgeryCostReportController/selectedSurgeryStatus');
  }

  /** GET /api/surgeryCostReportController/surgeryCostBarChartModel */
  getSurgeryCostBarChartModel(): Observable<string> {
    return this.http.get<string>('/api/surgeryCostReportController/surgeryCostBarChartModel');
  }

  /** GET /api/surgeryCostReportController/surgeryCostEstimationReportType */
  getSurgeryCostEstimationReportType(): Observable<string> {
    return this.http.get<string>('/api/surgeryCostReportController/surgeryCostEstimationReportType');
  }

  /** GET /api/surgeryCostReportController/theatreOccupancyStatusValues */
  getTheatreOccupancyStatusValues(): Observable<TheatreOccupancyStatus[]> {
    return this.http.get<TheatreOccupancyStatus[]>('/api/surgeryCostReportController/theatreOccupancyStatusValues');
  }

  /** GET /api/surgeryCostReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/surgeryCostReportController/toDate');
  }
}
