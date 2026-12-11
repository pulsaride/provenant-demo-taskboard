// Typed client of the REST endpoints that replace the JSF backing bean `investigationItemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CssVerticalAlign } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InvestigationItemControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/investigationItemController/addingString */
  getAddingString(): Observable<string> {
    return this.http.get<string>('/api/investigationItemController/addingString');
  }

  /** POST /api/investigationItemController/convertCssValuesToRiValues */
  convertCssValuesToRiValues(): Observable<void> {
    return this.http.post<void>('/api/investigationItemController/convertCssValuesToRiValues', null);
  }

  /** GET /api/investigationItemController/cssBorder */
  getCssBorder(): Observable<string> {
    return this.http.get<string>('/api/investigationItemController/cssBorder');
  }

  /** GET /api/investigationItemController/cssVerticalAlign */
  getCssVerticalAlign(): Observable<CssVerticalAlign> {
    return this.http.get<CssVerticalAlign>('/api/investigationItemController/cssVerticalAlign');
  }

  /** GET /api/investigationItemController/customCss */
  getCustomCss(): Observable<string> {
    return this.http.get<string>('/api/investigationItemController/customCss');
  }

  /** GET /api/investigationItemController/designerPage */
  getDesignerPage(): Observable<number> {
    return this.http.get<number>('/api/investigationItemController/designerPage');
  }

  /** GET /api/investigationItemController/designerPageItems */
  getDesignerPageItems(): Observable<number[]> {
    return this.http.get<number[]>('/api/investigationItemController/designerPageItems');
  }

  /** GET /api/investigationItemController/designerPageNumberText */
  getDesignerPageNumberText(): Observable<string> {
    return this.http.get<string>('/api/investigationItemController/designerPageNumberText');
  }

  /** GET /api/investigationItemController/fixHeight */
  getFixHeight(): Observable<number> {
    return this.http.get<number>('/api/investigationItemController/fixHeight');
  }

  /** GET /api/investigationItemController/fixWidth */
  getFixWidth(): Observable<number> {
    return this.http.get<number>('/api/investigationItemController/fixWidth');
  }

  /** GET /api/investigationItemController/fontFamily */
  getFontFamily(): Observable<string> {
    return this.http.get<string>('/api/investigationItemController/fontFamily');
  }

  /** GET /api/investigationItemController/fontSize */
  getFontSize(): Observable<number> {
    return this.http.get<number>('/api/investigationItemController/fontSize');
  }

  /** GET /api/investigationItemController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/investigationItemController/institutionDepatrments');
  }

  /** GET /api/investigationItemController/keyCode */
  getKeyCode(): Observable<number> {
    return this.http.get<number>('/api/investigationItemController/keyCode');
  }

  /** POST /api/investigationItemController/makeAllInvestigationsAndItemsToMachIxDetails */
  makeAllInvestigationsAndItemsToMachIxDetails(): Observable<void> {
    return this.http.post<void>('/api/investigationItemController/makeAllInvestigationsAndItemsToMachIxDetails', null);
  }

  /** GET /api/investigationItemController/movePercent */
  getMovePercent(): Observable<number> {
    return this.http.get<number>('/api/investigationItemController/movePercent');
  }

  /** POST /api/investigationItemController/newTemplate */
  newTemplate(): Observable<void> {
    return this.http.post<void>('/api/investigationItemController/newTemplate', null);
  }

  /** GET /api/investigationItemController/previewBackground */
  getPreviewBackground(): Observable<boolean> {
    return this.http.get<boolean>('/api/investigationItemController/previewBackground');
  }

  /** POST /api/investigationItemController/toUploadJsonToCreateAnInvestigation */
  toUploadJsonToCreateAnInvestigation(): Observable<void> {
    return this.http.post<void>('/api/investigationItemController/toUploadJsonToCreateAnInvestigation', null);
  }
}
