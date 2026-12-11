// Typed client of the REST endpoints that replace the JSF backing bean `paymentSchemeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentSchemeControllerCreateRestrictedPaymentMethodsRequest, PaymentSchemeControllerDeleteAllowedPaymentMethodRequest, PaymentSchemeControllerDeleteRestrictedPaymentMethodRequest, PaymentSchemeControllerDuplicateSelectedRequest, PaymentSchemeControllerPrepareAddAllowedPaymentMethodRequest, PaymentSchemeControllerPrepareAddRestrictedPaymentMethodRequest, PaymentSchemeControllerResetAllowedPaymentMethodFormRequest, PaymentSchemeControllerResetRestrictedPaymentMethodFormRequest, PaymentSchemeControllerSaveSelectedRequest, PaymentSchemeControllerSaveSelectedRestrictedPaymentMethodRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PaymentSchemeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/paymentSchemeController/allPaymentSchemes */
  getAllPaymentSchemes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/paymentSchemeController/allPaymentSchemes');
  }

  /** GET /api/paymentSchemeController/completePaymentScheme */
  getCompletePaymentScheme(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/paymentSchemeController/completePaymentScheme', { params: query(params) });
  }

  /** GET /api/paymentSchemeController/completePaymentSchemeChannel */
  getCompletePaymentSchemeChannel(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/paymentSchemeController/completePaymentSchemeChannel', { params: query(params) });
  }

  /** POST /api/paymentSchemeController/createPaymentSchemes */
  createPaymentSchemes(): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/createPaymentSchemes', null);
  }

  /** POST /api/paymentSchemeController/createRestrictedPaymentMethods */
  createRestrictedPaymentMethods(body: PaymentSchemeControllerCreateRestrictedPaymentMethodsRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/createRestrictedPaymentMethods', body);
  }

  /** POST /api/paymentSchemeController/deleteAllowedPaymentMethod */
  deleteAllowedPaymentMethod(body: PaymentSchemeControllerDeleteAllowedPaymentMethodRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/deleteAllowedPaymentMethod', body);
  }

  /** POST /api/paymentSchemeController/deleteRestrictedPaymentMethod */
  deleteRestrictedPaymentMethod(body: PaymentSchemeControllerDeleteRestrictedPaymentMethodRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/deleteRestrictedPaymentMethod', body);
  }

  /** POST /api/paymentSchemeController/duplicateSelected */
  duplicateSelected(body: PaymentSchemeControllerDuplicateSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/duplicateSelected', body);
  }

  /** GET /api/paymentSchemeController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/paymentSchemeController/items');
  }

  /** POST /api/paymentSchemeController/navigateToManageRestrictedPaymentMethod */
  navigateToManageRestrictedPaymentMethod(): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/navigateToManageRestrictedPaymentMethod', null);
  }

  /** POST /api/paymentSchemeController/navigateToPaymentScheme */
  navigateToPaymentScheme(): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/navigateToPaymentScheme', null);
  }

  /** GET /api/paymentSchemeController/paymentSchemesForChannel */
  getPaymentSchemesForChannel(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/paymentSchemeController/paymentSchemesForChannel');
  }

  /** GET /api/paymentSchemeController/paymentSchemesForOPD */
  getPaymentSchemesForOPD(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/paymentSchemeController/paymentSchemesForOPD');
  }

  /** GET /api/paymentSchemeController/paymentSchemesForPharmacy */
  getPaymentSchemesForPharmacy(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/paymentSchemeController/paymentSchemesForPharmacy');
  }

  /** POST /api/paymentSchemeController/prepareAddAllowedPaymentMethod */
  prepareAddAllowedPaymentMethod(body: PaymentSchemeControllerPrepareAddAllowedPaymentMethodRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/prepareAddAllowedPaymentMethod', body);
  }

  /** POST /api/paymentSchemeController/prepareAddRestrictedPaymentMethod */
  prepareAddRestrictedPaymentMethod(body: PaymentSchemeControllerPrepareAddRestrictedPaymentMethodRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/prepareAddRestrictedPaymentMethod', body);
  }

  /** POST /api/paymentSchemeController/resetAllowedPaymentMethodForm */
  resetAllowedPaymentMethodForm(body: PaymentSchemeControllerResetAllowedPaymentMethodFormRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/resetAllowedPaymentMethodForm', body);
  }

  /** POST /api/paymentSchemeController/resetRestrictedPaymentMethodForm */
  resetRestrictedPaymentMethodForm(body: PaymentSchemeControllerResetRestrictedPaymentMethodFormRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/resetRestrictedPaymentMethodForm', body);
  }

  /** POST /api/paymentSchemeController/saveSelected */
  saveSelected(body: PaymentSchemeControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/saveSelected', body);
  }

  /** POST /api/paymentSchemeController/saveSelectedRestrictedPaymentMethod */
  saveSelectedRestrictedPaymentMethod(body: PaymentSchemeControllerSaveSelectedRestrictedPaymentMethodRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSchemeController/saveSelectedRestrictedPaymentMethod', body);
  }
}
