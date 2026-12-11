// Typed client of the REST endpoints that replace the JSF backing bean `familyController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FamilyControllerFamiliesView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class FamilyControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/familyController/families */
  getFamilies(): Observable<FamilyControllerFamiliesView[]> {
    return this.http.get<FamilyControllerFamiliesView[]>('/api/familyController/families');
  }

  /** POST /api/familyController/navigateToListFamilies */
  navigateToListFamilies(): Observable<void> {
    return this.http.post<void>('/api/familyController/navigateToListFamilies', null);
  }

  /** POST /api/familyController/navigateToListFamilyMembers */
  navigateToListFamilyMembers(): Observable<void> {
    return this.http.post<void>('/api/familyController/navigateToListFamilyMembers', null);
  }
}
