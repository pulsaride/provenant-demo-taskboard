// Typed client of the REST endpoints that replace the JSF backing bean `bookingControllerViewScope`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BookingControllerViewScopeCalculateCashBalanceRequest, BookingControllerViewScopeListAndFilterSessionInstancesRequest, BookingControllerViewScopeNavigateBackToBookingsFromBillSessionRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class BookingControllerViewScopeApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/bookingControllerViewScope/calculateCashBalance */
  calculateCashBalance(body: BookingControllerViewScopeCalculateCashBalanceRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/calculateCashBalance', body, { headers, observe: 'response' }));
  }

  /** GET /api/bookingControllerViewScope/feeDiscountForSelectedBill */
  getFeeDiscountForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/bookingControllerViewScope/feeDiscountForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/bookingControllerViewScope/feeNetTotalForSelectedBill */
  getFeeNetTotalForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/bookingControllerViewScope/feeNetTotalForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/bookingControllerViewScope/feeTotalForSelectedBill */
  getFeeTotalForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/bookingControllerViewScope/feeTotalForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/bookingControllerViewScope/itemsAvailableToAddToBooking */
  getItemsAvailableToAddToBooking(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/bookingControllerViewScope/itemsAvailableToAddToBooking', { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScope/listAndFilterSessionInstances */
  listAndFilterSessionInstances(params: { fromDate?: string | null; toDate?: string | null }, body: BookingControllerViewScopeListAndFilterSessionInstancesRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/listAndFilterSessionInstances', body, { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScope/loadBillSessions */
  loadBillSessions(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/loadBillSessions', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScope/navigateBackToBookingsFromBillSession */
  navigateBackToBookingsFromBillSession(params: { fromDate?: string | null; toDate?: string | null }, body: BookingControllerViewScopeNavigateBackToBookingsFromBillSessionRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateBackToBookingsFromBillSession', body, { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScope/navigateBackToBookingsFromProfPay */
  navigateBackToBookingsFromProfPay(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateBackToBookingsFromProfPay', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScope/navigateToAllDoctorView */
  navigateToAllDoctorView(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateToAllDoctorView', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScope/navigateToChannelBookingFromMenuByDate */
  navigateToChannelBookingFromMenuByDate(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateToChannelBookingFromMenuByDate', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScope/navigateToDoctorView */
  navigateToDoctorView(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateToDoctorView', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScope/navigateToNurseView */
  navigateToNurseView(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateToNurseView', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScope/navigateToNurseViewWithItems */
  navigateToNurseViewWithItems(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateToNurseViewWithItems', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScope/navigateToScheduleCalendarFromMenu */
  navigateToScheduleCalendarFromMenu(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateToScheduleCalendarFromMenu', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScope/navigateToUserView */
  navigateToUserView(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/navigateToUserView', null, { headers, observe: 'response' }));
  }

  /** GET /api/bookingControllerViewScope/paymentMethodsToChannelCancellation */
  getPaymentMethodsToChannelCancellation(): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/bookingControllerViewScope/paymentMethodsToChannelCancellation', { headers, observe: 'response' }));
  }

  /** GET /api/bookingControllerViewScope/reservedBookingNumbers */
  getReservedBookingNumbers(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number[]> {
    return this.conversation.callView((headers) => this.http.get<number[]>('/api/bookingControllerViewScope/reservedBookingNumbers', { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScope/sessionInstanceFetchFromChannelBooking */
  sessionInstanceFetchFromChannelBooking(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScope/sessionInstanceFetchFromChannelBooking', null, { headers, observe: 'response' }));
  }
}
