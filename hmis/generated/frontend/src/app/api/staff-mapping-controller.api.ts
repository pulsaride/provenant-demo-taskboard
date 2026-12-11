// Typed client of the REST endpoints that replace the JSF backing bean `staffMappingController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StaffMappingType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffMappingControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/staffMappingController/fillMappings */
  fillMappings(body: StaffMappingType): Observable<void> {
    return this.http.post<void>('/api/staffMappingController/fillMappings', body);
  }

  /** GET /api/staffMappingController/mappingType */
  getMappingType(): Observable<StaffMappingType> {
    return this.http.get<StaffMappingType>('/api/staffMappingController/mappingType');
  }

  /** GET /api/staffMappingController/mappingTypes */
  getMappingTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/staffMappingController/mappingTypes');
  }

  /** POST /api/staffMappingController/navigateToManageStaffMappings */
  navigateToManageStaffMappings(): Observable<void> {
    return this.http.post<void>('/api/staffMappingController/navigateToManageStaffMappings', null);
  }
}
