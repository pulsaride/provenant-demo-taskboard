// Typed client of the REST endpoints that replace the JSF backing bean `iouTrackController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class IouTrackControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/iouTrackController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/iouTrackController/fromDate');
  }

  /** POST /api/iouTrackController/navigateToTrackIous */
  navigateToTrackIous(): Observable<void> {
    return this.http.post<void>('/api/iouTrackController/navigateToTrackIous', null);
  }

  /** GET /api/iouTrackController/status */
  getStatus(): Observable<string> {
    return this.http.get<string>('/api/iouTrackController/status');
  }

  /** GET /api/iouTrackController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/iouTrackController/toDate');
  }
}
