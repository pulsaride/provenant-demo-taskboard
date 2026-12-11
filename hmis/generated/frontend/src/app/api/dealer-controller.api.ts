// Typed client of the REST endpoints that replace the JSF backing bean `dealerController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DealerControllerDeleteRequest, DealerControllerGenerateCodeForDealorRequest, DealerControllerPrepareAddRequest, DealerControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DealerControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/dealerController/delete */
  delete(body: DealerControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/dealerController/delete', body);
  }

  /** POST /api/dealerController/deletedDealorList */
  deletedDealorList(): Observable<void> {
    return this.http.post<void>('/api/dealerController/deletedDealorList', null);
  }

  /** POST /api/dealerController/generateCodeForDealor */
  generateCodeForDealor(body: DealerControllerGenerateCodeForDealorRequest): Observable<void> {
    return this.http.post<void>('/api/dealerController/generateCodeForDealor', body);
  }

  /** POST /api/dealerController/prepareAdd */
  prepareAdd(body: DealerControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/dealerController/prepareAdd', body);
  }

  /** POST /api/dealerController/saveSelected */
  saveSelected(body: DealerControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/dealerController/saveSelected', body);
  }
}
