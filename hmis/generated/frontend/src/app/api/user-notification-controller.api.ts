// Typed client of the REST endpoints that replace the JSF backing bean `userNotificationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserNotificationControllerCurrentView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UserNotificationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/userNotificationController/canceldRequests */
  getCanceldRequests(): Observable<boolean> {
    return this.http.get<boolean>('/api/userNotificationController/canceldRequests');
  }

  /** GET /api/userNotificationController/completionFilter */
  getCompletionFilter(): Observable<string> {
    return this.http.get<string>('/api/userNotificationController/completionFilter');
  }

  /** GET /api/userNotificationController/current */
  getCurrent(): Observable<UserNotificationControllerCurrentView> {
    return this.http.get<UserNotificationControllerCurrentView>('/api/userNotificationController/current');
  }

  /** POST /api/userNotificationController/navigateToRecivedNotification */
  navigateToRecivedNotification(): Observable<void> {
    return this.http.post<void>('/api/userNotificationController/navigateToRecivedNotification', null);
  }

  /** POST /api/userNotificationController/onPushRefreshNotifications */
  onPushRefreshNotifications(): Observable<void> {
    return this.http.post<void>('/api/userNotificationController/onPushRefreshNotifications', null);
  }

  /** POST /api/userNotificationController/resetFilters */
  resetFilters(): Observable<void> {
    return this.http.post<void>('/api/userNotificationController/resetFilters', null);
  }

  /** GET /api/userNotificationController/seenFilter */
  getSeenFilter(): Observable<string> {
    return this.http.get<string>('/api/userNotificationController/seenFilter');
  }

  /** GET /api/userNotificationController/showCleared */
  getShowCleared(): Observable<boolean> {
    return this.http.get<boolean>('/api/userNotificationController/showCleared');
  }

  /** GET /api/userNotificationController/todayNotification */
  getTodayNotification(): Observable<boolean> {
    return this.http.get<boolean>('/api/userNotificationController/todayNotification');
  }

  /** GET /api/userNotificationController/unseenCount */
  getUnseenCount(): Observable<number> {
    return this.http.get<number>('/api/userNotificationController/unseenCount');
  }
}
