// Typed client of the REST endpoints that replace the JSF backing bean `transferReceiveNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TransferReceiveNativeSqlControllerSelectedItemRowView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferReceiveNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/transferReceiveNativeSqlController/cancelPendingReceive */
  cancelPendingReceive(params: { preBillId: number }): Observable<void> {
    return this.http.post<void>('/api/transferReceiveNativeSqlController/cancelPendingReceive', null, { params: query(params) });
  }

  /** GET /api/transferReceiveNativeSqlController/comments */
  getComments(): Observable<string> {
    return this.http.get<string>('/api/transferReceiveNativeSqlController/comments');
  }

  /** POST /api/transferReceiveNativeSqlController/loadPendingReceiveForApprove */
  loadPendingReceiveForApprove(params: { preBillId: number }): Observable<void> {
    return this.http.post<void>('/api/transferReceiveNativeSqlController/loadPendingReceiveForApprove', null, { params: query(params) });
  }

  /** POST /api/transferReceiveNativeSqlController/loadPendingReceiveForFinalize */
  loadPendingReceiveForFinalize(params: { preBillId: number }): Observable<void> {
    return this.http.post<void>('/api/transferReceiveNativeSqlController/loadPendingReceiveForFinalize', null, { params: query(params) });
  }

  /** POST /api/transferReceiveNativeSqlController/navigateToReceiveRequestNative */
  navigateToReceiveRequestNative(): Observable<void> {
    return this.http.post<void>('/api/transferReceiveNativeSqlController/navigateToReceiveRequestNative', null);
  }

  /** GET /api/transferReceiveNativeSqlController/selectedItemRow */
  getSelectedItemRow(): Observable<TransferReceiveNativeSqlControllerSelectedItemRowView> {
    return this.http.get<TransferReceiveNativeSqlControllerSelectedItemRowView>('/api/transferReceiveNativeSqlController/selectedItemRow');
  }
}
