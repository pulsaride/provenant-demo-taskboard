// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyDailyStockDrillDownLevel2Controller`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillTypeAtomic, PharmacyDailyStockDrillDownLevel2ControllerBillsView, PharmacyDailyStockDrillDownLevel2ControllerDepartmentView, PharmacyDailyStockDrillDownLevel2ControllerInstitutionView, PharmacyDailyStockDrillDownLevel2ControllerSiteView, TransactionType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyDailyStockDrillDownLevel2ControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/billTypeAtomic */
  getBillTypeAtomic(): Observable<BillTypeAtomic> {
    return this.http.get<BillTypeAtomic>('/api/pharmacyDailyStockDrillDownLevel2Controller/billTypeAtomic');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/bills */
  getBills(): Observable<PharmacyDailyStockDrillDownLevel2ControllerBillsView[]> {
    return this.http.get<PharmacyDailyStockDrillDownLevel2ControllerBillsView[]>('/api/pharmacyDailyStockDrillDownLevel2Controller/bills');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/department */
  getDepartment(): Observable<PharmacyDailyStockDrillDownLevel2ControllerDepartmentView> {
    return this.http.get<PharmacyDailyStockDrillDownLevel2ControllerDepartmentView>('/api/pharmacyDailyStockDrillDownLevel2Controller/department');
  }

  /** POST /api/pharmacyDailyStockDrillDownLevel2Controller/downloadExcel */
  downloadExcel(): Observable<void> {
    return this.http.post<void>('/api/pharmacyDailyStockDrillDownLevel2Controller/downloadExcel', null);
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyDailyStockDrillDownLevel2Controller/fromDate');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/institution */
  getInstitution(): Observable<PharmacyDailyStockDrillDownLevel2ControllerInstitutionView> {
    return this.http.get<PharmacyDailyStockDrillDownLevel2ControllerInstitutionView>('/api/pharmacyDailyStockDrillDownLevel2Controller/institution');
  }

  /** POST /api/pharmacyDailyStockDrillDownLevel2Controller/navigateBackToLevel1 */
  navigateBackToLevel1(): Observable<void> {
    return this.http.post<void>('/api/pharmacyDailyStockDrillDownLevel2Controller/navigateBackToLevel1', null);
  }

  /** POST /api/pharmacyDailyStockDrillDownLevel2Controller/navigateToPrintPage */
  navigateToPrintPage(): Observable<void> {
    return this.http.post<void>('/api/pharmacyDailyStockDrillDownLevel2Controller/navigateToPrintPage', null);
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/site */
  getSite(): Observable<PharmacyDailyStockDrillDownLevel2ControllerSiteView> {
    return this.http.get<PharmacyDailyStockDrillDownLevel2ControllerSiteView>('/api/pharmacyDailyStockDrillDownLevel2Controller/site');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyDailyStockDrillDownLevel2Controller/toDate');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/totalCost */
  getTotalCost(): Observable<number> {
    return this.http.get<number>('/api/pharmacyDailyStockDrillDownLevel2Controller/totalCost');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/totalDiscount */
  getTotalDiscount(): Observable<number> {
    return this.http.get<number>('/api/pharmacyDailyStockDrillDownLevel2Controller/totalDiscount');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/totalGross */
  getTotalGross(): Observable<number> {
    return this.http.get<number>('/api/pharmacyDailyStockDrillDownLevel2Controller/totalGross');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/totalNet */
  getTotalNet(): Observable<number> {
    return this.http.get<number>('/api/pharmacyDailyStockDrillDownLevel2Controller/totalNet');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/totalPurchase */
  getTotalPurchase(): Observable<number> {
    return this.http.get<number>('/api/pharmacyDailyStockDrillDownLevel2Controller/totalPurchase');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/totalRetail */
  getTotalRetail(): Observable<number> {
    return this.http.get<number>('/api/pharmacyDailyStockDrillDownLevel2Controller/totalRetail');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/totalServiceCharge */
  getTotalServiceCharge(): Observable<number> {
    return this.http.get<number>('/api/pharmacyDailyStockDrillDownLevel2Controller/totalServiceCharge');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel2Controller/transactionType */
  getTransactionType(): Observable<TransactionType> {
    return this.http.get<TransactionType>('/api/pharmacyDailyStockDrillDownLevel2Controller/transactionType');
  }
}
