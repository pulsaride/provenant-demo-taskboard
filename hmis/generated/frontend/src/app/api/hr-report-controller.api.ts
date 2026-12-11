// Typed client of the REST endpoints that replace the JSF backing bean `hrReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DayType, HrReportControllerApproveRequest, HrReportControllerBackRequest, HrReportControllerCreateFingerPrintApprovedRequest, HrReportControllerCreateFingerPrintHistoryRequest, HrReportControllerCreateFingerPrintNotApprovedRequest, HrReportControllerCreateFingerPrintRecordAllRequest, HrReportControllerCreateFingerPrintRecordLoggedRequest, HrReportControllerCreateFingerPrintRecordNoShiftSettedRequest, HrReportControllerCreateMonthEndReportRequest, HrReportControllerCreateMonthEndStaffShiftReportRequest, HrReportControllerCreateMonthEndWorkTimeReportBySalaryGenerationMethodRequest, HrReportControllerCreateMonthEndWorkTimeReportForMonthRequest, HrReportControllerCreateMonthEndWorkTimeReportNoPayRequest, HrReportControllerCreateMonthEndWorkTimeReportRequest, HrReportControllerCreateStaffLeaveDetailRequest, HrReportControllerCreateStaffShiftEarlyInRequest, HrReportControllerCreateStaffShiftEarlyOutRequest, HrReportControllerCreateStaffShiftExtraRequest, HrReportControllerCreateStaffShiftHistoryRequest, HrReportControllerCreateStaffShiftLateInRequest, HrReportControllerCreateStaffShiftLateOutRequest, HrReportControllerCreateStaffShiftLieAllowedRequest, HrReportControllerCreateStaffShiftLieAllowedWorkedRequest, HrReportControllerCreateStaffShiftOnlyOtRequest, HrReportControllerCreateStaffShiftRequest, HrReportControllerCreateStaffShiftWorkedRequest, HrReportControllerCreateStaffWorkingTimeBelow28Request, HrReportControllerCreateStaffWorkingTimeRequest, HrReportControllerCreateStaffWrokedDetailRequest, HrReportControllerResetRequest, HrReportControllerSalaryGeneratedStaffsView, HrReportControllerSalaryNotGeneratedStaffsView, HrReportControllerSelectDepartmentsView, HrReportControllerShiftListsView, HrReportControllerStaffLeaveSystemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class HrReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/hrReportController/annualEntitle */
  getAnnualEntitle(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/annualEntitle');
  }

  /** GET /api/hrReportController/annualUtilized */
  getAnnualUtilized(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/annualUtilized');
  }

  /** POST /api/hrReportController/approve */
  approve(body: HrReportControllerApproveRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/approve', body);
  }

  /** POST /api/hrReportController/back */
  back(body: HrReportControllerBackRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/back', body);
  }

  /** GET /api/hrReportController/blocked */
  getBlocked(): Observable<boolean> {
    return this.http.get<boolean>('/api/hrReportController/blocked');
  }

  /** GET /api/hrReportController/casualEntitle */
  getCasualEntitle(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/casualEntitle');
  }

  /** GET /api/hrReportController/casualUtilized */
  getCasualUtilized(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/casualUtilized');
  }

  /** GET /api/hrReportController/chequeNo */
  getChequeNo(): Observable<string> {
    return this.http.get<string>('/api/hrReportController/chequeNo');
  }

  /** POST /api/hrReportController/createFingerPrintApproved */
  createFingerPrintApproved(body: HrReportControllerCreateFingerPrintApprovedRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createFingerPrintApproved', body);
  }

  /** POST /api/hrReportController/createFingerPrintHistory */
  createFingerPrintHistory(body: HrReportControllerCreateFingerPrintHistoryRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createFingerPrintHistory', body);
  }

  /** POST /api/hrReportController/createFingerPrintNotApproved */
  createFingerPrintNotApproved(body: HrReportControllerCreateFingerPrintNotApprovedRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createFingerPrintNotApproved', body);
  }

  /** POST /api/hrReportController/createFingerPrintRecordAll */
  createFingerPrintRecordAll(body: HrReportControllerCreateFingerPrintRecordAllRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createFingerPrintRecordAll', body);
  }

  /** POST /api/hrReportController/createFingerPrintRecordLogged */
  createFingerPrintRecordLogged(body: HrReportControllerCreateFingerPrintRecordLoggedRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createFingerPrintRecordLogged', body);
  }

  /** POST /api/hrReportController/createFingerPrintRecordNoShiftSetted */
  createFingerPrintRecordNoShiftSetted(body: HrReportControllerCreateFingerPrintRecordNoShiftSettedRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createFingerPrintRecordNoShiftSetted', body);
  }

  /** POST /api/hrReportController/createMonthEndReport */
  createMonthEndReport(body: HrReportControllerCreateMonthEndReportRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createMonthEndReport', body);
  }

  /** POST /api/hrReportController/createMonthEndStaffShiftReport */
  createMonthEndStaffShiftReport(body: HrReportControllerCreateMonthEndStaffShiftReportRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createMonthEndStaffShiftReport', body);
  }

  /** POST /api/hrReportController/createMonthEndWorkTimeReport */
  createMonthEndWorkTimeReport(body: HrReportControllerCreateMonthEndWorkTimeReportRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createMonthEndWorkTimeReport', body);
  }

  /** POST /api/hrReportController/createMonthEndWorkTimeReportBySalaryGenerationMethod */
  createMonthEndWorkTimeReportBySalaryGenerationMethod(body: HrReportControllerCreateMonthEndWorkTimeReportBySalaryGenerationMethodRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createMonthEndWorkTimeReportBySalaryGenerationMethod', body);
  }

  /** POST /api/hrReportController/createMonthEndWorkTimeReportForMonth */
  createMonthEndWorkTimeReportForMonth(body: HrReportControllerCreateMonthEndWorkTimeReportForMonthRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createMonthEndWorkTimeReportForMonth', body);
  }

  /** POST /api/hrReportController/createMonthEndWorkTimeReportNoPay */
  createMonthEndWorkTimeReportNoPay(body: HrReportControllerCreateMonthEndWorkTimeReportNoPayRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createMonthEndWorkTimeReportNoPay', body);
  }

  /** POST /api/hrReportController/createShiftTable */
  createShiftTable(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createShiftTable', null);
  }

  /** POST /api/hrReportController/createStaffLeaveDetail */
  createStaffLeaveDetail(body: HrReportControllerCreateStaffLeaveDetailRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffLeaveDetail', body);
  }

  /** POST /api/hrReportController/createStaffList */
  createStaffList(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffList', null);
  }

  /** POST /api/hrReportController/createStaffListAll */
  createStaffListAll(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffListAll', null);
  }

  /** POST /api/hrReportController/createStaffShift */
  createStaffShift(body: HrReportControllerCreateStaffShiftRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShift', body);
  }

  /** POST /api/hrReportController/createStaffShiftEarlyIn */
  createStaffShiftEarlyIn(body: HrReportControllerCreateStaffShiftEarlyInRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftEarlyIn', body);
  }

  /** POST /api/hrReportController/createStaffShiftEarlyOut */
  createStaffShiftEarlyOut(body: HrReportControllerCreateStaffShiftEarlyOutRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftEarlyOut', body);
  }

  /** POST /api/hrReportController/createStaffShiftExtra */
  createStaffShiftExtra(body: HrReportControllerCreateStaffShiftExtraRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftExtra', body);
  }

  /** POST /api/hrReportController/createStaffShiftHistory */
  createStaffShiftHistory(body: HrReportControllerCreateStaffShiftHistoryRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftHistory', body);
  }

  /** POST /api/hrReportController/createStaffShiftLateIn */
  createStaffShiftLateIn(body: HrReportControllerCreateStaffShiftLateInRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftLateIn', body);
  }

  /** POST /api/hrReportController/createStaffShiftLateOut */
  createStaffShiftLateOut(body: HrReportControllerCreateStaffShiftLateOutRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftLateOut', body);
  }

  /** POST /api/hrReportController/createStaffShiftLieAllowed */
  createStaffShiftLieAllowed(body: HrReportControllerCreateStaffShiftLieAllowedRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftLieAllowed', body);
  }

  /** POST /api/hrReportController/createStaffShiftLieAllowedWorked */
  createStaffShiftLieAllowedWorked(body: HrReportControllerCreateStaffShiftLieAllowedWorkedRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftLieAllowedWorked', body);
  }

  /** POST /api/hrReportController/createStaffShiftOnlyOt */
  createStaffShiftOnlyOt(body: HrReportControllerCreateStaffShiftOnlyOtRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftOnlyOt', body);
  }

  /** POST /api/hrReportController/createStaffShiftWorked */
  createStaffShiftWorked(body: HrReportControllerCreateStaffShiftWorkedRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffShiftWorked', body);
  }

  /** POST /api/hrReportController/createStaffWorkingTime */
  createStaffWorkingTime(body: HrReportControllerCreateStaffWorkingTimeRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffWorkingTime', body);
  }

  /** POST /api/hrReportController/createStaffWorkingTimeBelow28 */
  createStaffWorkingTimeBelow28(body: HrReportControllerCreateStaffWorkingTimeBelow28Request): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffWorkingTimeBelow28', body);
  }

  /** POST /api/hrReportController/createStaffWrokedDetail */
  createStaffWrokedDetail(body: HrReportControllerCreateStaffWrokedDetailRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/createStaffWrokedDetail', body);
  }

  /** GET /api/hrReportController/dayTypesSelected */
  getDayTypesSelected(): Observable<DayType[]> {
    return this.http.get<DayType[]>('/api/hrReportController/dayTypesSelected');
  }

  /** GET /api/hrReportController/dutyLeaveEntitle */
  getDutyLeaveEntitle(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/dutyLeaveEntitle');
  }

  /** GET /api/hrReportController/dutyLeaveUtilized */
  getDutyLeaveUtilized(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/dutyLeaveUtilized');
  }

  /** GET /api/hrReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/hrReportController/fromDate');
  }

  /** GET /api/hrReportController/hold */
  getHold(): Observable<boolean> {
    return this.http.get<boolean>('/api/hrReportController/hold');
  }

  /** GET /api/hrReportController/lateNoPayCountTotal */
  getLateNoPayCountTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/lateNoPayCountTotal');
  }

  /** GET /api/hrReportController/lieuEntitle */
  getLieuEntitle(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/lieuEntitle');
  }

  /** GET /api/hrReportController/lieuUtilized */
  getLieuUtilized(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/lieuUtilized');
  }

  /** POST /api/hrReportController/listnerCheckStaffRetierd */
  listnerCheckStaffRetierd(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/listnerCheckStaffRetierd', null);
  }

  /** POST /api/hrReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/makeNull', null);
  }

  /** GET /api/hrReportController/maternity1Entitle */
  getMaternity1Entitle(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/maternity1Entitle');
  }

  /** GET /api/hrReportController/maternity1Utilized */
  getMaternity1Utilized(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/maternity1Utilized');
  }

  /** GET /api/hrReportController/maternity2Entitle */
  getMaternity2Entitle(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/maternity2Entitle');
  }

  /** GET /api/hrReportController/maternity2Utilized */
  getMaternity2Utilized(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/maternity2Utilized');
  }

  /** GET /api/hrReportController/medicalEntitle */
  getMedicalEntitle(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/medicalEntitle');
  }

  /** GET /api/hrReportController/medicalUtilized */
  getMedicalUtilized(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/medicalUtilized');
  }

  /** GET /api/hrReportController/merchantileAllowanceValueTotal */
  getMerchantileAllowanceValueTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/merchantileAllowanceValueTotal');
  }

  /** GET /api/hrReportController/merchantileCountTotal */
  getMerchantileCountTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/merchantileCountTotal');
  }

  /** GET /api/hrReportController/noPayCountTotal */
  getNoPayCountTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/noPayCountTotal');
  }

  /** GET /api/hrReportController/noPayValueAllowanceTotal */
  getNoPayValueAllowanceTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/noPayValueAllowanceTotal');
  }

  /** GET /api/hrReportController/noPayValueBasicTotal */
  getNoPayValueBasicTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/noPayValueBasicTotal');
  }

  /** GET /api/hrReportController/nopayEntitle */
  getNopayEntitle(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/nopayEntitle');
  }

  /** GET /api/hrReportController/nopayUtilized */
  getNopayUtilized(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/nopayUtilized');
  }

  /** GET /api/hrReportController/poyaAllowanceValueTotal */
  getPoyaAllowanceValueTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/poyaAllowanceValueTotal');
  }

  /** GET /api/hrReportController/poyaCountTotal */
  getPoyaCountTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/poyaCountTotal');
  }

  /** POST /api/hrReportController/reset */
  reset(body: HrReportControllerResetRequest): Observable<void> {
    return this.http.post<void>('/api/hrReportController/reset', body);
  }

  /** POST /api/hrReportController/resetSystemLeave */
  resetSystemLeave(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/resetSystemLeave', null);
  }

  /** GET /api/hrReportController/salaryGeneratedStaffs */
  getSalaryGeneratedStaffs(): Observable<HrReportControllerSalaryGeneratedStaffsView[]> {
    return this.http.get<HrReportControllerSalaryGeneratedStaffsView[]>('/api/hrReportController/salaryGeneratedStaffs');
  }

  /** GET /api/hrReportController/salaryNotGeneratedStaffs */
  getSalaryNotGeneratedStaffs(): Observable<HrReportControllerSalaryNotGeneratedStaffsView[]> {
    return this.http.get<HrReportControllerSalaryNotGeneratedStaffsView[]>('/api/hrReportController/salaryNotGeneratedStaffs');
  }

  /** GET /api/hrReportController/selectDepartments */
  getSelectDepartments(): Observable<HrReportControllerSelectDepartmentsView[]> {
    return this.http.get<HrReportControllerSelectDepartmentsView[]>('/api/hrReportController/selectDepartments');
  }

  /** GET /api/hrReportController/shiftLists */
  getShiftLists(): Observable<HrReportControllerShiftListsView[]> {
    return this.http.get<HrReportControllerShiftListsView[]>('/api/hrReportController/shiftLists');
  }

  /** GET /api/hrReportController/staffLeaveSystem */
  getStaffLeaveSystem(): Observable<HrReportControllerStaffLeaveSystemView[]> {
    return this.http.get<HrReportControllerStaffLeaveSystemView[]>('/api/hrReportController/staffLeaveSystem');
  }

  /** GET /api/hrReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/hrReportController/toDate');
  }

  /** GET /api/hrReportController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/total');
  }

  /** GET /api/hrReportController/totalAttendance */
  getTotalAttendance(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalAttendance');
  }

  /** GET /api/hrReportController/totalBasicValue */
  getTotalBasicValue(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalBasicValue');
  }

  /** GET /api/hrReportController/totalExtraDutyNormalMinute */
  getTotalExtraDutyNormalMinute(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalExtraDutyNormalMinute');
  }

  /** GET /api/hrReportController/totalOffDayOtMin */
  getTotalOffDayOtMin(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalOffDayOtMin');
  }

  /** GET /api/hrReportController/totalOffdyOtValue */
  getTotalOffdyOtValue(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalOffdyOtValue');
  }

  /** GET /api/hrReportController/totalOtValue */
  getTotalOtValue(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalOtValue');
  }

  /** GET /api/hrReportController/totalOverTime */
  getTotalOverTime(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalOverTime');
  }

  /** GET /api/hrReportController/totalOvertimeMinit */
  getTotalOvertimeMinit(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalOvertimeMinit');
  }

  /** GET /api/hrReportController/totalPhOtMin */
  getTotalPhOtMin(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalPhOtMin');
  }

  /** GET /api/hrReportController/totalPhOtValue */
  getTotalPhOtValue(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalPhOtValue');
  }

  /** GET /api/hrReportController/totalRatePerMinut */
  getTotalRatePerMinut(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalRatePerMinut');
  }

  /** GET /api/hrReportController/totalRatePerMinutPhOt */
  getTotalRatePerMinutPhOt(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalRatePerMinutPhOt');
  }

  /** GET /api/hrReportController/totalTransEpfEtfDiductableSalary */
  getTotalTransEpfEtfDiductableSalary(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalTransEpfEtfDiductableSalary');
  }

  /** GET /api/hrReportController/totalTransNetSalary */
  getTotalTransNetSalary(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalTransNetSalary');
  }

  /** GET /api/hrReportController/totalValue */
  getTotalValue(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totalValue');
  }

  /** GET /api/hrReportController/totaldayOffAllowance */
  getTotaldayOffAllowance(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totaldayOffAllowance');
  }

  /** GET /api/hrReportController/totaldayOffCount */
  getTotaldayOffCount(): Observable<number> {
    return this.http.get<number>('/api/hrReportController/totaldayOffCount');
  }

  /** POST /api/hrReportController/updateAutomaticData */
  updateAutomaticData(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/updateAutomaticData', null);
  }

  /** POST /api/hrReportController/updateHoliday */
  updateHoliday(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/updateHoliday', null);
  }

  /** POST /api/hrReportController/updateLateLeaveData */
  updateLateLeaveData(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/updateLateLeaveData', null);
  }

  /** POST /api/hrReportController/updateOverTimeValuePerSecond */
  updateOverTimeValuePerSecond(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/updateOverTimeValuePerSecond', null);
  }

  /** POST /api/hrReportController/updateStaffPaysheetComponent */
  updateStaffPaysheetComponent(): Observable<void> {
    return this.http.post<void>('/api/hrReportController/updateStaffPaysheetComponent', null);
  }
}
