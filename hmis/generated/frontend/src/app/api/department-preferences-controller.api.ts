// Typed client of the REST endpoints that replace the JSF backing bean `departmentPreferencesController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DepartmentPreferencesControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/departmentPreferencesController/loggedUserDepartmentName */
  getLoggedUserDepartmentName(): Observable<string> {
    return this.http.get<string>('/api/departmentPreferencesController/loggedUserDepartmentName');
  }

  /** POST /api/departmentPreferencesController/resetToDefaults */
  resetToDefaults(): Observable<void> {
    return this.http.post<void>('/api/departmentPreferencesController/resetToDefaults', null);
  }
}
