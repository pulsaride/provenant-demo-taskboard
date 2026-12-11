// Typed client of the REST endpoints that replace the JSF backing bean `salaryCycleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SalaryCycleControllerDeleteRequest, SalaryCycleControllerFillStaffAndSalaryComponentsRequest, SalaryCycleControllerFillStaffPayRollBlockedDepartmentWiseRequest, SalaryCycleControllerFillStaffPayRollBlockedNewRequest, SalaryCycleControllerFillStaffPayRollBlockedRequest, SalaryCycleControllerFillStaffPayRollBlockedrosterWiseRequest, SalaryCycleControllerFillStaffPayRollDepartmentWiseRequest, SalaryCycleControllerFillStaffPayRollNewRequest, SalaryCycleControllerFillStaffPayRollRequest, SalaryCycleControllerFillStaffPayRollrosterWiseRequest, SalaryCycleControllerFillStaffSalaryByDepartmentRequest, SalaryCycleControllerFillStaffSalaryRequest, SalaryCycleControllerListAllSalaryCyclesRequest, SalaryCycleControllerPrepareAddRequest, SalaryCycleControllerSaveSelectedRequest, SalaryCycleControllerStaffSalarysGroupView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SalaryCycleControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/salaryCycleController/additionalComponentTotal */
  getAdditionalComponentTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/additionalComponentTotal');
  }

  /** GET /api/salaryCycleController/adjstBasic */
  getAdjstBasic(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/adjstBasic');
  }

  /** GET /api/salaryCycleController/adjustAll */
  getAdjustAll(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/adjustAll');
  }

  /** GET /api/salaryCycleController/adjustmentToAllowancesTotal */
  getAdjustmentToAllowancesTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/adjustmentToAllowancesTotal');
  }

  /** GET /api/salaryCycleController/adjustmentToBasicTotal */
  getAdjustmentToBasicTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/adjustmentToBasicTotal');
  }

  /** GET /api/salaryCycleController/basicVal */
  getBasicVal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/basicVal');
  }

  /** GET /api/salaryCycleController/basicValueTotal */
  getBasicValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/basicValueTotal');
  }

  /** GET /api/salaryCycleController/brVal */
  getBrVal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/brVal');
  }

  /** GET /api/salaryCycleController/dayOffAll */
  getDayOffAll(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/dayOffAll');
  }

  /** GET /api/salaryCycleController/dayOffValueTotal */
  getDayOffValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/dayOffValueTotal');
  }

  /** GET /api/salaryCycleController/deductionalComponentTotal */
  getDeductionalComponentTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/deductionalComponentTotal');
  }

  /** POST /api/salaryCycleController/delete */
  delete(body: SalaryCycleControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/delete', body);
  }

  /** GET /api/salaryCycleController/epfComVal */
  getEpfComVal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/epfComVal');
  }

  /** GET /api/salaryCycleController/epfCompanyValueTotal */
  getEpfCompanyValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/epfCompanyValueTotal');
  }

  /** GET /api/salaryCycleController/epfDeduct */
  getEpfDeduct(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/epfDeduct');
  }

  /** GET /api/salaryCycleController/epfStaffVal */
  getEpfStaffVal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/epfStaffVal');
  }

  /** GET /api/salaryCycleController/epfStaffValueTotal */
  getEpfStaffValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/epfStaffValueTotal');
  }

  /** GET /api/salaryCycleController/etfComVal */
  getEtfComVal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/etfComVal');
  }

  /** GET /api/salaryCycleController/etfCompanValueTotal */
  getEtfCompanValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/etfCompanValueTotal');
  }

  /** GET /api/salaryCycleController/etfStaffValueTotal */
  getEtfStaffValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/etfStaffValueTotal');
  }

  /** GET /api/salaryCycleController/extraDutyValueTotal */
  getExtraDutyValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/extraDutyValueTotal');
  }

  /** POST /api/salaryCycleController/fillStaffAndSalaryComponents */
  fillStaffAndSalaryComponents(body: SalaryCycleControllerFillStaffAndSalaryComponentsRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffAndSalaryComponents', body);
  }

  /** POST /api/salaryCycleController/fillStaffPayRoll */
  fillStaffPayRoll(body: SalaryCycleControllerFillStaffPayRollRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRoll', body);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollBlocked */
  fillStaffPayRollBlocked(body: SalaryCycleControllerFillStaffPayRollBlockedRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollBlocked', body);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollBlockedDepartmentWise */
  fillStaffPayRollBlockedDepartmentWise(body: SalaryCycleControllerFillStaffPayRollBlockedDepartmentWiseRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollBlockedDepartmentWise', body);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollBlockedNew */
  fillStaffPayRollBlockedNew(body: SalaryCycleControllerFillStaffPayRollBlockedNewRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollBlockedNew', body);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollBlockedSelectedStaff */
  fillStaffPayRollBlockedSelectedStaff(): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollBlockedSelectedStaff', null);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollBlockedrosterWise */
  fillStaffPayRollBlockedrosterWise(body: SalaryCycleControllerFillStaffPayRollBlockedrosterWiseRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollBlockedrosterWise', body);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollDepartmentWise */
  fillStaffPayRollDepartmentWise(body: SalaryCycleControllerFillStaffPayRollDepartmentWiseRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollDepartmentWise', body);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollNew */
  fillStaffPayRollNew(body: SalaryCycleControllerFillStaffPayRollNewRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollNew', body);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollSelectedStaff */
  fillStaffPayRollSelectedStaff(): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollSelectedStaff', null);
  }

  /** POST /api/salaryCycleController/fillStaffPayRollrosterWise */
  fillStaffPayRollrosterWise(body: SalaryCycleControllerFillStaffPayRollrosterWiseRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffPayRollrosterWise', body);
  }

  /** POST /api/salaryCycleController/fillStaffSalary */
  fillStaffSalary(body: SalaryCycleControllerFillStaffSalaryRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffSalary', body);
  }

  /** POST /api/salaryCycleController/fillStaffSalaryByDepartment */
  fillStaffSalaryByDepartment(body: SalaryCycleControllerFillStaffSalaryByDepartmentRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/fillStaffSalaryByDepartment', body);
  }

  /** GET /api/salaryCycleController/holyDayAllowancesTotal */
  getHolyDayAllowancesTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/holyDayAllowancesTotal');
  }

  /** POST /api/salaryCycleController/listAllSalaryCycles */
  listAllSalaryCycles(body: SalaryCycleControllerListAllSalaryCyclesRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/listAllSalaryCycles', body);
  }

  /** GET /api/salaryCycleController/mercAll */
  getMercAll(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/mercAll');
  }

  /** GET /api/salaryCycleController/noPayBasic */
  getNoPayBasic(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/noPayBasic');
  }

  /** GET /api/salaryCycleController/noPayValAll */
  getNoPayValAll(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/noPayValAll');
  }

  /** GET /api/salaryCycleController/noPayValueTotal */
  getNoPayValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/noPayValueTotal');
  }

  /** GET /api/salaryCycleController/overTimeValueTotal */
  getOverTimeValueTotal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/overTimeValueTotal');
  }

  /** GET /api/salaryCycleController/poyaAll */
  getPoyaAll(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/poyaAll');
  }

  /** POST /api/salaryCycleController/prepareAdd */
  prepareAdd(body: SalaryCycleControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/prepareAdd', body);
  }

  /** GET /api/salaryCycleController/salaryCycles */
  getSalaryCycles(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/salaryCycleController/salaryCycles');
  }

  /** POST /api/salaryCycleController/saveSelected */
  saveSelected(body: SalaryCycleControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/salaryCycleController/saveSelected', body);
  }

  /** GET /api/salaryCycleController/staffSalarysGroup */
  getStaffSalarysGroup(): Observable<SalaryCycleControllerStaffSalarysGroupView[]> {
    return this.http.get<SalaryCycleControllerStaffSalarysGroupView[]>('/api/salaryCycleController/staffSalarysGroup');
  }

  /** GET /api/salaryCycleController/tranGrossSal */
  getTranGrossSal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/tranGrossSal');
  }

  /** GET /api/salaryCycleController/transNetSal */
  getTransNetSal(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/transNetSal');
  }

  /** GET /api/salaryCycleController/transTotAll */
  getTransTotAll(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/transTotAll');
  }

  /** GET /api/salaryCycleController/transTotDeduct */
  getTransTotDeduct(): Observable<number> {
    return this.http.get<number>('/api/salaryCycleController/transTotDeduct');
  }
}
