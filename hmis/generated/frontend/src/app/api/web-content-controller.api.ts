// Typed client of the REST endpoints that replace the JSF backing bean `webContentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WebContentControllerItemsView, WebContentControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WebContentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/webContentController/items */
  getItems(): Observable<WebContentControllerItemsView[]> {
    return this.http.get<WebContentControllerItemsView[]>('/api/webContentController/items');
  }

  /** POST /api/webContentController/makeSelectedLanguageAsDisplayLanguage */
  makeSelectedLanguageAsDisplayLanguage(): Observable<void> {
    return this.http.post<void>('/api/webContentController/makeSelectedLanguageAsDisplayLanguage', null);
  }

  /** POST /api/webContentController/saveSelected */
  saveSelected(body: WebContentControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/webContentController/saveSelected', body);
  }

  /** POST /api/webContentController/toAddNewLongWebContent */
  toAddNewLongWebContent(): Observable<void> {
    return this.http.post<void>('/api/webContentController/toAddNewLongWebContent', null);
  }

  /** POST /api/webContentController/toAddNewShortWebContent */
  toAddNewShortWebContent(): Observable<void> {
    return this.http.post<void>('/api/webContentController/toAddNewShortWebContent', null);
  }

  /** POST /api/webContentController/toAddNewWebContent */
  toAddNewWebContent(): Observable<void> {
    return this.http.post<void>('/api/webContentController/toAddNewWebContent', null);
  }

  /** POST /api/webContentController/toEditWebContent */
  toEditWebContent(): Observable<void> {
    return this.http.post<void>('/api/webContentController/toEditWebContent', null);
  }

  /** POST /api/webContentController/toListWebContent */
  toListWebContent(): Observable<void> {
    return this.http.post<void>('/api/webContentController/toListWebContent', null);
  }
}
