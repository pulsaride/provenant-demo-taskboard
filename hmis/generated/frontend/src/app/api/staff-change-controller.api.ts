// Typed client of the REST endpoints that replace the JSF backing bean `staffChangeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffChangeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffChangeController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffChangeController/fromDate');
  }

  /** GET /api/staffChangeController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/staffChangeController/institutionDepatrments');
  }
}
