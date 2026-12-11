// Typed client of the REST endpoints that replace the JSF backing bean `packageItemFeeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PackageItemFeeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/packageItemFeeController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/packageItemFeeController/institutionDepatrments');
  }

  /** POST /api/packageItemFeeController/navigateToPackageItemFees */
  navigateToPackageItemFees(): Observable<void> {
    return this.http.post<void>('/api/packageItemFeeController/navigateToPackageItemFees', null);
  }
}
