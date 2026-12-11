// Typed client of the REST endpoints that replace the JSF backing bean `departmentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DepartmentControllerDepartmentAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DepartmentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/departmentController/completeDepartments */
  getCompleteDepartments(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/departmentController/completeDepartments', { params: query(params) });
  }

  /** GET /api/departmentController/completeDept */
  getCompleteDept(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/departmentController/completeDept', { params: query(params) });
  }

  /** GET /api/departmentController/completeDeptPharmacy */
  getCompleteDeptPharmacy(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/departmentController/completeDeptPharmacy', { params: query(params) });
  }

  /** POST /api/departmentController/deleteDepartment */
  deleteDepartment(): Observable<void> {
    return this.http.post<void>('/api/departmentController/deleteDepartment', null);
  }

  /** GET /api/departmentController/departmentAuditEvents */
  getDepartmentAuditEvents(): Observable<DepartmentControllerDepartmentAuditEventsView[]> {
    return this.http.get<DepartmentControllerDepartmentAuditEventsView[]>('/api/departmentController/departmentAuditEvents');
  }

  /** GET /api/departmentController/departmentType */
  getDepartmentType(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/departmentController/departmentType');
  }

  /** GET /api/departmentController/departmentsOfInstitutionAndSite */
  getDepartmentsOfInstitutionAndSite(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/departmentController/departmentsOfInstitutionAndSite');
  }

  /** POST /api/departmentController/detectDuplicateDepartments */
  detectDuplicateDepartments(): Observable<void> {
    return this.http.post<void>('/api/departmentController/detectDuplicateDepartments', null);
  }

  /** POST /api/departmentController/fillDepartmentAuditEvents */
  fillDepartmentAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/departmentController/fillDepartmentAuditEvents', null);
  }

  /** POST /api/departmentController/fillSearchItems */
  fillSearchItems(): Observable<void> {
    return this.http.post<void>('/api/departmentController/fillSearchItems', null);
  }

  /** GET /api/departmentController/filterStatusDisplay */
  getFilterStatusDisplay(): Observable<string> {
    return this.http.get<string>('/api/departmentController/filterStatusDisplay');
  }

  /** GET /api/departmentController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/departmentController/institutionDepatrments');
  }

  /** GET /api/departmentController/labs */
  getLabs(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/departmentController/labs');
  }

  /** GET /api/departmentController/logedDepartments */
  getLogedDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/departmentController/logedDepartments');
  }

  /** POST /api/departmentController/navigateToDuplicateDepartments */
  navigateToDuplicateDepartments(): Observable<void> {
    return this.http.post<void>('/api/departmentController/navigateToDuplicateDepartments', null);
  }

  /** POST /api/departmentController/removeSelectedItems */
  removeSelectedItems(): Observable<void> {
    return this.http.post<void>('/api/departmentController/removeSelectedItems', null);
  }

  /** POST /api/departmentController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/departmentController/setFilterToActive', null);
  }

  /** POST /api/departmentController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/departmentController/setFilterToAll', null);
  }

  /** POST /api/departmentController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/departmentController/setFilterToInactive', null);
  }

  /** POST /api/departmentController/toAddNewDepartment */
  toAddNewDepartment(): Observable<void> {
    return this.http.post<void>('/api/departmentController/toAddNewDepartment', null);
  }

  /** POST /api/departmentController/toEditDepartment */
  toEditDepartment(): Observable<void> {
    return this.http.post<void>('/api/departmentController/toEditDepartment', null);
  }

  /** POST /api/departmentController/toListDepartments */
  toListDepartments(): Observable<void> {
    return this.http.post<void>('/api/departmentController/toListDepartments', null);
  }

  /** POST /api/departmentController/toggleDepartmentStatus */
  toggleDepartmentStatus(): Observable<void> {
    return this.http.post<void>('/api/departmentController/toggleDepartmentStatus', null);
  }
}
