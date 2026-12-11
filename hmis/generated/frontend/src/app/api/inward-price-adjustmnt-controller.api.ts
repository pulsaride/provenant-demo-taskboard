// Typed client of the REST endpoints that replace the JSF backing bean `inwardPriceAdjustmntController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardPriceAdjustmntControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardPriceAdjustmntController/fromPrice */
  getFromPrice(): Observable<number> {
    return this.http.get<number>('/api/inwardPriceAdjustmntController/fromPrice');
  }

  /** GET /api/inwardPriceAdjustmntController/margin */
  getMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardPriceAdjustmntController/margin');
  }

  /** GET /api/inwardPriceAdjustmntController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardPriceAdjustmntController/paymentMethod');
  }

  /** POST /api/inwardPriceAdjustmntController/prepareRoomCategoryPriceMatrixPage */
  prepareRoomCategoryPriceMatrixPage(): Observable<void> {
    return this.http.post<void>('/api/inwardPriceAdjustmntController/prepareRoomCategoryPriceMatrixPage', null);
  }

  /** POST /api/inwardPriceAdjustmntController/preparedAdd */
  preparedAdd(): Observable<void> {
    return this.http.post<void>('/api/inwardPriceAdjustmntController/preparedAdd', null);
  }

  /** GET /api/inwardPriceAdjustmntController/toPrice */
  getToPrice(): Observable<number> {
    return this.http.get<number>('/api/inwardPriceAdjustmntController/toPrice');
  }
}
