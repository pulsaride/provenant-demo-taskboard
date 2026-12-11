// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyDirectPurchaseController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyDirectPurchaseControllerEditingBillItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyDirectPurchaseControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyDirectPurchaseController/editBatch */
  getEditBatch(): Observable<string> {
    return this.http.get<string>('/api/pharmacyDirectPurchaseController/editBatch');
  }

  /** GET /api/pharmacyDirectPurchaseController/editDoe */
  getEditDoe(): Observable<string> {
    return this.http.get<string>('/api/pharmacyDirectPurchaseController/editDoe');
  }

  /** GET /api/pharmacyDirectPurchaseController/editingBillItem */
  getEditingBillItem(): Observable<PharmacyDirectPurchaseControllerEditingBillItemView> {
    return this.http.get<PharmacyDirectPurchaseControllerEditingBillItemView>('/api/pharmacyDirectPurchaseController/editingBillItem');
  }

  /** POST /api/pharmacyDirectPurchaseController/navigateToStartNewDirectPurchaseBill */
  navigateToStartNewDirectPurchaseBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacyDirectPurchaseController/navigateToStartNewDirectPurchaseBill', null);
  }

  /** GET /api/pharmacyDirectPurchaseController/warningMessage */
  getWarningMessage(): Observable<string> {
    return this.http.get<string>('/api/pharmacyDirectPurchaseController/warningMessage');
  }
}
