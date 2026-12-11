// Typed client of the REST endpoints that replace the JSF backing bean `timedItemFeeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TimedItemFeeControllerChargesView, TimedItemFeeControllerCurrentFeeView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TimedItemFeeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/timedItemFeeController/charges */
  getCharges(): Observable<TimedItemFeeControllerChargesView[]> {
    return this.http.get<TimedItemFeeControllerChargesView[]>('/api/timedItemFeeController/charges');
  }

  /** GET /api/timedItemFeeController/currentFee */
  getCurrentFee(): Observable<TimedItemFeeControllerCurrentFeeView> {
    return this.http.get<TimedItemFeeControllerCurrentFeeView>('/api/timedItemFeeController/currentFee');
  }

  /** GET /api/timedItemFeeController/durationUnits */
  getDurationUnits(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/timedItemFeeController/durationUnits');
  }
}
