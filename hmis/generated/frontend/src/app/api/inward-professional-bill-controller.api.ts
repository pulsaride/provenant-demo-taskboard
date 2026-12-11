// Typed client of the REST endpoints that replace the JSF backing bean `inwardProfessionalBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardProfessionalBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardProfessionalBillController/feeCollectedByDoctorProfessionalPayment */
  getFeeCollectedByDoctorProfessionalPayment(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardProfessionalBillController/feeCollectedByDoctorProfessionalPayment');
  }

  /** GET /api/inwardProfessionalBillController/freeOfChargeProfessionalPayment */
  getFreeOfChargeProfessionalPayment(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardProfessionalBillController/freeOfChargeProfessionalPayment');
  }

  /** POST /api/inwardProfessionalBillController/navigateToAddEstimatedProfessionalFeeFromInpatientProfile */
  navigateToAddEstimatedProfessionalFeeFromInpatientProfile(): Observable<void> {
    return this.http.post<void>('/api/inwardProfessionalBillController/navigateToAddEstimatedProfessionalFeeFromInpatientProfile', null);
  }

  /** POST /api/inwardProfessionalBillController/navigateToAddEstimatedProfessionalFeeFromMenu */
  navigateToAddEstimatedProfessionalFeeFromMenu(): Observable<void> {
    return this.http.post<void>('/api/inwardProfessionalBillController/navigateToAddEstimatedProfessionalFeeFromMenu', null);
  }

  /** POST /api/inwardProfessionalBillController/navigateToAddProfessionalFeesFromMenu */
  navigateToAddProfessionalFeesFromMenu(): Observable<void> {
    return this.http.post<void>('/api/inwardProfessionalBillController/navigateToAddProfessionalFeesFromMenu', null);
  }

  /** GET /api/inwardProfessionalBillController/profFee5x5 */
  getProfFee5x5(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardProfessionalBillController/profFee5x5');
  }

  /** GET /api/inwardProfessionalBillController/profFeeA4 */
  getProfFeeA4(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardProfessionalBillController/profFeeA4');
  }

  /** GET /api/inwardProfessionalBillController/profFeePos */
  getProfFeePos(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardProfessionalBillController/profFeePos');
  }

  /** GET /api/inwardProfessionalBillController/professionalFeeCategoryOptions */
  getProfessionalFeeCategoryOptions(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardProfessionalBillController/professionalFeeCategoryOptions');
  }

  /** GET /api/inwardProfessionalBillController/totalProfessionalFeesForEncounter */
  getTotalProfessionalFeesForEncounter(): Observable<number> {
    return this.http.get<number>('/api/inwardProfessionalBillController/totalProfessionalFeesForEncounter');
  }

  /** GET /api/inwardProfessionalBillController/totalSavedEstimatedProfessionalFeesForEncounter */
  getTotalSavedEstimatedProfessionalFeesForEncounter(): Observable<number> {
    return this.http.get<number>('/api/inwardProfessionalBillController/totalSavedEstimatedProfessionalFeesForEncounter');
  }
}
