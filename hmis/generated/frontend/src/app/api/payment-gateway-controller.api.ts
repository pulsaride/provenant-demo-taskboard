// Typed client of the REST endpoints that replace the JSF backing bean `paymentGatewayController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentGatewayControllerNewPaymentGatewayTransactionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PaymentGatewayControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/paymentGatewayController/cardNumber */
  getCardNumber(): Observable<string> {
    return this.http.get<string>('/api/paymentGatewayController/cardNumber');
  }

  /** GET /api/paymentGatewayController/cardType */
  getCardType(): Observable<string> {
    return this.http.get<string>('/api/paymentGatewayController/cardType');
  }

  /** POST /api/paymentGatewayController/checkPaymentStatus */
  checkPaymentStatus(): Observable<void> {
    return this.http.post<void>('/api/paymentGatewayController/checkPaymentStatus', null);
  }

  /** GET /api/paymentGatewayController/newPaymentGatewayTransaction */
  getNewPaymentGatewayTransaction(): Observable<PaymentGatewayControllerNewPaymentGatewayTransactionView> {
    return this.http.get<PaymentGatewayControllerNewPaymentGatewayTransactionView>('/api/paymentGatewayController/newPaymentGatewayTransaction');
  }

  /** GET /api/paymentGatewayController/paidAmount */
  getPaidAmount(): Observable<string> {
    return this.http.get<string>('/api/paymentGatewayController/paidAmount');
  }

  /** GET /api/paymentGatewayController/sessionId */
  getSessionId(): Observable<string> {
    return this.http.get<string>('/api/paymentGatewayController/sessionId');
  }

  /** GET /api/paymentGatewayController/transactionId */
  getTransactionId(): Observable<string> {
    return this.http.get<string>('/api/paymentGatewayController/transactionId');
  }
}
