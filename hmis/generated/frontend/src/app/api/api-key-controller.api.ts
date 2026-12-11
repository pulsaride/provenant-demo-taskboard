// Typed client of the REST endpoints that replace the JSF backing bean `apiKeyController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiKeyControllerCurrentView, ApiKeyControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ApiKeyControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/apiKeyController/apiKeyTypes */
  getApiKeyTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/apiKeyController/apiKeyTypes');
  }

  /** GET /api/apiKeyController/current */
  getCurrent(): Observable<ApiKeyControllerCurrentView> {
    return this.http.get<ApiKeyControllerCurrentView>('/api/apiKeyController/current');
  }

  /** POST /api/apiKeyController/delete */
  delete(): Observable<void> {
    return this.http.post<void>('/api/apiKeyController/delete', null);
  }

  /** GET /api/apiKeyController/items */
  getItems(): Observable<ApiKeyControllerItemsView[]> {
    return this.http.get<ApiKeyControllerItemsView[]>('/api/apiKeyController/items');
  }

  /** POST /api/apiKeyController/toManageMyApiKeys */
  toManageMyApiKeys(): Observable<void> {
    return this.http.post<void>('/api/apiKeyController/toManageMyApiKeys', null);
  }
}
