// Typed client of the REST endpoints that replace the JSF backing bean `investigationCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InvestigationCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InvestigationCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/investigationCategoryController/delete */
  delete(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/delete', null);
  }

  /** POST /api/investigationCategoryController/navigateToAddInvestigationCategory */
  navigateToAddInvestigationCategory(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToAddInvestigationCategory', null);
  }

  /** POST /api/investigationCategoryController/navigateToEditInvestigationCategory */
  navigateToEditInvestigationCategory(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToEditInvestigationCategory', null);
  }

  /** POST /api/investigationCategoryController/navigateToFormFormat */
  navigateToFormFormat(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToFormFormat', null);
  }

  /** POST /api/investigationCategoryController/navigateToFormFormatCategory */
  navigateToFormFormatCategory(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToFormFormatCategory', null);
  }

  /** POST /api/investigationCategoryController/navigateToInvestigationBulkUnDelete */
  navigateToInvestigationBulkUnDelete(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToInvestigationBulkUnDelete', null);
  }

  /** POST /api/investigationCategoryController/navigateToInvestigationFees */
  navigateToInvestigationFees(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToInvestigationFees', null);
  }

  /** POST /api/investigationCategoryController/navigateToInvestigationFormat */
  navigateToInvestigationFormat(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToInvestigationFormat', null);
  }

  /** POST /api/investigationCategoryController/navigateToInvestigationListToRemove */
  navigateToInvestigationListToRemove(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToInvestigationListToRemove', null);
  }

  /** POST /api/investigationCategoryController/navigateToInvestigations */
  navigateToInvestigations(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToInvestigations', null);
  }

  /** POST /api/investigationCategoryController/navigateToInwardService */
  navigateToInwardService(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToInwardService', null);
  }

  /** POST /api/investigationCategoryController/navigateToItemBulkDelete */
  navigateToItemBulkDelete(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToItemBulkDelete', null);
  }

  /** POST /api/investigationCategoryController/navigateToItemsAndServiceCountsByDepartment */
  navigateToItemsAndServiceCountsByDepartment(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToItemsAndServiceCountsByDepartment', null);
  }

  /** POST /api/investigationCategoryController/navigateToItemsAndServiceCountsByInstitution */
  navigateToItemsAndServiceCountsByInstitution(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToItemsAndServiceCountsByInstitution', null);
  }

  /** POST /api/investigationCategoryController/navigateToItemsAndServices */
  navigateToItemsAndServices(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToItemsAndServices', null);
  }

  /** POST /api/investigationCategoryController/navigateToListInvestigationCategories */
  navigateToListInvestigationCategories(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToListInvestigationCategories', null);
  }

  /** POST /api/investigationCategoryController/navigateToManageInvestigationCategoris */
  navigateToManageInvestigationCategoris(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToManageInvestigationCategoris', null);
  }

  /** POST /api/investigationCategoryController/navigateToMetaDataSuperCategory */
  navigateToMetaDataSuperCategory(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToMetaDataSuperCategory', null);
  }

  /** POST /api/investigationCategoryController/navigateToOpdListToRemove */
  navigateToOpdListToRemove(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToOpdListToRemove', null);
  }

  /** POST /api/investigationCategoryController/navigateToOpdService */
  navigateToOpdService(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToOpdService', null);
  }

  /** POST /api/investigationCategoryController/navigateToOpdServiceCategory */
  navigateToOpdServiceCategory(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToOpdServiceCategory', null);
  }

  /** POST /api/investigationCategoryController/navigateToOpdServiceSubCategory */
  navigateToOpdServiceSubCategory(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToOpdServiceSubCategory', null);
  }

  /** POST /api/investigationCategoryController/navigateToRelationships */
  navigateToRelationships(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToRelationships', null);
  }

  /** POST /api/investigationCategoryController/navigateToReligion */
  navigateToReligion(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToReligion', null);
  }

  /** POST /api/investigationCategoryController/navigateToTheatreService */
  navigateToTheatreService(): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/navigateToTheatreService', null);
  }

  /** POST /api/investigationCategoryController/saveSelected */
  saveSelected(body: InvestigationCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/investigationCategoryController/saveSelected', body);
  }
}
