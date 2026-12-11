// Typed client of the REST endpoints that replace the JSF backing bean `doctorController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DoctorControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/doctorController/listDoctors */
  listDoctors(): Observable<void> {
    return this.http.post<void>('/api/doctorController/listDoctors', null);
  }

  /** POST /api/doctorController/navigateToDoctorsExcludingConsultants */
  navigateToDoctorsExcludingConsultants(): Observable<void> {
    return this.http.post<void>('/api/doctorController/navigateToDoctorsExcludingConsultants', null);
  }

  /** POST /api/doctorController/navigateToDoctorsIncludingConsultants */
  navigateToDoctorsIncludingConsultants(): Observable<void> {
    return this.http.post<void>('/api/doctorController/navigateToDoctorsIncludingConsultants', null);
  }

  /** GET /api/doctorController/title */
  getTitle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/doctorController/title');
  }
}
