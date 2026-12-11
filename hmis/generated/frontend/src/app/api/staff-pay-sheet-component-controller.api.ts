// Typed client of the REST endpoints that replace the JSF backing bean `staffPaySheetComponentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffPaySheetComponentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffPaySheetComponentController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaySheetComponentController/fromDate');
  }
}
