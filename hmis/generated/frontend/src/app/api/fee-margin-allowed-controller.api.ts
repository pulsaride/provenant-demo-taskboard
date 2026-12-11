// Typed client of the REST endpoints that replace the JSF backing bean `feeMarginAllowedController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class FeeMarginAllowedControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/feeMarginAllowedController/navigateToManageFeeMarginAllowed */
  navigateToManageFeeMarginAllowed(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/feeMarginAllowedController/navigateToManageFeeMarginAllowed', null, { headers, observe: 'response' }));
  }
}
