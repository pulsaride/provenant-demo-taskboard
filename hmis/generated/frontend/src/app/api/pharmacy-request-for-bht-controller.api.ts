// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyRequestForBhtController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyRequestForBhtControllerBillItemForEditView, PharmacyRequestForBhtControllerItemsWithoutStocksView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyRequestForBhtControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyRequestForBhtController/billItemForEdit */
  getBillItemForEdit(): Observable<PharmacyRequestForBhtControllerBillItemForEditView> {
    return this.http.get<PharmacyRequestForBhtControllerBillItemForEditView>('/api/pharmacyRequestForBhtController/billItemForEdit');
  }

  /** GET /api/pharmacyRequestForBhtController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyRequestForBhtController/comment');
  }

  /** GET /api/pharmacyRequestForBhtController/editQty */
  getEditQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyRequestForBhtController/editQty');
  }

  /** GET /api/pharmacyRequestForBhtController/errorMessage */
  getErrorMessage(): Observable<string> {
    return this.http.get<string>('/api/pharmacyRequestForBhtController/errorMessage');
  }

  /** GET /api/pharmacyRequestForBhtController/includeAmp */
  getIncludeAmp(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyRequestForBhtController/includeAmp');
  }

  /** GET /api/pharmacyRequestForBhtController/includeAtm */
  getIncludeAtm(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyRequestForBhtController/includeAtm');
  }

  /** GET /api/pharmacyRequestForBhtController/includeVmp */
  getIncludeVmp(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyRequestForBhtController/includeVmp');
  }

  /** GET /api/pharmacyRequestForBhtController/includeVtm */
  getIncludeVtm(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyRequestForBhtController/includeVtm');
  }

  /** GET /api/pharmacyRequestForBhtController/itemsWithoutStocks */
  getItemsWithoutStocks(): Observable<PharmacyRequestForBhtControllerItemsWithoutStocksView[]> {
    return this.http.get<PharmacyRequestForBhtControllerItemsWithoutStocksView[]>('/api/pharmacyRequestForBhtController/itemsWithoutStocks');
  }

  /** GET /api/pharmacyRequestForBhtController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyRequestForBhtController/qty');
  }

  /** GET /api/pharmacyRequestForBhtController/substituteAmps */
  getSubstituteAmps(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/pharmacyRequestForBhtController/substituteAmps');
  }
}
