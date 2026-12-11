// Typed client of the REST endpoints that replace the JSF backing bean `scheduledProcessConfigurationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ScheduledProcessConfigurationControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/scheduledProcessConfigurationController/navigateToManageScheduledProcessConfigurations */
  navigateToManageScheduledProcessConfigurations(): Observable<void> {
    return this.http.post<void>('/api/scheduledProcessConfigurationController/navigateToManageScheduledProcessConfigurations', null);
  }
}
