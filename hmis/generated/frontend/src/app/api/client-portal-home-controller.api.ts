// Typed client of the REST endpoints that replace the JSF backing bean `clientPortalHomeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ClientPortalHomeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/clientPortalHomeController/logout */
  logout(): Observable<void> {
    return this.http.post<void>('/api/clientPortalHomeController/logout', null);
  }
}
