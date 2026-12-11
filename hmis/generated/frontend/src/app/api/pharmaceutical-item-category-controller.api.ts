// Typed client of the REST endpoints that replace the JSF backing bean `pharmaceuticalItemCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmaceuticalItemCategoryControllerDeleteRequest, PharmaceuticalItemCategoryControllerDownloadAsExcelRequest, PharmaceuticalItemCategoryControllerPrepareAddRequest, PharmaceuticalItemCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmaceuticalItemCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/pharmaceuticalItemCategoryController/delete */
  delete(body: PharmaceuticalItemCategoryControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/pharmaceuticalItemCategoryController/delete', body);
  }

  /** POST /api/pharmaceuticalItemCategoryController/downloadAsExcel */
  downloadAsExcel(body: PharmaceuticalItemCategoryControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmaceuticalItemCategoryController/downloadAsExcel', body);
  }

  /** GET /api/pharmaceuticalItemCategoryController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/pharmaceuticalItemCategoryController/items');
  }

  /** POST /api/pharmaceuticalItemCategoryController/prepareAdd */
  prepareAdd(body: PharmaceuticalItemCategoryControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/pharmaceuticalItemCategoryController/prepareAdd', body);
  }

  /** POST /api/pharmaceuticalItemCategoryController/saveSelected */
  saveSelected(body: PharmaceuticalItemCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/pharmaceuticalItemCategoryController/saveSelected', body);
  }
}
