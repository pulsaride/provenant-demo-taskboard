// Typed client of the REST endpoints that replace the JSF backing bean `labReportSearchByInstitutionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabReportSearchByInstitutionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/labReportSearchByInstitutionController/navigatToReportLabHandOverByDateSummery */
  navigatToReportLabHandOverByDateSummery(): Observable<void> {
    return this.http.post<void>('/api/labReportSearchByInstitutionController/navigatToReportLabHandOverByDateSummery', null);
  }
}
