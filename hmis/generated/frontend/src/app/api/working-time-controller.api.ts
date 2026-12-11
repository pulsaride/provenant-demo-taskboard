// Typed client of the REST endpoints that replace the JSF backing bean `workingTimeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, WorkingTimeControllerStaffPaymentsCompletedView, WorkingTimeControllerWorkingTimeForPaymentView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WorkingTimeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/workingTimeController/admissionFeeValue */
  getAdmissionFeeValue(): Observable<number> {
    return this.http.get<number>('/api/workingTimeController/admissionFeeValue');
  }

  /** GET /api/workingTimeController/admissionRate */
  getAdmissionRate(): Observable<number> {
    return this.http.get<number>('/api/workingTimeController/admissionRate');
  }

  /** GET /api/workingTimeController/billFeeValue */
  getBillFeeValue(): Observable<number> {
    return this.http.get<number>('/api/workingTimeController/billFeeValue');
  }

  /** GET /api/workingTimeController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/workingTimeController/fromDate');
  }

  /** POST /api/workingTimeController/markOut */
  markOut(): Observable<void> {
    return this.http.post<void>('/api/workingTimeController/markOut', null);
  }

  /** POST /api/workingTimeController/navigateToListCurrentWorkTimes */
  navigateToListCurrentWorkTimes(): Observable<void> {
    return this.http.post<void>('/api/workingTimeController/navigateToListCurrentWorkTimes', null);
  }

  /** POST /api/workingTimeController/navigateToListWorkTimes */
  navigateToListWorkTimes(): Observable<void> {
    return this.http.post<void>('/api/workingTimeController/navigateToListWorkTimes', null);
  }

  /** POST /api/workingTimeController/navigateToMarkIn */
  navigateToMarkIn(): Observable<void> {
    return this.http.post<void>('/api/workingTimeController/navigateToMarkIn', null);
  }

  /** GET /api/workingTimeController/otherFeeValue */
  getOtherFeeValue(): Observable<number> {
    return this.http.get<number>('/api/workingTimeController/otherFeeValue');
  }

  /** GET /api/workingTimeController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/workingTimeController/paymentMethod');
  }

  /** GET /api/workingTimeController/shiftPaymentValue */
  getShiftPaymentValue(): Observable<number> {
    return this.http.get<number>('/api/workingTimeController/shiftPaymentValue');
  }

  /** GET /api/workingTimeController/staffPaymentsCompleted */
  getStaffPaymentsCompleted(): Observable<WorkingTimeControllerStaffPaymentsCompletedView[]> {
    return this.http.get<WorkingTimeControllerStaffPaymentsCompletedView[]>('/api/workingTimeController/staffPaymentsCompleted');
  }

  /** GET /api/workingTimeController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/workingTimeController/toDate');
  }

  /** GET /api/workingTimeController/totalStaffWorkingPayment */
  getTotalStaffWorkingPayment(): Observable<number> {
    return this.http.get<number>('/api/workingTimeController/totalStaffWorkingPayment');
  }

  /** GET /api/workingTimeController/workingTimeForPayment */
  getWorkingTimeForPayment(): Observable<WorkingTimeControllerWorkingTimeForPaymentView> {
    return this.http.get<WorkingTimeControllerWorkingTimeForPaymentView>('/api/workingTimeController/workingTimeForPayment');
  }
}
