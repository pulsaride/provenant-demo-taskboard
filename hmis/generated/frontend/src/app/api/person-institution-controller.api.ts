// Typed client of the REST endpoints that replace the JSF backing bean `personInstitutionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PersonInstitutionControllerWithOutInstitutionPersonsStaffsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PersonInstitutionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/personInstitutionController/addStaffToInstitutionPersons */
  addStaffToInstitutionPersons(): Observable<void> {
    return this.http.post<void>('/api/personInstitutionController/addStaffToInstitutionPersons', null);
  }

  /** POST /api/personInstitutionController/createWithOutInstitutionPersonsStaffs */
  createWithOutInstitutionPersonsStaffs(): Observable<void> {
    return this.http.post<void>('/api/personInstitutionController/createWithOutInstitutionPersonsStaffs', null);
  }

  /** POST /api/personInstitutionController/fillStaffInstitutionPersons */
  fillStaffInstitutionPersons(): Observable<void> {
    return this.http.post<void>('/api/personInstitutionController/fillStaffInstitutionPersons', null);
  }

  /** GET /api/personInstitutionController/withOutInstitutionPersonsStaffs */
  getWithOutInstitutionPersonsStaffs(): Observable<PersonInstitutionControllerWithOutInstitutionPersonsStaffsView[]> {
    return this.http.get<PersonInstitutionControllerWithOutInstitutionPersonsStaffsView[]>('/api/personInstitutionController/withOutInstitutionPersonsStaffs');
  }
}
