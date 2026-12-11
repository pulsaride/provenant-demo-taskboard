// Typed client of the REST endpoints that replace the JSF backing bean `smsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sex, SmsControllerSearchPatientsForBulkSmsRequest, SmsControllerSelectedSmsView, SmsControllerSendBulkSmsToNumbersRequest, SmsControllerSendBulkSmsToPatientsRequest, SmsControllerSendSmsFromWebRequest, SmsControllerSmsDtoListView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SmsControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/smsController/ageFrom */
  getAgeFrom(): Observable<number> {
    return this.http.get<number>('/api/smsController/ageFrom');
  }

  /** GET /api/smsController/ageTo */
  getAgeTo(): Observable<number> {
    return this.http.get<number>('/api/smsController/ageTo');
  }

  /** GET /api/smsController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/smsController/fromDate');
  }

  /** GET /api/smsController/maxNumberToList */
  getMaxNumberToList(): Observable<number> {
    return this.http.get<number>('/api/smsController/maxNumberToList');
  }

  /** POST /api/smsController/navigateToBillContactNumbers */
  navigateToBillContactNumbers(): Observable<void> {
    return this.http.post<void>('/api/smsController/navigateToBillContactNumbers', null);
  }

  /** POST /api/smsController/navigateToSendBulkSmsToNumbers */
  navigateToSendBulkSmsToNumbers(): Observable<void> {
    return this.http.post<void>('/api/smsController/navigateToSendBulkSmsToNumbers', null);
  }

  /** POST /api/smsController/navigateToSendBulkSmsToPatients */
  navigateToSendBulkSmsToPatients(): Observable<void> {
    return this.http.post<void>('/api/smsController/navigateToSendBulkSmsToPatients', null);
  }

  /** POST /api/smsController/navigateToSmsList */
  navigateToSmsList(): Observable<void> {
    return this.http.post<void>('/api/smsController/navigateToSmsList', null);
  }

  /** POST /api/smsController/searchPatientsForBulkSms */
  searchPatientsForBulkSms(body: SmsControllerSearchPatientsForBulkSmsRequest): Observable<void> {
    return this.http.post<void>('/api/smsController/searchPatientsForBulkSms', body);
  }

  /** GET /api/smsController/selectedSms */
  getSelectedSms(): Observable<SmsControllerSelectedSmsView> {
    return this.http.get<SmsControllerSelectedSmsView>('/api/smsController/selectedSms');
  }

  /** POST /api/smsController/sendBulkSmsToNumbers */
  sendBulkSmsToNumbers(body: SmsControllerSendBulkSmsToNumbersRequest): Observable<void> {
    return this.http.post<void>('/api/smsController/sendBulkSmsToNumbers', body);
  }

  /** POST /api/smsController/sendBulkSmsToPatients */
  sendBulkSmsToPatients(body: SmsControllerSendBulkSmsToPatientsRequest): Observable<void> {
    return this.http.post<void>('/api/smsController/sendBulkSmsToPatients', body);
  }

  /** POST /api/smsController/sendSmsFromWeb */
  sendSmsFromWeb(body: SmsControllerSendSmsFromWebRequest): Observable<void> {
    return this.http.post<void>('/api/smsController/sendSmsFromWeb', body);
  }

  /** GET /api/smsController/sex */
  getSex(): Observable<Sex> {
    return this.http.get<Sex>('/api/smsController/sex');
  }

  /** GET /api/smsController/smsDtoList */
  getSmsDtoList(): Observable<SmsControllerSmsDtoListView[]> {
    return this.http.get<SmsControllerSmsDtoListView[]>('/api/smsController/smsDtoList');
  }

  /** GET /api/smsController/smsMessage */
  getSmsMessage(): Observable<string> {
    return this.http.get<string>('/api/smsController/smsMessage');
  }

  /** GET /api/smsController/smsNumber */
  getSmsNumber(): Observable<string> {
    return this.http.get<string>('/api/smsController/smsNumber');
  }

  /** GET /api/smsController/smsNumbersInput */
  getSmsNumbersInput(): Observable<string> {
    return this.http.get<string>('/api/smsController/smsNumbersInput');
  }

  /** GET /api/smsController/smsTemplate */
  getSmsTemplate(): Observable<string> {
    return this.http.get<string>('/api/smsController/smsTemplate');
  }

  /** GET /api/smsController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/smsController/toDate');
  }
}
