// Typed client of the REST endpoints that replace the JSF backing bean `itemMappingController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ItemMappingControllerAvailableItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ItemMappingControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/itemMappingController/availableItems */
  getAvailableItems(): Observable<ItemMappingControllerAvailableItemsView[]> {
    return this.http.get<ItemMappingControllerAvailableItemsView[]>('/api/itemMappingController/availableItems');
  }

  /** POST /api/itemMappingController/navigateToManageDepartmentItemMappings */
  navigateToManageDepartmentItemMappings(): Observable<void> {
    return this.http.post<void>('/api/itemMappingController/navigateToManageDepartmentItemMappings', null);
  }

  /** POST /api/itemMappingController/navigateToManageInstitutionItemMappings */
  navigateToManageInstitutionItemMappings(): Observable<void> {
    return this.http.post<void>('/api/itemMappingController/navigateToManageInstitutionItemMappings', null);
  }

  /** POST /api/itemMappingController/navigateToManageOutsideChargeItemMappings */
  navigateToManageOutsideChargeItemMappings(): Observable<void> {
    return this.http.post<void>('/api/itemMappingController/navigateToManageOutsideChargeItemMappings', null);
  }
}
