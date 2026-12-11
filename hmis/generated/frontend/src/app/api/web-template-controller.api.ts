// Typed client of the REST endpoints that replace the JSF backing bean `webTemplateController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WebTemplate, WebTemplateControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WebTemplateControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/webTemplateController/items */
  getItems(): Observable<WebTemplateControllerItemsView[]> {
    return this.http.get<WebTemplateControllerItemsView[]>('/api/webTemplateController/items');
  }

  /** POST /api/webTemplateController/navigateToAddNewTemplate */
  navigateToAddNewTemplate(): Observable<void> {
    return this.http.post<void>('/api/webTemplateController/navigateToAddNewTemplate', null);
  }

  /** POST /api/webTemplateController/navigateToEditTemplate */
  navigateToEditTemplate(): Observable<void> {
    return this.http.post<void>('/api/webTemplateController/navigateToEditTemplate', null);
  }

  /** POST /api/webTemplateController/navigateToListWebTemplates */
  navigateToListWebTemplates(): Observable<void> {
    return this.http.post<void>('/api/webTemplateController/navigateToListWebTemplates', null);
  }

  /** POST /api/webTemplateController/saveCurrent */
  saveCurrent(body: WebTemplate): Observable<void> {
    return this.http.post<void>('/api/webTemplateController/saveCurrent', body);
  }
}
