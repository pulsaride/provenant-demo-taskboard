// Typed client of the REST endpoints that replace the JSF backing bean `pettyCashBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, PettyCashBillControllerSettleReturnBillRequest, PettyCashType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PettyCashBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pettyCashBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pettyCashBillController/comment');
  }

  /** GET /api/pettyCashBillController/currentBillType */
  getCurrentBillType(): Observable<PettyCashType> {
    return this.http.get<PettyCashType>('/api/pettyCashBillController/currentBillType');
  }

  /** POST /api/pettyCashBillController/fillBillsReferredByCurrentBill */
  fillBillsReferredByCurrentBill(): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillController/fillBillsReferredByCurrentBill', null);
  }

  /** GET /api/pettyCashBillController/financialYear */
  getFinancialYear(): Observable<string> {
    return this.http.get<string>('/api/pettyCashBillController/financialYear');
  }

  /** GET /api/pettyCashBillController/invoiceNo */
  getInvoiceNo(): Observable<string> {
    return this.http.get<string>('/api/pettyCashBillController/invoiceNo');
  }

  /** POST /api/pettyCashBillController/listnerForPaymentMethodChange */
  listnerForPaymentMethodChange(): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillController/listnerForPaymentMethodChange', null);
  }

  /** POST /api/pettyCashBillController/navigatePettyAndIouReprint */
  navigatePettyAndIouReprint(): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillController/navigatePettyAndIouReprint', null);
  }

  /** POST /api/pettyCashBillController/navigateToPettyCashCancel */
  navigateToPettyCashCancel(): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillController/navigateToPettyCashCancel', null);
  }

  /** GET /api/pettyCashBillController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pettyCashBillController/paymentMethod');
  }

  /** POST /api/pettyCashBillController/pettyCashCancelBillApprove */
  pettyCashCancelBillApprove(): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillController/pettyCashCancelBillApprove', null);
  }

  /** POST /api/pettyCashBillController/prepareNewBill */
  prepareNewBill(): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillController/prepareNewBill', null);
  }

  /** GET /api/pettyCashBillController/printPreview */
  getPrintPreview(): Observable<boolean> {
    return this.http.get<boolean>('/api/pettyCashBillController/printPreview');
  }

  /** GET /api/pettyCashBillController/returnAmount */
  getReturnAmount(): Observable<number> {
    return this.http.get<number>('/api/pettyCashBillController/returnAmount');
  }

  /** POST /api/pettyCashBillController/settleReturnBill */
  settleReturnBill(body: PettyCashBillControllerSettleReturnBillRequest): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillController/settleReturnBill', body);
  }

  /** GET /api/pettyCashBillController/title */
  getTitle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/pettyCashBillController/title');
  }
}
