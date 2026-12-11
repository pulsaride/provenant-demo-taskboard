// Typed client of the REST endpoints that replace the JSF backing bean `importerController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ImporterControllerDeleteRequest, ImporterControllerPrepareAddRequest, ImporterControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ImporterControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/importerController/delete */
  delete(body: ImporterControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/importerController/delete', body);
  }

  /** POST /api/importerController/prepareAdd */
  prepareAdd(body: ImporterControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/importerController/prepareAdd', body);
  }

  /** POST /api/importerController/saveSelected */
  saveSelected(body: ImporterControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/importerController/saveSelected', body);
  }
}
