// Typed client of the REST endpoints that replace the JSF backing bean `roomFacilityChargeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RoomFacilityChargeControllerRoomFacilityChargesView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RoomFacilityChargeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/roomFacilityChargeController/adminstrationCharge */
  getAdminstrationCharge(): Observable<number> {
    return this.http.get<number>('/api/roomFacilityChargeController/adminstrationCharge');
  }

  /** GET /api/roomFacilityChargeController/completeRoom */
  getCompleteRoom(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/roomFacilityChargeController/completeRoom', { params: query(params) });
  }

  /** GET /api/roomFacilityChargeController/completeRoomChargeAll */
  getCompleteRoomChargeAll(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/roomFacilityChargeController/completeRoomChargeAll', { params: query(params) });
  }

  /** GET /api/roomFacilityChargeController/durationUnits */
  getDurationUnits(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/roomFacilityChargeController/durationUnits');
  }

  /** GET /api/roomFacilityChargeController/linenCharge */
  getLinenCharge(): Observable<number> {
    return this.http.get<number>('/api/roomFacilityChargeController/linenCharge');
  }

  /** GET /api/roomFacilityChargeController/maintananceCharge */
  getMaintananceCharge(): Observable<number> {
    return this.http.get<number>('/api/roomFacilityChargeController/maintananceCharge');
  }

  /** GET /api/roomFacilityChargeController/medicalCareCharge */
  getMedicalCareCharge(): Observable<number> {
    return this.http.get<number>('/api/roomFacilityChargeController/medicalCareCharge');
  }

  /** GET /api/roomFacilityChargeController/moCharge */
  getMoCharge(): Observable<number> {
    return this.http.get<number>('/api/roomFacilityChargeController/moCharge');
  }

  /** GET /api/roomFacilityChargeController/nursingCharge */
  getNursingCharge(): Observable<number> {
    return this.http.get<number>('/api/roomFacilityChargeController/nursingCharge');
  }

  /** GET /api/roomFacilityChargeController/roomCharge */
  getRoomCharge(): Observable<number> {
    return this.http.get<number>('/api/roomFacilityChargeController/roomCharge');
  }

  /** GET /api/roomFacilityChargeController/roomFacilityCharges */
  getRoomFacilityCharges(): Observable<RoomFacilityChargeControllerRoomFacilityChargesView[]> {
    return this.http.get<RoomFacilityChargeControllerRoomFacilityChargesView[]>('/api/roomFacilityChargeController/roomFacilityCharges');
  }
}
