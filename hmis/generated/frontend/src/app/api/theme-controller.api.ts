// Typed client of the REST endpoints that replace the JSF backing bean `themeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ThemeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/themeController/navigateToChangeOwnTheme */
  navigateToChangeOwnTheme(): Observable<void> {
    return this.http.post<void>('/api/themeController/navigateToChangeOwnTheme', null);
  }

  /** POST /api/themeController/saveTheme */
  saveTheme(body: string): Observable<void> {
    return this.http.post<void>('/api/themeController/saveTheme', body);
  }

  /** GET /api/themeController/theme */
  getTheme(): Observable<string> {
    return this.http.get<string>('/api/themeController/theme');
  }
}
