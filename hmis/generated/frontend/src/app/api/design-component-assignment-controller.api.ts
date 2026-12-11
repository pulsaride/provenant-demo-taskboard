// Typed client of the REST endpoints that replace the JSF backing bean `designComponentAssignmentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DesignComponentAssignmentControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DesignComponentAssignmentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/designComponentAssignmentController/items */
  getItems(): Observable<DesignComponentAssignmentControllerItemsView[]> {
    return this.http.get<DesignComponentAssignmentControllerItemsView[]>('/api/designComponentAssignmentController/items');
  }
}
