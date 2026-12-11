// Typed client of the REST endpoints that replace the JSF backing bean `hrmVariablesController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HrmVariablesControllerAddTaxRangeRequest, HrmVariablesControllerCurrentPayeeTaxRangeView, HrmVariablesControllerCurrentView, HrmVariablesControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class HrmVariablesControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/hrmVariablesController/addTaxRange */
  addTaxRange(body: HrmVariablesControllerAddTaxRangeRequest): Observable<void> {
    return this.http.post<void>('/api/hrmVariablesController/addTaxRange', body);
  }

  /** GET /api/hrmVariablesController/current */
  getCurrent(): Observable<HrmVariablesControllerCurrentView> {
    return this.http.get<HrmVariablesControllerCurrentView>('/api/hrmVariablesController/current');
  }

  /** GET /api/hrmVariablesController/currentPayeeTaxRange */
  getCurrentPayeeTaxRange(): Observable<HrmVariablesControllerCurrentPayeeTaxRangeView> {
    return this.http.get<HrmVariablesControllerCurrentPayeeTaxRangeView>('/api/hrmVariablesController/currentPayeeTaxRange');
  }

  /** POST /api/hrmVariablesController/saveSelected */
  saveSelected(body: HrmVariablesControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/hrmVariablesController/saveSelected', body);
  }
}
