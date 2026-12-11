// Typed client of the REST endpoints that replace the JSF backing bean `inwardReportControllerBht`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardReportControllerBhtCreditPaymentView, InwardReportControllerBhtFinalBillView, InwardReportControllerBhtInwardChargesView, InwardReportControllerBhtLabBillItemsToPatientEncounterView, InwardReportControllerBhtNavigateToInwardPaymentBillListForDepartmentRequest, InwardReportControllerBhtPaidbyPatientBillListView, InwardReportControllerBhtPaymentBillDtosForDepartmentView, InwardReportControllerBhtPaymentBillDtosToPatientEncounterView, InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView, InwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView, InwardReportControllerBhtProfessionalsView, InwardReportControllerBhtServiceBillDtosToPatientEncounterView, InwardReportControllerBhtServiceIssueDtosToPatientEncounterView, InwardReportControllerBhtTimedServicesView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardReportControllerBhtApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardReportControllerBht/bhtNoFilter */
  getBhtNoFilter(): Observable<string> {
    return this.http.get<string>('/api/inwardReportControllerBht/bhtNoFilter');
  }

  /** GET /api/inwardReportControllerBht/creditPayment */
  getCreditPayment(): Observable<InwardReportControllerBhtCreditPaymentView[]> {
    return this.http.get<InwardReportControllerBhtCreditPaymentView[]>('/api/inwardReportControllerBht/creditPayment');
  }

  /** GET /api/inwardReportControllerBht/creditPaymentTotalValue */
  getCreditPaymentTotalValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/creditPaymentTotalValue');
  }

  /** GET /api/inwardReportControllerBht/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/discount');
  }

  /** GET /api/inwardReportControllerBht/finalBill */
  getFinalBill(): Observable<InwardReportControllerBhtFinalBillView> {
    return this.http.get<InwardReportControllerBhtFinalBillView>('/api/inwardReportControllerBht/finalBill');
  }

  /** GET /api/inwardReportControllerBht/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportControllerBht/fromDate');
  }

  /** GET /api/inwardReportControllerBht/inwardCharges */
  getInwardCharges(): Observable<InwardReportControllerBhtInwardChargesView[]> {
    return this.http.get<InwardReportControllerBhtInwardChargesView[]>('/api/inwardReportControllerBht/inwardCharges');
  }

  /** GET /api/inwardReportControllerBht/inwardDiscount */
  getInwardDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/inwardDiscount');
  }

  /** GET /api/inwardReportControllerBht/inwardGross */
  getInwardGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/inwardGross');
  }

  /** GET /api/inwardReportControllerBht/inwardMargin */
  getInwardMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/inwardMargin');
  }

  /** GET /api/inwardReportControllerBht/inwardNetValue */
  getInwardNetValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/inwardNetValue');
  }

  /** GET /api/inwardReportControllerBht/labBillItemsToPatientEncounter */
  getLabBillItemsToPatientEncounter(): Observable<InwardReportControllerBhtLabBillItemsToPatientEncounterView[]> {
    return this.http.get<InwardReportControllerBhtLabBillItemsToPatientEncounterView[]>('/api/inwardReportControllerBht/labBillItemsToPatientEncounter');
  }

  /** GET /api/inwardReportControllerBht/labBillItemsToPatientEncounterNetTotal */
  getLabBillItemsToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/labBillItemsToPatientEncounterNetTotal');
  }

  /** POST /api/inwardReportControllerBht/navigateToAdmissionProfile */
  navigateToAdmissionProfile(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToAdmissionProfile', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientLabItemList */
  navigateToInpatientLabItemList(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientLabItemList', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientPaymentBillListDto */
  navigateToInpatientPaymentBillListDto(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientPaymentBillListDto', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientPharmacyAndServiceItemListDto */
  navigateToInpatientPharmacyAndServiceItemListDto(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientPharmacyAndServiceItemListDto', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientPharmacyItemList */
  navigateToInpatientPharmacyItemList(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientPharmacyItemList', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientPharmacyItemListDto */
  navigateToInpatientPharmacyItemListDto(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientPharmacyItemListDto', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientPharmacyItemListForPharmacy */
  navigateToInpatientPharmacyItemListForPharmacy(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientPharmacyItemListForPharmacy', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientPharmacyNetSummaryDto */
  navigateToInpatientPharmacyNetSummaryDto(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientPharmacyNetSummaryDto', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy */
  navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientServiceBillListDto */
  navigateToInpatientServiceBillListDto(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientServiceBillListDto', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInpatientServiceItemListDto */
  navigateToInpatientServiceItemListDto(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInpatientServiceItemListDto', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToInwardPaymentBillListForDepartment */
  navigateToInwardPaymentBillListForDepartment(body: InwardReportControllerBhtNavigateToInwardPaymentBillListForDepartmentRequest): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInwardPaymentBillListForDepartment', body);
  }

  /** POST /api/inwardReportControllerBht/navigateToInwardProfessionalPaymentReport */
  navigateToInwardProfessionalPaymentReport(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToInwardProfessionalPaymentReport', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToPostDischargeReports */
  navigateToPostDischargeReports(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToPostDischargeReports', null);
  }

  /** POST /api/inwardReportControllerBht/navigateToReprintServiceBill */
  navigateToReprintServiceBill(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/navigateToReprintServiceBill', null, { params: query(params) });
  }

  /** GET /api/inwardReportControllerBht/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/netTotal');
  }

  /** GET /api/inwardReportControllerBht/onlyAdmissionsWithoutProfessionalFees */
  getOnlyAdmissionsWithoutProfessionalFees(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportControllerBht/onlyAdmissionsWithoutProfessionalFees');
  }

  /** GET /api/inwardReportControllerBht/opdNetTotal */
  getOpdNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/opdNetTotal');
  }

  /** GET /api/inwardReportControllerBht/opdServiceDiscount */
  getOpdServiceDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/opdServiceDiscount');
  }

  /** GET /api/inwardReportControllerBht/opdServiceMargin */
  getOpdServiceMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/opdServiceMargin');
  }

  /** GET /api/inwardReportControllerBht/opdSrviceGross */
  getOpdSrviceGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/opdSrviceGross');
  }

  /** GET /api/inwardReportControllerBht/paidbyPatientBillList */
  getPaidbyPatientBillList(): Observable<InwardReportControllerBhtPaidbyPatientBillListView[]> {
    return this.http.get<InwardReportControllerBhtPaidbyPatientBillListView[]>('/api/inwardReportControllerBht/paidbyPatientBillList');
  }

  /** GET /api/inwardReportControllerBht/paidbyPatientTotalValue */
  getPaidbyPatientTotalValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/paidbyPatientTotalValue');
  }

  /** GET /api/inwardReportControllerBht/patientNameFilter */
  getPatientNameFilter(): Observable<string> {
    return this.http.get<string>('/api/inwardReportControllerBht/patientNameFilter');
  }

  /** GET /api/inwardReportControllerBht/paymentBillDtosForDepartment */
  getPaymentBillDtosForDepartment(): Observable<InwardReportControllerBhtPaymentBillDtosForDepartmentView[]> {
    return this.http.get<InwardReportControllerBhtPaymentBillDtosForDepartmentView[]>('/api/inwardReportControllerBht/paymentBillDtosForDepartment');
  }

  /** GET /api/inwardReportControllerBht/paymentBillDtosForDepartmentNetTotal */
  getPaymentBillDtosForDepartmentNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/paymentBillDtosForDepartmentNetTotal');
  }

  /** GET /api/inwardReportControllerBht/paymentBillDtosToPatientEncounter */
  getPaymentBillDtosToPatientEncounter(): Observable<InwardReportControllerBhtPaymentBillDtosToPatientEncounterView[]> {
    return this.http.get<InwardReportControllerBhtPaymentBillDtosToPatientEncounterView[]>('/api/inwardReportControllerBht/paymentBillDtosToPatientEncounter');
  }

  /** GET /api/inwardReportControllerBht/paymentBillDtosToPatientEncounterNetTotal */
  getPaymentBillDtosToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/paymentBillDtosToPatientEncounterNetTotal');
  }

  /** GET /api/inwardReportControllerBht/pharmacyIssueBillItemsToPatientEncounterNetTotal */
  getPharmacyIssueBillItemsToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/pharmacyIssueBillItemsToPatientEncounterNetTotal');
  }

  /** GET /api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounter */
  getPharmacyIssueDtosToPatientEncounter(): Observable<InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView[]> {
    return this.http.get<InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView[]>('/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounter');
  }

  /** GET /api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterDiscountTotal */
  getPharmacyIssueDtosToPatientEncounterDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterDiscountTotal');
  }

  /** GET /api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterGrossTotal */
  getPharmacyIssueDtosToPatientEncounterGrossTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterGrossTotal');
  }

  /** GET /api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterNetTotal */
  getPharmacyIssueDtosToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterNetTotal');
  }

  /** GET /api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterServiceChargeTotal */
  getPharmacyIssueDtosToPatientEncounterServiceChargeTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/pharmacyIssueDtosToPatientEncounterServiceChargeTotal');
  }

  /** GET /api/inwardReportControllerBht/pharmacyNetSummaryDtosToPatientEncounter */
  getPharmacyNetSummaryDtosToPatientEncounter(): Observable<InwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView[]> {
    return this.http.get<InwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView[]>('/api/inwardReportControllerBht/pharmacyNetSummaryDtosToPatientEncounter');
  }

  /** GET /api/inwardReportControllerBht/pharmacyNetSummaryDtosToPatientEncounterNetTotal */
  getPharmacyNetSummaryDtosToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/pharmacyNetSummaryDtosToPatientEncounterNetTotal');
  }

  /** POST /api/inwardReportControllerBht/process */
  process(): Observable<void> {
    return this.http.post<void>('/api/inwardReportControllerBht/process', null);
  }

  /** GET /api/inwardReportControllerBht/professionalGross */
  getProfessionalGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/professionalGross');
  }

  /** GET /api/inwardReportControllerBht/professionalPaymentDateBasis */
  getProfessionalPaymentDateBasis(): Observable<string> {
    return this.http.get<string>('/api/inwardReportControllerBht/professionalPaymentDateBasis');
  }

  /** GET /api/inwardReportControllerBht/professionalPaymentReportType */
  getProfessionalPaymentReportType(): Observable<string> {
    return this.http.get<string>('/api/inwardReportControllerBht/professionalPaymentReportType');
  }

  /** GET /api/inwardReportControllerBht/professionalPaymentSearchMode */
  getProfessionalPaymentSearchMode(): Observable<string> {
    return this.http.get<string>('/api/inwardReportControllerBht/professionalPaymentSearchMode');
  }

  /** GET /api/inwardReportControllerBht/professionals */
  getProfessionals(): Observable<InwardReportControllerBhtProfessionalsView[]> {
    return this.http.get<InwardReportControllerBhtProfessionalsView[]>('/api/inwardReportControllerBht/professionals');
  }

  /** GET /api/inwardReportControllerBht/roomAddition */
  getRoomAddition(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/roomAddition');
  }

  /** GET /api/inwardReportControllerBht/roomDiscount */
  getRoomDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/roomDiscount');
  }

  /** GET /api/inwardReportControllerBht/roomGross */
  getRoomGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/roomGross');
  }

  /** GET /api/inwardReportControllerBht/serviceBillDtosToPatientEncounter */
  getServiceBillDtosToPatientEncounter(): Observable<InwardReportControllerBhtServiceBillDtosToPatientEncounterView[]> {
    return this.http.get<InwardReportControllerBhtServiceBillDtosToPatientEncounterView[]>('/api/inwardReportControllerBht/serviceBillDtosToPatientEncounter');
  }

  /** GET /api/inwardReportControllerBht/serviceBillDtosToPatientEncounterNetTotal */
  getServiceBillDtosToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/serviceBillDtosToPatientEncounterNetTotal');
  }

  /** GET /api/inwardReportControllerBht/serviceIssueDtosToPatientEncounter */
  getServiceIssueDtosToPatientEncounter(): Observable<InwardReportControllerBhtServiceIssueDtosToPatientEncounterView[]> {
    return this.http.get<InwardReportControllerBhtServiceIssueDtosToPatientEncounterView[]>('/api/inwardReportControllerBht/serviceIssueDtosToPatientEncounter');
  }

  /** GET /api/inwardReportControllerBht/serviceIssueDtosToPatientEncounterNetTotal */
  getServiceIssueDtosToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/serviceIssueDtosToPatientEncounterNetTotal');
  }

  /** GET /api/inwardReportControllerBht/showRefundCancelTests */
  getShowRefundCancelTests(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportControllerBht/showRefundCancelTests');
  }

  /** GET /api/inwardReportControllerBht/timedDiscount */
  getTimedDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/timedDiscount');
  }

  /** GET /api/inwardReportControllerBht/timedGross */
  getTimedGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/timedGross');
  }

  /** GET /api/inwardReportControllerBht/timedServices */
  getTimedServices(): Observable<InwardReportControllerBhtTimedServicesView[]> {
    return this.http.get<InwardReportControllerBhtTimedServicesView[]>('/api/inwardReportControllerBht/timedServices');
  }

  /** GET /api/inwardReportControllerBht/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportControllerBht/toDate');
  }

  /** GET /api/inwardReportControllerBht/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportControllerBht/total');
  }
}
