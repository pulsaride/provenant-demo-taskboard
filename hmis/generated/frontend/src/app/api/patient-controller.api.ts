// Typed client of the REST endpoints that replace the JSF backing bean `patientController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommandAnswer } from '../ui/dialog-host';
import { PatientControllerCancelBillView, PatientControllerCheckBeforeSaveAndGoToAdmissionRequest, PatientControllerCheckBeforeSavePatientRequest, PatientControllerClearSearchDetailsRequest, PatientControllerNavigateToAddNewPatientForOpdRequest, PatientControllerNavigateToAddNewPatientForOpticianRequest, PatientControllerNavigateToAdmitFromPatientProfileRequest, PatientControllerNavigateToBillingForCashierFromPatientProfileRequest, PatientControllerNavigateToInwardAppointmentFromPatientProfileRequest, PatientControllerNavigateToOpticianBillingRequest, PatientControllerNavigateToOpticianProfileRequest, PatientControllerNavigateToSaleFromOpticianRepairRequest, PatientControllerPatientView, PatientControllerReportKeyWordView, PatientControllerSaveAndNavigateToAdmissionProfileRequest, PatientControllerSearchFamilyByAddressRequest, PatientControllerSearchFamilyByChhNameRequest, PatientControllerSearchFamilyByNICRequest, PatientControllerSearchFamilyRequest, PatientControllerSearchPatientForOpdRequest, PatientControllerSearchPatientForOpticianRequest, PatientControllerSearchPatientForPatientDepostRequest, PatientControllerSearchPersonsRequest, PatientControllerSearchedPersonsView, PatientControllerToAddNewPatientRequest, PatientControllerYearMonthDayView, SpecificPatientStatus } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientController/ageDateComponant */
  getAgeDateComponant(): Observable<number> {
    return this.http.get<number>('/api/patientController/ageDateComponant');
  }

  /** GET /api/patientController/ageMonthComponant */
  getAgeMonthComponant(): Observable<number> {
    return this.http.get<number>('/api/patientController/ageMonthComponant');
  }

  /** GET /api/patientController/ageYearComponant */
  getAgeYearComponant(): Observable<number> {
    return this.http.get<number>('/api/patientController/ageYearComponant');
  }

  /** GET /api/patientController/allPatientSpecificLabels */
  getAllPatientSpecificLabels(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/patientController/allPatientSpecificLabels');
  }

  /** GET /api/patientController/blackListStatus */
  getBlackListStatus(): Observable<boolean> {
    return this.http.get<boolean>('/api/patientController/blackListStatus');
  }

  /** GET /api/patientController/blacklistComment */
  getBlacklistComment(): Observable<string> {
    return this.http.get<string>('/api/patientController/blacklistComment');
  }

  /** GET /api/patientController/cancelBill */
  getCancelBill(): Observable<PatientControllerCancelBillView> {
    return this.http.get<PatientControllerCancelBillView>('/api/patientController/cancelBill');
  }

  /** POST /api/patientController/checkBeforeSaveAndGoToAdmission */
  checkBeforeSaveAndGoToAdmission(body: PatientControllerCheckBeforeSaveAndGoToAdmissionRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/checkBeforeSaveAndGoToAdmission', body);
  }

  /** POST /api/patientController/checkBeforeSavePatient */
  checkBeforeSavePatient(body: PatientControllerCheckBeforeSavePatientRequest): Observable<CommandAnswer> {
    return this.http.post<CommandAnswer>('/api/patientController/checkBeforeSavePatient', body);
  }

  /** POST /api/patientController/checkForPossibleDuplicatePatients */
  checkForPossibleDuplicatePatients(): Observable<void> {
    return this.http.post<void>('/api/patientController/checkForPossibleDuplicatePatients', null);
  }

  /** POST /api/patientController/clearDataForPatientDeposite */
  clearDataForPatientDeposite(): Observable<void> {
    return this.http.post<void>('/api/patientController/clearDataForPatientDeposite', null);
  }

  /** POST /api/patientController/clearSearchDetails */
  clearSearchDetails(body: PatientControllerClearSearchDetailsRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/clearSearchDetails', body);
  }

  /** POST /api/patientController/convertOldPersonPhoneToPatientPhoneLong */
  convertOldPersonPhoneToPatientPhoneLong(): Observable<void> {
    return this.http.post<void>('/api/patientController/convertOldPersonPhoneToPatientPhoneLong', null);
  }

  /** POST /api/patientController/deleteFamilyMembership */
  deleteFamilyMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/deleteFamilyMembership', null);
  }

  /** POST /api/patientController/deleteFamilyMembershipAndMembers */
  deleteFamilyMembershipAndMembers(): Observable<void> {
    return this.http.post<void>('/api/patientController/deleteFamilyMembershipAndMembers', null);
  }

  /** POST /api/patientController/deletePatient */
  deletePatient(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/deletePatient', body);
  }

  /** POST /api/patientController/dobChangeListen */
  dobChangeListen(): Observable<void> {
    return this.http.post<void>('/api/patientController/dobChangeListen', null);
  }

  /** GET /api/patientController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientController/fromDate');
  }

  /** POST /api/patientController/listAllMembers */
  listAllMembers(): Observable<void> {
    return this.http.post<void>('/api/patientController/listAllMembers', null);
  }

  /** POST /api/patientController/listAllPatients */
  listAllPatients(): Observable<void> {
    return this.http.post<void>('/api/patientController/listAllPatients', null);
  }

  /** POST /api/patientController/listnerForPaymentMethodChange */
  listnerForPaymentMethodChange(): Observable<void> {
    return this.http.post<void>('/api/patientController/listnerForPaymentMethodChange', null);
  }

  /** POST /api/patientController/navigatePatientAdmit */
  navigatePatientAdmit(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigatePatientAdmit', null);
  }

  /** POST /api/patientController/navigateToAddNewCorporateMembership */
  navigateToAddNewCorporateMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToAddNewCorporateMembership', null);
  }

  /** POST /api/patientController/navigateToAddNewFamilyMembership */
  navigateToAddNewFamilyMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToAddNewFamilyMembership', null);
  }

  /** POST /api/patientController/navigateToAddNewIndividualMembership */
  navigateToAddNewIndividualMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToAddNewIndividualMembership', null);
  }

  /** POST /api/patientController/navigateToAddNewPatientForOpd */
  navigateToAddNewPatientForOpd(body: PatientControllerNavigateToAddNewPatientForOpdRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToAddNewPatientForOpd', body);
  }

  /** POST /api/patientController/navigateToAddNewPatientForOptician */
  navigateToAddNewPatientForOptician(body: PatientControllerNavigateToAddNewPatientForOpticianRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToAddNewPatientForOptician', body);
  }

  /** POST /api/patientController/navigateToAdmitFromPatientProfile */
  navigateToAdmitFromPatientProfile(body: PatientControllerNavigateToAdmitFromPatientProfileRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToAdmitFromPatientProfile', body);
  }

  /** POST /api/patientController/navigateToBillingForCashierFromPatientProfile */
  navigateToBillingForCashierFromPatientProfile(body: PatientControllerNavigateToBillingForCashierFromPatientProfileRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToBillingForCashierFromPatientProfile', body);
  }

  /** POST /api/patientController/navigateToCapturePatientPhoto */
  navigateToCapturePatientPhoto(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToCapturePatientPhoto', null);
  }

  /** POST /api/patientController/navigateToCollectingCenterBillingFromPatientProfile */
  navigateToCollectingCenterBillingFromPatientProfile(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToCollectingCenterBillingFromPatientProfile', body);
  }

  /** POST /api/patientController/navigateToConvertOldPatientPhoneNumbers */
  navigateToConvertOldPatientPhoneNumbers(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToConvertOldPatientPhoneNumbers', null);
  }

  /** POST /api/patientController/navigateToEmrEditPatient */
  navigateToEmrEditPatient(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToEmrEditPatient', null);
  }

  /** POST /api/patientController/navigateToInactivePatients */
  navigateToInactivePatients(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToInactivePatients', null);
  }

  /** POST /api/patientController/navigateToInpatientDashboard */
  navigateToInpatientDashboard(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToInpatientDashboard', null);
  }

  /** POST /api/patientController/navigateToInwardAppointmentFromPatientProfile */
  navigateToInwardAppointmentFromPatientProfile(body: PatientControllerNavigateToInwardAppointmentFromPatientProfileRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToInwardAppointmentFromPatientProfile', body);
  }

  /** POST /api/patientController/navigateToManageFamilyMembership */
  navigateToManageFamilyMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToManageFamilyMembership', null);
  }

  /** POST /api/patientController/navigateToManageIndividualMembership */
  navigateToManageIndividualMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToManageIndividualMembership', null);
  }

  /** POST /api/patientController/navigateToNewDataEntryForm */
  navigateToNewDataEntryForm(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToNewDataEntryForm', null);
  }

  /** POST /api/patientController/navigateToNewOpdVisitFromSearch */
  navigateToNewOpdVisitFromSearch(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToNewOpdVisitFromSearch', null);
  }

  /** POST /api/patientController/navigateToOpdBillFromOpdPatient */
  navigateToOpdBillFromOpdPatient(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToOpdBillFromOpdPatient', body);
  }

  /** POST /api/patientController/navigateToOpdBilling */
  navigateToOpdBilling(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToOpdBilling', null);
  }

  /** POST /api/patientController/navigateToOpdPackageBillFromOpdPatient */
  navigateToOpdPackageBillFromOpdPatient(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToOpdPackageBillFromOpdPatient', body);
  }

  /** POST /api/patientController/navigateToOpdPatientEdit */
  navigateToOpdPatientEdit(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToOpdPatientEdit', null);
  }

  /** POST /api/patientController/navigateToOpdPatientEditFromId */
  navigateToOpdPatientEditFromId(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToOpdPatientEditFromId', null);
  }

  /** POST /api/patientController/navigateToOpdPatientProfile */
  navigateToOpdPatientProfile(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToOpdPatientProfile', null);
  }

  /** POST /api/patientController/navigateToOpticianBilling */
  navigateToOpticianBilling(body: PatientControllerNavigateToOpticianBillingRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToOpticianBilling', body);
  }

  /** POST /api/patientController/navigateToOpticianProfile */
  navigateToOpticianProfile(body: PatientControllerNavigateToOpticianProfileRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToOpticianProfile', body);
  }

  /** POST /api/patientController/navigateToPackageAdmitFromPatientProfile */
  navigateToPackageAdmitFromPatientProfile(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToPackageAdmitFromPatientProfile', body);
  }

  /** POST /api/patientController/navigateToPatientProfileFromAdmissionProfile */
  navigateToPatientProfileFromAdmissionProfile(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToPatientProfileFromAdmissionProfile', null);
  }

  /** POST /api/patientController/navigateToPatientRefundPayment */
  navigateToPatientRefundPayment(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToPatientRefundPayment', body);
  }

  /** POST /api/patientController/navigateToPharamecyBilling */
  navigateToPharamecyBilling(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToPharamecyBilling', null);
  }

  /** POST /api/patientController/navigateToPharmacyRetailSaleFromOpdPatient */
  navigateToPharmacyRetailSaleFromOpdPatient(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToPharmacyRetailSaleFromOpdPatient', body);
  }

  /** POST /api/patientController/navigateToSaleFromOpticianRepair */
  navigateToSaleFromOpticianRepair(body: PatientControllerNavigateToSaleFromOpticianRepairRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToSaleFromOpticianRepair', body);
  }

  /** POST /api/patientController/navigateToSearchCorporateMembership */
  navigateToSearchCorporateMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToSearchCorporateMembership', null);
  }

  /** POST /api/patientController/navigateToSearchFamilyMembership */
  navigateToSearchFamilyMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToSearchFamilyMembership', null);
  }

  /** POST /api/patientController/navigateToSearchIndividualMembership */
  navigateToSearchIndividualMembership(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToSearchIndividualMembership', null);
  }

  /** POST /api/patientController/navigateToSearchPatients */
  navigateToSearchPatients(): Observable<void> {
    return this.http.post<void>('/api/patientController/navigateToSearchPatients', null);
  }

  /** GET /api/patientController/password */
  getPassword(): Observable<string> {
    return this.http.get<string>('/api/patientController/password');
  }

  /** GET /api/patientController/patient */
  getPatient(): Observable<PatientControllerPatientView> {
    return this.http.get<PatientControllerPatientView>('/api/patientController/patient');
  }

  /** GET /api/patientController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/patientController/patientDetailsEditable');
  }

  /** GET /api/patientController/quickSearchPhoneNumber */
  getQuickSearchPhoneNumber(): Observable<string> {
    return this.http.get<string>('/api/patientController/quickSearchPhoneNumber');
  }

  /** GET /api/patientController/reportKeyWord */
  getReportKeyWord(): Observable<PatientControllerReportKeyWordView> {
    return this.http.get<PatientControllerReportKeyWordView>('/api/patientController/reportKeyWord');
  }

  /** POST /api/patientController/saveAndNavigateToAdmissionProfile */
  saveAndNavigateToAdmissionProfile(body: PatientControllerSaveAndNavigateToAdmissionProfileRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/saveAndNavigateToAdmissionProfile', body);
  }

  /** POST /api/patientController/saveSelectedAndToFamily */
  saveSelectedAndToFamily(): Observable<void> {
    return this.http.post<void>('/api/patientController/saveSelectedAndToFamily', null);
  }

  /** GET /api/patientController/searchBillId */
  getSearchBillId(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchBillId');
  }

  /** POST /api/patientController/searchByPatientPhoneNumberForPatientLookup */
  searchByPatientPhoneNumberForPatientLookup(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/searchByPatientPhoneNumberForPatientLookup', body);
  }

  /** POST /api/patientController/searchCorporateFamilyMember */
  searchCorporateFamilyMember(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/searchCorporateFamilyMember', body);
  }

  /** POST /api/patientController/searchFamily */
  searchFamily(body: PatientControllerSearchFamilyRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/searchFamily', body);
  }

  /** POST /api/patientController/searchFamilyByAddress */
  searchFamilyByAddress(body: PatientControllerSearchFamilyByAddressRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/searchFamilyByAddress', body);
  }

  /** POST /api/patientController/searchFamilyByChhName */
  searchFamilyByChhName(body: PatientControllerSearchFamilyByChhNameRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/searchFamilyByChhName', body);
  }

  /** POST /api/patientController/searchFamilyByNIC */
  searchFamilyByNIC(body: PatientControllerSearchFamilyByNICRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/searchFamilyByNIC', body);
  }

  /** POST /api/patientController/searchFamilyMember */
  searchFamilyMember(body: string): Observable<void> {
    return this.http.post<void>('/api/patientController/searchFamilyMember', body);
  }

  /** POST /api/patientController/searchInactivePatients */
  searchInactivePatients(): Observable<void> {
    return this.http.post<void>('/api/patientController/searchInactivePatients', null);
  }

  /** GET /api/patientController/searchMembershipCardNo */
  getSearchMembershipCardNo(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchMembershipCardNo');
  }

  /** GET /api/patientController/searchMrn */
  getSearchMrn(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchMrn');
  }

  /** GET /api/patientController/searchName */
  getSearchName(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchName');
  }

  /** GET /api/patientController/searchNic */
  getSearchNic(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchNic');
  }

  /** GET /api/patientController/searchPatientAddress */
  getSearchPatientAddress(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchPatientAddress');
  }

  /** GET /api/patientController/searchPatientCode */
  getSearchPatientCode(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchPatientCode');
  }

  /** POST /api/patientController/searchPatientForOpd */
  searchPatientForOpd(body: PatientControllerSearchPatientForOpdRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/searchPatientForOpd', body);
  }

  /** POST /api/patientController/searchPatientForOptician */
  searchPatientForOptician(body: PatientControllerSearchPatientForOpticianRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/searchPatientForOptician', body);
  }

  /** POST /api/patientController/searchPatientForPatientDepost */
  searchPatientForPatientDepost(body: PatientControllerSearchPatientForPatientDepostRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/searchPatientForPatientDepost', body);
  }

  /** GET /api/patientController/searchPatientId */
  getSearchPatientId(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchPatientId');
  }

  /** GET /api/patientController/searchPatientPhoneNumber */
  getSearchPatientPhoneNumber(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchPatientPhoneNumber');
  }

  /** POST /api/patientController/searchPersons */
  searchPersons(body: PatientControllerSearchPersonsRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/searchPersons', body);
  }

  /** GET /api/patientController/searchPhn */
  getSearchPhn(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchPhn');
  }

  /** GET /api/patientController/searchPhone */
  getSearchPhone(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchPhone');
  }

  /** GET /api/patientController/searchSampleId */
  getSearchSampleId(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchSampleId');
  }

  /** GET /api/patientController/searchText */
  getSearchText(): Observable<string> {
    return this.http.get<string>('/api/patientController/searchText');
  }

  /** GET /api/patientController/searchedPersons */
  getSearchedPersons(): Observable<PatientControllerSearchedPersonsView[]> {
    return this.http.get<PatientControllerSearchedPersonsView[]>('/api/patientController/searchedPersons');
  }

  /** GET /api/patientController/sexs */
  getSexs(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/patientController/sexs');
  }

  /** GET /api/patientController/specificPatientStatus */
  getSpecificPatientStatus(): Observable<SpecificPatientStatus> {
    return this.http.get<SpecificPatientStatus>('/api/patientController/specificPatientStatus');
  }

  /** GET /api/patientController/titles */
  getTitles(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/patientController/titles');
  }

  /** POST /api/patientController/toAddNewPatient */
  toAddNewPatient(body: PatientControllerToAddNewPatientRequest): Observable<void> {
    return this.http.post<void>('/api/patientController/toAddNewPatient', body);
  }

  /** POST /api/patientController/toAdmit */
  toAdmit(): Observable<void> {
    return this.http.post<void>('/api/patientController/toAdmit', null);
  }

  /** POST /api/patientController/toChangeMembershipOfSelectedPersons */
  toChangeMembershipOfSelectedPersons(): Observable<void> {
    return this.http.post<void>('/api/patientController/toChangeMembershipOfSelectedPersons', null);
  }

  /** POST /api/patientController/toChannelling */
  toChannelling(): Observable<void> {
    return this.http.post<void>('/api/patientController/toChannelling', null);
  }

  /** GET /api/patientController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/patientController/toDate');
  }

  /** POST /api/patientController/toOpdBilling */
  toOpdBilling(): Observable<void> {
    return this.http.post<void>('/api/patientController/toOpdBilling', null);
  }

  /** POST /api/patientController/toPharmacyBilling */
  toPharmacyBilling(): Observable<void> {
    return this.http.post<void>('/api/patientController/toPharmacyBilling', null);
  }

  /** POST /api/patientController/toQueue */
  toQueue(): Observable<void> {
    return this.http.post<void>('/api/patientController/toQueue', null);
  }

  /** POST /api/patientController/toRecords */
  toRecords(): Observable<void> {
    return this.http.post<void>('/api/patientController/toRecords', null);
  }

  /** POST /api/patientController/toSearchPatient */
  toSearchPatient(): Observable<void> {
    return this.http.post<void>('/api/patientController/toSearchPatient', null);
  }

  /** GET /api/patientController/yearMonthDay */
  getYearMonthDay(): Observable<PatientControllerYearMonthDayView> {
    return this.http.get<PatientControllerYearMonthDayView>('/api/patientController/yearMonthDay');
  }
}
