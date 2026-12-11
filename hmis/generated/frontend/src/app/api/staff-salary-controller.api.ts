// Typed client of the REST endpoints that replace the JSF backing bean `staffSalaryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StaffSalaryControllerGenerateForCheckRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffSalaryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/staffSalaryController/generateForCheck */
  generateForCheck(body: StaffSalaryControllerGenerateForCheckRequest): Observable<void> {
    return this.http.post<void>('/api/staffSalaryController/generateForCheck', body);
  }

  /** POST /api/staffSalaryController/navigateToSalary */
  navigateToSalary(): Observable<void> {
    return this.http.post<void>('/api/staffSalaryController/navigateToSalary', null);
  }

  /** POST /api/staffSalaryController/navigateToSalaryAdvance */
  navigateToSalaryAdvance(): Observable<void> {
    return this.http.post<void>('/api/staffSalaryController/navigateToSalaryAdvance', null);
  }

  /** POST /api/staffSalaryController/navigateToSalaryPrint */
  navigateToSalaryPrint(): Observable<void> {
    return this.http.post<void>('/api/staffSalaryController/navigateToSalaryPrint', null);
  }

  /** POST /api/staffSalaryController/navigateToSalarySpecial */
  navigateToSalarySpecial(): Observable<void> {
    return this.http.post<void>('/api/staffSalaryController/navigateToSalarySpecial', null);
  }
}
