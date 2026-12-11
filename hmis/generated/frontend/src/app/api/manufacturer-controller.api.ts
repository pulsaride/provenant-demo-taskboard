// Typed client of the REST endpoints that replace the JSF backing bean `manufacturerController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ManufacturerControllerDeleteRequest, ManufacturerControllerPrepareAddRequest, ManufacturerControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ManufacturerControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/manufacturerController/delete */
  delete(body: ManufacturerControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/manufacturerController/delete', body);
  }

  /** POST /api/manufacturerController/prepareAdd */
  prepareAdd(body: ManufacturerControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/manufacturerController/prepareAdd', body);
  }

  /** POST /api/manufacturerController/saveSelected */
  saveSelected(body: ManufacturerControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/manufacturerController/saveSelected', body);
  }
}
