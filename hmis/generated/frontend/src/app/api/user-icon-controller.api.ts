// Typed client of the REST endpoints that replace the JSF backing bean `userIconController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Icon, UserIconControllerAddUserIconRequest, UserIconControllerFillDepartmentIconRequest, UserIconControllerFillIconTreeSelectionsRequest, UserIconControllerMoveSelectedUserIconDownRequest, UserIconControllerMoveSelectedUserIconUpRequest, UserIconControllerRemoveUserIconRequest, UserIconControllerSaveIconsFromTreeRequest, UserIconControllerSetDepartmentToLoggedUserRequest, UserIconControllerUserIconsView, UserIconControllerUserView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UserIconControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/userIconController/addUserIcon */
  addUserIcon(body: UserIconControllerAddUserIconRequest): Observable<void> {
    return this.http.post<void>('/api/userIconController/addUserIcon', body);
  }

  /** GET /api/userIconController/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/userIconController/departments');
  }

  /** POST /api/userIconController/fillDepartmentIcon */
  fillDepartmentIcon(body: UserIconControllerFillDepartmentIconRequest): Observable<void> {
    return this.http.post<void>('/api/userIconController/fillDepartmentIcon', body);
  }

  /** POST /api/userIconController/fillIconTreeSelections */
  fillIconTreeSelections(body: UserIconControllerFillIconTreeSelectionsRequest): Observable<void> {
    return this.http.post<void>('/api/userIconController/fillIconTreeSelections', body);
  }

  /** POST /api/userIconController/filterIcons */
  filterIcons(body: string): Observable<void> {
    return this.http.post<void>('/api/userIconController/filterIcons', body);
  }

  /** GET /api/userIconController/icon */
  getIcon(): Observable<Icon> {
    return this.http.get<Icon>('/api/userIconController/icon');
  }

  /** GET /api/userIconController/iconSearchText */
  getIconSearchText(): Observable<string> {
    return this.http.get<string>('/api/userIconController/iconSearchText');
  }

  /** GET /api/userIconController/icons */
  getIcons(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/userIconController/icons');
  }

  /** POST /api/userIconController/moveSelectedUserIconDown */
  moveSelectedUserIconDown(body: UserIconControllerMoveSelectedUserIconDownRequest): Observable<void> {
    return this.http.post<void>('/api/userIconController/moveSelectedUserIconDown', body);
  }

  /** POST /api/userIconController/moveSelectedUserIconUp */
  moveSelectedUserIconUp(body: UserIconControllerMoveSelectedUserIconUpRequest): Observable<void> {
    return this.http.post<void>('/api/userIconController/moveSelectedUserIconUp', body);
  }

  /** POST /api/userIconController/removeUserIcon */
  removeUserIcon(body: UserIconControllerRemoveUserIconRequest): Observable<void> {
    return this.http.post<void>('/api/userIconController/removeUserIcon', body);
  }

  /** POST /api/userIconController/saveIconsFromTree */
  saveIconsFromTree(body: UserIconControllerSaveIconsFromTreeRequest): Observable<void> {
    return this.http.post<void>('/api/userIconController/saveIconsFromTree', body);
  }

  /** POST /api/userIconController/setDepartmentToLoggedUser */
  setDepartmentToLoggedUser(body: UserIconControllerSetDepartmentToLoggedUserRequest): Observable<void> {
    return this.http.post<void>('/api/userIconController/setDepartmentToLoggedUser', body);
  }

  /** GET /api/userIconController/user */
  getUser(): Observable<UserIconControllerUserView> {
    return this.http.get<UserIconControllerUserView>('/api/userIconController/user');
  }

  /** GET /api/userIconController/userIcons */
  getUserIcons(): Observable<UserIconControllerUserIconsView[]> {
    return this.http.get<UserIconControllerUserIconsView[]>('/api/userIconController/userIcons');
  }
}
