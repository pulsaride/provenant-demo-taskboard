// Typed client of the REST endpoints that replace the JSF backing bean `collectingCentreBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectingCentreBillControllerLastBillItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CollectingCentreBillControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/collectingCentreBillController/cancellAll */
  cancellAll(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreBillController/cancellAll', null);
  }

  /** GET /api/collectingCentreBillController/ccAllowedCreditLImit */
  getCcAllowedCreditLImit(): Observable<number> {
    return this.http.get<number>('/api/collectingCentreBillController/ccAllowedCreditLImit');
  }

  /** GET /api/collectingCentreBillController/ccAvailableBalance */
  getCcAvailableBalance(): Observable<number> {
    return this.http.get<number>('/api/collectingCentreBillController/ccAvailableBalance');
  }

  /** GET /api/collectingCentreBillController/ccBalance */
  getCcBalance(): Observable<number> {
    return this.http.get<number>('/api/collectingCentreBillController/ccBalance');
  }

  /** GET /api/collectingCentreBillController/ccMaxCreditLimit */
  getCcMaxCreditLimit(): Observable<number> {
    return this.http.get<number>('/api/collectingCentreBillController/ccMaxCreditLimit');
  }

  /** GET /api/collectingCentreBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreBillController/comment');
  }

  /** GET /api/collectingCentreBillController/externalDoctor */
  getExternalDoctor(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreBillController/externalDoctor');
  }

  /** GET /api/collectingCentreBillController/lastBillItem */
  getLastBillItem(): Observable<CollectingCentreBillControllerLastBillItemView> {
    return this.http.get<CollectingCentreBillControllerLastBillItemView>('/api/collectingCentreBillController/lastBillItem');
  }

  /** POST /api/collectingCentreBillController/navigateToCollectingCentreSelfBilling */
  navigateToCollectingCentreSelfBilling(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreBillController/navigateToCollectingCentreSelfBilling', null);
  }

  /** GET /api/collectingCentreBillController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/collectingCentreBillController/netTotal');
  }

  /** POST /api/collectingCentreBillController/prepareNewBillKeepingCollectingCenter */
  prepareNewBillKeepingCollectingCenter(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreBillController/prepareNewBillKeepingCollectingCenter', null);
  }

  /** GET /api/collectingCentreBillController/referralId */
  getReferralId(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreBillController/referralId');
  }

  /** GET /api/collectingCentreBillController/referralIds */
  getReferralIds(): Observable<string[]> {
    return this.http.get<string[]>('/api/collectingCentreBillController/referralIds');
  }

  /** GET /api/collectingCentreBillController/sessionDate */
  getSessionDate(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreBillController/sessionDate');
  }

  /** GET /api/collectingCentreBillController/totalCCFee */
  getTotalCCFee(): Observable<number> {
    return this.http.get<number>('/api/collectingCentreBillController/totalCCFee');
  }

  /** GET /api/collectingCentreBillController/totalHosFee */
  getTotalHosFee(): Observable<number> {
    return this.http.get<number>('/api/collectingCentreBillController/totalHosFee');
  }

  /** GET /api/collectingCentreBillController/totalStaffFee */
  getTotalStaffFee(): Observable<number> {
    return this.http.get<number>('/api/collectingCentreBillController/totalStaffFee');
  }
}
