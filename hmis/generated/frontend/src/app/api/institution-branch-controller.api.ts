// Typed client of the REST endpoints that replace the JSF backing bean `institutionBranchController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InstitutionBranchControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/institutionBranchController/selectedBranchId */
  getSelectedBranchId(): Observable<number> {
    return this.http.get<number>('/api/institutionBranchController/selectedBranchId');
  }
}
