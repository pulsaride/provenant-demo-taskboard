// Typed client of the REST endpoints that replace the JSF backing bean `clientPortalStaffRegistrationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientPortalStaffRegistrationControllerRegisterRequest, ClientPortalStaffRegistrationControllerSearchRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class ClientPortalStaffRegistrationControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/clientPortalStaffRegistrationController/navigateToStaffAssistedRegistration */
  navigateToStaffAssistedRegistration(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalStaffRegistrationController/navigateToStaffAssistedRegistration', null, { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalStaffRegistrationController/register */
  register(body: ClientPortalStaffRegistrationControllerRegisterRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalStaffRegistrationController/register', body, { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalStaffRegistrationController/search */
  search(body: ClientPortalStaffRegistrationControllerSearchRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalStaffRegistrationController/search', body, { headers, observe: 'response' }));
  }
}
