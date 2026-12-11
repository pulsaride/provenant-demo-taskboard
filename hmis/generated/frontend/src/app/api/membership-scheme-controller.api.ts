// Typed client of the REST endpoints that replace the JSF backing bean `membershipSchemeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MembershipSchemeControllerDeleteRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MembershipSchemeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/membershipSchemeController/delete */
  delete(body: MembershipSchemeControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/membershipSchemeController/delete', body);
  }

  /** POST /api/membershipSchemeController/fillItems */
  fillItems(): Observable<void> {
    return this.http.post<void>('/api/membershipSchemeController/fillItems', null);
  }

  /** POST /api/membershipSchemeController/navigateToMembershipScheme */
  navigateToMembershipScheme(): Observable<void> {
    return this.http.post<void>('/api/membershipSchemeController/navigateToMembershipScheme', null);
  }

  /** POST /api/membershipSchemeController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/membershipSchemeController/prepareAdd', null);
  }
}
