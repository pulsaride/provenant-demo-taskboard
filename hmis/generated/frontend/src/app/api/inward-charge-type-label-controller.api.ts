// Typed client of the REST endpoints that replace the JSF backing bean `inwardChargeTypeLabelController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardChargeType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardChargeTypeLabelControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardChargeTypeLabelController/chargeTypes */
  getChargeTypes(): Observable<InwardChargeType[]> {
    return this.http.get<InwardChargeType[]>('/api/inwardChargeTypeLabelController/chargeTypes');
  }
}
