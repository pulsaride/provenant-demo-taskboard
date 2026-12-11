// Typed client of the REST endpoints that replace the JSF backing bean `clientPortalSessionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientPortalSessionControllerLoggedInAccountView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ClientPortalSessionControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/clientPortalSessionController/loggedInAccount */
  getLoggedInAccount(): Observable<ClientPortalSessionControllerLoggedInAccountView> {
    return this.http.get<ClientPortalSessionControllerLoggedInAccountView>('/api/clientPortalSessionController/loggedInAccount');
  }
}
