// Typed client of the REST endpoints that replace the JSF backing bean `itemFeeManager`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ItemFeeManagerAssignFeeListToSelectedCentresRequest, ItemFeeManagerCollectingCentreItemFeeCountsView, ItemFeeManagerFillFeeListItemFeesRequest, ItemFeeManagerLoadCollectingCentresForFeeAssignmentRequest, ItemFeeManagerOnFeeListChangeRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ItemFeeManagerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/itemFeeManager/assignFeeListToSelectedCentres */
  assignFeeListToSelectedCentres(body: ItemFeeManagerAssignFeeListToSelectedCentresRequest): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/assignFeeListToSelectedCentres', body);
  }

  /** GET /api/itemFeeManager/collectingCentreItemFeeCounts */
  getCollectingCentreItemFeeCounts(): Observable<ItemFeeManagerCollectingCentreItemFeeCountsView[]> {
    return this.http.get<ItemFeeManagerCollectingCentreItemFeeCountsView[]>('/api/itemFeeManager/collectingCentreItemFeeCounts');
  }

  /** GET /api/itemFeeManager/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemFeeManager/departments');
  }

  /** POST /api/itemFeeManager/downloadBaseItemFeesAsExcel */
  downloadBaseItemFeesAsExcel(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/downloadBaseItemFeesAsExcel', null);
  }

  /** POST /api/itemFeeManager/fillBaseItemFees */
  fillBaseItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/fillBaseItemFees', null);
  }

  /** POST /api/itemFeeManager/fillFeeListItemFees */
  fillFeeListItemFees(body: ItemFeeManagerFillFeeListItemFeesRequest): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/fillFeeListItemFees', body);
  }

  /** GET /api/itemFeeManager/globalFilterValue */
  getGlobalFilterValue(): Observable<string> {
    return this.http.get<string>('/api/itemFeeManager/globalFilterValue');
  }

  /** POST /api/itemFeeManager/loadCollectingCentreItemFeeCounts */
  loadCollectingCentreItemFeeCounts(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/loadCollectingCentreItemFeeCounts', null);
  }

  /** POST /api/itemFeeManager/loadCollectingCentresForFeeAssignment */
  loadCollectingCentresForFeeAssignment(body: ItemFeeManagerLoadCollectingCentresForFeeAssignmentRequest): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/loadCollectingCentresForFeeAssignment', body);
  }

  /** POST /api/itemFeeManager/navigateItemFeeList */
  navigateItemFeeList(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateItemFeeList', null);
  }

  /** POST /api/itemFeeManager/navigateItemFeeValueList */
  navigateItemFeeValueList(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateItemFeeValueList', null);
  }

  /** POST /api/itemFeeManager/navigateItemViseFeeList */
  navigateItemViseFeeList(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateItemViseFeeList', null);
  }

  /** POST /api/itemFeeManager/navigateToAssignFeeListsToCollectingCentres */
  navigateToAssignFeeListsToCollectingCentres(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToAssignFeeListsToCollectingCentres', null);
  }

  /** POST /api/itemFeeManager/navigateToCollectingCentreItemFeeList */
  navigateToCollectingCentreItemFeeList(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToCollectingCentreItemFeeList', null);
  }

  /** POST /api/itemFeeManager/navigateToCollectingCentreItemFees */
  navigateToCollectingCentreItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToCollectingCentreItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToDownloadBaseItemFees */
  navigateToDownloadBaseItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToDownloadBaseItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToDownloadItemFeesForCollectingCentres */
  navigateToDownloadItemFeesForCollectingCentres(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToDownloadItemFeesForCollectingCentres', null);
  }

  /** POST /api/itemFeeManager/navigateToDownloadItemFeesForLists */
  navigateToDownloadItemFeesForLists(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToDownloadItemFeesForLists', null);
  }

  /** POST /api/itemFeeManager/navigateToDownloadItemFeesForSites */
  navigateToDownloadItemFeesForSites(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToDownloadItemFeesForSites', null);
  }

  /** POST /api/itemFeeManager/navigateToFeeListFees */
  navigateToFeeListFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToFeeListFees', null);
  }

  /** POST /api/itemFeeManager/navigateToForDepartmentItemFees */
  navigateToForDepartmentItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToForDepartmentItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToForSiteItemFees */
  navigateToForSiteItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToForSiteItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToInstitutionItemFeeUpload */
  navigateToInstitutionItemFeeUpload(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToInstitutionItemFeeUpload', null);
  }

  /** POST /api/itemFeeManager/navigateToItemFees */
  navigateToItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToRetireAllCollectingCentreItemFees */
  navigateToRetireAllCollectingCentreItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToRetireAllCollectingCentreItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadAndReplaceItemFees */
  navigateToUploadAndReplaceItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadAndReplaceItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadAndReplaceListFees */
  navigateToUploadAndReplaceListFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadAndReplaceListFees', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadChangedItemFees */
  navigateToUploadChangedItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadChangedItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadCollectingCentreFeeList */
  navigateToUploadCollectingCentreFeeList(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadCollectingCentreFeeList', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadFeeListItemFees */
  navigateToUploadFeeListItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadFeeListItemFees', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadToAddCcFeesByItemCode */
  navigateToUploadToAddCcFeesByItemCode(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadToAddCcFeesByItemCode', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadToAddDepartmentFeesByItemCode */
  navigateToUploadToAddDepartmentFeesByItemCode(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadToAddDepartmentFeesByItemCode', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadToAddSiteFeesByItemCode */
  navigateToUploadToAddSiteFeesByItemCode(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadToAddSiteFeesByItemCode', null);
  }

  /** POST /api/itemFeeManager/navigateToUploadToReplaceSiteFeesByItemCode */
  navigateToUploadToReplaceSiteFeesByItemCode(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/navigateToUploadToReplaceSiteFeesByItemCode', null);
  }

  /** POST /api/itemFeeManager/onFeeListChange */
  onFeeListChange(body: ItemFeeManagerOnFeeListChangeRequest): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/onFeeListChange', body);
  }

  /** POST /api/itemFeeManager/retireAllCollectingCentreItemFees */
  retireAllCollectingCentreItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/retireAllCollectingCentreItemFees', null);
  }

  /** POST /api/itemFeeManager/toManageItemFees */
  toManageItemFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/toManageItemFees', null);
  }

  /** GET /api/itemFeeManager/totalActiveCollectingCentreItemFeesCount */
  getTotalActiveCollectingCentreItemFeesCount(): Observable<number> {
    return this.http.get<number>('/api/itemFeeManager/totalActiveCollectingCentreItemFeesCount');
  }

  /** GET /api/itemFeeManager/totalItemFee */
  getTotalItemFee(): Observable<number> {
    return this.http.get<number>('/api/itemFeeManager/totalItemFee');
  }

  /** GET /api/itemFeeManager/totalItemFeeForForeigners */
  getTotalItemFeeForForeigners(): Observable<number> {
    return this.http.get<number>('/api/itemFeeManager/totalItemFeeForForeigners');
  }

  /** POST /api/itemFeeManager/updateFeesForCcFees */
  updateFeesForCcFees(): Observable<void> {
    return this.http.post<void>('/api/itemFeeManager/updateFeesForCcFees', null);
  }
}
