// Typed client of the REST endpoints that replace the JSF backing bean `templateComponentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TemplateComponentControllerCurrentView, TemplateComponentControllerSaveCurrentRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TemplateComponentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/templateComponentController/current */
  getCurrent(): Observable<TemplateComponentControllerCurrentView> {
    return this.http.get<TemplateComponentControllerCurrentView>('/api/templateComponentController/current');
  }

  /** POST /api/templateComponentController/navigateToAddNewTemplateComponent */
  navigateToAddNewTemplateComponent(): Observable<void> {
    return this.http.post<void>('/api/templateComponentController/navigateToAddNewTemplateComponent', null);
  }

  /** POST /api/templateComponentController/navigateToEditTemplateComponent */
  navigateToEditTemplateComponent(): Observable<void> {
    return this.http.post<void>('/api/templateComponentController/navigateToEditTemplateComponent', null);
  }

  /** POST /api/templateComponentController/navigateToListTemplateComponent */
  navigateToListTemplateComponent(): Observable<void> {
    return this.http.post<void>('/api/templateComponentController/navigateToListTemplateComponent', null);
  }

  /** POST /api/templateComponentController/saveCurrent */
  saveCurrent(body: TemplateComponentControllerSaveCurrentRequest): Observable<void> {
    return this.http.post<void>('/api/templateComponentController/saveCurrent', body);
  }
}
