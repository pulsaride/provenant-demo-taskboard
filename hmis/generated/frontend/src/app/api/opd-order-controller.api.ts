// Typed client of the REST endpoints that replace the JSF backing bean `opdOrderController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdOrderControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/opdOrderController/navigateToNewOpdOrder */
  navigateToNewOpdOrder(): Observable<void> {
    return this.http.post<void>('/api/opdOrderController/navigateToNewOpdOrder', null);
  }
}
