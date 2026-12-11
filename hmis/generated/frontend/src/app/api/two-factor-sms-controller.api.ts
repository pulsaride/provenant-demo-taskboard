// Typed client of the REST endpoints that replace the JSF backing bean `twoFactorSmsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommandAnswer } from '../ui/dialog-host';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TwoFactorSmsControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/twoFactorSmsController/cancelMobileVerification */
  cancelMobileVerification(body: string): Observable<void> {
    return this.http.post<void>('/api/twoFactorSmsController/cancelMobileVerification', body);
  }

  /** POST /api/twoFactorSmsController/cancelSetupProof */
  cancelSetupProof(body: string): Observable<void> {
    return this.http.post<void>('/api/twoFactorSmsController/cancelSetupProof', body);
  }

  /** POST /api/twoFactorSmsController/chooseSms */
  chooseSms(body: string): Observable<CommandAnswer> {
    return this.http.post<CommandAnswer>('/api/twoFactorSmsController/chooseSms', body);
  }

  /** GET /api/twoFactorSmsController/code */
  getCode(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/code');
  }

  /** POST /api/twoFactorSmsController/confirmMobileVerification */
  confirmMobileVerification(body: string): Observable<void> {
    return this.http.post<void>('/api/twoFactorSmsController/confirmMobileVerification', body);
  }

  /** POST /api/twoFactorSmsController/confirmSetupProofCode */
  confirmSetupProofCode(body: string): Observable<void> {
    return this.http.post<void>('/api/twoFactorSmsController/confirmSetupProofCode', body);
  }

  /** GET /api/twoFactorSmsController/loggedUserMaskedMobile */
  getLoggedUserMaskedMobile(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/loggedUserMaskedMobile');
  }

  /** GET /api/twoFactorSmsController/loggedUserMobileVerifiedAt */
  getLoggedUserMobileVerifiedAt(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/loggedUserMobileVerifiedAt');
  }

  /** GET /api/twoFactorSmsController/loggedUserStaffMobileMasked */
  getLoggedUserStaffMobileMasked(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/loggedUserStaffMobileMasked');
  }

  /** GET /api/twoFactorSmsController/loginMobileInput */
  getLoginMobileInput(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/loginMobileInput');
  }

  /** GET /api/twoFactorSmsController/maskedMobile */
  getMaskedMobile(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/maskedMobile');
  }

  /** GET /api/twoFactorSmsController/mobileCode */
  getMobileCode(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/mobileCode');
  }

  /** GET /api/twoFactorSmsController/mobileInput */
  getMobileInput(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/mobileInput');
  }

  /** GET /api/twoFactorSmsController/mobileSentToMasked */
  getMobileSentToMasked(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/mobileSentToMasked');
  }

  /** POST /api/twoFactorSmsController/sendLoginCode */
  sendLoginCode(body: string): Observable<CommandAnswer> {
    return this.http.post<CommandAnswer>('/api/twoFactorSmsController/sendLoginCode', body);
  }

  /** POST /api/twoFactorSmsController/sendMobileVerificationCode */
  sendMobileVerificationCode(body: string): Observable<CommandAnswer> {
    return this.http.post<CommandAnswer>('/api/twoFactorSmsController/sendMobileVerificationCode', body);
  }

  /** POST /api/twoFactorSmsController/sendSetupProofCode */
  sendSetupProofCode(body: string): Observable<CommandAnswer> {
    return this.http.post<CommandAnswer>('/api/twoFactorSmsController/sendSetupProofCode', body);
  }

  /** GET /api/twoFactorSmsController/setupProofCode */
  getSetupProofCode(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/setupProofCode');
  }

  /** GET /api/twoFactorSmsController/setupProofSentToMasked */
  getSetupProofSentToMasked(): Observable<string> {
    return this.http.get<string>('/api/twoFactorSmsController/setupProofSentToMasked');
  }

  /** POST /api/twoFactorSmsController/startMobileVerification */
  startMobileVerification(body: string): Observable<void> {
    return this.http.post<void>('/api/twoFactorSmsController/startMobileVerification', body);
  }

  /** POST /api/twoFactorSmsController/useAuthenticator */
  useAuthenticator(body: string): Observable<void> {
    return this.http.post<void>('/api/twoFactorSmsController/useAuthenticator', body);
  }

  /** POST /api/twoFactorSmsController/verifyLoginCode */
  verifyLoginCode(body: string): Observable<void> {
    return this.http.post<void>('/api/twoFactorSmsController/verifyLoginCode', body);
  }
}
