// Typed client of the REST endpoints that replace the JSF backing bean `membershipController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MembershipControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/membershipController/navigateToManageMembershipScheme */
  navigateToManageMembershipScheme(): Observable<void> {
    return this.http.post<void>('/api/membershipController/navigateToManageMembershipScheme', null);
  }

  /** POST /api/membershipController/navigateToManageRelationships */
  navigateToManageRelationships(): Observable<void> {
    return this.http.post<void>('/api/membershipController/navigateToManageRelationships', null);
  }

  /** POST /api/membershipController/navigateToMembershipAdministrationIndex */
  navigateToMembershipAdministrationIndex(): Observable<void> {
    return this.http.post<void>('/api/membershipController/navigateToMembershipAdministrationIndex', null);
  }

  /** POST /api/membershipController/navigateToMembershipAnalyticsIndex */
  navigateToMembershipAnalyticsIndex(): Observable<void> {
    return this.http.post<void>('/api/membershipController/navigateToMembershipAnalyticsIndex', null);
  }
}
