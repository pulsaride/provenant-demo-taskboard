// Typed client of the REST endpoints that replace the JSF backing bean `categoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CategoryControllerDeleteFeeListTypeRequest, CategoryControllerPrepareAddFeeListTypeRequest, CategoryControllerSaveFeeListTypeRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/categoryController/completeCategory */
  getCompleteCategory(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/completeCategory', { params: query(params) });
  }

  /** GET /api/categoryController/completeCategoryInvestigation */
  getCompleteCategoryInvestigation(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/completeCategoryInvestigation', { params: query(params) });
  }

  /** GET /api/categoryController/completeCategoryPharmacy */
  getCompleteCategoryPharmacy(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/completeCategoryPharmacy', { params: query(params) });
  }

  /** GET /api/categoryController/completeCategoryService */
  getCompleteCategoryService(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/completeCategoryService', { params: query(params) });
  }

  /** GET /api/categoryController/completeCategoryServiceInvestigation */
  getCompleteCategoryServiceInvestigation(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/completeCategoryServiceInvestigation', { params: query(params) });
  }

  /** GET /api/categoryController/completeConsumableAndAssetCategory */
  getCompleteConsumableAndAssetCategory(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/completeConsumableAndAssetCategory', { params: query(params) });
  }

  /** GET /api/categoryController/completeInvestigationCategory */
  getCompleteInvestigationCategory(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/completeInvestigationCategory', { params: query(params) });
  }

  /** GET /api/categoryController/completeServiceCategory */
  getCompleteServiceCategory(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/completeServiceCategory', { params: query(params) });
  }

  /** POST /api/categoryController/deleteFeeListType */
  deleteFeeListType(body: CategoryControllerDeleteFeeListTypeRequest): Observable<void> {
    return this.http.post<void>('/api/categoryController/deleteFeeListType', body);
  }

  /** GET /api/categoryController/feeListTypes */
  getFeeListTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/feeListTypes');
  }

  /** POST /api/categoryController/navigateToManageCategories */
  navigateToManageCategories(): Observable<void> {
    return this.http.post<void>('/api/categoryController/navigateToManageCategories', null);
  }

  /** POST /api/categoryController/navigateToManageFeeListTypes */
  navigateToManageFeeListTypes(): Observable<void> {
    return this.http.post<void>('/api/categoryController/navigateToManageFeeListTypes', null);
  }

  /** GET /api/categoryController/pharmaceuticalAndConsumableItemCategories */
  getPharmaceuticalAndConsumableItemCategories(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/categoryController/pharmaceuticalAndConsumableItemCategories');
  }

  /** POST /api/categoryController/prepareAddFeeListType */
  prepareAddFeeListType(body: CategoryControllerPrepareAddFeeListTypeRequest): Observable<void> {
    return this.http.post<void>('/api/categoryController/prepareAddFeeListType', body);
  }

  /** POST /api/categoryController/saveFeeListType */
  saveFeeListType(body: CategoryControllerSaveFeeListTypeRequest): Observable<void> {
    return this.http.post<void>('/api/categoryController/saveFeeListType', body);
  }

  /** GET /api/categoryController/selectText */
  getSelectText(): Observable<string> {
    return this.http.get<string>('/api/categoryController/selectText');
  }
}
