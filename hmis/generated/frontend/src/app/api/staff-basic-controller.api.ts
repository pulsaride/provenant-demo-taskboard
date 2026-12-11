// Typed client of the REST endpoints that replace the JSF backing bean `staffBasicController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffBasicControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffBasicController/date */
  getDate(): Observable<string> {
    return this.http.get<string>('/api/staffBasicController/date');
  }

  /** GET /api/staffBasicController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffBasicController/fromDate');
  }

  /** POST /api/staffBasicController/makeItemNul */
  makeItemNul(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/makeItemNul', null);
  }

  /** POST /api/staffBasicController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/makeNull', null);
  }

  /** POST /api/staffBasicController/navigateToHrChangeStaff */
  navigateToHrChangeStaff(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrChangeStaff', null);
  }

  /** POST /api/staffBasicController/navigateToHrHrmVariables */
  navigateToHrHrmVariables(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrHrmVariables', null);
  }

  /** POST /api/staffBasicController/navigateToHrPaysheetComponent */
  navigateToHrPaysheetComponent(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrPaysheetComponent', null);
  }

  /** POST /api/staffBasicController/navigateToHrPaysheetComponentSystem */
  navigateToHrPaysheetComponentSystem(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrPaysheetComponentSystem', null);
  }

  /** POST /api/staffBasicController/navigateToHrPhDate */
  navigateToHrPhDate(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrPhDate', null);
  }

  /** POST /api/staffBasicController/navigateToHrRoster */
  navigateToHrRoster(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrRoster', null);
  }

  /** POST /api/staffBasicController/navigateToHrSalaryCycle */
  navigateToHrSalaryCycle(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrSalaryCycle', null);
  }

  /** POST /api/staffBasicController/navigateToHrShift */
  navigateToHrShift(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrShift', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffAdmin */
  navigateToHrStaffAdmin(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffAdmin', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffBasicIndividual */
  navigateToHrStaffBasicIndividual(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffBasicIndividual', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffCategory */
  navigateToHrStaffCategory(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffCategory', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffDesignation */
  navigateToHrStaffDesignation(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffDesignation', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffGrade */
  navigateToHrStaffGrade(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffGrade', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffLeaveEntitle */
  navigateToHrStaffLeaveEntitle(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffLeaveEntitle', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffLoanInstallment */
  navigateToHrStaffLoanInstallment(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffLoanInstallment', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffPaysheetComponentAll */
  navigateToHrStaffPaysheetComponentAll(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffPaysheetComponentAll', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffPaysheetComponentAllPerformanceAllovance */
  navigateToHrStaffPaysheetComponentAllPerformanceAllovance(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffPaysheetComponentAllPerformanceAllovance', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage */
  navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffPaysheetComponentAllPerformanceAllovancePercentage', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffPaysheetComponentIndividual */
  navigateToHrStaffPaysheetComponentIndividual(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffPaysheetComponentIndividual', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffRoster */
  navigateToHrStaffRoster(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffRoster', null);
  }

  /** POST /api/staffBasicController/navigateToHrStaffTransfer */
  navigateToHrStaffTransfer(): Observable<void> {
    return this.http.post<void>('/api/staffBasicController/navigateToHrStaffTransfer', null);
  }

  /** GET /api/staffBasicController/totalStaffPaySheetComponentValue */
  getTotalStaffPaySheetComponentValue(): Observable<number> {
    return this.http.get<number>('/api/staffBasicController/totalStaffPaySheetComponentValue');
  }
}
