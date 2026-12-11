// Typed client of the REST endpoints that replace the JSF backing bean `bankAccountController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BankAccountControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bankAccountController/completeBankAccount */
  getCompleteBankAccount(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/bankAccountController/completeBankAccount', { params: query(params) });
  }

  /** POST /api/bankAccountController/manageBankAccounts */
  manageBankAccounts(): Observable<void> {
    return this.http.post<void>('/api/bankAccountController/manageBankAccounts', null);
  }
}
