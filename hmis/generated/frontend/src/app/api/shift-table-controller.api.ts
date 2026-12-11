// Typed client of the REST endpoints that replace the JSF backing bean `shiftTableController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ShiftTableControllerAddingToCellView, ShiftTableControllerAddingToShiftView, ShiftTableControllerFetchShiftTableRequest, ShiftTableControllerGenerateAutoRosterRequest, ShiftTableControllerMakeNullRequest, ShiftTableControllerMakeTableNullRequest, ShiftTableControllerSaveRequest, ShiftTableControllerSelectRosterLstenerRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ShiftTableControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/shiftTableController/addingToCell */
  getAddingToCell(): Observable<ShiftTableControllerAddingToCellView> {
    return this.http.get<ShiftTableControllerAddingToCellView>('/api/shiftTableController/addingToCell');
  }

  /** GET /api/shiftTableController/addingToShift */
  getAddingToShift(): Observable<ShiftTableControllerAddingToShiftView> {
    return this.http.get<ShiftTableControllerAddingToShiftView>('/api/shiftTableController/addingToShift');
  }

  /** POST /api/shiftTableController/fetchShiftTable */
  fetchShiftTable(body: ShiftTableControllerFetchShiftTableRequest): Observable<void> {
    return this.http.post<void>('/api/shiftTableController/fetchShiftTable', body);
  }

  /** GET /api/shiftTableController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/shiftTableController/fromDate');
  }

  /** POST /api/shiftTableController/generateAutoRoster */
  generateAutoRoster(body: ShiftTableControllerGenerateAutoRosterRequest): Observable<void> {
    return this.http.post<void>('/api/shiftTableController/generateAutoRoster', body);
  }

  /** POST /api/shiftTableController/makeNull */
  makeNull(body: ShiftTableControllerMakeNullRequest): Observable<void> {
    return this.http.post<void>('/api/shiftTableController/makeNull', body);
  }

  /** POST /api/shiftTableController/makeTableNull */
  makeTableNull(body: ShiftTableControllerMakeTableNullRequest): Observable<void> {
    return this.http.post<void>('/api/shiftTableController/makeTableNull', body);
  }

  /** POST /api/shiftTableController/onFilterStaffChange */
  onFilterStaffChange(body: number): Observable<void> {
    return this.http.post<void>('/api/shiftTableController/onFilterStaffChange', body);
  }

  /** POST /api/shiftTableController/save */
  save(body: ShiftTableControllerSaveRequest): Observable<void> {
    return this.http.post<void>('/api/shiftTableController/save', body);
  }

  /** POST /api/shiftTableController/selectRosterLstener */
  selectRosterLstener(body: ShiftTableControllerSelectRosterLstenerRequest): Observable<void> {
    return this.http.post<void>('/api/shiftTableController/selectRosterLstener', body);
  }

  /** GET /api/shiftTableController/selectedFilterStaffId */
  getSelectedFilterStaffId(): Observable<number> {
    return this.http.get<number>('/api/shiftTableController/selectedFilterStaffId');
  }

  /** GET /api/shiftTableController/selectedShiftId */
  getSelectedShiftId(): Observable<number> {
    return this.http.get<number>('/api/shiftTableController/selectedShiftId');
  }

  /** GET /api/shiftTableController/staffToAddId */
  getStaffToAddId(): Observable<number> {
    return this.http.get<number>('/api/shiftTableController/staffToAddId');
  }

  /** GET /api/shiftTableController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/shiftTableController/toDate');
  }
}
