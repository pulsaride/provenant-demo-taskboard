// Typed client of the REST endpoints that replace the JSF backing bean `iouBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IouBillControllerMyIouConversionBillsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class IouBillControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/iouBillController/cancelIouConversion */
  cancelIouConversion(body: string): Observable<void> {
    return this.http.post<void>('/api/iouBillController/cancelIouConversion', body);
  }

  /** GET /api/iouBillController/cancellationComment */
  getCancellationComment(): Observable<string> {
    return this.http.get<string>('/api/iouBillController/cancellationComment');
  }

  /** GET /api/iouBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/iouBillController/comment');
  }

  /** POST /api/iouBillController/convertSelectedIousToCash */
  convertSelectedIousToCash(body: string): Observable<void> {
    return this.http.post<void>('/api/iouBillController/convertSelectedIousToCash', body);
  }

  /** GET /api/iouBillController/myConversionsFromDate */
  getMyConversionsFromDate(): Observable<string> {
    return this.http.get<string>('/api/iouBillController/myConversionsFromDate');
  }

  /** GET /api/iouBillController/myConversionsToDate */
  getMyConversionsToDate(): Observable<string> {
    return this.http.get<string>('/api/iouBillController/myConversionsToDate');
  }

  /** GET /api/iouBillController/myIouConversionBills */
  getMyIouConversionBills(): Observable<IouBillControllerMyIouConversionBillsView[]> {
    return this.http.get<IouBillControllerMyIouConversionBillsView[]>('/api/iouBillController/myIouConversionBills');
  }

  /** POST /api/iouBillController/navigateBackToMyIouConversions */
  navigateBackToMyIouConversions(body: string): Observable<void> {
    return this.http.post<void>('/api/iouBillController/navigateBackToMyIouConversions', body);
  }

  /** POST /api/iouBillController/navigateToConvertIouToCash */
  navigateToConvertIouToCash(body: string): Observable<void> {
    return this.http.post<void>('/api/iouBillController/navigateToConvertIouToCash', body);
  }

  /** POST /api/iouBillController/navigateToCreateIou */
  navigateToCreateIou(): Observable<void> {
    return this.http.post<void>('/api/iouBillController/navigateToCreateIou', null);
  }

  /** POST /api/iouBillController/navigateToIouConversionBillReport */
  navigateToIouConversionBillReport(): Observable<void> {
    return this.http.post<void>('/api/iouBillController/navigateToIouConversionBillReport', null);
  }

  /** POST /api/iouBillController/navigateToIouConversionPaymentReport */
  navigateToIouConversionPaymentReport(): Observable<void> {
    return this.http.post<void>('/api/iouBillController/navigateToIouConversionPaymentReport', null);
  }

  /** POST /api/iouBillController/navigateToMyIouConversions */
  navigateToMyIouConversions(): Observable<void> {
    return this.http.post<void>('/api/iouBillController/navigateToMyIouConversions', null);
  }

  /** POST /api/iouBillController/navigateToSettleIous */
  navigateToSettleIous(): Observable<void> {
    return this.http.post<void>('/api/iouBillController/navigateToSettleIous', null);
  }

  /** GET /api/iouBillController/reportFromDate */
  getReportFromDate(): Observable<string> {
    return this.http.get<string>('/api/iouBillController/reportFromDate');
  }

  /** GET /api/iouBillController/reportToDate */
  getReportToDate(): Observable<string> {
    return this.http.get<string>('/api/iouBillController/reportToDate');
  }

  /** GET /api/iouBillController/returnAmount */
  getReturnAmount(): Observable<number> {
    return this.http.get<number>('/api/iouBillController/returnAmount');
  }

  /** GET /api/iouBillController/title */
  getTitle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/iouBillController/title');
  }
}
