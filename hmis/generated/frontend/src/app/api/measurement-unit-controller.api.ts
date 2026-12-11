// Typed client of the REST endpoints that replace the JSF backing bean `measurementUnitController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MeasurementUnitControllerDeleteRequest, MeasurementUnitControllerPrepareAddRequest, MeasurementUnitControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MeasurementUnitControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/measurementUnitController/delete */
  delete(body: MeasurementUnitControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/measurementUnitController/delete', body);
  }

  /** POST /api/measurementUnitController/fillAllUnits */
  fillAllUnits(): Observable<void> {
    return this.http.post<void>('/api/measurementUnitController/fillAllUnits', null);
  }

  /** POST /api/measurementUnitController/navigateToAddMeasurementUnit */
  navigateToAddMeasurementUnit(): Observable<void> {
    return this.http.post<void>('/api/measurementUnitController/navigateToAddMeasurementUnit', null);
  }

  /** POST /api/measurementUnitController/navigateToEditMeasurementUnit */
  navigateToEditMeasurementUnit(): Observable<void> {
    return this.http.post<void>('/api/measurementUnitController/navigateToEditMeasurementUnit', null);
  }

  /** POST /api/measurementUnitController/navigateToListAllMeasurementUnit */
  navigateToListAllMeasurementUnit(): Observable<void> {
    return this.http.post<void>('/api/measurementUnitController/navigateToListAllMeasurementUnit', null);
  }

  /** POST /api/measurementUnitController/navigateToManageMeasurementUnit */
  navigateToManageMeasurementUnit(): Observable<void> {
    return this.http.post<void>('/api/measurementUnitController/navigateToManageMeasurementUnit', null);
  }

  /** POST /api/measurementUnitController/prepareAdd */
  prepareAdd(body: MeasurementUnitControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/measurementUnitController/prepareAdd', body);
  }

  /** POST /api/measurementUnitController/saveSelected */
  saveSelected(body: MeasurementUnitControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/measurementUnitController/saveSelected', body);
  }
}
