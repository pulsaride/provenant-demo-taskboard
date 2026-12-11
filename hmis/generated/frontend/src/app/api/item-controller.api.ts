// Typed client of the REST endpoints that replace the JSF backing bean `itemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FeeType, ItemControllerAddSessionNumberTypeRequest, ItemControllerAllItemFeesView, ItemControllerCreateAllItemsFeeListRequest, ItemControllerDepartmentItemCountsView, ItemControllerFilteredItemsView, ItemControllerInstitutionItemCountsView, ItemControllerInvestigationSampleComponentsView, ItemControllerItemFeeRowsView, ItemControllerMachineTestsView, ItemControllerMarkSelectedItemsAsDiscountableAtBillingRequest, ItemControllerMarkSelectedItemsAsPrintSessionNumberRequest, ItemControllerMarkSelectedItemsFeesChangableAtBillingRequest, ItemControllerMarkSelectedItemsForPrintSeparateFeesRequest, ItemControllerMarkSelectedItemsForRatesvisibleduringInwardBillingRequest, ItemControllerMarkSelectedItemsForRequestForQuentityRequest, ItemControllerMarkSelectedItemsToAllowCalculatedRequerdRequest, ItemControllerMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest, ItemControllerMarkSelectedItemsToAllowSnedSMSRequest, ItemControllerSampleComponentView, ItemControllerUnMarkSelectedItemsForPrintSeparateFeesRequest, ItemControllerUnMarkSelectedItemsForRatesvisibleduringInwardBillingRequest, ItemControllerUnMarkSelectedItemsForRequestForQuentityRequest, ItemControllerUnMarkSelectedItemsToAllowCalculatedRequerdRequest, ItemControllerUnMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest, ItemControllerUnMarkSelectedItemsToAllowSnedSMSRequest, ItemControllerUnmarkSelectedItemsAsDiscountableAtBillingRequest, ItemControllerUnmarkSelectedItemsAsNotToPrintSessionNumberRequest, ItemControllerUnmarkSelectedItemsFeesChangableAtBillingRequest, ItemControllerUpdateItemsAndFeesRequest, ItemControllerUpdateSelectedItemCategoryRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ItemControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/itemController/addSessionNumberType */
  addSessionNumberType(body: ItemControllerAddSessionNumberTypeRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/addSessionNumberType', body);
  }

  /** GET /api/itemController/allItemFees */
  getAllItemFees(): Observable<ItemControllerAllItemFeesView[]> {
    return this.http.get<ItemControllerAllItemFeesView[]>('/api/itemController/allItemFees');
  }

  /** GET /api/itemController/completeAllServicesAndInvestigations */
  getCompleteAllServicesAndInvestigations(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeAllServicesAndInvestigations', { params: query(params) });
  }

  /** GET /api/itemController/completeAmpAndAmppNames */
  getCompleteAmpAndAmppNames(params: { query?: string | null } = {}): Observable<string[]> {
    return this.http.get<string[]>('/api/itemController/completeAmpAndAmppNames', { params: query(params) });
  }

  /** GET /api/itemController/completeInvestigation */
  getCompleteInvestigation(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeInvestigation', { params: query(params) });
  }

  /** GET /api/itemController/completeItem */
  getCompleteItem(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeItem', { params: query(params) });
  }

  /** GET /api/itemController/completeMasterItems */
  getCompleteMasterItems(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeMasterItems', { params: query(params) });
  }

  /** GET /api/itemController/completeMedicine */
  getCompleteMedicine(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeMedicine', { params: query(params) });
  }

  /** GET /api/itemController/completeMedicineByTypePriority */
  getCompleteMedicineByTypePriority(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeMedicineByTypePriority', { params: query(params) });
  }

  /** GET /api/itemController/completeOpdItemsByNamesAndCode */
  getCompleteOpdItemsByNamesAndCode(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeOpdItemsByNamesAndCode', { params: query(params) });
  }

  /** GET /api/itemController/completeService */
  getCompleteService(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeService', { params: query(params) });
  }

  /** GET /api/itemController/completeServicesPlusInvestigationsAll */
  getCompleteServicesPlusInvestigationsAll(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeServicesPlusInvestigationsAll', { params: query(params) });
  }

  /** GET /api/itemController/completeStoreInventryItem */
  getCompleteStoreInventryItem(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeStoreInventryItem', { params: query(params) });
  }

  /** GET /api/itemController/completeStoreItem */
  getCompleteStoreItem(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeStoreItem', { params: query(params) });
  }

  /** GET /api/itemController/completeTheatreItems */
  getCompleteTheatreItems(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/completeTheatreItems', { params: query(params) });
  }

  /** POST /api/itemController/createAllItemsFeeList */
  createAllItemsFeeList(body: ItemControllerCreateAllItemsFeeListRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/createAllItemsFeeList', body);
  }

  /** POST /api/itemController/createInwardList */
  createInwardList(): Observable<void> {
    return this.http.post<void>('/api/itemController/createInwardList', null);
  }

  /** POST /api/itemController/createItemFessForItemsWithoutFee */
  createItemFessForItemsWithoutFee(): Observable<void> {
    return this.http.post<void>('/api/itemController/createItemFessForItemsWithoutFee', null);
  }

  /** POST /api/itemController/createOpdSeviceInvestgationList */
  createOpdSeviceInvestgationList(): Observable<void> {
    return this.http.post<void>('/api/itemController/createOpdSeviceInvestgationList', null);
  }

  /** GET /api/itemController/dealorItem */
  getDealorItem(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/dealorItem');
  }

  /** GET /api/itemController/departmentItemCounts */
  getDepartmentItemCounts(): Observable<ItemControllerDepartmentItemCountsView[]> {
    return this.http.get<ItemControllerDepartmentItemCountsView[]>('/api/itemController/departmentItemCounts');
  }

  /** GET /api/itemController/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemController/departments');
  }

  /** POST /api/itemController/downloadItems */
  downloadItems(): Observable<void> {
    return this.http.post<void>('/api/itemController/downloadItems', null);
  }

  /** GET /api/itemController/feeType */
  getFeeType(): Observable<FeeType> {
    return this.http.get<FeeType>('/api/itemController/feeType');
  }

  /** POST /api/itemController/fillInvestigations */
  fillInvestigations(): Observable<void> {
    return this.http.post<void>('/api/itemController/fillInvestigations', null);
  }

  /** POST /api/itemController/fillItemsWithInvestigationsAndServices */
  fillItemsWithInvestigationsAndServices(): Observable<void> {
    return this.http.post<void>('/api/itemController/fillItemsWithInvestigationsAndServices', null);
  }

  /** POST /api/itemController/fillServices */
  fillServices(): Observable<void> {
    return this.http.post<void>('/api/itemController/fillServices', null);
  }

  /** GET /api/itemController/filteredItems */
  getFilteredItems(): Observable<ItemControllerFilteredItemsView[]> {
    return this.http.get<ItemControllerFilteredItemsView[]>('/api/itemController/filteredItems');
  }

  /** GET /api/itemController/institutionItemCounts */
  getInstitutionItemCounts(): Observable<ItemControllerInstitutionItemCountsView[]> {
    return this.http.get<ItemControllerInstitutionItemCountsView[]>('/api/itemController/institutionItemCounts');
  }

  /** GET /api/itemController/investigationSampleComponents */
  getInvestigationSampleComponents(): Observable<ItemControllerInvestigationSampleComponentsView[]> {
    return this.http.get<ItemControllerInvestigationSampleComponentsView[]>('/api/itemController/investigationSampleComponents');
  }

  /** GET /api/itemController/itemFeeRows */
  getItemFeeRows(): Observable<ItemControllerItemFeeRowsView[]> {
    return this.http.get<ItemControllerItemFeeRowsView[]>('/api/itemController/itemFeeRows');
  }

  /** GET /api/itemController/machineTests */
  getMachineTests(): Observable<ItemControllerMachineTestsView[]> {
    return this.http.get<ItemControllerMachineTestsView[]>('/api/itemController/machineTests');
  }

  /** POST /api/itemController/makeAllItemsToAllowDiscounts */
  makeAllItemsToAllowDiscounts(): Observable<void> {
    return this.http.post<void>('/api/itemController/makeAllItemsToAllowDiscounts', null);
  }

  /** POST /api/itemController/markSelectedItemsAsDiscountableAtBilling */
  markSelectedItemsAsDiscountableAtBilling(body: ItemControllerMarkSelectedItemsAsDiscountableAtBillingRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsAsDiscountableAtBilling', body);
  }

  /** POST /api/itemController/markSelectedItemsAsPrintSessionNumber */
  markSelectedItemsAsPrintSessionNumber(body: ItemControllerMarkSelectedItemsAsPrintSessionNumberRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsAsPrintSessionNumber', body);
  }

  /** POST /api/itemController/markSelectedItemsFeesChangableAtBilling */
  markSelectedItemsFeesChangableAtBilling(body: ItemControllerMarkSelectedItemsFeesChangableAtBillingRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsFeesChangableAtBilling', body);
  }

  /** POST /api/itemController/markSelectedItemsForPrintSeparateFees */
  markSelectedItemsForPrintSeparateFees(body: ItemControllerMarkSelectedItemsForPrintSeparateFeesRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsForPrintSeparateFees', body);
  }

  /** POST /api/itemController/markSelectedItemsForRatesvisibleduringInwardBilling */
  markSelectedItemsForRatesvisibleduringInwardBilling(body: ItemControllerMarkSelectedItemsForRatesvisibleduringInwardBillingRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsForRatesvisibleduringInwardBilling', body);
  }

  /** POST /api/itemController/markSelectedItemsForRequestForQuentity */
  markSelectedItemsForRequestForQuentity(body: ItemControllerMarkSelectedItemsForRequestForQuentityRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsForRequestForQuentity', body);
  }

  /** POST /api/itemController/markSelectedItemsToAllowCalculatedRequerd */
  markSelectedItemsToAllowCalculatedRequerd(body: ItemControllerMarkSelectedItemsToAllowCalculatedRequerdRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsToAllowCalculatedRequerd', body);
  }

  /** POST /api/itemController/markSelectedItemsToAllowPriorityMarkingWhenBilling */
  markSelectedItemsToAllowPriorityMarkingWhenBilling(body: ItemControllerMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsToAllowPriorityMarkingWhenBilling', body);
  }

  /** POST /api/itemController/markSelectedItemsToAllowSnedSMS */
  markSelectedItemsToAllowSnedSMS(body: ItemControllerMarkSelectedItemsToAllowSnedSMSRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/markSelectedItemsToAllowSnedSMS', body);
  }

  /** POST /api/itemController/navigateToEditFeaturesOfMultipleItems */
  navigateToEditFeaturesOfMultipleItems(): Observable<void> {
    return this.http.post<void>('/api/itemController/navigateToEditFeaturesOfMultipleItems', null);
  }

  /** POST /api/itemController/navigateToListAllItems */
  navigateToListAllItems(): Observable<void> {
    return this.http.post<void>('/api/itemController/navigateToListAllItems', null);
  }

  /** POST /api/itemController/navigateToListAllItemsForAdmin */
  navigateToListAllItemsForAdmin(): Observable<void> {
    return this.http.post<void>('/api/itemController/navigateToListAllItemsForAdmin', null);
  }

  /** POST /api/itemController/navigateToListItemsOfSelectedDepartment */
  navigateToListItemsOfSelectedDepartment(): Observable<void> {
    return this.http.post<void>('/api/itemController/navigateToListItemsOfSelectedDepartment', null);
  }

  /** POST /api/itemController/navigateToListItemsOfSelectedInstitution */
  navigateToListItemsOfSelectedInstitution(): Observable<void> {
    return this.http.post<void>('/api/itemController/navigateToListItemsOfSelectedInstitution', null);
  }

  /** GET /api/itemController/output */
  getOutput(): Observable<string> {
    return this.http.get<string>('/api/itemController/output');
  }

  /** POST /api/itemController/processDepartmentItemCount */
  processDepartmentItemCount(): Observable<void> {
    return this.http.post<void>('/api/itemController/processDepartmentItemCount', null);
  }

  /** POST /api/itemController/processInstitutionItemCount */
  processInstitutionItemCount(): Observable<void> {
    return this.http.post<void>('/api/itemController/processInstitutionItemCount', null);
  }

  /** POST /api/itemController/refreshInvestigationsAndServices */
  refreshInvestigationsAndServices(): Observable<void> {
    return this.http.post<void>('/api/itemController/refreshInvestigationsAndServices', null);
  }

  /** POST /api/itemController/reloadItemsFromDatabase */
  reloadItemsFromDatabase(): Observable<void> {
    return this.http.post<void>('/api/itemController/reloadItemsFromDatabase', null);
  }

  /** POST /api/itemController/removeSampleComponent */
  removeSampleComponent(): Observable<void> {
    return this.http.post<void>('/api/itemController/removeSampleComponent', null);
  }

  /** POST /api/itemController/removeTest */
  removeTest(): Observable<void> {
    return this.http.post<void>('/api/itemController/removeTest', null);
  }

  /** GET /api/itemController/sampleComponent */
  getSampleComponent(): Observable<ItemControllerSampleComponentView> {
    return this.http.get<ItemControllerSampleComponentView>('/api/itemController/sampleComponent');
  }

  /** POST /api/itemController/toCreateNewTest */
  toCreateNewTest(): Observable<void> {
    return this.http.post<void>('/api/itemController/toCreateNewTest', null);
  }

  /** POST /api/itemController/toManageItemIndex */
  toManageItemIndex(): Observable<void> {
    return this.http.post<void>('/api/itemController/toManageItemIndex', null);
  }

  /** POST /api/itemController/unMarkSelectedItemsForPrintSeparateFees */
  unMarkSelectedItemsForPrintSeparateFees(body: ItemControllerUnMarkSelectedItemsForPrintSeparateFeesRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unMarkSelectedItemsForPrintSeparateFees', body);
  }

  /** POST /api/itemController/unMarkSelectedItemsForRatesvisibleduringInwardBilling */
  unMarkSelectedItemsForRatesvisibleduringInwardBilling(body: ItemControllerUnMarkSelectedItemsForRatesvisibleduringInwardBillingRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unMarkSelectedItemsForRatesvisibleduringInwardBilling', body);
  }

  /** POST /api/itemController/unMarkSelectedItemsForRequestForQuentity */
  unMarkSelectedItemsForRequestForQuentity(body: ItemControllerUnMarkSelectedItemsForRequestForQuentityRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unMarkSelectedItemsForRequestForQuentity', body);
  }

  /** POST /api/itemController/unMarkSelectedItemsToAllowCalculatedRequerd */
  unMarkSelectedItemsToAllowCalculatedRequerd(body: ItemControllerUnMarkSelectedItemsToAllowCalculatedRequerdRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unMarkSelectedItemsToAllowCalculatedRequerd', body);
  }

  /** POST /api/itemController/unMarkSelectedItemsToAllowPriorityMarkingWhenBilling */
  unMarkSelectedItemsToAllowPriorityMarkingWhenBilling(body: ItemControllerUnMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unMarkSelectedItemsToAllowPriorityMarkingWhenBilling', body);
  }

  /** POST /api/itemController/unMarkSelectedItemsToAllowSnedSMS */
  unMarkSelectedItemsToAllowSnedSMS(body: ItemControllerUnMarkSelectedItemsToAllowSnedSMSRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unMarkSelectedItemsToAllowSnedSMS', body);
  }

  /** POST /api/itemController/unmarkSelectedItemsAsDiscountableAtBilling */
  unmarkSelectedItemsAsDiscountableAtBilling(body: ItemControllerUnmarkSelectedItemsAsDiscountableAtBillingRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unmarkSelectedItemsAsDiscountableAtBilling', body);
  }

  /** POST /api/itemController/unmarkSelectedItemsAsNotToPrintSessionNumber */
  unmarkSelectedItemsAsNotToPrintSessionNumber(body: ItemControllerUnmarkSelectedItemsAsNotToPrintSessionNumberRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unmarkSelectedItemsAsNotToPrintSessionNumber', body);
  }

  /** POST /api/itemController/unmarkSelectedItemsFeesChangableAtBilling */
  unmarkSelectedItemsFeesChangableAtBilling(body: ItemControllerUnmarkSelectedItemsFeesChangableAtBillingRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/unmarkSelectedItemsFeesChangableAtBilling', body);
  }

  /** POST /api/itemController/updateItemsAndFees */
  updateItemsAndFees(body: ItemControllerUpdateItemsAndFeesRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/updateItemsAndFees', body);
  }

  /** POST /api/itemController/updateSelectedFeesForDiscountAllow */
  updateSelectedFeesForDiscountAllow(): Observable<void> {
    return this.http.post<void>('/api/itemController/updateSelectedFeesForDiscountAllow', null);
  }

  /** POST /api/itemController/updateSelectedItemCategory */
  updateSelectedItemCategory(body: ItemControllerUpdateSelectedItemCategoryRequest): Observable<void> {
    return this.http.post<void>('/api/itemController/updateSelectedItemCategory', body);
  }

  /** POST /api/itemController/updateSelectedItemFees */
  updateSelectedItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemController/updateSelectedItemFees', null);
  }

  /** POST /api/itemController/uploadAddReplaceItemsFromId */
  uploadAddReplaceItemsFromId(): Observable<void> {
    return this.http.post<void>('/api/itemController/uploadAddReplaceItemsFromId', null);
  }
}
