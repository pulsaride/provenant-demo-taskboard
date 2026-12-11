// Typed client of the REST endpoints that replace the JSF backing bean `testFlagController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sex } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TestFlagControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/testFlagController/fromAge */
  getFromAge(): Observable<number> {
    return this.http.get<number>('/api/testFlagController/fromAge');
  }

  /** GET /api/testFlagController/fromAgeUnit */
  getFromAgeUnit(): Observable<string> {
    return this.http.get<string>('/api/testFlagController/fromAgeUnit');
  }

  /** GET /api/testFlagController/fromValue */
  getFromValue(): Observable<number> {
    return this.http.get<number>('/api/testFlagController/fromValue');
  }

  /** GET /api/testFlagController/sex */
  getSex(): Observable<Sex> {
    return this.http.get<Sex>('/api/testFlagController/sex');
  }

  /** GET /api/testFlagController/toAge */
  getToAge(): Observable<number> {
    return this.http.get<number>('/api/testFlagController/toAge');
  }

  /** GET /api/testFlagController/toAgeUnit */
  getToAgeUnit(): Observable<string> {
    return this.http.get<string>('/api/testFlagController/toAgeUnit');
  }

  /** GET /api/testFlagController/toValue */
  getToValue(): Observable<number> {
    return this.http.get<number>('/api/testFlagController/toValue');
  }
}
