// Typed client of the REST endpoints that replace the JSF backing bean `twoFactorAuthController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TwoFactorAuthControllerAuthLogsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TwoFactorAuthControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/twoFactorAuthController/authLogs */
  getAuthLogs(): Observable<TwoFactorAuthControllerAuthLogsView[]> {
    return this.http.get<TwoFactorAuthControllerAuthLogsView[]>('/api/twoFactorAuthController/authLogs');
  }

  /** POST /api/twoFactorAuthController/cancelLogin */
  cancelLogin(): Observable<void> {
    return this.http.post<void>('/api/twoFactorAuthController/cancelLogin', null);
  }

  /** POST /api/twoFactorAuthController/cancelSelfSetup */
  cancelSelfSetup(): Observable<void> {
    return this.http.post<void>('/api/twoFactorAuthController/cancelSelfSetup', null);
  }

  /** GET /api/twoFactorAuthController/code */
  getCode(): Observable<string> {
    return this.http.get<string>('/api/twoFactorAuthController/code');
  }

  /** POST /api/twoFactorAuthController/confirmSelfSetup */
  confirmSelfSetup(): Observable<void> {
    return this.http.post<void>('/api/twoFactorAuthController/confirmSelfSetup', null);
  }

  /** POST /api/twoFactorAuthController/dismissLockedNotice */
  dismissLockedNotice(): Observable<void> {
    return this.http.post<void>('/api/twoFactorAuthController/dismissLockedNotice', null);
  }

  /** GET /api/twoFactorAuthController/lockedMessage */
  getLockedMessage(): Observable<string> {
    return this.http.get<string>('/api/twoFactorAuthController/lockedMessage');
  }

  /** GET /api/twoFactorAuthController/loggedUserSetupWindowEnd */
  getLoggedUserSetupWindowEnd(): Observable<string> {
    return this.http.get<string>('/api/twoFactorAuthController/loggedUserSetupWindowEnd');
  }

  /** POST /api/twoFactorAuthController/navigateToMyAuthenticator */
  navigateToMyAuthenticator(): Observable<void> {
    return this.http.post<void>('/api/twoFactorAuthController/navigateToMyAuthenticator', null);
  }

  /** GET /api/twoFactorAuthController/pendingUserName */
  getPendingUserName(): Observable<string> {
    return this.http.get<string>('/api/twoFactorAuthController/pendingUserName');
  }

  /** GET /api/twoFactorAuthController/selfSetupCode */
  getSelfSetupCode(): Observable<string> {
    return this.http.get<string>('/api/twoFactorAuthController/selfSetupCode');
  }

  /** GET /api/twoFactorAuthController/setupBlockedMessage */
  getSetupBlockedMessage(): Observable<string> {
    return this.http.get<string>('/api/twoFactorAuthController/setupBlockedMessage');
  }

  /** POST /api/twoFactorAuthController/startSelfSetup */
  startSelfSetup(): Observable<void> {
    return this.http.post<void>('/api/twoFactorAuthController/startSelfSetup', null);
  }

  /** POST /api/twoFactorAuthController/verifyLoginCode */
  verifyLoginCode(): Observable<void> {
    return this.http.post<void>('/api/twoFactorAuthController/verifyLoginCode', null);
  }
}
