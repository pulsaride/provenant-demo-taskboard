// Typed client of the REST endpoints that replace the JSF backing bean `duplicatePharmaceuticalItemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class DuplicatePharmaceuticalItemControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/duplicatePharmaceuticalItemController/fuzzyMaxDistance */
  getFuzzyMaxDistance(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/duplicatePharmaceuticalItemController/fuzzyMaxDistance', { headers, observe: 'response' }));
  }

  /** POST /api/duplicatePharmaceuticalItemController/navigateToPossibleDuplicateItems */
  navigateToPossibleDuplicateItems(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/duplicatePharmaceuticalItemController/navigateToPossibleDuplicateItems', null, { headers, observe: 'response' }));
  }
}
