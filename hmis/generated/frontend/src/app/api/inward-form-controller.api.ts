// Typed client of the REST endpoints that replace the JSF backing bean `inwardFormController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardFormControllerCurrentEntryView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardFormControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardFormController/availableTemplates */
  getAvailableTemplates(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardFormController/availableTemplates');
  }

  /** GET /api/inwardFormController/currentEntry */
  getCurrentEntry(): Observable<InwardFormControllerCurrentEntryView> {
    return this.http.get<InwardFormControllerCurrentEntryView>('/api/inwardFormController/currentEntry');
  }

  /** GET /api/inwardFormController/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/inwardFormController/emailRecipient');
  }

  /** POST /api/inwardFormController/sendFormEmail */
  sendFormEmail(body: string): Observable<void> {
    return this.http.post<void>('/api/inwardFormController/sendFormEmail', body);
  }
}
