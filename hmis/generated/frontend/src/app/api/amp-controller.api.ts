// Typed client of the REST endpoints that replace the JSF backing bean `ampController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AmpControllerAmpAuditEventsView, AmpControllerPharmacyAmpListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AmpControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/ampController/ampAuditEvents */
  getAmpAuditEvents(): Observable<AmpControllerAmpAuditEventsView[]> {
    return this.http.get<AmpControllerAmpAuditEventsView[]>('/api/ampController/ampAuditEvents');
  }

  /** POST /api/ampController/cancel */
  cancel(): Observable<void> {
    return this.http.post<void>('/api/ampController/cancel', null);
  }

  /** POST /api/ampController/createItemList */
  createItemList(): Observable<void> {
    return this.http.post<void>('/api/ampController/createItemList', null);
  }

  /** POST /api/ampController/createMedicineList */
  createMedicineList(): Observable<void> {
    return this.http.post<void>('/api/ampController/createMedicineList', null);
  }

  /** POST /api/ampController/edit */
  edit(): Observable<void> {
    return this.http.post<void>('/api/ampController/edit', null);
  }

  /** POST /api/ampController/fillItemsForItemSupplierPrices */
  fillItemsForItemSupplierPrices(): Observable<void> {
    return this.http.post<void>('/api/ampController/fillItemsForItemSupplierPrices', null);
  }

  /** POST /api/ampController/fillPricesForItemSupplierPrices */
  fillPricesForItemSupplierPrices(): Observable<void> {
    return this.http.post<void>('/api/ampController/fillPricesForItemSupplierPrices', null);
  }

  /** POST /api/ampController/fillSuppliersForItemSupplierPrices */
  fillSuppliersForItemSupplierPrices(): Observable<void> {
    return this.http.post<void>('/api/ampController/fillSuppliersForItemSupplierPrices', null);
  }

  /** POST /api/ampController/generateCode */
  generateCode(): Observable<void> {
    return this.http.post<void>('/api/ampController/generateCode', null);
  }

  /** POST /api/ampController/navigateToCreateItemList */
  navigateToCreateItemList(): Observable<void> {
    return this.http.post<void>('/api/ampController/navigateToCreateItemList', null);
  }

  /** POST /api/ampController/navigateToCreateMedicineList */
  navigateToCreateMedicineList(): Observable<void> {
    return this.http.post<void>('/api/ampController/navigateToCreateMedicineList', null);
  }

  /** POST /api/ampController/navigateToListAllAmps */
  navigateToListAllAmps(): Observable<void> {
    return this.http.post<void>('/api/ampController/navigateToListAllAmps', null);
  }

  /** GET /api/ampController/pharmacyAmpListDtos */
  getPharmacyAmpListDtos(): Observable<AmpControllerPharmacyAmpListDtosView[]> {
    return this.http.get<AmpControllerPharmacyAmpListDtosView[]>('/api/ampController/pharmacyAmpListDtos');
  }

  /** POST /api/ampController/pharmacyDeleteItem */
  pharmacyDeleteItem(): Observable<void> {
    return this.http.post<void>('/api/ampController/pharmacyDeleteItem', null);
  }

  /** POST /api/ampController/pharmacyNoDeleteItem */
  pharmacyNoDeleteItem(): Observable<void> {
    return this.http.post<void>('/api/ampController/pharmacyNoDeleteItem', null);
  }

  /** POST /api/ampController/refreshAuditEvents */
  refreshAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/ampController/refreshAuditEvents', null);
  }

  /** POST /api/ampController/removeSelectedItems */
  removeSelectedItems(): Observable<void> {
    return this.http.post<void>('/api/ampController/removeSelectedItems', null);
  }

  /** POST /api/ampController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/ampController/setFilterToActive', null);
  }

  /** POST /api/ampController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/ampController/setFilterToAll', null);
  }

  /** POST /api/ampController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/ampController/setFilterToInactive', null);
  }

  /** POST /api/ampController/storeDeleteItem */
  storeDeleteItem(): Observable<void> {
    return this.http.post<void>('/api/ampController/storeDeleteItem', null);
  }

  /** POST /api/ampController/storeNoDeleteItem */
  storeNoDeleteItem(): Observable<void> {
    return this.http.post<void>('/api/ampController/storeNoDeleteItem', null);
  }

  /** POST /api/ampController/toggleAmpStatus */
  toggleAmpStatus(): Observable<void> {
    return this.http.post<void>('/api/ampController/toggleAmpStatus', null);
  }

  /** POST /api/ampController/uploadAmps */
  uploadAmps(): Observable<void> {
    return this.http.post<void>('/api/ampController/uploadAmps', null);
  }
}
