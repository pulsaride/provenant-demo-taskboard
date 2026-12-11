// Typed client of the REST endpoints that replace the JSF backing bean `inpatientPackageController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InpatientPackageControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/inpatientPackageController/navigateToManageInpatientPackagesFromMenu */
  navigateToManageInpatientPackagesFromMenu(): Observable<void> {
    return this.http.post<void>('/api/inpatientPackageController/navigateToManageInpatientPackagesFromMenu', null);
  }
}
