// Typed client of the REST endpoints that replace the JSF backing bean `userRoleTriggerSubscriptionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TriggerType, UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView, UserRoleTriggerSubscriptionControllerUserRoleView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UserRoleTriggerSubscriptionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/userRoleTriggerSubscriptionController/addUserRoleSubscription */
  addUserRoleSubscription(body: TriggerType): Observable<void> {
    return this.http.post<void>('/api/userRoleTriggerSubscriptionController/addUserRoleSubscription', body);
  }

  /** POST /api/userRoleTriggerSubscriptionController/fillUserRoleSubscription */
  fillUserRoleSubscription(body: TriggerType): Observable<void> {
    return this.http.post<void>('/api/userRoleTriggerSubscriptionController/fillUserRoleSubscription', body);
  }

  /** POST /api/userRoleTriggerSubscriptionController/moveSelectedUserSubscriptionDown */
  moveSelectedUserSubscriptionDown(body: TriggerType): Observable<void> {
    return this.http.post<void>('/api/userRoleTriggerSubscriptionController/moveSelectedUserSubscriptionDown', body);
  }

  /** POST /api/userRoleTriggerSubscriptionController/moveSelectedUserSubscriptionUp */
  moveSelectedUserSubscriptionUp(body: TriggerType): Observable<void> {
    return this.http.post<void>('/api/userRoleTriggerSubscriptionController/moveSelectedUserSubscriptionUp', body);
  }

  /** POST /api/userRoleTriggerSubscriptionController/removeUserSubscription */
  removeUserSubscription(body: TriggerType): Observable<void> {
    return this.http.post<void>('/api/userRoleTriggerSubscriptionController/removeUserSubscription', body);
  }

  /** GET /api/userRoleTriggerSubscriptionController/triggerSubscriptions */
  getTriggerSubscriptions(): Observable<UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView[]> {
    return this.http.get<UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView[]>('/api/userRoleTriggerSubscriptionController/triggerSubscriptions');
  }

  /** GET /api/userRoleTriggerSubscriptionController/triggerType */
  getTriggerType(): Observable<TriggerType> {
    return this.http.get<TriggerType>('/api/userRoleTriggerSubscriptionController/triggerType');
  }

  /** GET /api/userRoleTriggerSubscriptionController/triggerTypes */
  getTriggerTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/userRoleTriggerSubscriptionController/triggerTypes');
  }

  /** GET /api/userRoleTriggerSubscriptionController/userRole */
  getUserRole(): Observable<UserRoleTriggerSubscriptionControllerUserRoleView> {
    return this.http.get<UserRoleTriggerSubscriptionControllerUserRoleView>('/api/userRoleTriggerSubscriptionController/userRole');
  }
}
