// Typed client of the REST endpoints that replace the JSF backing bean `clientPortalEmailRegistrationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientPortalEmailRegistrationControllerRegisterRequest, ClientPortalEmailRegistrationControllerSendOtpRequest, ClientPortalEmailRegistrationControllerVerifyOtpRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class ClientPortalEmailRegistrationControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/clientPortalEmailRegistrationController/emailAddress */
  getEmailAddress(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/clientPortalEmailRegistrationController/emailAddress', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalEmailRegistrationController/otpLength */
  getOtpLength(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clientPortalEmailRegistrationController/otpLength', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalEmailRegistrationController/otpTimeoutMinutes */
  getOtpTimeoutMinutes(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clientPortalEmailRegistrationController/otpTimeoutMinutes', { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalEmailRegistrationController/register */
  register(body: ClientPortalEmailRegistrationControllerRegisterRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalEmailRegistrationController/register', body, { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalEmailRegistrationController/sendOtp */
  sendOtp(body: ClientPortalEmailRegistrationControllerSendOtpRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalEmailRegistrationController/sendOtp', body, { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalEmailRegistrationController/verifyOtp */
  verifyOtp(body: ClientPortalEmailRegistrationControllerVerifyOtpRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalEmailRegistrationController/verifyOtp', body, { headers, observe: 'response' }));
  }
}
