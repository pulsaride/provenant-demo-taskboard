// Typed client of the REST endpoints that replace the JSF backing bean `institutionLabSumeryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest, InstitutionLabSumeryControllerListAllPatientInvestigationsRequest, InstitutionLabSumeryControllerString1Value1sView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InstitutionLabSumeryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/institutionLabSumeryController/createPatientInvestigaationList */
  createPatientInvestigaationList(body: InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest): Observable<void> {
    return this.http.post<void>('/api/institutionLabSumeryController/createPatientInvestigaationList', body);
  }

  /** GET /api/institutionLabSumeryController/disTot */
  getDisTot(): Observable<number> {
    return this.http.get<number>('/api/institutionLabSumeryController/disTot');
  }

  /** GET /api/institutionLabSumeryController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/institutionLabSumeryController/fromDate');
  }

  /** GET /api/institutionLabSumeryController/labHandover */
  getLabHandover(): Observable<number> {
    return this.http.get<number>('/api/institutionLabSumeryController/labHandover');
  }

  /** POST /api/institutionLabSumeryController/listAllPatientInvestigations */
  listAllPatientInvestigations(body: InstitutionLabSumeryControllerListAllPatientInvestigationsRequest): Observable<void> {
    return this.http.post<void>('/api/institutionLabSumeryController/listAllPatientInvestigations', body);
  }

  /** GET /api/institutionLabSumeryController/netTot */
  getNetTot(): Observable<number> {
    return this.http.get<number>('/api/institutionLabSumeryController/netTot');
  }

  /** GET /api/institutionLabSumeryController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/institutionLabSumeryController/netTotal');
  }

  /** GET /api/institutionLabSumeryController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/institutionLabSumeryController/paymentMethod');
  }

  /** GET /api/institutionLabSumeryController/paymentMethord */
  getPaymentMethord(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/institutionLabSumeryController/paymentMethord');
  }

  /** GET /api/institutionLabSumeryController/profTot */
  getProfTot(): Observable<number> {
    return this.http.get<number>('/api/institutionLabSumeryController/profTot');
  }

  /** GET /api/institutionLabSumeryController/string1Value1s */
  getString1Value1s(): Observable<InstitutionLabSumeryControllerString1Value1sView[]> {
    return this.http.get<InstitutionLabSumeryControllerString1Value1sView[]>('/api/institutionLabSumeryController/string1Value1s');
  }

  /** GET /api/institutionLabSumeryController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/institutionLabSumeryController/toDate');
  }

  /** GET /api/institutionLabSumeryController/totalBill */
  getTotalBill(): Observable<number> {
    return this.http.get<number>('/api/institutionLabSumeryController/totalBill');
  }

  /** GET /api/institutionLabSumeryController/totalCan */
  getTotalCan(): Observable<number> {
    return this.http.get<number>('/api/institutionLabSumeryController/totalCan');
  }

  /** GET /api/institutionLabSumeryController/totalRef */
  getTotalRef(): Observable<number> {
    return this.http.get<number>('/api/institutionLabSumeryController/totalRef');
  }

  /** GET /api/institutionLabSumeryController/txtSearch */
  getTxtSearch(): Observable<string> {
    return this.http.get<string>('/api/institutionLabSumeryController/txtSearch');
  }
}
