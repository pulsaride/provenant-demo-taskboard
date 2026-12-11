// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyOrderingAnalyticsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DepartmentType, PharmacyOrderingAnalyticsControllerDepartmentView, PharmacyOrderingAnalyticsControllerRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyOrderingAnalyticsControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyOrderingAnalyticsController/availableDepartmentTypes */
  getAvailableDepartmentTypes(): Observable<DepartmentType[]> {
    return this.http.get<DepartmentType[]>('/api/pharmacyOrderingAnalyticsController/availableDepartmentTypes');
  }

  /** GET /api/pharmacyOrderingAnalyticsController/consumptionWindowMonths */
  getConsumptionWindowMonths(): Observable<number> {
    return this.http.get<number>('/api/pharmacyOrderingAnalyticsController/consumptionWindowMonths');
  }

  /** GET /api/pharmacyOrderingAnalyticsController/department */
  getDepartment(): Observable<PharmacyOrderingAnalyticsControllerDepartmentView> {
    return this.http.get<PharmacyOrderingAnalyticsControllerDepartmentView>('/api/pharmacyOrderingAnalyticsController/department');
  }

  /** GET /api/pharmacyOrderingAnalyticsController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyOrderingAnalyticsController/fromDate');
  }

  /** POST /api/pharmacyOrderingAnalyticsController/navigateToOrderingRequirementReport */
  navigateToOrderingRequirementReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyOrderingAnalyticsController/navigateToOrderingRequirementReport', null);
  }

  /** GET /api/pharmacyOrderingAnalyticsController/rows */
  getRows(): Observable<PharmacyOrderingAnalyticsControllerRowsView[]> {
    return this.http.get<PharmacyOrderingAnalyticsControllerRowsView[]>('/api/pharmacyOrderingAnalyticsController/rows');
  }

  /** GET /api/pharmacyOrderingAnalyticsController/selectedDepartmentTypes */
  getSelectedDepartmentTypes(): Observable<DepartmentType[]> {
    return this.http.get<DepartmentType[]>('/api/pharmacyOrderingAnalyticsController/selectedDepartmentTypes');
  }

  /** GET /api/pharmacyOrderingAnalyticsController/targetCoverMonths */
  getTargetCoverMonths(): Observable<number> {
    return this.http.get<number>('/api/pharmacyOrderingAnalyticsController/targetCoverMonths');
  }

  /** GET /api/pharmacyOrderingAnalyticsController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyOrderingAnalyticsController/toDate');
  }

  /** GET /api/pharmacyOrderingAnalyticsController/unclassifiedMovementCount */
  getUnclassifiedMovementCount(): Observable<number> {
    return this.http.get<number>('/api/pharmacyOrderingAnalyticsController/unclassifiedMovementCount');
  }

  /** GET /api/pharmacyOrderingAnalyticsController/urgentThresholdMonths */
  getUrgentThresholdMonths(): Observable<number> {
    return this.http.get<number>('/api/pharmacyOrderingAnalyticsController/urgentThresholdMonths');
  }
}
