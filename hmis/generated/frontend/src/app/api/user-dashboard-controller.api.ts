// Typed client of the REST endpoints that replace the JSF backing bean `userDashboardController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserDashboardControllerAllDepartmentsView, UserDashboardControllerLoadTransactionsRequest, UserDashboardControllerRecentLoginsView, UserDashboardControllerResetTransactionFiltersRequest, UserDashboardControllerTransactionsView, UserDashboardControllerUserDetailsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UserDashboardControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/userDashboardController/allDepartments */
  getAllDepartments(): Observable<UserDashboardControllerAllDepartmentsView[]> {
    return this.http.get<UserDashboardControllerAllDepartmentsView[]>('/api/userDashboardController/allDepartments');
  }

  /** POST /api/userDashboardController/loadTransactions */
  loadTransactions(body: UserDashboardControllerLoadTransactionsRequest): Observable<void> {
    return this.http.post<void>('/api/userDashboardController/loadTransactions', body);
  }

  /** GET /api/userDashboardController/recentLoginLimit */
  getRecentLoginLimit(): Observable<number> {
    return this.http.get<number>('/api/userDashboardController/recentLoginLimit');
  }

  /** GET /api/userDashboardController/recentLogins */
  getRecentLogins(): Observable<UserDashboardControllerRecentLoginsView[]> {
    return this.http.get<UserDashboardControllerRecentLoginsView[]>('/api/userDashboardController/recentLogins');
  }

  /** POST /api/userDashboardController/resetTransactionFilters */
  resetTransactionFilters(body: UserDashboardControllerResetTransactionFiltersRequest): Observable<void> {
    return this.http.post<void>('/api/userDashboardController/resetTransactionFilters', body);
  }

  /** GET /api/userDashboardController/transactionFromDate */
  getTransactionFromDate(): Observable<string> {
    return this.http.get<string>('/api/userDashboardController/transactionFromDate');
  }

  /** GET /api/userDashboardController/transactionToDate */
  getTransactionToDate(): Observable<string> {
    return this.http.get<string>('/api/userDashboardController/transactionToDate');
  }

  /** GET /api/userDashboardController/transactions */
  getTransactions(): Observable<UserDashboardControllerTransactionsView[]> {
    return this.http.get<UserDashboardControllerTransactionsView[]>('/api/userDashboardController/transactions');
  }

  /** GET /api/userDashboardController/userDetails */
  getUserDetails(): Observable<UserDashboardControllerUserDetailsView> {
    return this.http.get<UserDashboardControllerUserDetailsView>('/api/userDashboardController/userDetails');
  }
}
