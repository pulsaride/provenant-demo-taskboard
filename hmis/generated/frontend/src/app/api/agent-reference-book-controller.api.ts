// Typed client of the REST endpoints that replace the JSF backing bean `agentReferenceBookController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AgentReferenceBookControllerRefBookEditDetailsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AgentReferenceBookControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/agentReferenceBookController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/agentReferenceBookController/comment');
  }

  /** GET /api/agentReferenceBookController/frmDate */
  getFrmDate(): Observable<string> {
    return this.http.get<string>('/api/agentReferenceBookController/frmDate');
  }

  /** POST /api/agentReferenceBookController/navigateToBackCCBookSearch */
  navigateToBackCCBookSearch(): Observable<void> {
    return this.http.post<void>('/api/agentReferenceBookController/navigateToBackCCBookSearch', null);
  }

  /** GET /api/agentReferenceBookController/refBookEditDetails */
  getRefBookEditDetails(): Observable<AgentReferenceBookControllerRefBookEditDetailsView[]> {
    return this.http.get<AgentReferenceBookControllerRefBookEditDetailsView[]>('/api/agentReferenceBookController/refBookEditDetails');
  }

  /** GET /api/agentReferenceBookController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/agentReferenceBookController/toDate');
  }
}
