// Typed client of the REST endpoints that replace the JSF backing bean `serviceSessionLeaveController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ServiceSessionLeaveControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/serviceSessionLeaveController/removeLeave */
  getRemoveLeave(): Observable<boolean> {
    return this.http.get<boolean>('/api/serviceSessionLeaveController/removeLeave');
  }
}
