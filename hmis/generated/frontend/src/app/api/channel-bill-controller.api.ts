// Typed client of the REST endpoints that replace the JSF backing bean `channelBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChannelBillControllerInstitutionView, ChannelBillControllerNewPatientView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ChannelBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/channelBillController/cancelPaymentMethod */
  getCancelPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/channelBillController/cancelPaymentMethod');
  }

  /** GET /api/channelBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/channelBillController/comment');
  }

  /** GET /api/channelBillController/commentR */
  getCommentR(): Observable<string> {
    return this.http.get<string>('/api/channelBillController/commentR');
  }

  /** GET /api/channelBillController/institution */
  getInstitution(): Observable<ChannelBillControllerInstitutionView> {
    return this.http.get<ChannelBillControllerInstitutionView>('/api/channelBillController/institution');
  }

  /** GET /api/channelBillController/newPatient */
  getNewPatient(): Observable<ChannelBillControllerNewPatientView> {
    return this.http.get<ChannelBillControllerNewPatientView>('/api/channelBillController/newPatient');
  }

  /** GET /api/channelBillController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/channelBillController/paymentMethod');
  }

  /** GET /api/channelBillController/refundPaymentMethod */
  getRefundPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/channelBillController/refundPaymentMethod');
  }

  /** GET /api/channelBillController/refundableTotal */
  getRefundableTotal(): Observable<number> {
    return this.http.get<number>('/api/channelBillController/refundableTotal');
  }

  /** GET /api/channelBillController/settleAgentRefNo */
  getSettleAgentRefNo(): Observable<string> {
    return this.http.get<string>('/api/channelBillController/settleAgentRefNo');
  }

  /** GET /api/channelBillController/settlePaymentMethod */
  getSettlePaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/channelBillController/settlePaymentMethod');
  }
}
