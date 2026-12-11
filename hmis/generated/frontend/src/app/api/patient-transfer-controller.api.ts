// Typed client of the REST endpoints that replace the JSF backing bean `patientTransferController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientTransferControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/patientTransferController/navigateToInitiateTransfer */
  navigateToInitiateTransfer(): Observable<void> {
    return this.http.post<void>('/api/patientTransferController/navigateToInitiateTransfer', null);
  }

  /** POST /api/patientTransferController/navigateToPatientAccept */
  navigateToPatientAccept(): Observable<void> {
    return this.http.post<void>('/api/patientTransferController/navigateToPatientAccept', null);
  }

  /** POST /api/patientTransferController/navigateToTheatreAccept */
  navigateToTheatreAccept(): Observable<void> {
    return this.http.post<void>('/api/patientTransferController/navigateToTheatreAccept', null);
  }

  /** GET /api/patientTransferController/notes */
  getNotes(): Observable<string> {
    return this.http.get<string>('/api/patientTransferController/notes');
  }

  /** GET /api/patientTransferController/theatreRoomsForCurrentInstitution */
  getTheatreRoomsForCurrentInstitution(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/patientTransferController/theatreRoomsForCurrentInstitution');
  }
}
