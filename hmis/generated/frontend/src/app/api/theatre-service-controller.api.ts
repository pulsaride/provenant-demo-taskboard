// Typed client of the REST endpoints that replace the JSF backing bean `theatreServiceController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TheatreServiceControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/theatreServiceController/billedAs */
  getBilledAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/theatreServiceController/billedAs');
  }

  /** GET /api/theatreServiceController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/theatreServiceController/institutionDepatrments');
  }

  /** GET /api/theatreServiceController/reportedAs */
  getReportedAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/theatreServiceController/reportedAs');
  }

  /** GET /api/theatreServiceController/sessionNumberType */
  getSessionNumberType(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/theatreServiceController/sessionNumberType');
  }
}
