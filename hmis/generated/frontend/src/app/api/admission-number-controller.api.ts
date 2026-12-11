// Typed client of the REST endpoints that replace the JSF backing bean `admissionNumberController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionNumberControllerSelectedView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdmissionNumberControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/admissionNumberController/navigateToManageAdmissionNumbers */
  navigateToManageAdmissionNumbers(): Observable<void> {
    return this.http.post<void>('/api/admissionNumberController/navigateToManageAdmissionNumbers', null);
  }

  /** GET /api/admissionNumberController/selected */
  getSelected(): Observable<AdmissionNumberControllerSelectedView> {
    return this.http.get<AdmissionNumberControllerSelectedView>('/api/admissionNumberController/selected');
  }
}
