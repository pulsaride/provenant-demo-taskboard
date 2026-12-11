// Typed client of the REST endpoints that replace the JSF backing bean `staffController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StaffControllerFormItemsView, StaffControllerListFormItemsRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/staffController/admin_edit_staff_balance */
  admin_edit_staff_balance(): Observable<void> {
    return this.http.post<void>('/api/staffController/admin_edit_staff_balance', null);
  }

  /** POST /api/staffController/assignEligibleWelfareLimitToSelectedStaff */
  assignEligibleWelfareLimitToSelectedStaff(body: number): Observable<void> {
    return this.http.post<void>('/api/staffController/assignEligibleWelfareLimitToSelectedStaff', body);
  }

  /** POST /api/staffController/createDoctorsOnly */
  createDoctorsOnly(): Observable<void> {
    return this.http.post<void>('/api/staffController/createDoctorsOnly', null);
  }

  /** POST /api/staffController/createStaffList */
  createStaffList(): Observable<void> {
    return this.http.post<void>('/api/staffController/createStaffList', null);
  }

  /** POST /api/staffController/createStaffListWithOutSpecility */
  createStaffListWithOutSpecility(): Observable<void> {
    return this.http.post<void>('/api/staffController/createStaffListWithOutSpecility', null);
  }

  /** POST /api/staffController/createStaffOnly */
  createStaffOnly(): Observable<void> {
    return this.http.post<void>('/api/staffController/createStaffOnly', null);
  }

  /** GET /api/staffController/eligibleWelfareLimit */
  getEligibleWelfareLimit(): Observable<number> {
    return this.http.get<number>('/api/staffController/eligibleWelfareLimit');
  }

  /** GET /api/staffController/employeeStatuses */
  getEmployeeStatuses(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/staffController/employeeStatuses');
  }

  /** GET /api/staffController/formItems */
  getFormItems(): Observable<StaffControllerFormItemsView[]> {
    return this.http.get<StaffControllerFormItemsView[]>('/api/staffController/formItems');
  }

  /** GET /api/staffController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/staffController/institutionDepatrments');
  }

  /** POST /api/staffController/listFormItems */
  listFormItems(body: StaffControllerListFormItemsRequest): Observable<void> {
    return this.http.post<void>('/api/staffController/listFormItems', body);
  }

  /** POST /api/staffController/listenerWithNotice */
  listenerWithNotice(): Observable<void> {
    return this.http.post<void>('/api/staffController/listenerWithNotice', null);
  }

  /** POST /api/staffController/navigateToAddNewStaff */
  navigateToAddNewStaff(): Observable<void> {
    return this.http.post<void>('/api/staffController/navigateToAddNewStaff', null);
  }

  /** POST /api/staffController/navigateToAdminStaffViewSignature */
  navigateToAdminStaffViewSignature(): Observable<void> {
    return this.http.post<void>('/api/staffController/navigateToAdminStaffViewSignature', null);
  }

  /** POST /api/staffController/navigateToListStaff */
  navigateToListStaff(): Observable<void> {
    return this.http.post<void>('/api/staffController/navigateToListStaff', null);
  }

  /** POST /api/staffController/navigateToManageStaff */
  navigateToManageStaff(): Observable<void> {
    return this.http.post<void>('/api/staffController/navigateToManageStaff', null);
  }

  /** POST /api/staffController/navigateToManageStaffIndex */
  navigateToManageStaffIndex(): Observable<void> {
    return this.http.post<void>('/api/staffController/navigateToManageStaffIndex', null);
  }

  /** POST /api/staffController/navigateToManageStaffWithoutDoctors */
  navigateToManageStaffWithoutDoctors(): Observable<void> {
    return this.http.post<void>('/api/staffController/navigateToManageStaffWithoutDoctors', null);
  }

  /** POST /api/staffController/navigateToStaffWelfareEligibilityAdjustmentList */
  navigateToStaffWelfareEligibilityAdjustmentList(): Observable<void> {
    return this.http.post<void>('/api/staffController/navigateToStaffWelfareEligibilityAdjustmentList', null);
  }

  /** GET /api/staffController/payingMethod */
  getPayingMethod(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/staffController/payingMethod');
  }

  /** GET /api/staffController/removeResign */
  getRemoveResign(): Observable<boolean> {
    return this.http.get<boolean>('/api/staffController/removeResign');
  }

  /** POST /api/staffController/removeSelectedItems */
  removeSelectedItems(): Observable<void> {
    return this.http.post<void>('/api/staffController/removeSelectedItems', null);
  }

  /** POST /api/staffController/removeSignatureUrl */
  removeSignatureUrl(): Observable<void> {
    return this.http.post<void>('/api/staffController/removeSignatureUrl', null);
  }

  /** GET /api/staffController/resetStaffBalance */
  getResetStaffBalance(): Observable<number> {
    return this.http.get<number>('/api/staffController/resetStaffBalance');
  }

  /** GET /api/staffController/salaryPaymentMethods */
  getSalaryPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/staffController/salaryPaymentMethods');
  }

  /** POST /api/staffController/saveSignatureUrl */
  saveSignatureUrl(): Observable<void> {
    return this.http.post<void>('/api/staffController/saveSignatureUrl', null);
  }

  /** GET /api/staffController/signatureUrl */
  getSignatureUrl(): Observable<string> {
    return this.http.get<string>('/api/staffController/signatureUrl');
  }

  /** GET /api/staffController/tempRetireDate */
  getTempRetireDate(): Observable<string> {
    return this.http.get<string>('/api/staffController/tempRetireDate');
  }

  /** POST /api/staffController/updateCodeToIntege */
  updateCodeToIntege(): Observable<void> {
    return this.http.post<void>('/api/staffController/updateCodeToIntege', null);
  }
}
