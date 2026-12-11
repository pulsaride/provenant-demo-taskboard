// Typed client of the REST endpoints that replace the JSF backing bean `webUserRoleUserController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WebUserRoleUserControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/webUserRoleUserController/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/webUserRoleUserController/departments');
  }

  /** GET /api/webUserRoleUserController/users */
  getUsers(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/webUserRoleUserController/users');
  }
}
