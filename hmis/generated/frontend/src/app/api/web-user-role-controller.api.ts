// Typed client of the REST endpoints that replace the JSF backing bean `webUserRoleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WebUserRoleControllerDeleteCurrentRequest, WebUserRoleControllerNavigateToManageWebUserRoleIconsRequest, WebUserRoleControllerNavigateToManageWebUserRolePrivilegesRequest, WebUserRoleControllerNavigateToManageWebUserTriggerSubscriptionsRequest, WebUserRoleControllerSaveCurrentRequest, WebUserRoleControllerToAddNewUserRoleRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WebUserRoleControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/webUserRoleController/deleteCurrent */
  deleteCurrent(body: WebUserRoleControllerDeleteCurrentRequest): Observable<void> {
    return this.http.post<void>('/api/webUserRoleController/deleteCurrent', body);
  }

  /** GET /api/webUserRoleController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/webUserRoleController/items');
  }

  /** POST /api/webUserRoleController/navigateToManageWebUserRoleIcons */
  navigateToManageWebUserRoleIcons(body: WebUserRoleControllerNavigateToManageWebUserRoleIconsRequest): Observable<void> {
    return this.http.post<void>('/api/webUserRoleController/navigateToManageWebUserRoleIcons', body);
  }

  /** POST /api/webUserRoleController/navigateToManageWebUserRolePrivileges */
  navigateToManageWebUserRolePrivileges(body: WebUserRoleControllerNavigateToManageWebUserRolePrivilegesRequest): Observable<void> {
    return this.http.post<void>('/api/webUserRoleController/navigateToManageWebUserRolePrivileges', body);
  }

  /** POST /api/webUserRoleController/navigateToManageWebUserRoles */
  navigateToManageWebUserRoles(): Observable<void> {
    return this.http.post<void>('/api/webUserRoleController/navigateToManageWebUserRoles', null);
  }

  /** POST /api/webUserRoleController/navigateToManageWebUserTriggerSubscriptions */
  navigateToManageWebUserTriggerSubscriptions(body: WebUserRoleControllerNavigateToManageWebUserTriggerSubscriptionsRequest): Observable<void> {
    return this.http.post<void>('/api/webUserRoleController/navigateToManageWebUserTriggerSubscriptions', body);
  }

  /** POST /api/webUserRoleController/saveCurrent */
  saveCurrent(body: WebUserRoleControllerSaveCurrentRequest): Observable<void> {
    return this.http.post<void>('/api/webUserRoleController/saveCurrent', body);
  }

  /** POST /api/webUserRoleController/toAddNewUserRole */
  toAddNewUserRole(body: WebUserRoleControllerToAddNewUserRoleRequest): Observable<void> {
    return this.http.post<void>('/api/webUserRoleController/toAddNewUserRole', body);
  }
}
