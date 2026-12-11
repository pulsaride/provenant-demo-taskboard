// Typed client of the REST endpoints that replace the JSF backing bean `professionalFeeHoldController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ProfessionalFeeHoldControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/professionalFeeHoldController/holdNotes */
  getHoldNotes(): Observable<string> {
    return this.http.get<string>('/api/professionalFeeHoldController/holdNotes');
  }

  /** POST /api/professionalFeeHoldController/holdSelected */
  holdSelected(body: string): Observable<void> {
    return this.http.post<void>('/api/professionalFeeHoldController/holdSelected', body);
  }

  /** POST /api/professionalFeeHoldController/releaseHoldSelected */
  releaseHoldSelected(body: string): Observable<void> {
    return this.http.post<void>('/api/professionalFeeHoldController/releaseHoldSelected', body);
  }
}
