// Typed client of the REST endpoints that replace the JSF backing bean `clientPortalPhoneRegistrationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientPortalPhoneRegistrationControllerRegisterRequest, ClientPortalPhoneRegistrationControllerSendOtpRequest, ClientPortalPhoneRegistrationControllerVerifyOtpRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class ClientPortalPhoneRegistrationControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/clientPortalPhoneRegistrationController/otpLength */
  getOtpLength(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clientPortalPhoneRegistrationController/otpLength', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalPhoneRegistrationController/otpTimeoutMinutes */
  getOtpTimeoutMinutes(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clientPortalPhoneRegistrationController/otpTimeoutMinutes', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalPhoneRegistrationController/phoneNumber */
  getPhoneNumber(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/clientPortalPhoneRegistrationController/phoneNumber', { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalPhoneRegistrationController/register */
  register(body: ClientPortalPhoneRegistrationControllerRegisterRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalPhoneRegistrationController/register', body, { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalPhoneRegistrationController/sendOtp */
  sendOtp(body: ClientPortalPhoneRegistrationControllerSendOtpRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalPhoneRegistrationController/sendOtp', body, { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalPhoneRegistrationController/verifyOtp */
  verifyOtp(body: ClientPortalPhoneRegistrationControllerVerifyOtpRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalPhoneRegistrationController/verifyOtp', body, { headers, observe: 'response' }));
  }
}
