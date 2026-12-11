// Typed client of the REST endpoints that replace the JSF backing bean `userRoleManagementController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserRoleManagementControllerCurrentUserView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UserRoleManagementControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/userRoleManagementController/allDepartments */
  getAllDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/userRoleManagementController/allDepartments');
  }

  /** GET /api/userRoleManagementController/aspectIcons */
  getAspectIcons(): Observable<boolean> {
    return this.http.get<boolean>('/api/userRoleManagementController/aspectIcons');
  }

  /** GET /api/userRoleManagementController/aspectLoginPage */
  getAspectLoginPage(): Observable<boolean> {
    return this.http.get<boolean>('/api/userRoleManagementController/aspectLoginPage');
  }

  /** GET /api/userRoleManagementController/aspectPrivileges */
  getAspectPrivileges(): Observable<boolean> {
    return this.http.get<boolean>('/api/userRoleManagementController/aspectPrivileges');
  }

  /** GET /api/userRoleManagementController/aspectSubscriptions */
  getAspectSubscriptions(): Observable<boolean> {
    return this.http.get<boolean>('/api/userRoleManagementController/aspectSubscriptions');
  }

  /** GET /api/userRoleManagementController/currentUser */
  getCurrentUser(): Observable<UserRoleManagementControllerCurrentUserView> {
    return this.http.get<UserRoleManagementControllerCurrentUserView>('/api/userRoleManagementController/currentUser');
  }

  /** POST /api/userRoleManagementController/navigateToBulkRoleOperations */
  navigateToBulkRoleOperations(): Observable<void> {
    return this.http.post<void>('/api/userRoleManagementController/navigateToBulkRoleOperations', null);
  }

  /** GET /api/userRoleManagementController/previewText */
  getPreviewText(): Observable<string> {
    return this.http.get<string>('/api/userRoleManagementController/previewText');
  }

  /** GET /api/userRoleManagementController/roles */
  getRoles(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/userRoleManagementController/roles');
  }

  /** GET /api/userRoleManagementController/updateUserRole */
  getUpdateUserRole(): Observable<boolean> {
    return this.http.get<boolean>('/api/userRoleManagementController/updateUserRole');
  }
}
