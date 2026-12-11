// Typed client of the REST endpoints that replace the JSF backing bean `saleReturnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, SaleReturnControllerReturnBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SaleReturnControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/saleReturnController/navigateToReturnItemsAndPaymentsForPharmacyRetailSale */
  navigateToReturnItemsAndPaymentsForPharmacyRetailSale(): Observable<void> {
    return this.http.post<void>('/api/saleReturnController/navigateToReturnItemsAndPaymentsForPharmacyRetailSale', null);
  }

  /** GET /api/saleReturnController/returnBill */
  getReturnBill(): Observable<SaleReturnControllerReturnBillView> {
    return this.http.get<SaleReturnControllerReturnBillView>('/api/saleReturnController/returnBill');
  }

  /** GET /api/saleReturnController/returnBillcomment */
  getReturnBillcomment(): Observable<string> {
    return this.http.get<string>('/api/saleReturnController/returnBillcomment');
  }

  /** GET /api/saleReturnController/returnPaymentMethod */
  getReturnPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/saleReturnController/returnPaymentMethod');
  }
}
