// Typed client of the REST endpoints that replace the JSF backing bean `drawerController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DrawerControllerDeleteRequest, DrawerControllerPrepareAddRequest, DrawerControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DrawerControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/drawerController/createDrawers */
  createDrawers(): Observable<void> {
    return this.http.post<void>('/api/drawerController/createDrawers', null);
  }

  /** POST /api/drawerController/delete */
  delete(body: DrawerControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/drawerController/delete', body);
  }

  /** POST /api/drawerController/prepareAdd */
  prepareAdd(body: DrawerControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/drawerController/prepareAdd', body);
  }

  /** POST /api/drawerController/saveSelected */
  saveSelected(body: DrawerControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/drawerController/saveSelected', body);
  }
}
