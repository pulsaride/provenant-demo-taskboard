// Typed client of the REST endpoints that replace the JSF backing bean `dailyReturnDtoController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DailyReturnDtoControllerBundleView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DailyReturnDtoControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/dailyReturnDtoController/bundle */
  getBundle(): Observable<DailyReturnDtoControllerBundleView> {
    return this.http.get<DailyReturnDtoControllerBundleView>('/api/dailyReturnDtoController/bundle');
  }

  /** GET /api/dailyReturnDtoController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/dailyReturnDtoController/fromDate');
  }

  /** GET /api/dailyReturnDtoController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/dailyReturnDtoController/toDate');
  }

  /** GET /api/dailyReturnDtoController/withProfessionalFee */
  getWithProfessionalFee(): Observable<boolean> {
    return this.http.get<boolean>('/api/dailyReturnDtoController/withProfessionalFee');
  }
}
