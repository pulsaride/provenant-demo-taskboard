// Typed client of the REST endpoints that replace the JSF backing bean `storeBhtIssueReturnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreBhtIssueReturnControllerReturnBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreBhtIssueReturnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeBhtIssueReturnController/returnBill */
  getReturnBill(): Observable<StoreBhtIssueReturnControllerReturnBillView> {
    return this.http.get<StoreBhtIssueReturnControllerReturnBillView>('/api/storeBhtIssueReturnController/returnBill');
  }
}
