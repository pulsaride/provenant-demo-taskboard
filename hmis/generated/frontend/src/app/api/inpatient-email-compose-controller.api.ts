// Typed client of the REST endpoints that replace the JSF backing bean `inpatientEmailComposeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InpatientEmailComposeControllerCurrentEncounterCreditCompanyView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InpatientEmailComposeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inpatientEmailComposeController/currentEncounterCreditCompany */
  getCurrentEncounterCreditCompany(): Observable<InpatientEmailComposeControllerCurrentEncounterCreditCompanyView> {
    return this.http.get<InpatientEmailComposeControllerCurrentEncounterCreditCompanyView>('/api/inpatientEmailComposeController/currentEncounterCreditCompany');
  }

  /** GET /api/inpatientEmailComposeController/emailBody */
  getEmailBody(): Observable<string> {
    return this.http.get<string>('/api/inpatientEmailComposeController/emailBody');
  }

  /** GET /api/inpatientEmailComposeController/subject */
  getSubject(): Observable<string> {
    return this.http.get<string>('/api/inpatientEmailComposeController/subject');
  }
}
