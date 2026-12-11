// Typed client of the REST endpoints that replace the JSF backing bean `billBhtController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Priority } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BillBhtControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/billBhtController/currentBillItemPriority */
  getCurrentBillItemPriority(): Observable<Priority> {
    return this.http.get<Priority>('/api/billBhtController/currentBillItemPriority');
  }

  /** GET /api/billBhtController/currentBillItemQty */
  getCurrentBillItemQty(): Observable<number> {
    return this.http.get<number>('/api/billBhtController/currentBillItemQty');
  }

  /** GET /api/billBhtController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/billBhtController/discount');
  }

  /** GET /api/billBhtController/marginTotal */
  getMarginTotal(): Observable<number> {
    return this.http.get<number>('/api/billBhtController/marginTotal');
  }

  /** POST /api/billBhtController/navigateToAddServiceFromMenu */
  navigateToAddServiceFromMenu(): Observable<void> {
    return this.http.post<void>('/api/billBhtController/navigateToAddServiceFromMenu', null);
  }

  /** POST /api/billBhtController/navigateToAddServicesFromAdmissionProfile */
  navigateToAddServicesFromAdmissionProfile(): Observable<void> {
    return this.http.post<void>('/api/billBhtController/navigateToAddServicesFromAdmissionProfile', null);
  }

  /** POST /api/billBhtController/navigateToAddServicesFromMenu */
  navigateToAddServicesFromMenu(): Observable<void> {
    return this.http.post<void>('/api/billBhtController/navigateToAddServicesFromMenu', null);
  }

  /** POST /api/billBhtController/navigateToNewBillFromPrintLabelsForInvestigations */
  navigateToNewBillFromPrintLabelsForInvestigations(): Observable<void> {
    return this.http.post<void>('/api/billBhtController/navigateToNewBillFromPrintLabelsForInvestigations', null);
  }

  /** GET /api/billBhtController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/billBhtController/netTotal');
  }

  /** GET /api/billBhtController/printFormatA4 */
  getPrintFormatA4(): Observable<boolean> {
    return this.http.get<boolean>('/api/billBhtController/printFormatA4');
  }

  /** GET /api/billBhtController/printFormatA4Printed */
  getPrintFormatA4Printed(): Observable<boolean> {
    return this.http.get<boolean>('/api/billBhtController/printFormatA4Printed');
  }

  /** GET /api/billBhtController/printFormatFiveEightInch */
  getPrintFormatFiveEightInch(): Observable<boolean> {
    return this.http.get<boolean>('/api/billBhtController/printFormatFiveEightInch');
  }

  /** GET /api/billBhtController/printFormatFiveFiveCustom1 */
  getPrintFormatFiveFiveCustom1(): Observable<boolean> {
    return this.http.get<boolean>('/api/billBhtController/printFormatFiveFiveCustom1');
  }

  /** GET /api/billBhtController/printFormatFiveFiveCustom3 */
  getPrintFormatFiveFiveCustom3(): Observable<boolean> {
    return this.http.get<boolean>('/api/billBhtController/printFormatFiveFiveCustom3');
  }

  /** GET /api/billBhtController/printFormatFiveFivePrinted */
  getPrintFormatFiveFivePrinted(): Observable<boolean> {
    return this.http.get<boolean>('/api/billBhtController/printFormatFiveFivePrinted');
  }

  /** GET /api/billBhtController/printFormatPos */
  getPrintFormatPos(): Observable<boolean> {
    return this.http.get<boolean>('/api/billBhtController/printFormatPos');
  }

  /** GET /api/billBhtController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/billBhtController/total');
  }

  /** GET /api/billBhtController/vat */
  getVat(): Observable<number> {
    return this.http.get<number>('/api/billBhtController/vat');
  }

  /** GET /api/billBhtController/vatPlusNetTotal */
  getVatPlusNetTotal(): Observable<number> {
    return this.http.get<number>('/api/billBhtController/vatPlusNetTotal');
  }
}
