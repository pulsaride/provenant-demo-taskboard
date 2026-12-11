// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyBatchChangeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class PharmacyBatchChangeControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/pharmacyBatchChangeController/targetBatchOptions */
  getTargetBatchOptions(): Observable<unknown[]> {
    return this.conversation.callView((headers) => this.http.get<unknown[]>('/api/pharmacyBatchChangeController/targetBatchOptions', { headers, observe: 'response' }));
  }
}
