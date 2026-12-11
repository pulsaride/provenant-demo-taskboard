// Typed client of the REST endpoints that replace the JSF backing bean `professionalPaymentHoldController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProfessionalPaymentHoldControllerConfirmHoldRequest, ProfessionalPaymentHoldControllerReleaseHoldRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ProfessionalPaymentHoldControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/professionalPaymentHoldController/confirmHold */
  confirmHold(body: ProfessionalPaymentHoldControllerConfirmHoldRequest): Observable<void> {
    return this.http.post<void>('/api/professionalPaymentHoldController/confirmHold', body);
  }

  /** POST /api/professionalPaymentHoldController/releaseHold */
  releaseHold(body: ProfessionalPaymentHoldControllerReleaseHoldRequest): Observable<void> {
    return this.http.post<void>('/api/professionalPaymentHoldController/releaseHold', body);
  }
}
