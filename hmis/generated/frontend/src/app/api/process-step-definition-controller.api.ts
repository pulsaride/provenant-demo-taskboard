// Typed client of the REST endpoints that replace the JSF backing bean `processStepDefinitionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ProcessStepDefinitionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/processStepDefinitionController/navigateToManageProcessStepDefinitions */
  navigateToManageProcessStepDefinitions(): Observable<void> {
    return this.http.post<void>('/api/processStepDefinitionController/navigateToManageProcessStepDefinitions', null);
  }
}
