// Typed client of the REST endpoints that replace the JSF backing bean `staffImageController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffImageControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/staffImageController/removeSignature */
  removeSignature(): Observable<void> {
    return this.http.post<void>('/api/staffImageController/removeSignature', null);
  }

  /** POST /api/staffImageController/uploadSignature */
  uploadSignature(): Observable<void> {
    return this.http.post<void>('/api/staffImageController/uploadSignature', null);
  }
}
