// Typed client of the REST endpoints that replace the JSF backing bean `incomeExpensessBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IncomeExpensessBillControllerBillView, IncomeExpensessBillControllerCancelExpencesBillRequest, IncomeExpensessBillControllerCancelIncomeBillRequest, IncomeExpensessBillControllerCurrentView, IncomeExpensessBillControllerPrepareNewBillRequest, IncomeExpensessBillControllerSettleExpencesBillRequest, IncomeExpensessBillControllerSettleIncomeBillRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class IncomeExpensessBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/incomeExpensessBillController/amount */
  getAmount(): Observable<number> {
    return this.http.get<number>('/api/incomeExpensessBillController/amount');
  }

  /** GET /api/incomeExpensessBillController/bill */
  getBill(): Observable<IncomeExpensessBillControllerBillView> {
    return this.http.get<IncomeExpensessBillControllerBillView>('/api/incomeExpensessBillController/bill');
  }

  /** POST /api/incomeExpensessBillController/cancelExpencesBill */
  cancelExpencesBill(body: IncomeExpensessBillControllerCancelExpencesBillRequest): Observable<void> {
    return this.http.post<void>('/api/incomeExpensessBillController/cancelExpencesBill', body);
  }

  /** POST /api/incomeExpensessBillController/cancelIncomeBill */
  cancelIncomeBill(body: IncomeExpensessBillControllerCancelIncomeBillRequest): Observable<void> {
    return this.http.post<void>('/api/incomeExpensessBillController/cancelIncomeBill', body);
  }

  /** GET /api/incomeExpensessBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/incomeExpensessBillController/comment');
  }

  /** GET /api/incomeExpensessBillController/current */
  getCurrent(): Observable<IncomeExpensessBillControllerCurrentView> {
    return this.http.get<IncomeExpensessBillControllerCurrentView>('/api/incomeExpensessBillController/current');
  }

  /** GET /api/incomeExpensessBillController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/incomeExpensessBillController/paymentMethod');
  }

  /** POST /api/incomeExpensessBillController/prepareNewBill */
  prepareNewBill(body: IncomeExpensessBillControllerPrepareNewBillRequest): Observable<void> {
    return this.http.post<void>('/api/incomeExpensessBillController/prepareNewBill', body);
  }

  /** POST /api/incomeExpensessBillController/settleExpencesBill */
  settleExpencesBill(body: IncomeExpensessBillControllerSettleExpencesBillRequest): Observable<void> {
    return this.http.post<void>('/api/incomeExpensessBillController/settleExpencesBill', body);
  }

  /** POST /api/incomeExpensessBillController/settleIncomeBill */
  settleIncomeBill(body: IncomeExpensessBillControllerSettleIncomeBillRequest): Observable<void> {
    return this.http.post<void>('/api/incomeExpensessBillController/settleIncomeBill', body);
  }
}
