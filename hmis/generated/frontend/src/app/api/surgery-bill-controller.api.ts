// Typed client of the REST endpoints that replace the JSF backing bean `surgeryBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurgeryBillControllerBlockingBillsForDeleteView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SurgeryBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/surgeryBillController/blockingBillsForDelete */
  getBlockingBillsForDelete(): Observable<SurgeryBillControllerBlockingBillsForDeleteView[]> {
    return this.http.get<SurgeryBillControllerBlockingBillsForDeleteView[]>('/api/surgeryBillController/blockingBillsForDelete');
  }

  /** POST /api/surgeryBillController/navigateToAddSurgeriesFromAdmissionProfile */
  navigateToAddSurgeriesFromAdmissionProfile(): Observable<void> {
    return this.http.post<void>('/api/surgeryBillController/navigateToAddSurgeriesFromAdmissionProfile', null);
  }

  /** POST /api/surgeryBillController/navigateToAddSurgeriesFromMenu */
  navigateToAddSurgeriesFromMenu(): Observable<void> {
    return this.http.post<void>('/api/surgeryBillController/navigateToAddSurgeriesFromMenu', null);
  }

  /** POST /api/surgeryBillController/navigateToSurgeryListFromAdmissionProfile */
  navigateToSurgeryListFromAdmissionProfile(): Observable<void> {
    return this.http.post<void>('/api/surgeryBillController/navigateToSurgeryListFromAdmissionProfile', null);
  }

  /** GET /api/surgeryBillController/revertReason */
  getRevertReason(): Observable<string> {
    return this.http.get<string>('/api/surgeryBillController/revertReason');
  }

  /** POST /api/surgeryBillController/revertSurgeryValidation */
  revertSurgeryValidation(body: string): Observable<void> {
    return this.http.post<void>('/api/surgeryBillController/revertSurgeryValidation', body);
  }

  /** POST /api/surgeryBillController/validateSurgery */
  validateSurgery(body: string): Observable<void> {
    return this.http.post<void>('/api/surgeryBillController/validateSurgery', body);
  }
}
