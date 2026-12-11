// Typed client of the REST endpoints that replace the JSF backing bean `loginController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginControllerFillLoginDtosRequest, LoginControllerLoginDtosView, LoginControllerResetFiltersRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LoginControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/loginController/fillLoginDtos */
  fillLoginDtos(body: LoginControllerFillLoginDtosRequest): Observable<void> {
    return this.http.post<void>('/api/loginController/fillLoginDtos', body);
  }

  /** GET /api/loginController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/loginController/fromDate');
  }

  /** GET /api/loginController/loginDtos */
  getLoginDtos(): Observable<LoginControllerLoginDtosView[]> {
    return this.http.get<LoginControllerLoginDtosView[]>('/api/loginController/loginDtos');
  }

  /** POST /api/loginController/navigateToViewLogins */
  navigateToViewLogins(): Observable<void> {
    return this.http.post<void>('/api/loginController/navigateToViewLogins', null);
  }

  /** POST /api/loginController/resetFilters */
  resetFilters(body: LoginControllerResetFiltersRequest): Observable<void> {
    return this.http.post<void>('/api/loginController/resetFilters', body);
  }

  /** GET /api/loginController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/loginController/toDate');
  }

  /** GET /api/loginController/usernameFilter */
  getUsernameFilter(): Observable<string> {
    return this.http.get<string>('/api/loginController/usernameFilter');
  }
}
