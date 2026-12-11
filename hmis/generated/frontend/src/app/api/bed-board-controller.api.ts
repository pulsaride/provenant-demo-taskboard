// Typed client of the REST endpoints that replace the JSF backing bean `bedBoardController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BedBoardControllerCurrentDepartmentView, BedBoardControllerCurrentSiteView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BedBoardControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bedBoardController/currentDepartment */
  getCurrentDepartment(): Observable<BedBoardControllerCurrentDepartmentView> {
    return this.http.get<BedBoardControllerCurrentDepartmentView>('/api/bedBoardController/currentDepartment');
  }

  /** GET /api/bedBoardController/currentSite */
  getCurrentSite(): Observable<BedBoardControllerCurrentSiteView> {
    return this.http.get<BedBoardControllerCurrentSiteView>('/api/bedBoardController/currentSite');
  }

  /** GET /api/bedBoardController/currentSvgParentViewSanitized */
  getCurrentSvgParentViewSanitized(): Observable<string> {
    return this.http.get<string>('/api/bedBoardController/currentSvgParentViewSanitized');
  }

  /** POST /api/bedBoardController/goUp */
  goUp(): Observable<void> {
    return this.http.post<void>('/api/bedBoardController/goUp', null);
  }

  /** POST /api/bedBoardController/refresh */
  refresh(): Observable<void> {
    return this.http.post<void>('/api/bedBoardController/refresh', null);
  }
}
