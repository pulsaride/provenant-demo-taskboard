// Typed client of the REST endpoints that replace the JSF backing bean `inpatientPackageAdmissionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InpatientPackageAdmissionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/inpatientPackageAdmissionController/navigateToPackageAdmitFromMenu */
  navigateToPackageAdmitFromMenu(): Observable<void> {
    return this.http.post<void>('/api/inpatientPackageAdmissionController/navigateToPackageAdmitFromMenu', null);
  }
}
