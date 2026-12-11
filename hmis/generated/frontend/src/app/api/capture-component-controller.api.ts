// Typed client of the REST endpoints that replace the JSF backing bean `captureComponentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CaptureComponentControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CaptureComponentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/captureComponentController/items */
  getItems(): Observable<CaptureComponentControllerItemsView[]> {
    return this.http.get<CaptureComponentControllerItemsView[]>('/api/captureComponentController/items');
  }

  /** POST /api/captureComponentController/navigateToEditCaptureComponent */
  navigateToEditCaptureComponent(): Observable<void> {
    return this.http.post<void>('/api/captureComponentController/navigateToEditCaptureComponent', null);
  }

  /** POST /api/captureComponentController/navigateToStartDataEntry */
  navigateToStartDataEntry(): Observable<void> {
    return this.http.post<void>('/api/captureComponentController/navigateToStartDataEntry', null);
  }

  /** POST /api/captureComponentController/saveDataForm */
  saveDataForm(): Observable<void> {
    return this.http.post<void>('/api/captureComponentController/saveDataForm', null);
  }
}
