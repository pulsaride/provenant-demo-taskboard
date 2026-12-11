// Typed client of the REST endpoints that replace the JSF backing bean `defaultServiceDepartmentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DefaultServiceDepartmentControllerDeleteRequest, DefaultServiceDepartmentControllerListDefaultServiceDepartmentsRequest, DefaultServiceDepartmentControllerNavigateToEditDefaultServiceDepartmentRequest, DefaultServiceDepartmentControllerSaveExistingDefaultServiceDepartmentRequest, DefaultServiceDepartmentControllerSaveNewDefaultServiceDepartmentRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DefaultServiceDepartmentControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/defaultServiceDepartmentController/delete */
  delete(body: DefaultServiceDepartmentControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/defaultServiceDepartmentController/delete', body);
  }

  /** POST /api/defaultServiceDepartmentController/listDefaultServiceDepartments */
  listDefaultServiceDepartments(body: DefaultServiceDepartmentControllerListDefaultServiceDepartmentsRequest): Observable<void> {
    return this.http.post<void>('/api/defaultServiceDepartmentController/listDefaultServiceDepartments', body);
  }

  /** POST /api/defaultServiceDepartmentController/navigateToAddNewDefaultServiceDepartment */
  navigateToAddNewDefaultServiceDepartment(): Observable<void> {
    return this.http.post<void>('/api/defaultServiceDepartmentController/navigateToAddNewDefaultServiceDepartment', null);
  }

  /** POST /api/defaultServiceDepartmentController/navigateToEditDefaultServiceDepartment */
  navigateToEditDefaultServiceDepartment(body: DefaultServiceDepartmentControllerNavigateToEditDefaultServiceDepartmentRequest): Observable<void> {
    return this.http.post<void>('/api/defaultServiceDepartmentController/navigateToEditDefaultServiceDepartment', body);
  }

  /** POST /api/defaultServiceDepartmentController/navigateToListDefaultServiceDepartments */
  navigateToListDefaultServiceDepartments(): Observable<void> {
    return this.http.post<void>('/api/defaultServiceDepartmentController/navigateToListDefaultServiceDepartments', null);
  }

  /** POST /api/defaultServiceDepartmentController/saveExistingDefaultServiceDepartment */
  saveExistingDefaultServiceDepartment(body: DefaultServiceDepartmentControllerSaveExistingDefaultServiceDepartmentRequest): Observable<void> {
    return this.http.post<void>('/api/defaultServiceDepartmentController/saveExistingDefaultServiceDepartment', body);
  }

  /** POST /api/defaultServiceDepartmentController/saveNewDefaultServiceDepartment */
  saveNewDefaultServiceDepartment(body: DefaultServiceDepartmentControllerSaveNewDefaultServiceDepartmentRequest): Observable<void> {
    return this.http.post<void>('/api/defaultServiceDepartmentController/saveNewDefaultServiceDepartment', body);
  }
}
