// Typed client of the REST endpoints that replace the JSF backing bean `investigationItemDynamicLabelController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sex } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InvestigationItemDynamicLabelControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/investigationItemDynamicLabelController/flagMessage */
  getFlagMessage(): Observable<string> {
    return this.http.get<string>('/api/investigationItemDynamicLabelController/flagMessage');
  }

  /** GET /api/investigationItemDynamicLabelController/fromAge */
  getFromAge(): Observable<number> {
    return this.http.get<number>('/api/investigationItemDynamicLabelController/fromAge');
  }

  /** GET /api/investigationItemDynamicLabelController/fromAgeUnit */
  getFromAgeUnit(): Observable<string> {
    return this.http.get<string>('/api/investigationItemDynamicLabelController/fromAgeUnit');
  }

  /** GET /api/investigationItemDynamicLabelController/sex */
  getSex(): Observable<Sex> {
    return this.http.get<Sex>('/api/investigationItemDynamicLabelController/sex');
  }

  /** GET /api/investigationItemDynamicLabelController/toAge */
  getToAge(): Observable<number> {
    return this.http.get<number>('/api/investigationItemDynamicLabelController/toAge');
  }

  /** GET /api/investigationItemDynamicLabelController/toAgeUnit */
  getToAgeUnit(): Observable<string> {
    return this.http.get<string>('/api/investigationItemDynamicLabelController/toAgeUnit');
  }
}
