// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyItemExcelManager`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyItemExcelManagerItemNotPresentView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyItemExcelManagerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/pharmacyItemExcelManager/detectMismatch */
  detectMismatch(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/detectMismatch', null);
  }

  /** POST /api/pharmacyItemExcelManager/importCorrectNameByBarcode */
  importCorrectNameByBarcode(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/importCorrectNameByBarcode', null);
  }

  /** POST /api/pharmacyItemExcelManager/importFindMissingNames */
  importFindMissingNames(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/importFindMissingNames', body);
  }

  /** POST /api/pharmacyItemExcelManager/importFromExcelByBarcode */
  importFromExcelByBarcode(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/importFromExcelByBarcode', null);
  }

  /** POST /api/pharmacyItemExcelManager/importFromExcelByName */
  importFromExcelByName(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/importFromExcelByName', null);
  }

  /** POST /api/pharmacyItemExcelManager/importItemDistributors */
  importItemDistributors(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/importItemDistributors', null);
  }

  /** POST /api/pharmacyItemExcelManager/importToExcel */
  importToExcel(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/importToExcel', null);
  }

  /** POST /api/pharmacyItemExcelManager/importToExcelBarcode */
  importToExcelBarcode(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/importToExcelBarcode', null);
  }

  /** POST /api/pharmacyItemExcelManager/importToExcelCategoriOnly */
  importToExcelCategoriOnly(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/importToExcelCategoriOnly', null);
  }

  /** GET /api/pharmacyItemExcelManager/itemNotPresent */
  getItemNotPresent(): Observable<PharmacyItemExcelManagerItemNotPresentView[]> {
    return this.http.get<PharmacyItemExcelManagerItemNotPresentView[]>('/api/pharmacyItemExcelManager/itemNotPresent');
  }

  /** POST /api/pharmacyItemExcelManager/removeDuplicateAmpps */
  removeDuplicateAmpps(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/removeDuplicateAmpps', null);
  }

  /** POST /api/pharmacyItemExcelManager/removeStoreItem */
  removeStoreItem(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/removeStoreItem', null);
  }

  /** POST /api/pharmacyItemExcelManager/resetFinalBillPaidValue */
  resetFinalBillPaidValue(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/resetFinalBillPaidValue', null);
  }

  /** POST /api/pharmacyItemExcelManager/resetInwardChargeType */
  resetInwardChargeType(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/resetInwardChargeType', null);
  }

  /** POST /api/pharmacyItemExcelManager/resetMarginAndDiscountAndNetTotal */
  resetMarginAndDiscountAndNetTotal(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/resetMarginAndDiscountAndNetTotal', null);
  }

  /** POST /api/pharmacyItemExcelManager/resetSessionBillNumberType */
  resetSessionBillNumberType(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/resetSessionBillNumberType', null);
  }

  /** POST /api/pharmacyItemExcelManager/restCreditUsedAmount */
  restCreditUsedAmount(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/restCreditUsedAmount', null);
  }

  /** POST /api/pharmacyItemExcelManager/tnametoName */
  tnametoName(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/tnametoName', null);
  }

  /** POST /api/pharmacyItemExcelManager/updateBillDeptID */
  updateBillDeptID(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/updateBillDeptID', null);
  }

  /** POST /api/pharmacyItemExcelManager/updateCancelGRN */
  updateCancelGRN(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/updateCancelGRN', null);
  }

  /** POST /api/pharmacyItemExcelManager/updateStaffShiftWithRoster */
  updateStaffShiftWithRoster(): Observable<void> {
    return this.http.post<void>('/api/pharmacyItemExcelManager/updateStaffShiftWithRoster', null);
  }
}
