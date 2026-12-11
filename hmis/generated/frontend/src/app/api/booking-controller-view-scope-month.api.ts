// Typed client of the REST endpoints that replace the JSF backing bean `bookingControllerViewScopeMonth`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BookingControllerViewScopeMonthListAndFilterSessionInstancesRequest, BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class BookingControllerViewScopeMonthApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/bookingControllerViewScopeMonth/feeDiscountForSelectedBill */
  getFeeDiscountForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/bookingControllerViewScopeMonth/feeDiscountForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/bookingControllerViewScopeMonth/feeNetTotalForSelectedBill */
  getFeeNetTotalForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/bookingControllerViewScopeMonth/feeNetTotalForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/bookingControllerViewScopeMonth/feeTotalForSelectedBill */
  getFeeTotalForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/bookingControllerViewScopeMonth/feeTotalForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/bookingControllerViewScopeMonth/itemsAvailableToAddToBooking */
  getItemsAvailableToAddToBooking(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/bookingControllerViewScopeMonth/itemsAvailableToAddToBooking', { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScopeMonth/listAndFilterSessionInstances */
  listAndFilterSessionInstances(params: { fromDate?: string | null; toDate?: string | null }, body: BookingControllerViewScopeMonthListAndFilterSessionInstancesRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScopeMonth/listAndFilterSessionInstances', body, { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScopeMonth/markAsForeigner */
  markAsForeigner(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScopeMonth/markAsForeigner', null, { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScopeMonth/markAsForeignerWithBillUpdate */
  markAsForeignerWithBillUpdate(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScopeMonth/markAsForeignerWithBillUpdate', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScopeMonth/markAsLocal */
  markAsLocal(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScopeMonth/markAsLocal', null, { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScopeMonth/markAsLocalWithBillUpdate */
  markAsLocalWithBillUpdate(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScopeMonth/markAsLocalWithBillUpdate', null, { headers, observe: 'response' }));
  }

  /** POST /api/bookingControllerViewScopeMonth/navigateBackToBookingsFromBillSession */
  navigateBackToBookingsFromBillSession(params: { fromDate?: string | null; toDate?: string | null }, body: BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScopeMonth/navigateBackToBookingsFromBillSession', body, { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/bookingControllerViewScopeMonth/navigateToChannelBookingFromMenuByMonth */
  navigateToChannelBookingFromMenuByMonth(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/bookingControllerViewScopeMonth/navigateToChannelBookingFromMenuByMonth', null, { headers, observe: 'response' }));
  }

  /** GET /api/bookingControllerViewScopeMonth/refundableTotal */
  getRefundableTotal(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/bookingControllerViewScopeMonth/refundableTotal', { headers, observe: 'response' }));
  }

  /** GET /api/bookingControllerViewScopeMonth/reservedBookingNumbers */
  getReservedBookingNumbers(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number[]> {
    return this.conversation.callView((headers) => this.http.get<number[]>('/api/bookingControllerViewScopeMonth/reservedBookingNumbers', { headers, observe: 'response', params: query(params) }));
  }
}
