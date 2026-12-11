// Typed client of the REST endpoints that replace the JSF backing bean `grnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GrnControllerBillExpensesView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GrnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/grnController/billExpenses */
  getBillExpenses(): Observable<GrnControllerBillExpensesView[]> {
    return this.http.get<GrnControllerBillExpensesView[]>('/api/grnController/billExpenses');
  }

  /** POST /api/grnController/closeSelectedPurchaseOrder */
  closeSelectedPurchaseOrder(): Observable<void> {
    return this.http.post<void>('/api/grnController/closeSelectedPurchaseOrder', null);
  }

  /** GET /api/grnController/difference */
  getDifference(): Observable<number> {
    return this.http.get<number>('/api/grnController/difference');
  }

  /** GET /api/grnController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/grnController/discount');
  }

  /** GET /api/grnController/insTotal */
  getInsTotal(): Observable<number> {
    return this.http.get<number>('/api/grnController/insTotal');
  }

  /** GET /api/grnController/invoiceDate */
  getInvoiceDate(): Observable<string> {
    return this.http.get<string>('/api/grnController/invoiceDate');
  }

  /** GET /api/grnController/invoiceNumber */
  getInvoiceNumber(): Observable<string> {
    return this.http.get<string>('/api/grnController/invoiceNumber');
  }

  /** POST /api/grnController/navigateToApproveRecieveGrnPreBill */
  navigateToApproveRecieveGrnPreBill(): Observable<void> {
    return this.http.post<void>('/api/grnController/navigateToApproveRecieveGrnPreBill', null);
  }

  /** POST /api/grnController/navigateToEditGrn */
  navigateToEditGrn(): Observable<void> {
    return this.http.post<void>('/api/grnController/navigateToEditGrn', null);
  }

  /** POST /api/grnController/navigateToReceiveWholesale */
  navigateToReceiveWholesale(): Observable<void> {
    return this.http.post<void>('/api/grnController/navigateToReceiveWholesale', null);
  }

  /** POST /api/grnController/navigateToRecieveGrnPreBill */
  navigateToRecieveGrnPreBill(): Observable<void> {
    return this.http.post<void>('/api/grnController/navigateToRecieveGrnPreBill', null);
  }

  /** POST /api/grnController/navigateToResive */
  navigateToResive(): Observable<void> {
    return this.http.post<void>('/api/grnController/navigateToResive', null);
  }

  /** POST /api/grnController/netDiscount */
  netDiscount(body: number): Observable<void> {
    return this.http.post<void>('/api/grnController/netDiscount', body);
  }

  /** POST /api/grnController/openSelectedPurchaseOrder */
  openSelectedPurchaseOrder(): Observable<void> {
    return this.http.post<void>('/api/grnController/openSelectedPurchaseOrder', null);
  }

  /** POST /api/grnController/viewPoList */
  viewPoList(): Observable<void> {
    return this.http.post<void>('/api/grnController/viewPoList', null);
  }
}
