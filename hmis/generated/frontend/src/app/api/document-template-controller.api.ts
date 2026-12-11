// Typed client of the REST endpoints that replace the JSF backing bean `documentTemplateController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CoveringLetterColumn, DocumentTemplateControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DocumentTemplateControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/documentTemplateController/coveringLetterColumns */
  getCoveringLetterColumns(): Observable<CoveringLetterColumn[]> {
    return this.http.get<CoveringLetterColumn[]>('/api/documentTemplateController/coveringLetterColumns');
  }

  /** GET /api/documentTemplateController/items */
  getItems(): Observable<DocumentTemplateControllerItemsView[]> {
    return this.http.get<DocumentTemplateControllerItemsView[]>('/api/documentTemplateController/items');
  }

  /** POST /api/documentTemplateController/navigateToAddCoveringLetterTemplate */
  navigateToAddCoveringLetterTemplate(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToAddCoveringLetterTemplate', null);
  }

  /** POST /api/documentTemplateController/navigateToAddDiagnosisCardTemplate */
  navigateToAddDiagnosisCardTemplate(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToAddDiagnosisCardTemplate', null);
  }

  /** POST /api/documentTemplateController/navigateToAddLetterTemplate */
  navigateToAddLetterTemplate(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToAddLetterTemplate', null);
  }

  /** POST /api/documentTemplateController/navigateToAddNewUserDocumentTemplate */
  navigateToAddNewUserDocumentTemplate(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToAddNewUserDocumentTemplate', null);
  }

  /** POST /api/documentTemplateController/navigateToEditUserDocumentTemplates */
  navigateToEditUserDocumentTemplates(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToEditUserDocumentTemplates', null);
  }

  /** POST /api/documentTemplateController/navigateToListCoveringLetterTemplates */
  navigateToListCoveringLetterTemplates(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToListCoveringLetterTemplates', null);
  }

  /** POST /api/documentTemplateController/navigateToListDiagnosisCardTemplates */
  navigateToListDiagnosisCardTemplates(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToListDiagnosisCardTemplates', null);
  }

  /** POST /api/documentTemplateController/navigateToListLetterTemplates */
  navigateToListLetterTemplates(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToListLetterTemplates', null);
  }

  /** POST /api/documentTemplateController/navigateToListUserDocumentTemplate */
  navigateToListUserDocumentTemplate(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/navigateToListUserDocumentTemplate', null);
  }

  /** POST /api/documentTemplateController/removeUserDocumentTemplate */
  removeUserDocumentTemplate(): Observable<void> {
    return this.http.post<void>('/api/documentTemplateController/removeUserDocumentTemplate', null);
  }
}
