// Typed client of the REST endpoints that replace the JSF backing bean `practiceBookingController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PracticeBookingControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/practiceBookingController/issuePharmacyBill */
  issuePharmacyBill(): Observable<void> {
    return this.http.post<void>('/api/practiceBookingController/issuePharmacyBill', null);
  }

  /** POST /api/practiceBookingController/issueServices */
  issueServices(): Observable<void> {
    return this.http.post<void>('/api/practiceBookingController/issueServices', null);
  }

  /** POST /api/practiceBookingController/markAsAbent */
  markAsAbent(): Observable<void> {
    return this.http.post<void>('/api/practiceBookingController/markAsAbent', null);
  }

  /** POST /api/practiceBookingController/markAsPresent */
  markAsPresent(): Observable<void> {
    return this.http.post<void>('/api/practiceBookingController/markAsPresent', null);
  }

  /** POST /api/practiceBookingController/opdVisitFromQueue */
  opdVisitFromQueue(): Observable<void> {
    return this.http.post<void>('/api/practiceBookingController/opdVisitFromQueue', null);
  }

  /** GET /api/practiceBookingController/sessionDate */
  getSessionDate(): Observable<string> {
    return this.http.get<string>('/api/practiceBookingController/sessionDate');
  }
}
