// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyProcurementReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DepartmentType, PharmacyProcurementReportControllerDonationBillsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyProcurementReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyProcurementReportController/availableDepartmentTypes */
  getAvailableDepartmentTypes(): Observable<DepartmentType[]> {
    return this.http.get<DepartmentType[]>('/api/pharmacyProcurementReportController/availableDepartmentTypes');
  }

  /** GET /api/pharmacyProcurementReportController/departmentTypes */
  getDepartmentTypes(): Observable<DepartmentType[]> {
    return this.http.get<DepartmentType[]>('/api/pharmacyProcurementReportController/departmentTypes');
  }

  /** GET /api/pharmacyProcurementReportController/donationBills */
  getDonationBills(): Observable<PharmacyProcurementReportControllerDonationBillsView[]> {
    return this.http.get<PharmacyProcurementReportControllerDonationBillsView[]>('/api/pharmacyProcurementReportController/donationBills');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemBillCount */
  getFreeItemBillCount(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemBillCount');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemLineCount */
  getFreeItemLineCount(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemLineCount');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemReportType */
  getFreeItemReportType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyProcurementReportController/freeItemReportType');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemTotalFreeQty */
  getFreeItemTotalFreeQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemTotalFreeQty');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemTotalFreeValue */
  getFreeItemTotalFreeValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemTotalFreeValue');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemTotalPaidQty */
  getFreeItemTotalPaidQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemTotalPaidQty');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemTotalReceivedFreeQty */
  getFreeItemTotalReceivedFreeQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemTotalReceivedFreeQty');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemTotalReceivedPaidQty */
  getFreeItemTotalReceivedPaidQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemTotalReceivedPaidQty');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemTotalReturnedFreeQty */
  getFreeItemTotalReturnedFreeQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemTotalReturnedFreeQty');
  }

  /** GET /api/pharmacyProcurementReportController/freeItemTotalReturnedPaidQty */
  getFreeItemTotalReturnedPaidQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyProcurementReportController/freeItemTotalReturnedPaidQty');
  }

  /** GET /api/pharmacyProcurementReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyProcurementReportController/fromDate');
  }

  /** POST /api/pharmacyProcurementReportController/navigateToDonationBillList */
  navigateToDonationBillList(): Observable<void> {
    return this.http.post<void>('/api/pharmacyProcurementReportController/navigateToDonationBillList', null);
  }

  /** POST /api/pharmacyProcurementReportController/navigateToDonationBillListPrint */
  navigateToDonationBillListPrint(): Observable<void> {
    return this.http.post<void>('/api/pharmacyProcurementReportController/navigateToDonationBillListPrint', null);
  }

  /** POST /api/pharmacyProcurementReportController/navigateToFreeItemsReceivedReport */
  navigateToFreeItemsReceivedReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyProcurementReportController/navigateToFreeItemsReceivedReport', null);
  }

  /** POST /api/pharmacyProcurementReportController/navigateToPurchaseItemList */
  navigateToPurchaseItemList(): Observable<void> {
    return this.http.post<void>('/api/pharmacyProcurementReportController/navigateToPurchaseItemList', null);
  }

  /** POST /api/pharmacyProcurementReportController/navigateToViewDonationBill */
  navigateToViewDonationBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacyProcurementReportController/navigateToViewDonationBill', null);
  }

  /** GET /api/pharmacyProcurementReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyProcurementReportController/toDate');
  }
}
