// Typed client of the REST endpoints that replace the JSF backing bean `kioskController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class KioskControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/kioskController/searchPhone */
  getSearchPhone(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/kioskController/searchPhone', { headers, observe: 'response' }));
  }

  /** GET /api/kioskController/sexValues */
  getSexValues(): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/kioskController/sexValues', { headers, observe: 'response' }));
  }

  /** GET /api/kioskController/titles */
  getTitles(): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/kioskController/titles', { headers, observe: 'response' }));
  }

  /** POST /api/kioskController/updateSexByTitle */
  updateSexByTitle(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/kioskController/updateSexByTitle', null, { headers, observe: 'response' }));
  }
}
