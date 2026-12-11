// Typed client of the REST endpoints that replace the JSF backing bean `antibioticController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AntibioticControllerDeleteRequest, AntibioticControllerPrepareAddRequest, AntibioticControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AntibioticControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/antibioticController/delete */
  delete(body: AntibioticControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/antibioticController/delete', body);
  }

  /** POST /api/antibioticController/navigateToManageAntibiotics */
  navigateToManageAntibiotics(): Observable<void> {
    return this.http.post<void>('/api/antibioticController/navigateToManageAntibiotics', null);
  }

  /** POST /api/antibioticController/prepareAdd */
  prepareAdd(body: AntibioticControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/antibioticController/prepareAdd', body);
  }

  /** POST /api/antibioticController/saveSelected */
  saveSelected(body: AntibioticControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/antibioticController/saveSelected', body);
  }

  /** GET /api/antibioticController/selectedItems */
  getSelectedItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/antibioticController/selectedItems');
  }
}
