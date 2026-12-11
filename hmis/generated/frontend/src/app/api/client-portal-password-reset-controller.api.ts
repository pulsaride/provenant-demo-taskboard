// Typed client of the REST endpoints that replace the JSF backing bean `clientPortalPasswordResetController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientPortalPasswordResetControllerFindAccountRequest, ClientPortalPasswordResetControllerResetPasswordRequest, ClientPortalPasswordResetControllerSendOtpRequest, ClientPortalPasswordResetControllerVerifyOtpRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class ClientPortalPasswordResetControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/clientPortalPasswordResetController/findAccount */
  findAccount(body: ClientPortalPasswordResetControllerFindAccountRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalPasswordResetController/findAccount', body, { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalPasswordResetController/identifier */
  getIdentifier(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/clientPortalPasswordResetController/identifier', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalPasswordResetController/otpLength */
  getOtpLength(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clientPortalPasswordResetController/otpLength', { headers, observe: 'response' }));
  }

  /** GET /api/clientPortalPasswordResetController/otpTimeoutMinutes */
  getOtpTimeoutMinutes(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/clientPortalPasswordResetController/otpTimeoutMinutes', { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalPasswordResetController/resetPassword */
  resetPassword(body: ClientPortalPasswordResetControllerResetPasswordRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalPasswordResetController/resetPassword', body, { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalPasswordResetController/sendOtp */
  sendOtp(body: ClientPortalPasswordResetControllerSendOtpRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalPasswordResetController/sendOtp', body, { headers, observe: 'response' }));
  }

  /** POST /api/clientPortalPasswordResetController/verifyOtp */
  verifyOtp(body: ClientPortalPasswordResetControllerVerifyOtpRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/clientPortalPasswordResetController/verifyOtp', body, { headers, observe: 'response' }));
  }
}
