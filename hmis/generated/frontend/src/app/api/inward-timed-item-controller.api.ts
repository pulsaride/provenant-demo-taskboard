// Typed client of the REST endpoints that replace the JSF backing bean `inwardTimedItemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardTimedItemControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardTimedItemController/frmDate */
  getFrmDate(): Observable<string> {
    return this.http.get<string>('/api/inwardTimedItemController/frmDate');
  }

  /** POST /api/inwardTimedItemController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/inwardTimedItemController/makeNull', null);
  }

  /** POST /api/inwardTimedItemController/navigateToAddInwardTimedServiceForTheatreFromMenu */
  navigateToAddInwardTimedServiceForTheatreFromMenu(): Observable<void> {
    return this.http.post<void>('/api/inwardTimedItemController/navigateToAddInwardTimedServiceForTheatreFromMenu', null);
  }

  /** POST /api/inwardTimedItemController/navigateToAddInwardTimedServicesFromMenu */
  navigateToAddInwardTimedServicesFromMenu(): Observable<void> {
    return this.http.post<void>('/api/inwardTimedItemController/navigateToAddInwardTimedServicesFromMenu', null);
  }

  /** GET /api/inwardTimedItemController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardTimedItemController/toDate');
  }

  /** GET /api/inwardTimedItemController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardTimedItemController/total');
  }

  /** GET /api/inwardTimedItemController/totalMins */
  getTotalMins(): Observable<number> {
    return this.http.get<number>('/api/inwardTimedItemController/totalMins');
  }
}
