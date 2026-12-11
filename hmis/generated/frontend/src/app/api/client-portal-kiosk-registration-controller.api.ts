// Typed client of the REST endpoints that replace the JSF backing bean `clientPortalKioskRegistrationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class ClientPortalKioskRegistrationControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/clientPortalKioskRegistrationController/emailAddress */
  getEmailAddress(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/clientPortalKioskRegistrationController/emailAddress', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalKioskRegistrationController/otpLength */
  getOtpLength(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clientPortalKioskRegistrationController/otpLength', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalKioskRegistrationController/otpTimeoutMinutes */
  getOtpTimeoutMinutes(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clientPortalKioskRegistrationController/otpTimeoutMinutes', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalKioskRegistrationController/phoneNumber */
  getPhoneNumber(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/clientPortalKioskRegistrationController/phoneNumber', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalKioskRegistrationController/sexValues */
  getSexValues(): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/clientPortalKioskRegistrationController/sexValues', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalKioskRegistrationController/titles */
  getTitles(): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/clientPortalKioskRegistrationController/titles', { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalKioskRegistrationController/updateSexByTitle */
  updateSexByTitle(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalKioskRegistrationController/updateSexByTitle', null, { headers, observe: 'response' }));
  }
}
