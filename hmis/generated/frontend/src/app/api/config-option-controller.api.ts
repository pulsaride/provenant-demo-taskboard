// Typed client of the REST endpoints that replace the JSF backing bean `configOptionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigOptionControllerListDepartmentOptionsRequest, ConfigOptionControllerOptionView, ConfigOptionControllerOptionsView, OptionValueType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ConfigOptionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/configOptionController/bulkDeleteSelectedOptions */
  bulkDeleteSelectedOptions(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/bulkDeleteSelectedOptions', null);
  }

  /** POST /api/configOptionController/detectDuplicateOptions */
  detectDuplicateOptions(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/detectDuplicateOptions', null);
  }

  /** POST /api/configOptionController/importAndReplaceOptionsFromCsv */
  importAndReplaceOptionsFromCsv(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/importAndReplaceOptionsFromCsv', null);
  }

  /** POST /api/configOptionController/importMissingOnlyOptionsFromCsv */
  importMissingOnlyOptionsFromCsv(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/importMissingOnlyOptionsFromCsv', null);
  }

  /** POST /api/configOptionController/listApplicationOptions */
  listApplicationOptions(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/listApplicationOptions', null);
  }

  /** POST /api/configOptionController/listDepartmentOptions */
  listDepartmentOptions(body: ConfigOptionControllerListDepartmentOptionsRequest): Observable<void> {
    return this.http.post<void>('/api/configOptionController/listDepartmentOptions', body);
  }

  /** POST /api/configOptionController/navigateToApplicationOptions */
  navigateToApplicationOptions(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/navigateToApplicationOptions', null);
  }

  /** POST /api/configOptionController/navigateToDepartmentOptions */
  navigateToDepartmentOptions(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/navigateToDepartmentOptions', null);
  }

  /** POST /api/configOptionController/navigateToDuplicateOptions */
  navigateToDuplicateOptions(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/navigateToDuplicateOptions', null);
  }

  /** POST /api/configOptionController/navigateToInstitutionOptions */
  navigateToInstitutionOptions(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/navigateToInstitutionOptions', null);
  }

  /** POST /api/configOptionController/navigateToUserOptions */
  navigateToUserOptions(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/navigateToUserOptions', null);
  }

  /** GET /api/configOptionController/newOptionKeySuffix */
  getNewOptionKeySuffix(): Observable<string> {
    return this.http.get<string>('/api/configOptionController/newOptionKeySuffix');
  }

  /** GET /api/configOptionController/newOptionValueTypes */
  getNewOptionValueTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/configOptionController/newOptionValueTypes');
  }

  /** GET /api/configOptionController/option */
  getOption(): Observable<ConfigOptionControllerOptionView> {
    return this.http.get<ConfigOptionControllerOptionView>('/api/configOptionController/option');
  }

  /** GET /api/configOptionController/optionValueType */
  getOptionValueType(): Observable<OptionValueType> {
    return this.http.get<OptionValueType>('/api/configOptionController/optionValueType');
  }

  /** GET /api/configOptionController/options */
  getOptions(): Observable<ConfigOptionControllerOptionsView[]> {
    return this.http.get<ConfigOptionControllerOptionsView[]>('/api/configOptionController/options');
  }

  /** GET /api/configOptionController/paymentMethodsForOpdBilling~1 */
  getPaymentMethodsForOpdBilling$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/configOptionController/paymentMethodsForOpdBilling~1');
  }

  /** GET /api/configOptionController/paymentMethodsForOpdBilling~2 */
  getPaymentMethodsForOpdBilling$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/configOptionController/paymentMethodsForOpdBilling~2');
  }

  /** POST /api/configOptionController/prepareNewOption */
  prepareNewOption(): Observable<void> {
    return this.http.post<void>('/api/configOptionController/prepareNewOption', null);
  }

  /** GET /api/configOptionController/value */
  getValue(): Observable<string> {
    return this.http.get<string>('/api/configOptionController/value');
  }
}
