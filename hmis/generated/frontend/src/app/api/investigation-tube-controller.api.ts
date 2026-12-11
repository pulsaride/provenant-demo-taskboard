// Typed client of the REST endpoints that replace the JSF backing bean `investigationTubeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InvestigationTubeControllerDeleteRequest, InvestigationTubeControllerPrepareAddRequest, InvestigationTubeControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InvestigationTubeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/investigationTubeController/delete */
  delete(body: InvestigationTubeControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/investigationTubeController/delete', body);
  }

  /** POST /api/investigationTubeController/navigateToEditTube */
  navigateToEditTube(): Observable<void> {
    return this.http.post<void>('/api/investigationTubeController/navigateToEditTube', null);
  }

  /** POST /api/investigationTubeController/navigateToManageContainers */
  navigateToManageContainers(): Observable<void> {
    return this.http.post<void>('/api/investigationTubeController/navigateToManageContainers', null);
  }

  /** POST /api/investigationTubeController/prepareAdd */
  prepareAdd(body: InvestigationTubeControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/investigationTubeController/prepareAdd', body);
  }

  /** POST /api/investigationTubeController/saveSelected */
  saveSelected(body: InvestigationTubeControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/investigationTubeController/saveSelected', body);
  }
}
