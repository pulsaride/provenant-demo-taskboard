// Typed client of the REST endpoints that replace the JSF backing bean `metadataSuperCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MetadataSuperCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/metadataSuperCategoryController/catName */
  getCatName(): Observable<string> {
    return this.http.get<string>('/api/metadataSuperCategoryController/catName');
  }
}
