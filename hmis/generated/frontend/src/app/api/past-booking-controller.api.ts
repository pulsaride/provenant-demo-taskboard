// Typed client of the REST endpoints that replace the JSF backing bean `pastBookingController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PastBookingControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pastBookingController/date */
  getDate(): Observable<string> {
    return this.http.get<string>('/api/pastBookingController/date');
  }

  /** POST /api/pastBookingController/navigateToPastChannelBookingFromMenu */
  navigateToPastChannelBookingFromMenu(): Observable<void> {
    return this.http.post<void>('/api/pastBookingController/navigateToPastChannelBookingFromMenu', null);
  }
}
