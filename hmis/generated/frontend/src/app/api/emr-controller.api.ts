// Typed client of the REST endpoints that replace the JSF backing bean `emrController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class EmrControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/emrController/navigateToClinicalQueue */
  navigateToClinicalQueue(): Observable<void> {
    return this.http.post<void>('/api/emrController/navigateToClinicalQueue', null);
  }

  /** POST /api/emrController/navigateToClinicalReportsIndex */
  navigateToClinicalReportsIndex(): Observable<void> {
    return this.http.post<void>('/api/emrController/navigateToClinicalReportsIndex', null);
  }

  /** POST /api/emrController/navigateToEmrAdmin */
  navigateToEmrAdmin(): Observable<void> {
    return this.http.post<void>('/api/emrController/navigateToEmrAdmin', null);
  }

  /** POST /api/emrController/navigateToSettings */
  navigateToSettings(): Observable<void> {
    return this.http.post<void>('/api/emrController/navigateToSettings', null);
  }
}
