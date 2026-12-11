// Typed client of the REST endpoints that replace the JSF backing bean `patientReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientReportControllerSendSmsRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientReportController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/patientReportController/comment');
  }

  /** POST /api/patientReportController/createPDF */
  createPDF(): Observable<void> {
    return this.http.post<void>('/api/patientReportController/createPDF', null);
  }

  /** GET /api/patientReportController/groupName */
  getGroupName(): Observable<string> {
    return this.http.get<string>('/api/patientReportController/groupName');
  }

  /** GET /api/patientReportController/organismNewName */
  getOrganismNewName(): Observable<string> {
    return this.http.get<string>('/api/patientReportController/organismNewName');
  }

  /** GET /api/patientReportController/receipientEmail */
  getReceipientEmail(): Observable<string> {
    return this.http.get<string>('/api/patientReportController/receipientEmail');
  }

  /** POST /api/patientReportController/removePatientReport */
  removePatientReport(body: string): Observable<void> {
    return this.http.post<void>('/api/patientReportController/removePatientReport', body);
  }

  /** POST /api/patientReportController/sendEmail */
  sendEmail(): Observable<void> {
    return this.http.post<void>('/api/patientReportController/sendEmail', null);
  }

  /** POST /api/patientReportController/sendEmailForPatientReport */
  sendEmailForPatientReport(body: string): Observable<void> {
    return this.http.post<void>('/api/patientReportController/sendEmailForPatientReport', body);
  }

  /** POST /api/patientReportController/sendSms */
  sendSms(body: PatientReportControllerSendSmsRequest): Observable<void> {
    return this.http.post<void>('/api/patientReportController/sendSms', body);
  }

  /** GET /api/patientReportController/showBackground */
  getShowBackground(): Observable<boolean> {
    return this.http.get<boolean>('/api/patientReportController/showBackground');
  }

  /** GET /api/patientReportController/smsMessage */
  getSmsMessage(): Observable<string> {
    return this.http.get<string>('/api/patientReportController/smsMessage');
  }

  /** GET /api/patientReportController/smsNumber */
  getSmsNumber(): Observable<string> {
    return this.http.get<string>('/api/patientReportController/smsNumber');
  }
}
