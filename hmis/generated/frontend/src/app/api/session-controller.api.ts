// Typed client of the REST endpoints that replace the JSF backing bean `sessionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommandAnswer } from '../ui/dialog-host';
import { SessionControllerAcceptOnlineBookingForAllSessionsRequest, SessionControllerApplicationPreferenceView, SessionControllerChangePasswordRequest, SessionControllerCreateFirstLoginRequest, SessionControllerCurrentPreferenceView, SessionControllerFillCurrentPreferencesRequest, SessionControllerGenerateOpdBillTemplateRequest, SessionControllerLoggedPreferenceView, SessionControllerLoggedSiteView, SessionControllerLoginActionWithoutDepartmentRequest, SessionControllerLoginForChannelingTabViewRequest, SessionControllerSelectDepartmentForChannelingTabViewRequest, SessionControllerSelectDepartmentRequest, SessionControllerUserPreferenceView } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class SessionControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/sessionController/acceptOnlineBookingForAllSessions */
  acceptOnlineBookingForAllSessions(body: SessionControllerAcceptOnlineBookingForAllSessionsRequest): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/acceptOnlineBookingForAllSessions', body, { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/applicationPreference */
  getApplicationPreference(): Observable<SessionControllerApplicationPreferenceView> {
    return this.conversation.call((headers) => this.http.get<SessionControllerApplicationPreferenceView>('/api/sessionController/applicationPreference', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/billNo */
  getBillNo(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/billNo', { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/changePassword */
  changePassword(body: SessionControllerChangePasswordRequest): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/changePassword', body, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/createFirstLogin */
  createFirstLogin(body: SessionControllerCreateFirstLoginRequest): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/createFirstLogin', body, { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/currentDate */
  getCurrentDate(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/currentDate', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/currentPreference */
  getCurrentPreference(): Observable<SessionControllerCurrentPreferenceView> {
    return this.conversation.call((headers) => this.http.get<SessionControllerCurrentPreferenceView>('/api/sessionController/currentPreference', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/departmentName */
  getDepartmentName(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/departmentName', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/email */
  getEmail(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/email', { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/fillCurrentPreferences */
  fillCurrentPreferences(body: SessionControllerFillCurrentPreferencesRequest): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/fillCurrentPreferences', body, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/generateOpdBillTemplate */
  generateOpdBillTemplate(body: SessionControllerGenerateOpdBillTemplateRequest): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/generateOpdBillTemplate', body, { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/institutionName */
  getInstitutionName(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/institutionName', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/loggableDepartments */
  getLoggableDepartments(): Observable<Record<string, string>[]> {
    return this.conversation.call((headers) => this.http.get<Record<string, string>[]>('/api/sessionController/loggableDepartments', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/loggableSubDepartments */
  getLoggableSubDepartments(): Observable<Record<string, string>[]> {
    return this.conversation.call((headers) => this.http.get<Record<string, string>[]>('/api/sessionController/loggableSubDepartments', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/loggedPreference */
  getLoggedPreference(): Observable<SessionControllerLoggedPreferenceView> {
    return this.conversation.call((headers) => this.http.get<SessionControllerLoggedPreferenceView>('/api/sessionController/loggedPreference', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/loggedSite */
  getLoggedSite(): Observable<SessionControllerLoggedSiteView> {
    return this.conversation.call((headers) => this.http.get<SessionControllerLoggedSiteView>('/api/sessionController/loggedSite', { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/loginActionWithoutDepartment */
  loginActionWithoutDepartment(body: SessionControllerLoginActionWithoutDepartmentRequest): Observable<CommandAnswer> {
    return this.conversation.call((headers) => this.http.post<CommandAnswer>('/api/sessionController/loginActionWithoutDepartment', body, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/loginForChannelingTabView */
  loginForChannelingTabView(body: SessionControllerLoginForChannelingTabViewRequest): Observable<CommandAnswer> {
    return this.conversation.call((headers) => this.http.post<CommandAnswer>('/api/sessionController/loginForChannelingTabView', body, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/logout */
  logout(): Observable<CommandAnswer> {
    return this.conversation.call((headers) => this.http.post<CommandAnswer>('/api/sessionController/logout', null, { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/logoutPageUrl */
  getLogoutPageUrl(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/logoutPageUrl', { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/navigateToChangePasswordByUser */
  navigateToChangePasswordByUser(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/navigateToChangePasswordByUser', null, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/navigateToLoginPage */
  navigateToLoginPage(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/navigateToLoginPage', null, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/navigateToManageOwnWebUserPreferences */
  navigateToManageOwnWebUserPreferences(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/navigateToManageOwnWebUserPreferences', null, { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/newPersonName */
  getNewPersonName(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/newPersonName', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/newUserName */
  getNewUserName(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/newUserName', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/paginator */
  getPaginator(): Observable<boolean> {
    return this.conversation.call((headers) => this.http.get<boolean>('/api/sessionController/paginator', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/password */
  getPassword(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/password', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/passwordRequirementMessage */
  getPasswordRequirementMessage(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/passwordRequirementMessage', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/phoneNo */
  getPhoneNo(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/phoneNo', { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/saveUserPreferences */
  saveUserPreferences(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/saveUserPreferences', null, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/selectDepartment */
  selectDepartment(body: SessionControllerSelectDepartmentRequest): Observable<CommandAnswer> {
    return this.conversation.call((headers) => this.http.post<CommandAnswer>('/api/sessionController/selectDepartment', body, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/selectDepartmentForChannelingTabView */
  selectDepartmentForChannelingTabView(body: SessionControllerSelectDepartmentForChannelingTabViewRequest): Observable<CommandAnswer> {
    return this.conversation.call((headers) => this.http.post<CommandAnswer>('/api/sessionController/selectDepartmentForChannelingTabView', body, { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/telNo */
  getTelNo(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/telNo', { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/toLoginFromWeb */
  toLoginFromWeb(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/toLoginFromWeb', null, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/toManageApplicationPreferences */
  toManageApplicationPreferences(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/toManageApplicationPreferences', null, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/toManageDepartmentPreferences */
  toManageDepartmentPreferences(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/toManageDepartmentPreferences', null, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/toManageIntitutionPreferences */
  toManageIntitutionPreferences(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/toManageIntitutionPreferences', null, { headers, observe: 'response' }));
  }

  /** POST /api/sessionController/update */
  update(): Observable<void> {
    return this.conversation.call((headers) => this.http.post<void>('/api/sessionController/update', null, { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/userName */
  getUserName(): Observable<string> {
    return this.conversation.call((headers) => this.http.get<string>('/api/sessionController/userName', { headers, observe: 'response' }));
  }

  /** GET /api/sessionController/userPreference */
  getUserPreference(): Observable<SessionControllerUserPreferenceView> {
    return this.conversation.call((headers) => this.http.get<SessionControllerUserPreferenceView>('/api/sessionController/userPreference', { headers, observe: 'response' }));
  }
}
