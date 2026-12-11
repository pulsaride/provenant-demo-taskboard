// Typed client of the REST endpoints that replace the JSF backing bean `bhtIssueReturnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BhtIssueReturnControllerReturnBillView, BhtIssueReturnControllerRunningStatusRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BhtIssueReturnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bhtIssueReturnController/discountTotal */
  getDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtIssueReturnController/discountTotal');
  }

  /** POST /api/bhtIssueReturnController/navigateToReturnPharmacyDirectIssueToInpatients */
  navigateToReturnPharmacyDirectIssueToInpatients(): Observable<void> {
    return this.http.post<void>('/api/bhtIssueReturnController/navigateToReturnPharmacyDirectIssueToInpatients', null);
  }

  /** GET /api/bhtIssueReturnController/returnBill */
  getReturnBill(): Observable<BhtIssueReturnControllerReturnBillView> {
    return this.http.get<BhtIssueReturnControllerReturnBillView>('/api/bhtIssueReturnController/returnBill');
  }

  /** GET /api/bhtIssueReturnController/returnComment */
  getReturnComment(): Observable<string> {
    return this.http.get<string>('/api/bhtIssueReturnController/returnComment');
  }

  /** GET /api/bhtIssueReturnController/runningStatusRows */
  getRunningStatusRows(): Observable<BhtIssueReturnControllerRunningStatusRowsView[]> {
    return this.http.get<BhtIssueReturnControllerRunningStatusRowsView[]>('/api/bhtIssueReturnController/runningStatusRows');
  }
}
