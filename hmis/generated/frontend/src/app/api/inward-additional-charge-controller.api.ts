// Typed client of the REST endpoints that replace the JSF backing bean `inwardAdditionalChargeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardAdditionalChargeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardAdditionalChargeController/a4Paper */
  getA4Paper(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardAdditionalChargeController/a4Paper');
  }

  /** GET /api/inwardAdditionalChargeController/fiveFivePaper */
  getFiveFivePaper(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardAdditionalChargeController/fiveFivePaper');
  }

  /** GET /api/inwardAdditionalChargeController/itemComment */
  getItemComment(): Observable<string> {
    return this.http.get<string>('/api/inwardAdditionalChargeController/itemComment');
  }

  /** POST /api/inwardAdditionalChargeController/navigateToAddOutsideChargeFromInpatientProfile */
  navigateToAddOutsideChargeFromInpatientProfile(): Observable<void> {
    return this.http.post<void>('/api/inwardAdditionalChargeController/navigateToAddOutsideChargeFromInpatientProfile', null);
  }

  /** POST /api/inwardAdditionalChargeController/navigateToAddOutsideChargeFromMenu */
  navigateToAddOutsideChargeFromMenu(): Observable<void> {
    return this.http.post<void>('/api/inwardAdditionalChargeController/navigateToAddOutsideChargeFromMenu', null);
  }

  /** GET /api/inwardAdditionalChargeController/posPaper */
  getPosPaper(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardAdditionalChargeController/posPaper');
  }
}
