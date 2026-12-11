// Typed client of the REST endpoints that replace the JSF backing bean `triggerSubscriptionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TriggerSubscriptionControllerTriggerSubscriptionsView, TriggerType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TriggerSubscriptionControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/triggerSubscriptionController/applicationWide */
  getApplicationWide(): Observable<boolean> {
    return this.http.get<boolean>('/api/triggerSubscriptionController/applicationWide');
  }

  /** GET /api/triggerSubscriptionController/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/triggerSubscriptionController/departments');
  }

  /** GET /api/triggerSubscriptionController/triggerSubscriptions */
  getTriggerSubscriptions(): Observable<TriggerSubscriptionControllerTriggerSubscriptionsView[]> {
    return this.http.get<TriggerSubscriptionControllerTriggerSubscriptionsView[]>('/api/triggerSubscriptionController/triggerSubscriptions');
  }

  /** GET /api/triggerSubscriptionController/triggerType */
  getTriggerType(): Observable<TriggerType> {
    return this.http.get<TriggerType>('/api/triggerSubscriptionController/triggerType');
  }

  /** GET /api/triggerSubscriptionController/triggerTypes */
  getTriggerTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/triggerSubscriptionController/triggerTypes');
  }
}
