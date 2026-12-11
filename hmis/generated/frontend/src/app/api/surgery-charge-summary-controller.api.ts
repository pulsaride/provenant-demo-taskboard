// Typed client of the REST endpoints that replace the JSF backing bean `surgeryChargeSummaryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SurgeryChargeSummaryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/surgeryChargeSummaryController/medicineCharges */
  getMedicineCharges(): Observable<number> {
    return this.http.get<number>('/api/surgeryChargeSummaryController/medicineCharges');
  }

  /** GET /api/surgeryChargeSummaryController/professionalFees */
  getProfessionalFees(): Observable<number> {
    return this.http.get<number>('/api/surgeryChargeSummaryController/professionalFees');
  }

  /** GET /api/surgeryChargeSummaryController/serviceCharges */
  getServiceCharges(): Observable<number> {
    return this.http.get<number>('/api/surgeryChargeSummaryController/serviceCharges');
  }

  /** GET /api/surgeryChargeSummaryController/theatreCharges */
  getTheatreCharges(): Observable<number> {
    return this.http.get<number>('/api/surgeryChargeSummaryController/theatreCharges');
  }

  /** GET /api/surgeryChargeSummaryController/timedServiceCharges */
  getTimedServiceCharges(): Observable<number> {
    return this.http.get<number>('/api/surgeryChargeSummaryController/timedServiceCharges');
  }

  /** GET /api/surgeryChargeSummaryController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/surgeryChargeSummaryController/total');
  }
}
