// Typed client of the REST endpoints that replace the JSF backing bean `processController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProcessControllerProcessStepDefinitionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ProcessControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/processController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/processController/fromDate');
  }

  /** POST /api/processController/navigateToListProcesses */
  navigateToListProcesses(): Observable<void> {
    return this.http.post<void>('/api/processController/navigateToListProcesses', null);
  }

  /** POST /api/processController/navigateToProcessIndex */
  navigateToProcessIndex(): Observable<void> {
    return this.http.post<void>('/api/processController/navigateToProcessIndex', null);
  }

  /** POST /api/processController/navigateToStartNewProcessInstance */
  navigateToStartNewProcessInstance(): Observable<void> {
    return this.http.post<void>('/api/processController/navigateToStartNewProcessInstance', null);
  }

  /** GET /api/processController/processStepActionTypes */
  getProcessStepActionTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/processController/processStepActionTypes');
  }

  /** GET /api/processController/processStepDefinition */
  getProcessStepDefinition(): Observable<ProcessControllerProcessStepDefinitionView> {
    return this.http.get<ProcessControllerProcessStepDefinitionView>('/api/processController/processStepDefinition');
  }

  /** GET /api/processController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/processController/toDate');
  }
}
