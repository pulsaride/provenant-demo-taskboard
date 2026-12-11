// Typed client of the REST endpoints that replace the JSF backing bean `pageAdminController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PageAdminControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/pageAdminController/navigateBackToPage */
  navigateBackToPage(): Observable<void> {
    return this.http.post<void>('/api/pageAdminController/navigateBackToPage', null);
  }

  /** POST /api/pageAdminController/navigateToDepartmentConfigManagement */
  navigateToDepartmentConfigManagement(): Observable<void> {
    return this.http.post<void>('/api/pageAdminController/navigateToDepartmentConfigManagement', null);
  }

  /** POST /api/pageAdminController/navigateToPageSpecificConfigManagement */
  navigateToPageSpecificConfigManagement(): Observable<void> {
    return this.http.post<void>('/api/pageAdminController/navigateToPageSpecificConfigManagement', null);
  }

  /** POST /api/pageAdminController/navigateToPageSpecificPrivilegeManagement */
  navigateToPageSpecificPrivilegeManagement(): Observable<void> {
    return this.http.post<void>('/api/pageAdminController/navigateToPageSpecificPrivilegeManagement', null);
  }
}
