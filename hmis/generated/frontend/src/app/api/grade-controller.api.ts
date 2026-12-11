// Typed client of the REST endpoints that replace the JSF backing bean `gradeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GradeControllerDeleteRequest, GradeControllerPrepareAddRequest, GradeControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GradeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/gradeController/delete */
  delete(body: GradeControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/gradeController/delete', body);
  }

  /** POST /api/gradeController/prepareAdd */
  prepareAdd(body: GradeControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/gradeController/prepareAdd', body);
  }

  /** POST /api/gradeController/saveSelected */
  saveSelected(body: GradeControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/gradeController/saveSelected', body);
  }
}
