// Typed client of the REST endpoints that replace the JSF backing bean `designComponentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DesignComponentControllerCurrentChoiceView, DesignComponentControllerCurrentDataEntryFormView, DesignComponentControllerCurrentDataEntryItemView, DesignComponentControllerCurrentItemChoicesView, DesignComponentControllerListOfDataEntryFormsView, DesignComponentControllerListView, DesignComponentControllerNavigateToAddComponentsToDataEntryFormRequest, DesignComponentControllerNavigateToEditDesignComponentRequest, DesignComponentControllerSaveCurrentDataEntryFormRequest, DesignComponentControllerSaveDataEntryComponentOfFormRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DesignComponentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/designComponentController/componentDataTypes */
  getComponentDataTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/designComponentController/componentDataTypes');
  }

  /** GET /api/designComponentController/componentPresentationTypes */
  getComponentPresentationTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/designComponentController/componentPresentationTypes');
  }

  /** GET /api/designComponentController/currentChoice */
  getCurrentChoice(): Observable<DesignComponentControllerCurrentChoiceView> {
    return this.http.get<DesignComponentControllerCurrentChoiceView>('/api/designComponentController/currentChoice');
  }

  /** GET /api/designComponentController/currentDataEntryForm */
  getCurrentDataEntryForm(): Observable<DesignComponentControllerCurrentDataEntryFormView> {
    return this.http.get<DesignComponentControllerCurrentDataEntryFormView>('/api/designComponentController/currentDataEntryForm');
  }

  /** GET /api/designComponentController/currentDataEntryItem */
  getCurrentDataEntryItem(): Observable<DesignComponentControllerCurrentDataEntryItemView> {
    return this.http.get<DesignComponentControllerCurrentDataEntryItemView>('/api/designComponentController/currentDataEntryItem');
  }

  /** GET /api/designComponentController/currentItemChoices */
  getCurrentItemChoices(): Observable<DesignComponentControllerCurrentItemChoicesView[]> {
    return this.http.get<DesignComponentControllerCurrentItemChoicesView[]>('/api/designComponentController/currentItemChoices');
  }

  /** GET /api/designComponentController/list */
  getList(): Observable<DesignComponentControllerListView[]> {
    return this.http.get<DesignComponentControllerListView[]>('/api/designComponentController/list');
  }

  /** GET /api/designComponentController/listOfDataEntryForms */
  getListOfDataEntryForms(): Observable<DesignComponentControllerListOfDataEntryFormsView[]> {
    return this.http.get<DesignComponentControllerListOfDataEntryFormsView[]>('/api/designComponentController/listOfDataEntryForms');
  }

  /** POST /api/designComponentController/navigateToAddComponentsToDataEntryForm */
  navigateToAddComponentsToDataEntryForm(body: DesignComponentControllerNavigateToAddComponentsToDataEntryFormRequest): Observable<void> {
    return this.http.post<void>('/api/designComponentController/navigateToAddComponentsToDataEntryForm', body);
  }

  /** POST /api/designComponentController/navigateToAddNewDataEntryForm */
  navigateToAddNewDataEntryForm(): Observable<void> {
    return this.http.post<void>('/api/designComponentController/navigateToAddNewDataEntryForm', null);
  }

  /** POST /api/designComponentController/navigateToEditDataEntryForm */
  navigateToEditDataEntryForm(): Observable<void> {
    return this.http.post<void>('/api/designComponentController/navigateToEditDataEntryForm', null);
  }

  /** POST /api/designComponentController/navigateToEditDesignComponent */
  navigateToEditDesignComponent(body: DesignComponentControllerNavigateToEditDesignComponentRequest): Observable<void> {
    return this.http.post<void>('/api/designComponentController/navigateToEditDesignComponent', body);
  }

  /** POST /api/designComponentController/navigateToListDataEntryForms */
  navigateToListDataEntryForms(): Observable<void> {
    return this.http.post<void>('/api/designComponentController/navigateToListDataEntryForms', null);
  }

  /** POST /api/designComponentController/saveCurrentDataEntryForm */
  saveCurrentDataEntryForm(body: DesignComponentControllerSaveCurrentDataEntryFormRequest): Observable<void> {
    return this.http.post<void>('/api/designComponentController/saveCurrentDataEntryForm', body);
  }

  /** POST /api/designComponentController/saveDataEntryComponentOfForm */
  saveDataEntryComponentOfForm(body: DesignComponentControllerSaveDataEntryComponentOfFormRequest): Observable<void> {
    return this.http.post<void>('/api/designComponentController/saveDataEntryComponentOfForm', body);
  }
}
