// Typed client of the REST endpoints that replace the JSF backing bean `storeTransferRequestController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreTransferRequestControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeTransferRequestController/recreate */
  recreate(): Observable<void> {
    return this.http.post<void>('/api/storeTransferRequestController/recreate', null);
  }
}
