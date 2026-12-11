// Typed client of the REST endpoints that replace the JSF backing bean `processDefinitionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProcessDefinitionControllerAddNewProcessRequest, ProcessDefinitionControllerResetRequest, ProcessDefinitionControllerSaveOrUpdateProcessRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ProcessDefinitionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/processDefinitionController/addNewProcess */
  addNewProcess(body: ProcessDefinitionControllerAddNewProcessRequest): Observable<void> {
    return this.http.post<void>('/api/processDefinitionController/addNewProcess', body);
  }

  /** POST /api/processDefinitionController/navigateToManageProcessDefinitions */
  navigateToManageProcessDefinitions(): Observable<void> {
    return this.http.post<void>('/api/processDefinitionController/navigateToManageProcessDefinitions', null);
  }

  /** POST /api/processDefinitionController/reset */
  reset(body: ProcessDefinitionControllerResetRequest): Observable<void> {
    return this.http.post<void>('/api/processDefinitionController/reset', body);
  }

  /** POST /api/processDefinitionController/saveOrUpdateProcess */
  saveOrUpdateProcess(body: ProcessDefinitionControllerSaveOrUpdateProcessRequest): Observable<void> {
    return this.http.post<void>('/api/processDefinitionController/saveOrUpdateProcess', body);
  }
}
