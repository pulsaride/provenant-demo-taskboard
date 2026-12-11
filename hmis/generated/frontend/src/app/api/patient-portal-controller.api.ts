// Typed client of the REST endpoints that replace the JSF backing bean `patientPortalController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientPortalControllerChannelSettlingBillSessionView, PatientPortalControllerSelectedConsultantView } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class PatientPortalControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** GET /api/patientPortalController/channelSettlingBillSession */
  getChannelSettlingBillSession(): Observable<PatientPortalControllerChannelSettlingBillSessionView> {
    return this.conversation.callView((headers) => this.http.get<PatientPortalControllerChannelSettlingBillSessionView>('/api/patientPortalController/channelSettlingBillSession', { headers, observe: 'response' }));
  }

  /** POST /api/patientPortalController/navigateBookingMenue */
  navigateBookingMenue(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/patientPortalController/navigateBookingMenue', null, { headers, observe: 'response' }));
  }

  /** GET /api/patientPortalController/otpLength */
  getOtpLength(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/patientPortalController/otpLength', { headers, observe: 'response' }));
  }

  /** GET /api/patientPortalController/otpTimeoutMinutes */
  getOtpTimeoutMinutes(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/patientPortalController/otpTimeoutMinutes', { headers, observe: 'response' }));
  }

  /** GET /api/patientPortalController/patientphoneNumber */
  getPatientphoneNumber(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/patientPortalController/patientphoneNumber', { headers, observe: 'response' }));
  }

  /** GET /api/patientPortalController/selectedConsultant */
  getSelectedConsultant(): Observable<PatientPortalControllerSelectedConsultantView> {
    return this.conversation.callView((headers) => this.http.get<PatientPortalControllerSelectedConsultantView>('/api/patientPortalController/selectedConsultant', { headers, observe: 'response' }));
  }

  /** POST /api/patientPortalController/updateSexByTitle */
  updateSexByTitle(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/patientPortalController/updateSexByTitle', null, { headers, observe: 'response' }));
  }
}
