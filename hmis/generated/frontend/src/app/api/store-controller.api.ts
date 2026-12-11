// Typed client of the REST endpoints that replace the JSF backing bean `storeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeController/navigateToConsumableCategory */
  navigateToConsumableCategory(): Observable<void> {
    return this.http.post<void>('/api/storeController/navigateToConsumableCategory', null);
  }

  /** POST /api/storeController/navigateToImportFromExcel */
  navigateToImportFromExcel(): Observable<void> {
    return this.http.post<void>('/api/storeController/navigateToImportFromExcel', null);
  }

  /** POST /api/storeController/navigateToImportWithCategory */
  navigateToImportWithCategory(): Observable<void> {
    return this.http.post<void>('/api/storeController/navigateToImportWithCategory', null);
  }

  /** POST /api/storeController/navigateToImportWithStock */
  navigateToImportWithStock(): Observable<void> {
    return this.http.post<void>('/api/storeController/navigateToImportWithStock', null);
  }

  /** POST /api/storeController/navigateToItemMaster */
  navigateToItemMaster(): Observable<void> {
    return this.http.post<void>('/api/storeController/navigateToItemMaster', null);
  }

  /** POST /api/storeController/navigateToManageMakes */
  navigateToManageMakes(): Observable<void> {
    return this.http.post<void>('/api/storeController/navigateToManageMakes', null);
  }

  /** POST /api/storeController/navigateToManufacturers */
  navigateToManufacturers(): Observable<void> {
    return this.http.post<void>('/api/storeController/navigateToManufacturers', null);
  }
}
