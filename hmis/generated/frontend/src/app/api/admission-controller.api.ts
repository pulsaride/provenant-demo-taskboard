// Typed client of the REST endpoints that replace the JSF backing bean `admissionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionControllerPendingAppointmentConversionView, AdmissionControllerPendingAppointmentsView, AdmissionStatus, YearMonthDay } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdmissionControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/admissionController/admissionStatusForSearch */
  getAdmissionStatusForSearch(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/admissionController/admissionStatusForSearch');
  }

  /** POST /api/admissionController/bhtNumberCalculation */
  bhtNumberCalculation(): Observable<void> {
    return this.http.post<void>('/api/admissionController/bhtNumberCalculation', null);
  }

  /** GET /api/admissionController/bhtNumberForSearch */
  getBhtNumberForSearch(): Observable<string> {
    return this.http.get<string>('/api/admissionController/bhtNumberForSearch');
  }

  /** GET /api/admissionController/bhtText */
  getBhtText(): Observable<string> {
    return this.http.get<string>('/api/admissionController/bhtText');
  }

  /** POST /api/admissionController/convertAppointmentDepositToInwardDeposit */
  convertAppointmentDepositToInwardDeposit(): Observable<void> {
    return this.http.post<void>('/api/admissionController/convertAppointmentDepositToInwardDeposit', null);
  }

  /** POST /api/admissionController/dateChangeListen */
  dateChangeListen(body: YearMonthDay): Observable<void> {
    return this.http.post<void>('/api/admissionController/dateChangeListen', body);
  }

  /** POST /api/admissionController/findLastUsedCreditCompanies */
  findLastUsedCreditCompanies(): Observable<void> {
    return this.http.post<void>('/api/admissionController/findLastUsedCreditCompanies', null);
  }

  /** GET /api/admissionController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/admissionController/fromDate');
  }

  /** POST /api/admissionController/markRapidTempAdmissionComplete */
  markRapidTempAdmissionComplete(): Observable<void> {
    return this.http.post<void>('/api/admissionController/markRapidTempAdmissionComplete', null);
  }

  /** POST /api/admissionController/navigateToAddBabyAdmission */
  navigateToAddBabyAdmission(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToAddBabyAdmission', null);
  }

  /** POST /api/admissionController/navigateToAddGuardianRoom */
  navigateToAddGuardianRoom(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToAddGuardianRoom', null);
  }

  /** POST /api/admissionController/navigateToAddRoom */
  navigateToAddRoom(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToAddRoom', null);
  }

  /** POST /api/admissionController/navigateToAdmissionProfilePage */
  navigateToAdmissionProfilePage(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToAdmissionProfilePage', null);
  }

  /** POST /api/admissionController/navigateToAppointmentDepositConversion */
  navigateToAppointmentDepositConversion(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToAppointmentDepositConversion', null);
  }

  /** POST /api/admissionController/navigateToBedBoard */
  navigateToBedBoard(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToBedBoard', null);
  }

  /** POST /api/admissionController/navigateToEditAdmission */
  navigateToEditAdmission(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToEditAdmission', null);
  }

  /** POST /api/admissionController/navigateToGuardianRoomChange */
  navigateToGuardianRoomChange(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToGuardianRoomChange', null);
  }

  /** POST /api/admissionController/navigateToInpatientClinicalAssessmentList */
  navigateToInpatientClinicalAssessmentList(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToInpatientClinicalAssessmentList', null);
  }

  /** POST /api/admissionController/navigateToInpatientDiagnosisCard */
  navigateToInpatientDiagnosisCard(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToInpatientDiagnosisCard', null);
  }

  /** POST /api/admissionController/navigateToInpatientDocuments */
  navigateToInpatientDocuments(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToInpatientDocuments', null);
  }

  /** POST /api/admissionController/navigateToInpatientImages */
  navigateToInpatientImages(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToInpatientImages', null);
  }

  /** POST /api/admissionController/navigateToInpatientInvestigations */
  navigateToInpatientInvestigations(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToInpatientInvestigations', null);
  }

  /** POST /api/admissionController/navigateToInpatientLetters */
  navigateToInpatientLetters(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToInpatientLetters', null);
  }

  /** POST /api/admissionController/navigateToListAdmissions */
  navigateToListAdmissions(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToListAdmissions', null);
  }

  /** POST /api/admissionController/navigateToListChildAdmissions */
  navigateToListChildAdmissions(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToListChildAdmissions', null);
  }

  /** POST /api/admissionController/navigateToPackageChange */
  navigateToPackageChange(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToPackageChange', null);
  }

  /** POST /api/admissionController/navigateToPatientRoomDetails */
  navigateToPatientRoomDetails(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToPatientRoomDetails', null);
  }

  /** POST /api/admissionController/navigateToPharmacyBhtRequest */
  navigateToPharmacyBhtRequest(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToPharmacyBhtRequest', null);
  }

  /** POST /api/admissionController/navigateToPharmacyBhtRequestFromMenu */
  navigateToPharmacyBhtRequestFromMenu(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToPharmacyBhtRequestFromMenu', null);
  }

  /** POST /api/admissionController/navigateToRoomChange */
  navigateToRoomChange(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToRoomChange', null);
  }

  /** POST /api/admissionController/navigateToRoomOccupancy */
  navigateToRoomOccupancy(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToRoomOccupancy', null);
  }

  /** POST /api/admissionController/navigateToRoomVacancy */
  navigateToRoomVacancy(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToRoomVacancy', null);
  }

  /** POST /api/admissionController/navigateToSearchAdmissions */
  navigateToSearchAdmissions(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToSearchAdmissions', null);
  }

  /** POST /api/admissionController/navigateToSearchInwardBills */
  navigateToSearchInwardBills(): Observable<void> {
    return this.http.post<void>('/api/admissionController/navigateToSearchInwardBills', null);
  }

  /** GET /api/admissionController/occupationForSearch */
  getOccupationForSearch(): Observable<string> {
    return this.http.get<string>('/api/admissionController/occupationForSearch');
  }

  /** GET /api/admissionController/patientForiegner */
  getPatientForiegner(): Observable<boolean> {
    return this.http.get<boolean>('/api/admissionController/patientForiegner');
  }

  /** GET /api/admissionController/patientIdentityNumberForSearch */
  getPatientIdentityNumberForSearch(): Observable<string> {
    return this.http.get<string>('/api/admissionController/patientIdentityNumberForSearch');
  }

  /** GET /api/admissionController/patientNameForSearch */
  getPatientNameForSearch(): Observable<string> {
    return this.http.get<string>('/api/admissionController/patientNameForSearch');
  }

  /** GET /api/admissionController/patientNumberForSearch */
  getPatientNumberForSearch(): Observable<string> {
    return this.http.get<string>('/api/admissionController/patientNumberForSearch');
  }

  /** GET /api/admissionController/patientPhoneNumberForSearch */
  getPatientPhoneNumberForSearch(): Observable<string> {
    return this.http.get<string>('/api/admissionController/patientPhoneNumberForSearch');
  }

  /** GET /api/admissionController/pendingAppointmentConversion */
  getPendingAppointmentConversion(): Observable<AdmissionControllerPendingAppointmentConversionView> {
    return this.http.get<AdmissionControllerPendingAppointmentConversionView>('/api/admissionController/pendingAppointmentConversion');
  }

  /** GET /api/admissionController/pendingAppointments */
  getPendingAppointments(): Observable<AdmissionControllerPendingAppointmentsView[]> {
    return this.http.get<AdmissionControllerPendingAppointmentsView[]>('/api/admissionController/pendingAppointments');
  }

  /** POST /api/admissionController/toAdmitAMember */
  toAdmitAMember(): Observable<void> {
    return this.http.post<void>('/api/admissionController/toAdmitAMember', null);
  }

  /** GET /api/admissionController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/admissionController/toDate');
  }
}
