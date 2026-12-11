// Typed client of the REST endpoints that replace the JSF backing bean `favouriteController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class FavouriteControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/favouriteController/completeMedicineWithTypeFilter */
  getCompleteMedicineWithTypeFilter(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/favouriteController/completeMedicineWithTypeFilter', { params: query(params) });
  }

  /** GET /api/favouriteController/fromDaysComponent */
  getFromDaysComponent(): Observable<number> {
    return this.http.get<number>('/api/favouriteController/fromDaysComponent');
  }

  /** GET /api/favouriteController/fromMonths */
  getFromMonths(): Observable<number> {
    return this.http.get<number>('/api/favouriteController/fromMonths');
  }

  /** GET /api/favouriteController/fromYears */
  getFromYears(): Observable<number> {
    return this.http.get<number>('/api/favouriteController/fromYears');
  }

  /** GET /api/favouriteController/includeAmp */
  getIncludeAmp(): Observable<boolean> {
    return this.http.get<boolean>('/api/favouriteController/includeAmp');
  }

  /** GET /api/favouriteController/includeAtm */
  getIncludeAtm(): Observable<boolean> {
    return this.http.get<boolean>('/api/favouriteController/includeAtm');
  }

  /** GET /api/favouriteController/includeVmp */
  getIncludeVmp(): Observable<boolean> {
    return this.http.get<boolean>('/api/favouriteController/includeVmp');
  }

  /** GET /api/favouriteController/includeVtm */
  getIncludeVtm(): Observable<boolean> {
    return this.http.get<boolean>('/api/favouriteController/includeVtm');
  }

  /** POST /api/favouriteController/navigateToFavoriteMedicineByAge */
  navigateToFavoriteMedicineByAge(): Observable<void> {
    return this.http.post<void>('/api/favouriteController/navigateToFavoriteMedicineByAge', null);
  }

  /** POST /api/favouriteController/navigateToFavoriteMedicineByWeight */
  navigateToFavoriteMedicineByWeight(): Observable<void> {
    return this.http.post<void>('/api/favouriteController/navigateToFavoriteMedicineByWeight', null);
  }

  /** GET /api/favouriteController/selectedMedicineTypesText */
  getSelectedMedicineTypesText(): Observable<string> {
    return this.http.get<string>('/api/favouriteController/selectedMedicineTypesText');
  }

  /** POST /api/favouriteController/toAddFavDig */
  toAddFavDig(): Observable<void> {
    return this.http.post<void>('/api/favouriteController/toAddFavDig', null);
  }

  /** GET /api/favouriteController/toDaysComponent */
  getToDaysComponent(): Observable<number> {
    return this.http.get<number>('/api/favouriteController/toDaysComponent');
  }

  /** GET /api/favouriteController/toMonths */
  getToMonths(): Observable<number> {
    return this.http.get<number>('/api/favouriteController/toMonths');
  }

  /** GET /api/favouriteController/toYears */
  getToYears(): Observable<number> {
    return this.http.get<number>('/api/favouriteController/toYears');
  }
}
