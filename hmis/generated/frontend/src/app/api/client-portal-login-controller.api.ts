// Typed client of the REST endpoints that replace the JSF backing bean `clientPortalLoginController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientPortalLoginControllerLoginRequest, ClientPortalLoginControllerLogoutRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ClientPortalLoginControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/clientPortalLoginController/login */
  login(body: ClientPortalLoginControllerLoginRequest): Observable<void> {
    return this.http.post<void>('/api/clientPortalLoginController/login', body);
  }

  /** POST /api/clientPortalLoginController/logout */
  logout(body: ClientPortalLoginControllerLogoutRequest): Observable<void> {
    return this.http.post<void>('/api/clientPortalLoginController/logout', body);
  }
}
