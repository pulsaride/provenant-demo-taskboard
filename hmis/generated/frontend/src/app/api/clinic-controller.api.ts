// Typed client of the REST endpoints that replace the JSF backing bean `clinicController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClinicControllerListAndFilterSessionInstancesRequest, ClinicControllerNavigateBackToBookingsFromBillSessionRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class ClinicControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/clinicController/feeDiscountForSelectedBill */
  getFeeDiscountForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clinicController/feeDiscountForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/clinicController/feeNetTotalForSelectedBill */
  getFeeNetTotalForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clinicController/feeNetTotalForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/clinicController/feeTotalForSelectedBill */
  getFeeTotalForSelectedBill(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clinicController/feeTotalForSelectedBill', { headers, observe: 'response', params: query(params) }));
  }

  /** GET /api/clinicController/itemsAvailableToAddToBooking */
  getItemsAvailableToAddToBooking(params: { fromDate?: string | null; toDate?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/clinicController/itemsAvailableToAddToBooking', { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/clinicController/listAndFilterSessionInstances */
  listAndFilterSessionInstances(params: { fromDate?: string | null; toDate?: string | null }, body: ClinicControllerListAndFilterSessionInstancesRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clinicController/listAndFilterSessionInstances', body, { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/clinicController/navigateBackToBookingsFromBillSession */
  navigateBackToBookingsFromBillSession(params: { fromDate?: string | null; toDate?: string | null }, body: ClinicControllerNavigateBackToBookingsFromBillSessionRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clinicController/navigateBackToBookingsFromBillSession', body, { headers, observe: 'response', params: query(params) }));
  }

  /** POST /api/clinicController/navigateToClinicCalendar */
  navigateToClinicCalendar(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clinicController/navigateToClinicCalendar', null, { headers, observe: 'response' }));
  }

  /** POST /api/clinicController/navigateToClinicDisplay */
  navigateToClinicDisplay(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clinicController/navigateToClinicDisplay', null, { headers, observe: 'response' }));
  }

  /** POST /api/clinicController/navigateToClinicQueue */
  navigateToClinicQueue(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clinicController/navigateToClinicQueue', null, { headers, observe: 'response' }));
  }

  /** POST /api/clinicController/navigateToClinicReports */
  navigateToClinicReports(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clinicController/navigateToClinicReports', null, { headers, observe: 'response' }));
  }

  /** POST /api/clinicController/navigateToClinicSchedule */
  navigateToClinicSchedule(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clinicController/navigateToClinicSchedule', null, { headers, observe: 'response' }));
  }

  /** POST /api/clinicController/navigateToClinicSessions */
  navigateToClinicSessions(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clinicController/navigateToClinicSessions', null, { headers, observe: 'response' }));
  }
}
