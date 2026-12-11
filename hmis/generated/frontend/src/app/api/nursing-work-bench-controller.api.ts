// Typed client of the REST endpoints that replace the JSF backing bean `nursingWorkBenchController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NursingWorkBenchControllerBhtListView, NursingWorkBenchControllerRoomListView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class NursingWorkBenchControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/nursingWorkBenchController/bhtList */
  getBhtList(): Observable<NursingWorkBenchControllerBhtListView[]> {
    return this.http.get<NursingWorkBenchControllerBhtListView[]>('/api/nursingWorkBenchController/bhtList');
  }

  /** POST /api/nursingWorkBenchController/navigateToBackNursingWorkBench */
  navigateToBackNursingWorkBench(): Observable<void> {
    return this.http.post<void>('/api/nursingWorkBenchController/navigateToBackNursingWorkBench', null);
  }

  /** POST /api/nursingWorkBenchController/navigateToNursingWorkBenchWithAdmission */
  navigateToNursingWorkBenchWithAdmission(params: { admissionId: number }): Observable<void> {
    return this.http.post<void>('/api/nursingWorkBenchController/navigateToNursingWorkBenchWithAdmission', null, { params: query(params) });
  }

  /** POST /api/nursingWorkBenchController/navigatetoNursingWorkBench */
  navigatetoNursingWorkBench(): Observable<void> {
    return this.http.post<void>('/api/nursingWorkBenchController/navigatetoNursingWorkBench', null);
  }

  /** GET /api/nursingWorkBenchController/roomList */
  getRoomList(): Observable<NursingWorkBenchControllerRoomListView[]> {
    return this.http.get<NursingWorkBenchControllerRoomListView[]>('/api/nursingWorkBenchController/roomList');
  }

  /** POST /api/nursingWorkBenchController/selectAdmission */
  selectAdmission(params: { admissionId: number }): Observable<void> {
    return this.http.post<void>('/api/nursingWorkBenchController/selectAdmission', null, { params: query(params) });
  }
}
