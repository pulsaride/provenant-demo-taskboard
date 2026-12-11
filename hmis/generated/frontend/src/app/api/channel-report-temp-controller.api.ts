// Typed client of the REST endpoints that replace the JSF backing bean `channelReportTempController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChannelReportTempControllerCreateConsultantLeavesRequest, ChannelReportTempControllerCreateStaffWiseChannelBillTypeCountTableRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ChannelReportTempControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/channelReportTempController/agency */
  getAgency(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTempController/agency');
  }

  /** GET /api/channelReportTempController/billedAgencys */
  getBilledAgencys(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTempController/billedAgencys');
  }

  /** GET /api/channelReportTempController/byDate */
  getByDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTempController/byDate');
  }

  /** GET /api/channelReportTempController/count */
  getCount(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTempController/count');
  }

  /** POST /api/channelReportTempController/createCollectingcenterBalanceTable */
  createCollectingcenterBalanceTable(): Observable<void> {
    return this.http.post<void>('/api/channelReportTempController/createCollectingcenterBalanceTable', null);
  }

  /** POST /api/channelReportTempController/createConsultantLeaves */
  createConsultantLeaves(body: ChannelReportTempControllerCreateConsultantLeavesRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTempController/createConsultantLeaves', body);
  }

  /** POST /api/channelReportTempController/createStaffShedules */
  createStaffShedules(): Observable<void> {
    return this.http.post<void>('/api/channelReportTempController/createStaffShedules', null);
  }

  /** POST /api/channelReportTempController/createStaffWiseChannelBillTypeCountTable */
  createStaffWiseChannelBillTypeCountTable(body: ChannelReportTempControllerCreateStaffWiseChannelBillTypeCountTableRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTempController/createStaffWiseChannelBillTypeCountTable', body);
  }

  /** GET /api/channelReportTempController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/channelReportTempController/fromDate');
  }

  /** GET /api/channelReportTempController/paid */
  getPaid(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTempController/paid');
  }

  /** GET /api/channelReportTempController/scan */
  getScan(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTempController/scan');
  }

  /** GET /api/channelReportTempController/sessoinDate */
  getSessoinDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTempController/sessoinDate');
  }

  /** GET /api/channelReportTempController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/channelReportTempController/toDate');
  }

  /** GET /api/channelReportTempController/withOutDocPayment */
  getWithOutDocPayment(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTempController/withOutDocPayment');
  }
}
