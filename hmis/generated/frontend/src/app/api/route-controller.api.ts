// Typed client of the REST endpoints that replace the JSF backing bean `routeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RouteControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/routeController/manageRoutes */
  manageRoutes(): Observable<void> {
    return this.http.post<void>('/api/routeController/manageRoutes', null);
  }

  /** POST /api/routeController/toAddNewRoute */
  toAddNewRoute(): Observable<void> {
    return this.http.post<void>('/api/routeController/toAddNewRoute', null);
  }

  /** POST /api/routeController/toEditRoute */
  toEditRoute(): Observable<void> {
    return this.http.post<void>('/api/routeController/toEditRoute', null);
  }

  /** POST /api/routeController/toListRoutes */
  toListRoutes(): Observable<void> {
    return this.http.post<void>('/api/routeController/toListRoutes', null);
  }
}
