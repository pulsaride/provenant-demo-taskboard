// Typed client of the REST endpoints that replace the JSF backing bean `opticianController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpticianControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/opticianController/navigateToImporter */
  navigateToImporter(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToImporter', null);
  }

  /** POST /api/opticianController/navigateToItemMaster */
  navigateToItemMaster(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToItemMaster', null);
  }

  /** POST /api/opticianController/navigateToManufacturer */
  navigateToManufacturer(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToManufacturer', null);
  }

  /** POST /api/opticianController/navigateToOpticianAppointmentManagement */
  navigateToOpticianAppointmentManagement(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToOpticianAppointmentManagement', null);
  }

  /** POST /api/opticianController/navigateToOpticianPatientManagement */
  navigateToOpticianPatientManagement(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToOpticianPatientManagement', null);
  }

  /** POST /api/opticianController/navigateToOpticianProductCatalog */
  navigateToOpticianProductCatalog(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToOpticianProductCatalog', null);
  }

  /** POST /api/opticianController/navigateToOpticianStockManagement */
  navigateToOpticianStockManagement(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToOpticianStockManagement', null);
  }

  /** POST /api/opticianController/navigateToPurchase */
  navigateToPurchase(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToPurchase', null);
  }

  /** POST /api/opticianController/navigateToStockReport */
  navigateToStockReport(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToStockReport', null);
  }

  /** POST /api/opticianController/navigateToSuppliers */
  navigateToSuppliers(): Observable<void> {
    return this.http.post<void>('/api/opticianController/navigateToSuppliers', null);
  }
}
