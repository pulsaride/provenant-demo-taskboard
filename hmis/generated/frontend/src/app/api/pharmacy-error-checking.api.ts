// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyErrorChecking`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyErrorCheckingBinCardEntriesView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyErrorCheckingApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyErrorChecking/binCardEntries */
  getBinCardEntries(): Observable<PharmacyErrorCheckingBinCardEntriesView[]> {
    return this.http.get<PharmacyErrorCheckingBinCardEntriesView[]>('/api/pharmacyErrorChecking/binCardEntries');
  }

  /** GET /api/pharmacyErrorChecking/binCardTotalIn */
  getBinCardTotalIn(): Observable<number> {
    return this.http.get<number>('/api/pharmacyErrorChecking/binCardTotalIn');
  }

  /** GET /api/pharmacyErrorChecking/binCardTotalOut */
  getBinCardTotalOut(): Observable<number> {
    return this.http.get<number>('/api/pharmacyErrorChecking/binCardTotalOut');
  }

  /** GET /api/pharmacyErrorChecking/calculatedStock */
  getCalculatedStock(): Observable<number> {
    return this.http.get<number>('/api/pharmacyErrorChecking/calculatedStock');
  }

  /** GET /api/pharmacyErrorChecking/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyErrorChecking/fromDate');
  }

  /** GET /api/pharmacyErrorChecking/includeArchived */
  getIncludeArchived(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyErrorChecking/includeArchived');
  }

  /** GET /api/pharmacyErrorChecking/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyErrorChecking/toDate');
  }
}
