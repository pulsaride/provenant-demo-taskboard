// Typed client of the REST endpoints that replace the JSF backing bean `viewScopeDataTransferController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ViewScopeDataTransferControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/viewScopeDataTransferController/makeAdminFeesAsPreviousPage */
  makeAdminFeesAsPreviousPage(): Observable<void> {
    return this.http.post<void>('/api/viewScopeDataTransferController/makeAdminFeesAsPreviousPage', null);
  }
}
