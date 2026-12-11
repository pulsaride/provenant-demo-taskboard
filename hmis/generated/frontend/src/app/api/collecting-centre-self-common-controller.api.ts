// Typed client of the REST endpoints that replace the JSF backing bean `collectingCentreSelfCommonController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectingCentreSelfCommonControllerViewingNotificationView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CollectingCentreSelfCommonControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/collectingCentreSelfCommonController/changeSelfPassword */
  changeSelfPassword(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/changeSelfPassword', null);
  }

  /** POST /api/collectingCentreSelfCommonController/exportCollectingCentreSelfStatementToPDF */
  exportCollectingCentreSelfStatementToPDF(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/exportCollectingCentreSelfStatementToPDF', null);
  }

  /** POST /api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfAbout */
  navigateToCollectingCentreSelfAbout(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfAbout', null);
  }

  /** POST /api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfAuthenticator */
  navigateToCollectingCentreSelfAuthenticator(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfAuthenticator', null);
  }

  /** POST /api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfBillingHome */
  navigateToCollectingCentreSelfBillingHome(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfBillingHome', null);
  }

  /** POST /api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfChangePassword */
  navigateToCollectingCentreSelfChangePassword(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfChangePassword', null);
  }

  /** POST /api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfSampleManagement */
  navigateToCollectingCentreSelfSampleManagement(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfSampleManagement', null);
  }

  /** POST /api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfStatement */
  navigateToCollectingCentreSelfStatement(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfStatement', null);
  }

  /** POST /api/collectingCentreSelfCommonController/processCollectingCentreSelfStatement */
  processCollectingCentreSelfStatement(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfCommonController/processCollectingCentreSelfStatement', null);
  }

  /** GET /api/collectingCentreSelfCommonController/selfPasswordChangedAt */
  getSelfPasswordChangedAt(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreSelfCommonController/selfPasswordChangedAt');
  }

  /** GET /api/collectingCentreSelfCommonController/viewingNotification */
  getViewingNotification(): Observable<CollectingCentreSelfCommonControllerViewingNotificationView> {
    return this.http.get<CollectingCentreSelfCommonControllerViewingNotificationView>('/api/collectingCentreSelfCommonController/viewingNotification');
  }
}
