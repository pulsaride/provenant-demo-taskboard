// Typed client of the REST endpoints that replace the JSF backing bean `bookingController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BookingControllerAppointmentActivityView, BookingControllerChangeListenerRequest, BookingControllerListnerStaffListForSpecilitySelectedTextRequest, BookingControllerListnerStaffRowSelectRequest, BookingControllerSelectedServiceSessionView, BookingControllerSessionInstanceByDoctorView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BookingControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/bookingController/addReportPatient */
  addReportPatient(): Observable<void> {
    return this.http.post<void>('/api/bookingController/addReportPatient', null);
  }

  /** GET /api/bookingController/agentRefNo */
  getAgentRefNo(): Observable<string> {
    return this.http.get<string>('/api/bookingController/agentRefNo');
  }

  /** GET /api/bookingController/appointmentActivity */
  getAppointmentActivity(): Observable<BookingControllerAppointmentActivityView> {
    return this.http.get<BookingControllerAppointmentActivityView>('/api/bookingController/appointmentActivity');
  }

  /** GET /api/bookingController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/bookingController/balance');
  }

  /** POST /api/bookingController/changeListener */
  changeListener(body: BookingControllerChangeListenerRequest): Observable<void> {
    return this.http.post<void>('/api/bookingController/changeListener', body);
  }

  /** POST /api/bookingController/completeSelectedBillSession */
  completeSelectedBillSession(): Observable<void> {
    return this.http.post<void>('/api/bookingController/completeSelectedBillSession', null);
  }

  /** GET /api/bookingController/errorText */
  getErrorText(): Observable<string> {
    return this.http.get<string>('/api/bookingController/errorText');
  }

  /** GET /api/bookingController/feeDiscountForBooking */
  getFeeDiscountForBooking(): Observable<number> {
    return this.http.get<number>('/api/bookingController/feeDiscountForBooking');
  }

  /** POST /api/bookingController/fillBillSessions */
  fillBillSessions(): Observable<void> {
    return this.http.post<void>('/api/bookingController/fillBillSessions', null);
  }

  /** POST /api/bookingController/filterSessionInstances */
  filterSessionInstances(body: string): Observable<void> {
    return this.http.post<void>('/api/bookingController/filterSessionInstances', body);
  }

  /** GET /api/bookingController/foriegn */
  getForiegn(): Observable<boolean> {
    return this.http.get<boolean>('/api/bookingController/foriegn');
  }

  /** GET /api/bookingController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/bookingController/fromDate');
  }

  /** GET /api/bookingController/itemsAvailableToAddToBooking */
  getItemsAvailableToAddToBooking(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/bookingController/itemsAvailableToAddToBooking');
  }

  /** POST /api/bookingController/listnerStaffListForRowSelect */
  listnerStaffListForRowSelect(): Observable<void> {
    return this.http.post<void>('/api/bookingController/listnerStaffListForRowSelect', null);
  }

  /** POST /api/bookingController/listnerStaffListForSpecilitySelectedText */
  listnerStaffListForSpecilitySelectedText(body: BookingControllerListnerStaffListForSpecilitySelectedTextRequest): Observable<void> {
    return this.http.post<void>('/api/bookingController/listnerStaffListForSpecilitySelectedText', body);
  }

  /** POST /api/bookingController/listnerStaffRowSelect */
  listnerStaffRowSelect(body: BookingControllerListnerStaffRowSelectRequest): Observable<void> {
    return this.http.post<void>('/api/bookingController/listnerStaffRowSelect', body);
  }

  /** POST /api/bookingController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/bookingController/makeNull', null);
  }

  /** POST /api/bookingController/markAsArrived */
  markAsArrived(): Observable<void> {
    return this.http.post<void>('/api/bookingController/markAsArrived', null);
  }

  /** POST /api/bookingController/markAsNotArrived */
  markAsNotArrived(): Observable<void> {
    return this.http.post<void>('/api/bookingController/markAsNotArrived', null);
  }

  /** POST /api/bookingController/markHolidayForSessionInstances */
  markHolidayForSessionInstances(): Observable<void> {
    return this.http.post<void>('/api/bookingController/markHolidayForSessionInstances', null);
  }

  /** POST /api/bookingController/markSessionInstanceAsCompleted */
  markSessionInstanceAsCompleted(): Observable<void> {
    return this.http.post<void>('/api/bookingController/markSessionInstanceAsCompleted', null);
  }

  /** POST /api/bookingController/markSessionInstanceAsStarted */
  markSessionInstanceAsStarted(): Observable<void> {
    return this.http.post<void>('/api/bookingController/markSessionInstanceAsStarted', null);
  }

  /** POST /api/bookingController/markToRefund */
  markToRefund(): Observable<void> {
    return this.http.post<void>('/api/bookingController/markToRefund', null);
  }

  /** POST /api/bookingController/markToRefundUndo */
  markToRefundUndo(): Observable<void> {
    return this.http.post<void>('/api/bookingController/markToRefundUndo', null);
  }

  /** POST /api/bookingController/navigateBackToManageSessionQueueAtConsultantRoom */
  navigateBackToManageSessionQueueAtConsultantRoom(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateBackToManageSessionQueueAtConsultantRoom', null);
  }

  /** POST /api/bookingController/navigateToAddBooking */
  navigateToAddBooking(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateToAddBooking', null);
  }

  /** POST /api/bookingController/navigateToAllDoctorView */
  navigateToAllDoctorView(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateToAllDoctorView', null);
  }

  /** POST /api/bookingController/navigateToAllPatientView */
  navigateToAllPatientView(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateToAllPatientView', null);
  }

  /** POST /api/bookingController/navigateToChannelBookingFromMenu */
  navigateToChannelBookingFromMenu(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateToChannelBookingFromMenu', null);
  }

  /** POST /api/bookingController/navigateToChannelDisplayFromMenu */
  navigateToChannelDisplayFromMenu(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateToChannelDisplayFromMenu', null);
  }

  /** POST /api/bookingController/navigateToChannelQueueFromConsultantRoom */
  navigateToChannelQueueFromConsultantRoom(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateToChannelQueueFromConsultantRoom', null);
  }

  /** POST /api/bookingController/navigateToChannelQueueFromMenu */
  navigateToChannelQueueFromMenu(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateToChannelQueueFromMenu', null);
  }

  /** POST /api/bookingController/navigateToManageBooking */
  navigateToManageBooking(): Observable<void> {
    return this.http.post<void>('/api/bookingController/navigateToManageBooking', null);
  }

  /** GET /api/bookingController/netFeeTotalForBooking */
  getNetFeeTotalForBooking(): Observable<number> {
    return this.http.get<number>('/api/bookingController/netFeeTotalForBooking');
  }

  /** POST /api/bookingController/patientAttend */
  patientAttend(): Observable<void> {
    return this.http.post<void>('/api/bookingController/patientAttend', null);
  }

  /** POST /api/bookingController/patientAttendUndo */
  patientAttendUndo(): Observable<void> {
    return this.http.post<void>('/api/bookingController/patientAttendUndo', null);
  }

  /** POST /api/bookingController/paySelectedSession */
  paySelectedSession(): Observable<void> {
    return this.http.post<void>('/api/bookingController/paySelectedSession', null);
  }

  /** GET /api/bookingController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/bookingController/paymentMethod');
  }

  /** POST /api/bookingController/reloadSessionInstance */
  reloadSessionInstance(): Observable<void> {
    return this.http.post<void>('/api/bookingController/reloadSessionInstance', null);
  }

  /** POST /api/bookingController/removeReportPatient */
  removeReportPatient(): Observable<void> {
    return this.http.post<void>('/api/bookingController/removeReportPatient', null);
  }

  /** POST /api/bookingController/reopenSessionInstance */
  reopenSessionInstance(): Observable<void> {
    return this.http.post<void>('/api/bookingController/reopenSessionInstance', null);
  }

  /** POST /api/bookingController/saveSelectedSessionInstance */
  saveSelectedSessionInstance(): Observable<void> {
    return this.http.post<void>('/api/bookingController/saveSelectedSessionInstance', null);
  }

  /** GET /api/bookingController/selectTextSpeciality */
  getSelectTextSpeciality(): Observable<string> {
    return this.http.get<string>('/api/bookingController/selectTextSpeciality');
  }

  /** GET /api/bookingController/selectedServiceSession */
  getSelectedServiceSession(): Observable<BookingControllerSelectedServiceSessionView> {
    return this.http.get<BookingControllerSelectedServiceSessionView>('/api/bookingController/selectedServiceSession');
  }

  /** GET /api/bookingController/serealNo */
  getSerealNo(): Observable<number> {
    return this.http.get<number>('/api/bookingController/serealNo');
  }

  /** GET /api/bookingController/sessionInstanceByDoctor */
  getSessionInstanceByDoctor(): Observable<BookingControllerSessionInstanceByDoctorView[]> {
    return this.http.get<BookingControllerSessionInstanceByDoctorView[]>('/api/bookingController/sessionInstanceByDoctor');
  }

  /** GET /api/bookingController/sessionInstanceFilter */
  getSessionInstanceFilter(): Observable<string> {
    return this.http.get<string>('/api/bookingController/sessionInstanceFilter');
  }

  /** GET /api/bookingController/sessionStartingDate */
  getSessionStartingDate(): Observable<string> {
    return this.http.get<string>('/api/bookingController/sessionStartingDate');
  }

  /** GET /api/bookingController/tenderedAmount */
  getTenderedAmount(): Observable<number> {
    return this.http.get<number>('/api/bookingController/tenderedAmount');
  }
}
