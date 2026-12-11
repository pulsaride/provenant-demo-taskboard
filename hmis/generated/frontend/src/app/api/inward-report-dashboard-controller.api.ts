// Typed client of the REST endpoints that replace the JSF backing bean `inwardReportDashboardController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardReportDashboardControllerBedOccupancySummaryView, InwardReportDashboardControllerOpdRevenueDashboardDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardReportDashboardControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardReportDashboardController/bedOccupancySummary */
  getBedOccupancySummary(): Observable<InwardReportDashboardControllerBedOccupancySummaryView[]> {
    return this.http.get<InwardReportDashboardControllerBedOccupancySummaryView[]>('/api/inwardReportDashboardController/bedOccupancySummary');
  }

  /** GET /api/inwardReportDashboardController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportDashboardController/fromDate');
  }

  /** POST /api/inwardReportDashboardController/navigateToBedOccupencyDashboard */
  navigateToBedOccupencyDashboard(): Observable<void> {
    return this.http.post<void>('/api/inwardReportDashboardController/navigateToBedOccupencyDashboard', null);
  }

  /** POST /api/inwardReportDashboardController/navigateToDiscountDashboard */
  navigateToDiscountDashboard(): Observable<void> {
    return this.http.post<void>('/api/inwardReportDashboardController/navigateToDiscountDashboard', null);
  }

  /** POST /api/inwardReportDashboardController/navigateToHRDashboard */
  navigateToHRDashboard(): Observable<void> {
    return this.http.post<void>('/api/inwardReportDashboardController/navigateToHRDashboard', null);
  }

  /** POST /api/inwardReportDashboardController/navigateToopdRevenueDashboard */
  navigateToopdRevenueDashboard(): Observable<void> {
    return this.http.post<void>('/api/inwardReportDashboardController/navigateToopdRevenueDashboard', null);
  }

  /** GET /api/inwardReportDashboardController/opdRevenueDashboardDtos */
  getOpdRevenueDashboardDtos(): Observable<InwardReportDashboardControllerOpdRevenueDashboardDtosView[]> {
    return this.http.get<InwardReportDashboardControllerOpdRevenueDashboardDtosView[]>('/api/inwardReportDashboardController/opdRevenueDashboardDtos');
  }

  /** GET /api/inwardReportDashboardController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportDashboardController/toDate');
  }

  /** GET /api/inwardReportDashboardController/totalRevenue */
  getTotalRevenue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportDashboardController/totalRevenue');
  }
}
