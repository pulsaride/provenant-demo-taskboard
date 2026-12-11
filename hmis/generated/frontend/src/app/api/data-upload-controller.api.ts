// Typed client of the REST endpoints that replace the JSF backing bean `dataUploadController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataUploadControllerClearUploadErrorsRequest, DataUploadControllerRejecteditemFeesView, DataUploadControllerSurgeriesToSkipedView, DataUploadControllerSurgeriesView, DataUploadControllerUploadFeeListItemFeesRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class DataUploadControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/dataUploadController/checkStockUploadErrors */
  checkStockUploadErrors(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/checkStockUploadErrors', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/clearUploadErrors */
  clearUploadErrors(body: DataUploadControllerClearUploadErrorsRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/clearUploadErrors', body, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/importFromExcelWithoutStock */
  importFromExcelWithoutStock(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/importFromExcelWithoutStock', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/importFromExcelWithoutStockLab */
  importFromExcelWithoutStockLab(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/importFromExcelWithoutStockLab', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/importFromExcelWithoutStockStore */
  importFromExcelWithoutStockStore(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/importFromExcelWithoutStockStore', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/importToExcelWithStock */
  importToExcelWithStock(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/importToExcelWithStock', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/importToExcelWithStockNewDirectPurchase */
  importToExcelWithStockNewDirectPurchase(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/importToExcelWithStockNewDirectPurchase', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToAgencyUpload */
  navigateToAgencyUpload(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToAgencyUpload', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToCollectingCenterUpload */
  navigateToCollectingCenterUpload(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToCollectingCenterUpload', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToCollectingCentreSpecialFeeUpload */
  navigateToCollectingCentreSpecialFeeUpload(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToCollectingCentreSpecialFeeUpload', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToDepartmentUpload */
  navigateToDepartmentUpload(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToDepartmentUpload', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToRouteUpload */
  navigateToRouteUpload(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToRouteUpload', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToSupplierUpload */
  navigateToSupplierUpload(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToSupplierUpload', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToSupplierUploadExtended */
  navigateToSupplierUploadExtended(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToSupplierUploadExtended', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadAndAddProfessionalFees */
  navigateToUploadAndAddProfessionalFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadAndAddProfessionalFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadCollectingCentreFees */
  navigateToUploadCollectingCentreFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadCollectingCentreFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadConsultants */
  navigateToUploadConsultants(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadConsultants', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadDiagnoses */
  navigateToUploadDiagnoses(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadDiagnoses', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadDoctors */
  navigateToUploadDoctors(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadDoctors', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadItemAndFees */
  navigateToUploadItemAndFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadItemAndFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadItemAndFeesWithForeginerFee */
  navigateToUploadItemAndFeesWithForeginerFee(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadItemAndFeesWithForeginerFee', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadMembers */
  navigateToUploadMembers(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadMembers', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadOpdItemsAndDoctorFees */
  navigateToUploadOpdItemsAndDoctorFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadOpdItemsAndDoctorFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadOpdItemsAndHospitalFees */
  navigateToUploadOpdItemsAndHospitalFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadOpdItemsAndHospitalFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadOutSourceInvestigationFees */
  navigateToUploadOutSourceInvestigationFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadOutSourceInvestigationFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadStaff */
  navigateToUploadStaff(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadStaff', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadToCorrectCode */
  navigateToUploadToCorrectCode(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadToCorrectCode', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/navigateToUploadVisits */
  navigateToUploadVisits(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/navigateToUploadVisits', null, { headers, observe: 'response' }));
  }

  /** GET /api/dataUploadController/outputString */
  getOutputString(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/dataUploadController/outputString', { headers, observe: 'response' }));
  }

  /** GET /api/dataUploadController/rejecteditemFees */
  getRejecteditemFees(): Observable<DataUploadControllerRejecteditemFeesView[]> {
    return this.conversation.callView((headers) => this.http.get<DataUploadControllerRejecteditemFeesView[]>('/api/dataUploadController/rejecteditemFees', { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/saveConsultants */
  saveConsultants(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/saveConsultants', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/saveDepartments */
  saveDepartments(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/saveDepartments', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/saveDoctors */
  saveDoctors(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/saveDoctors', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/saveStaff */
  saveStaff(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/saveStaff', null, { headers, observe: 'response' }));
  }

  /** GET /api/dataUploadController/surgeries */
  getSurgeries(): Observable<DataUploadControllerSurgeriesView[]> {
    return this.conversation.callView((headers) => this.http.get<DataUploadControllerSurgeriesView[]>('/api/dataUploadController/surgeries', { headers, observe: 'response' }));
  }

  /** GET /api/dataUploadController/surgeriesToSkiped */
  getSurgeriesToSkiped(): Observable<DataUploadControllerSurgeriesToSkipedView[]> {
    return this.conversation.callView((headers) => this.http.get<DataUploadControllerSurgeriesToSkipedView[]>('/api/dataUploadController/surgeriesToSkiped', { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/toUploadAmps */
  toUploadAmps(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/toUploadAmps', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/toUploadAmpsMin */
  toUploadAmpsMin(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/toUploadAmpsMin', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/toUploadAtms */
  toUploadAtms(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/toUploadAtms', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/toUploadPatients */
  toUploadPatients(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/toUploadPatients', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/toUploadVmps */
  toUploadVmps(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/toUploadVmps', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/toUploadVtms */
  toUploadVtms(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/toUploadVtms', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadAddProfessionalFees */
  uploadAddProfessionalFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadAddProfessionalFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadAddReplaceFeesFromId */
  uploadAddReplaceFeesFromId(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadAddReplaceFeesFromId', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadAgencies */
  uploadAgencies(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadAgencies', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadAmps */
  uploadAmps(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadAmps', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadAtms */
  uploadAtms(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadAtms', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadCollectingCentreItemsAndFees */
  uploadCollectingCentreItemsAndFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadCollectingCentreItemsAndFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadCollectingCentrePriceList */
  uploadCollectingCentrePriceList(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadCollectingCentrePriceList', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadCollectingCentreSpecialFeeUpload */
  uploadCollectingCentreSpecialFeeUpload(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadCollectingCentreSpecialFeeUpload', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadCollectingCentres */
  uploadCollectingCentres(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadCollectingCentres', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadConsultants */
  uploadConsultants(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadConsultants', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadCorrectItemCodes */
  uploadCorrectItemCodes(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadCorrectItemCodes', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadCreditCOmpanies */
  uploadCreditCOmpanies(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadCreditCOmpanies', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadDepartments */
  uploadDepartments(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadDepartments', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadDiagnoses */
  uploadDiagnoses(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadDiagnoses', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadDoctors */
  uploadDoctors(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadDoctors', null, { headers, observe: 'response' }));
  }

  /** GET /api/dataUploadController/uploadErrorDetails */
  getUploadErrorDetails(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/dataUploadController/uploadErrorDetails', { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadFeeListItemFees */
  uploadFeeListItemFees(body: DataUploadControllerUploadFeeListItemFeesRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadFeeListItemFees', body, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadInstitutionItemFees */
  uploadInstitutionItemFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadInstitutionItemFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadInvestigations */
  uploadInvestigations(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadInvestigations', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadItemFeesToUpdateFees */
  uploadItemFeesToUpdateFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadItemFeesToUpdateFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadItemsAndDoctorFees */
  uploadItemsAndDoctorFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadItemsAndDoctorFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadItemsAndFees */
  uploadItemsAndFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadItemsAndFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadItemsAndFeesWithForeignerFees */
  uploadItemsAndFeesWithForeignerFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadItemsAndFeesWithForeignerFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadItemsAndHospitalFees */
  uploadItemsAndHospitalFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadItemsAndHospitalFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadMembers */
  uploadMembers(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadMembers', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadOutSourceDepartmentItemsAndFees */
  uploadOutSourceDepartmentItemsAndFees(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadOutSourceDepartmentItemsAndFees', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadPatientAreas */
  uploadPatientAreas(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadPatientAreas', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadPatients */
  uploadPatients(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadPatients', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadRoutes */
  uploadRoutes(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadRoutes', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadStaff */
  uploadStaff(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadStaff', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadStockSkipErrors */
  uploadStockSkipErrors(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadStockSkipErrors', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadSuppliers */
  uploadSuppliers(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadSuppliers', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadSuppliersExtended */
  uploadSuppliersExtended(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadSuppliersExtended', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadSurgeries */
  uploadSurgeries(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadSurgeries', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadToFixItemCategoriesByCode */
  uploadToFixItemCategoriesByCode(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadToFixItemCategoriesByCode', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadVisits */
  uploadVisits(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadVisits', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadVmps */
  uploadVmps(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadVmps', null, { headers, observe: 'response' }));
  }

  /** POST /api/dataUploadController/uploadVtms */
  uploadVtms(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/dataUploadController/uploadVtms', null, { headers, observe: 'response' }));
  }
}
