// Typed client of the REST endpoints that replace the JSF backing bean `creditCompanyController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreditCompanyControllerDeleteRequest, CreditCompanyControllerPrepareAddRequest, CreditCompanyControllerSaveSelectedRequest, InstitutionType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CreditCompanyControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/creditCompanyController/delete */
  delete(body: CreditCompanyControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/creditCompanyController/delete', body);
  }

  /** POST /api/creditCompanyController/fillCreditCompany */
  fillCreditCompany(): Observable<void> {
    return this.http.post<void>('/api/creditCompanyController/fillCreditCompany', null);
  }

  /** POST /api/creditCompanyController/fillInstitutions */
  fillInstitutions(body: InstitutionType): Observable<void> {
    return this.http.post<void>('/api/creditCompanyController/fillInstitutions', body);
  }

  /** GET /api/creditCompanyController/institutionType */
  getInstitutionType(): Observable<InstitutionType> {
    return this.http.get<InstitutionType>('/api/creditCompanyController/institutionType');
  }

  /** POST /api/creditCompanyController/prepareAdd */
  prepareAdd(body: CreditCompanyControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/creditCompanyController/prepareAdd', body);
  }

  /** POST /api/creditCompanyController/saveSelected */
  saveSelected(body: CreditCompanyControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/creditCompanyController/saveSelected', body);
  }
}
