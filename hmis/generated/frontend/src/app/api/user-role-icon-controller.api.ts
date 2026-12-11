// Typed client of the REST endpoints that replace the JSF backing bean `userRoleIconController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Icon, UserRoleIconControllerUserIconsView, UserRoleIconControllerUserRoleView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UserRoleIconControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/userRoleIconController/addUserRoleIcon */
  addUserRoleIcon(body: Icon): Observable<void> {
    return this.http.post<void>('/api/userRoleIconController/addUserRoleIcon', body);
  }

  /** POST /api/userRoleIconController/fillUserRoleIcon */
  fillUserRoleIcon(body: Icon): Observable<void> {
    return this.http.post<void>('/api/userRoleIconController/fillUserRoleIcon', body);
  }

  /** GET /api/userRoleIconController/icon */
  getIcon(): Observable<Icon> {
    return this.http.get<Icon>('/api/userRoleIconController/icon');
  }

  /** POST /api/userRoleIconController/moveSelectedUserIconDown */
  moveSelectedUserIconDown(body: Icon): Observable<void> {
    return this.http.post<void>('/api/userRoleIconController/moveSelectedUserIconDown', body);
  }

  /** POST /api/userRoleIconController/moveSelectedUserIconUp */
  moveSelectedUserIconUp(body: Icon): Observable<void> {
    return this.http.post<void>('/api/userRoleIconController/moveSelectedUserIconUp', body);
  }

  /** POST /api/userRoleIconController/removeUserIcon */
  removeUserIcon(body: Icon): Observable<void> {
    return this.http.post<void>('/api/userRoleIconController/removeUserIcon', body);
  }

  /** GET /api/userRoleIconController/userIcons */
  getUserIcons(): Observable<UserRoleIconControllerUserIconsView[]> {
    return this.http.get<UserRoleIconControllerUserIconsView[]>('/api/userRoleIconController/userIcons');
  }

  /** GET /api/userRoleIconController/userRole */
  getUserRole(): Observable<UserRoleIconControllerUserRoleView> {
    return this.http.get<UserRoleIconControllerUserRoleView>('/api/userRoleIconController/userRole');
  }
}
