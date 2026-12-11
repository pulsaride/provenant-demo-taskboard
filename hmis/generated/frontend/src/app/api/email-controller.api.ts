// Typed client of the REST endpoints that replace the JSF backing bean `emailController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmailControllerFailedEmailsView, EmailControllerSendManualEmailRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class EmailControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/emailController/body */
  getBody(): Observable<string> {
    return this.http.get<string>('/api/emailController/body');
  }

  /** GET /api/emailController/failedEmails */
  getFailedEmails(): Observable<EmailControllerFailedEmailsView[]> {
    return this.http.get<EmailControllerFailedEmailsView[]>('/api/emailController/failedEmails');
  }

  /** GET /api/emailController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/emailController/fromDate');
  }

  /** POST /api/emailController/navigateToEmailList */
  navigateToEmailList(): Observable<void> {
    return this.http.post<void>('/api/emailController/navigateToEmailList', null);
  }

  /** POST /api/emailController/navigateToFailedEmailList */
  navigateToFailedEmailList(): Observable<void> {
    return this.http.post<void>('/api/emailController/navigateToFailedEmailList', null);
  }

  /** POST /api/emailController/navigateToSendEmail */
  navigateToSendEmail(): Observable<void> {
    return this.http.post<void>('/api/emailController/navigateToSendEmail', null);
  }

  /** GET /api/emailController/output */
  getOutput(): Observable<string> {
    return this.http.get<string>('/api/emailController/output');
  }

  /** GET /api/emailController/patientSearchTerm */
  getPatientSearchTerm(): Observable<string> {
    return this.http.get<string>('/api/emailController/patientSearchTerm');
  }

  /** GET /api/emailController/recipient */
  getRecipient(): Observable<string> {
    return this.http.get<string>('/api/emailController/recipient');
  }

  /** POST /api/emailController/sendManualEmail */
  sendManualEmail(body: EmailControllerSendManualEmailRequest): Observable<void> {
    return this.http.post<void>('/api/emailController/sendManualEmail', body);
  }

  /** GET /api/emailController/subject */
  getSubject(): Observable<string> {
    return this.http.get<string>('/api/emailController/subject');
  }

  /** GET /api/emailController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/emailController/toDate');
  }
}
