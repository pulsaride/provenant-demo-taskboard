// Typed client of the REST endpoints that replace the JSF backing bean `webLanguageController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WebLanguage } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WebLanguageControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/webLanguageController/saveSelected */
  saveSelected(body: WebLanguage): Observable<void> {
    return this.http.post<void>('/api/webLanguageController/saveSelected', body);
  }

  /** POST /api/webLanguageController/toAddNewWebLanguage */
  toAddNewWebLanguage(): Observable<void> {
    return this.http.post<void>('/api/webLanguageController/toAddNewWebLanguage', null);
  }

  /** POST /api/webLanguageController/toDeleteWebLanguage */
  toDeleteWebLanguage(): Observable<void> {
    return this.http.post<void>('/api/webLanguageController/toDeleteWebLanguage', null);
  }

  /** POST /api/webLanguageController/toEditWebLanguage */
  toEditWebLanguage(): Observable<void> {
    return this.http.post<void>('/api/webLanguageController/toEditWebLanguage', null);
  }

  /** POST /api/webLanguageController/toListWebLanguage */
  toListWebLanguage(): Observable<void> {
    return this.http.post<void>('/api/webLanguageController/toListWebLanguage', null);
  }
}
