// Typed client of the REST endpoints that replace the JSF backing bean `theatreController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TheatreControllerDeleteRequest, TheatreControllerPrepareAddRequest, TheatreControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TheatreControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/theatreController/delete */
  delete(body: TheatreControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/theatreController/delete', body);
  }

  /** GET /api/theatreController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/theatreController/items');
  }

  /** POST /api/theatreController/prepareAdd */
  prepareAdd(body: TheatreControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/theatreController/prepareAdd', body);
  }

  /** POST /api/theatreController/saveSelected */
  saveSelected(body: TheatreControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/theatreController/saveSelected', body);
  }
}
