// Typed client of the REST endpoints that replace the JSF backing bean `medicalPackageItemFeeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MedicalPackageItemFeeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/medicalPackageItemFeeController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/medicalPackageItemFeeController/institutionDepatrments');
  }

  /** GET /api/medicalPackageItemFeeController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/medicalPackageItemFeeController/total');
  }
}
