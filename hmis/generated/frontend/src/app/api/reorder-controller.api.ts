// Typed client of the REST endpoints that replace the JSF backing bean `reorderController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillType, DepartmentListMethod, ReorderControllerGenerateUserSelectedItemsFromUserSelectedReordersRequest, ReorderControllerItemsView, ReorderControllerListAllItemsRequest, ReorderControllerListItemsBelowRolRequest, ReorderControllerUserSelectedItemsView, ReorderControllerUserSelectedReordersView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReorderControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/reorderController/autoOrderByDistributor */
  autoOrderByDistributor(): Observable<void> {
    return this.http.post<void>('/api/reorderController/autoOrderByDistributor', null);
  }

  /** GET /api/reorderController/billTypes */
  getBillTypes(): Observable<BillType[]> {
    return this.http.get<BillType[]>('/api/reorderController/billTypes');
  }

  /** GET /api/reorderController/departmentListMethod */
  getDepartmentListMethod(): Observable<DepartmentListMethod> {
    return this.http.get<DepartmentListMethod>('/api/reorderController/departmentListMethod');
  }

  /** GET /api/reorderController/expectedDeliveryDate */
  getExpectedDeliveryDate(): Observable<string> {
    return this.http.get<string>('/api/reorderController/expectedDeliveryDate');
  }

  /** GET /api/reorderController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/reorderController/fromDate');
  }

  /** POST /api/reorderController/generateUserSelectedItemsFromUserSelectedReorders */
  generateUserSelectedItemsFromUserSelectedReorders(body: ReorderControllerGenerateUserSelectedItemsFromUserSelectedReordersRequest): Observable<void> {
    return this.http.post<void>('/api/reorderController/generateUserSelectedItemsFromUserSelectedReorders', body);
  }

  /** GET /api/reorderController/items */
  getItems(): Observable<ReorderControllerItemsView[]> {
    return this.http.get<ReorderControllerItemsView[]>('/api/reorderController/items');
  }

  /** POST /api/reorderController/listAllItems */
  listAllItems(body: ReorderControllerListAllItemsRequest): Observable<void> {
    return this.http.post<void>('/api/reorderController/listAllItems', body);
  }

  /** POST /api/reorderController/listItemsBelowRol */
  listItemsBelowRol(body: ReorderControllerListItemsBelowRolRequest): Observable<void> {
    return this.http.post<void>('/api/reorderController/listItemsBelowRol', body);
  }

  /** GET /api/reorderController/nextDeliveryDate */
  getNextDeliveryDate(): Observable<string> {
    return this.http.get<string>('/api/reorderController/nextDeliveryDate');
  }

  /** GET /api/reorderController/orderingDate */
  getOrderingDate(): Observable<string> {
    return this.http.get<string>('/api/reorderController/orderingDate');
  }

  /** GET /api/reorderController/readOnly */
  getReadOnly(): Observable<boolean> {
    return this.http.get<boolean>('/api/reorderController/readOnly');
  }

  /** GET /api/reorderController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/reorderController/toDate');
  }

  /** GET /api/reorderController/userSelectedItems */
  getUserSelectedItems(): Observable<ReorderControllerUserSelectedItemsView[]> {
    return this.http.get<ReorderControllerUserSelectedItemsView[]>('/api/reorderController/userSelectedItems');
  }

  /** GET /api/reorderController/userSelectedReorders */
  getUserSelectedReorders(): Observable<ReorderControllerUserSelectedReordersView[]> {
    return this.http.get<ReorderControllerUserSelectedReordersView[]>('/api/reorderController/userSelectedReorders');
  }
}
