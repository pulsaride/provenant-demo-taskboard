// Typed client of the REST endpoints that replace the JSF backing bean `userPrivilageController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserPrivilageControllerFilterPrivilegesRequest, UserPrivilageControllerSavePrivilegesRequest, UserPrivilageControllerWebUserRoleView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UserPrivilageControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/userPrivilageController/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/userPrivilageController/departments');
  }

  /** POST /api/userPrivilageController/fillUserRolePrivileges */
  fillUserRolePrivileges(): Observable<void> {
    return this.http.post<void>('/api/userPrivilageController/fillUserRolePrivileges', null);
  }

  /** POST /api/userPrivilageController/filterPrivileges */
  filterPrivileges(body: UserPrivilageControllerFilterPrivilegesRequest): Observable<void> {
    return this.http.post<void>('/api/userPrivilageController/filterPrivileges', body);
  }

  /** POST /api/userPrivilageController/savePrivileges */
  savePrivileges(body: UserPrivilageControllerSavePrivilegesRequest): Observable<void> {
    return this.http.post<void>('/api/userPrivilageController/savePrivileges', body);
  }

  /** POST /api/userPrivilageController/saveUserRolePrivileges */
  saveUserRolePrivileges(): Observable<void> {
    return this.http.post<void>('/api/userPrivilageController/saveUserRolePrivileges', null);
  }

  /** GET /api/userPrivilageController/searchText */
  getSearchText(): Observable<string> {
    return this.http.get<string>('/api/userPrivilageController/searchText');
  }

  /** GET /api/userPrivilageController/webUserRole */
  getWebUserRole(): Observable<UserPrivilageControllerWebUserRoleView> {
    return this.http.get<UserPrivilageControllerWebUserRoleView>('/api/userPrivilageController/webUserRole');
  }
}
