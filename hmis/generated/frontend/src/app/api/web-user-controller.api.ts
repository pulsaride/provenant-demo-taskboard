// Typed client of the REST endpoints that replace the JSF backing bean `webUserController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Dashboard, LoginPage, WebUserControllerWebUserDashboardsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WebUserControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/webUserController/addStaffCodesFromUserCodes */
  addStaffCodesFromUserCodes(): Observable<void> {
    return this.http.post<void>('/api/webUserController/addStaffCodesFromUserCodes', null);
  }

  /** POST /api/webUserController/addStaffStaffCodesFromCodes */
  addStaffStaffCodesFromCodes(): Observable<void> {
    return this.http.post<void>('/api/webUserController/addStaffStaffCodesFromCodes', null);
  }

  /** POST /api/webUserController/addWebUserCodesFromUserNames */
  addWebUserCodesFromUserNames(): Observable<void> {
    return this.http.post<void>('/api/webUserController/addWebUserCodesFromUserNames', null);
  }

  /** POST /api/webUserController/addWebUserDashboard */
  addWebUserDashboard(body: Dashboard): Observable<void> {
    return this.http.post<void>('/api/webUserController/addWebUserDashboard', body);
  }

  /** POST /api/webUserController/backToManageSignatureType */
  backToManageSignatureType(): Observable<void> {
    return this.http.post<void>('/api/webUserController/backToManageSignatureType', null);
  }

  /** POST /api/webUserController/backToViewUsers */
  backToViewUsers(): Observable<void> {
    return this.http.post<void>('/api/webUserController/backToViewUsers', null);
  }

  /** POST /api/webUserController/cancelRetirement */
  cancelRetirement(): Observable<void> {
    return this.http.post<void>('/api/webUserController/cancelRetirement', null);
  }

  /** GET /api/webUserController/completeUser */
  getCompleteUser(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/webUserController/completeUser', { params: query(params) });
  }

  /** GET /api/webUserController/createOnlyUser */
  getCreateOnlyUser(): Observable<boolean> {
    return this.http.get<boolean>('/api/webUserController/createOnlyUser');
  }

  /** GET /api/webUserController/createOnlyUserForExsistingUser */
  getCreateOnlyUserForExsistingUser(): Observable<boolean> {
    return this.http.get<boolean>('/api/webUserController/createOnlyUserForExsistingUser');
  }

  /** POST /api/webUserController/createWebUserDrawers */
  createWebUserDrawers(): Observable<void> {
    return this.http.post<void>('/api/webUserController/createWebUserDrawers', null);
  }

  /** GET /api/webUserController/dashboard */
  getDashboard(): Observable<Dashboard> {
    return this.http.get<Dashboard>('/api/webUserController/dashboard');
  }

  /** GET /api/webUserController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/webUserController/items');
  }

  /** GET /api/webUserController/loginPage */
  getLoginPage(): Observable<LoginPage> {
    return this.http.get<LoginPage>('/api/webUserController/loginPage');
  }

  /** POST /api/webUserController/navigateToAddNewUser */
  navigateToAddNewUser(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToAddNewUser', null);
  }

  /** POST /api/webUserController/navigateToEditPasswordByAdmin */
  navigateToEditPasswordByAdmin(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToEditPasswordByAdmin', null);
  }

  /** POST /api/webUserController/navigateToEditUser */
  navigateToEditUser(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToEditUser', null);
  }

  /** POST /api/webUserController/navigateToListRetiredUsers */
  navigateToListRetiredUsers(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToListRetiredUsers', null);
  }

  /** POST /api/webUserController/navigateToListUsers */
  navigateToListUsers(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToListUsers', null);
  }

  /** POST /api/webUserController/navigateToManageDepartments */
  navigateToManageDepartments(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageDepartments', null);
  }

  /** POST /api/webUserController/navigateToManagePaymentSchemes */
  navigateToManagePaymentSchemes(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManagePaymentSchemes', null);
  }

  /** POST /api/webUserController/navigateToManagePrivileges */
  navigateToManagePrivileges(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManagePrivileges', null);
  }

  /** POST /api/webUserController/navigateToManageRoutes */
  navigateToManageRoutes(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageRoutes', null);
  }

  /** POST /api/webUserController/navigateToManageSignature */
  navigateToManageSignature(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageSignature', null);
  }

  /** POST /api/webUserController/navigateToManageStaff */
  navigateToManageStaff(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageStaff', null);
  }

  /** POST /api/webUserController/navigateToManageUserIcons */
  navigateToManageUserIcons(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageUserIcons', null);
  }

  /** POST /api/webUserController/navigateToManageUserIconsTree */
  navigateToManageUserIconsTree(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageUserIconsTree', null);
  }

  /** POST /api/webUserController/navigateToManageUserRole */
  navigateToManageUserRole(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageUserRole', null);
  }

  /** POST /api/webUserController/navigateToManageUserSubscriptions */
  navigateToManageUserSubscriptions(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageUserSubscriptions', null);
  }

  /** POST /api/webUserController/navigateToManageUsers */
  navigateToManageUsers(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageUsers', null);
  }

  /** POST /api/webUserController/navigateToManageUsersWithoutStaff */
  navigateToManageUsersWithoutStaff(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToManageUsersWithoutStaff', null);
  }

  /** POST /api/webUserController/navigateToRemoveMultipleUsers */
  navigateToRemoveMultipleUsers(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToRemoveMultipleUsers', null);
  }

  /** POST /api/webUserController/navigateToSelectedSignatureType */
  navigateToSelectedSignatureType(): Observable<void> {
    return this.http.post<void>('/api/webUserController/navigateToSelectedSignatureType', null);
  }

  /** GET /api/webUserController/output */
  getOutput(): Observable<string> {
    return this.http.get<string>('/api/webUserController/output');
  }

  /** POST /api/webUserController/removeMultipleUsers */
  removeMultipleUsers(): Observable<void> {
    return this.http.post<void>('/api/webUserController/removeMultipleUsers', null);
  }

  /** POST /api/webUserController/removeUser */
  removeUser(): Observable<void> {
    return this.http.post<void>('/api/webUserController/removeUser', null);
  }

  /** POST /api/webUserController/removeWebUserDashboard */
  removeWebUserDashboard(body: Dashboard): Observable<void> {
    return this.http.post<void>('/api/webUserController/removeWebUserDashboard', body);
  }

  /** GET /api/webUserController/selectText */
  getSelectText(): Observable<string> {
    return this.http.get<string>('/api/webUserController/selectText');
  }

  /** GET /api/webUserController/skipDevelopersPrivilege */
  getSkipDevelopersPrivilege(): Observable<boolean> {
    return this.http.get<boolean>('/api/webUserController/skipDevelopersPrivilege');
  }

  /** POST /api/webUserController/toManageDashboards */
  toManageDashboards(): Observable<void> {
    return this.http.post<void>('/api/webUserController/toManageDashboards', null);
  }

  /** POST /api/webUserController/toManageDrawers */
  toManageDrawers(): Observable<void> {
    return this.http.post<void>('/api/webUserController/toManageDrawers', null);
  }

  /** POST /api/webUserController/toManageSignature */
  toManageSignature(): Observable<void> {
    return this.http.post<void>('/api/webUserController/toManageSignature', null);
  }

  /** POST /api/webUserController/toManageUserPreferences */
  toManageUserPreferences(): Observable<void> {
    return this.http.post<void>('/api/webUserController/toManageUserPreferences', null);
  }

  /** GET /api/webUserController/webUserDashboards */
  getWebUserDashboards(): Observable<WebUserControllerWebUserDashboardsView[]> {
    return this.http.get<WebUserControllerWebUserDashboardsView[]>('/api/webUserController/webUserDashboards');
  }
}
