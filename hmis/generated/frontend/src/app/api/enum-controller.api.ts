// Typed client of the REST endpoints that replace the JSF backing bean `enumController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillType, DayType, InwardChargeType, MessageType, PaymentMethod, RestAuthenticationType, Sex } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class EnumControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/enumController/admissionStatuses */
  getAdmissionStatuses(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/admissionStatuses');
  }

  /** GET /api/enumController/admissionTypeEnum */
  getAdmissionTypeEnum(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/admissionTypeEnum');
  }

  /** GET /api/enumController/allPaymentMethods~1 */
  getAllPaymentMethods$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/allPaymentMethods~1');
  }

  /** GET /api/enumController/allPaymentMethods~2 */
  getAllPaymentMethods$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/allPaymentMethods~2');
  }

  /** GET /api/enumController/applicationInstitutions */
  getApplicationInstitutions(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/applicationInstitutions');
  }

  /** GET /api/enumController/appointmentStatus */
  getAppointmentStatus(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/appointmentStatus');
  }

  /** GET /api/enumController/billClassTypes */
  getBillClassTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/billClassTypes');
  }

  /** GET /api/enumController/billTypeAtomicsForPharmacyBillSearch */
  getBillTypeAtomicsForPharmacyBillSearch(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/billTypeAtomicsForPharmacyBillSearch');
  }

  /** GET /api/enumController/billTypesAtomic~1 */
  getBillTypesAtomic$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/billTypesAtomic~1');
  }

  /** GET /api/enumController/billTypesAtomic~2 */
  getBillTypesAtomic$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/billTypesAtomic~2');
  }

  /** GET /api/enumController/billTypes~1 */
  getBillTypes$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/billTypes~1');
  }

  /** GET /api/enumController/billTypes~2 */
  getBillTypes$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/billTypes~2');
  }

  /** GET /api/enumController/calculationTypes */
  getCalculationTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/calculationTypes');
  }

  /** GET /api/enumController/cashFlowBillTypes */
  getCashFlowBillTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/cashFlowBillTypes');
  }

  /** GET /api/enumController/categoryTypes */
  getCategoryTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/categoryTypes');
  }

  /** GET /api/enumController/ccItemListingStrategys */
  getCcItemListingStrategys(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/ccItemListingStrategys');
  }

  /** GET /api/enumController/channelType */
  getChannelType(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/channelType');
  }

  /** GET /api/enumController/collectingCentrePaymentMethods */
  getCollectingCentrePaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/enumController/collectingCentrePaymentMethods');
  }

  /** GET /api/enumController/cssVerticalAlign */
  getCssVerticalAlign(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/cssVerticalAlign');
  }

  /** GET /api/enumController/dashboardTypes */
  getDashboardTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/dashboardTypes');
  }

  /** GET /api/enumController/dayTypeForShift */
  getDayTypeForShift(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/dayTypeForShift');
  }

  /** GET /api/enumController/dayTypes */
  getDayTypes(): Observable<DayType[]> {
    return this.http.get<DayType[]>('/api/enumController/dayTypes');
  }

  /** GET /api/enumController/dayTypesForPh */
  getDayTypesForPh(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/dayTypesForPh');
  }

  /** GET /api/enumController/departmentListMethods */
  getDepartmentListMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/departmentListMethods');
  }

  /** GET /api/enumController/departmentType~1 */
  getDepartmentType$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/departmentType~1');
  }

  /** GET /api/enumController/departmentType~2 */
  getDepartmentType$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/departmentType~2');
  }

  /** GET /api/enumController/employmentStatuses */
  getEmploymentStatuses(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/employmentStatuses');
  }

  /** GET /api/enumController/feeTypes~1 */
  getFeeTypes$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/feeTypes~1');
  }

  /** GET /api/enumController/feeTypes~2 */
  getFeeTypes$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/feeTypes~2');
  }

  /** GET /api/enumController/gender */
  getGender(): Observable<Sex[]> {
    return this.http.get<Sex[]>('/api/enumController/gender');
  }

  /** GET /api/enumController/historyTypes */
  getHistoryTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/historyTypes');
  }

  /** GET /api/enumController/investigationItemTypes */
  getInvestigationItemTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/investigationItemTypes');
  }

  /** GET /api/enumController/investigationItemValueTypes */
  getInvestigationItemValueTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/investigationItemValueTypes');
  }

  /** GET /api/enumController/investigationReportTypes */
  getInvestigationReportTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/investigationReportTypes');
  }

  /** GET /api/enumController/inwardChargeTypes */
  getInwardChargeTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/inwardChargeTypes');
  }

  /** GET /api/enumController/inwardChargeTypesForSetting */
  getInwardChargeTypesForSetting(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/inwardChargeTypesForSetting');
  }

  /** GET /api/enumController/inwardItemListingStrategys */
  getInwardItemListingStrategys(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/inwardItemListingStrategys');
  }

  /** GET /api/enumController/itemBarcodeGenerationStrategies */
  getItemBarcodeGenerationStrategies(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/itemBarcodeGenerationStrategies');
  }

  /** GET /api/enumController/itemListingStrategys */
  getItemListingStrategys(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/itemListingStrategys');
  }

  /** GET /api/enumController/leaveType */
  getLeaveType(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/leaveType');
  }

  /** GET /api/enumController/loginPages */
  getLoginPages(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/loginPages');
  }

  /** GET /api/enumController/opdItemListingStrategys */
  getOpdItemListingStrategys(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/opdItemListingStrategys');
  }

  /** GET /api/enumController/paperTypes~1 */
  getPaperTypes$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paperTypes~1');
  }

  /** GET /api/enumController/paperTypes~2 */
  getPaperTypes$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paperTypes~2');
  }

  /** GET /api/enumController/patientEncounterComponentTypes */
  getPatientEncounterComponentTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/patientEncounterComponentTypes');
  }

  /** GET /api/enumController/patientInvestigationStatuses */
  getPatientInvestigationStatuses(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/patientInvestigationStatuses');
  }

  /** GET /api/enumController/paymentMethodForAdmission */
  getPaymentMethodForAdmission(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodForAdmission');
  }

  /** GET /api/enumController/paymentMethodsForChannelAbsentReport */
  getPaymentMethodsForChannelAbsentReport(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/enumController/paymentMethodsForChannelAbsentReport');
  }

  /** GET /api/enumController/paymentMethodsForChannelAgentSettle */
  getPaymentMethodsForChannelAgentSettle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForChannelAgentSettle');
  }

  /** GET /api/enumController/paymentMethodsForChannelSettle */
  getPaymentMethodsForChannelSettle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForChannelSettle');
  }

  /** GET /api/enumController/paymentMethodsForChannelSettling */
  getPaymentMethodsForChannelSettling(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForChannelSettling');
  }

  /** GET /api/enumController/paymentMethodsForChanneling~1 */
  getPaymentMethodsForChanneling$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForChanneling~1');
  }

  /** GET /api/enumController/paymentMethodsForChanneling~2 */
  getPaymentMethodsForChanneling$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForChanneling~2');
  }

  /** GET /api/enumController/paymentMethodsForChannel~1 */
  getPaymentMethodsForChannel$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForChannel~1');
  }

  /** GET /api/enumController/paymentMethodsForChannel~2 */
  getPaymentMethodsForChannel$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForChannel~2');
  }

  /** GET /api/enumController/paymentMethodsForCopay */
  getPaymentMethodsForCopay(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForCopay');
  }

  /** GET /api/enumController/paymentMethodsForGrn~1 */
  getPaymentMethodsForGrn$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForGrn~1');
  }

  /** GET /api/enumController/paymentMethodsForGrn~2 */
  getPaymentMethodsForGrn$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForGrn~2');
  }

  /** GET /api/enumController/paymentMethodsForIncome */
  getPaymentMethodsForIncome(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForIncome');
  }

  /** GET /api/enumController/paymentMethodsForIou */
  getPaymentMethodsForIou(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForIou');
  }

  /** GET /api/enumController/paymentMethodsForIouSettle */
  getPaymentMethodsForIouSettle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForIouSettle');
  }

  /** GET /api/enumController/paymentMethodsForIpReports */
  getPaymentMethodsForIpReports(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForIpReports');
  }

  /** GET /api/enumController/paymentMethodsForIwardDeposit~1 */
  getPaymentMethodsForIwardDeposit$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForIwardDeposit~1');
  }

  /** GET /api/enumController/paymentMethodsForIwardDeposit~2 */
  getPaymentMethodsForIwardDeposit$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForIwardDeposit~2');
  }

  /** GET /api/enumController/paymentMethodsForMakingProfessionalPayments */
  getPaymentMethodsForMakingProfessionalPayments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForMakingProfessionalPayments');
  }

  /** GET /api/enumController/paymentMethodsForOpdBillCanceling */
  getPaymentMethodsForOpdBillCanceling(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForOpdBillCanceling');
  }

  /** GET /api/enumController/paymentMethodsForOpdBilling */
  getPaymentMethodsForOpdBilling(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForOpdBilling');
  }

  /** GET /api/enumController/paymentMethodsForPackageBilling */
  getPaymentMethodsForPackageBilling(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForPackageBilling');
  }

  /** GET /api/enumController/paymentMethodsForPatientDeposit */
  getPaymentMethodsForPatientDeposit(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForPatientDeposit');
  }

  /** GET /api/enumController/paymentMethodsForPatientDepositRefund */
  getPaymentMethodsForPatientDepositRefund(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForPatientDepositRefund');
  }

  /** GET /api/enumController/paymentMethodsForPettyCashBilling */
  getPaymentMethodsForPettyCashBilling(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForPettyCashBilling');
  }

  /** GET /api/enumController/paymentMethodsForPharmacyBillCancellations */
  getPaymentMethodsForPharmacyBillCancellations(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForPharmacyBillCancellations');
  }

  /** GET /api/enumController/paymentMethodsForPharmacyBilling~1 */
  getPaymentMethodsForPharmacyBilling$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForPharmacyBilling~1');
  }

  /** GET /api/enumController/paymentMethodsForPharmacyBilling~2 */
  getPaymentMethodsForPharmacyBilling$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForPharmacyBilling~2');
  }

  /** GET /api/enumController/paymentMethodsForPo */
  getPaymentMethodsForPo(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForPo');
  }

  /** GET /api/enumController/paymentMethodsForStaffCreditSettle */
  getPaymentMethodsForStaffCreditSettle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForStaffCreditSettle');
  }

  /** GET /api/enumController/paymentMethodsForSupplierPayments */
  getPaymentMethodsForSupplierPayments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsForSupplierPayments');
  }

  /** GET /api/enumController/paymentMethodsWithoutCredit */
  getPaymentMethodsWithoutCredit(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsWithoutCredit');
  }

  /** GET /api/enumController/paymentMethodsforAgencyManagement */
  getPaymentMethodsforAgencyManagement(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethodsforAgencyManagement');
  }

  /** GET /api/enumController/paymentMethods~1 */
  getPaymentMethods$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethods~1');
  }

  /** GET /api/enumController/paymentMethods~2 */
  getPaymentMethods$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paymentMethods~2');
  }

  /** GET /api/enumController/paysheetComponentTypesSystemDefinded */
  getPaysheetComponentTypesSystemDefinded(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paysheetComponentTypesSystemDefinded');
  }

  /** GET /api/enumController/paysheetComponentTypesUserDefinded */
  getPaysheetComponentTypesUserDefinded(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/paysheetComponentTypesUserDefinded');
  }

  /** GET /api/enumController/pettyCashBillTypes */
  getPettyCashBillTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/pettyCashBillTypes');
  }

  /** GET /api/enumController/pharmacyBillTypes */
  getPharmacyBillTypes(): Observable<BillType[]> {
    return this.http.get<BillType[]>('/api/enumController/pharmacyBillTypes');
  }

  /** GET /api/enumController/pharmacyBillTypes2 */
  getPharmacyBillTypes2(): Observable<BillType[]> {
    return this.http.get<BillType[]>('/api/enumController/pharmacyBillTypes2');
  }

  /** GET /api/enumController/pharmacyBillTypes3 */
  getPharmacyBillTypes3(): Observable<BillType[]> {
    return this.http.get<BillType[]>('/api/enumController/pharmacyBillTypes3');
  }

  /** GET /api/enumController/pharmacyBillTypesForBillSearch */
  getPharmacyBillTypesForBillSearch(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/pharmacyBillTypesForBillSearch');
  }

  /** GET /api/enumController/pharmacyBillTypesForMovementReports */
  getPharmacyBillTypesForMovementReports(): Observable<BillType[]> {
    return this.http.get<BillType[]>('/api/enumController/pharmacyBillTypesForMovementReports');
  }

  /** GET /api/enumController/pharmacyIncomeCostReportViewTypes */
  getPharmacyIncomeCostReportViewTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/pharmacyIncomeCostReportViewTypes');
  }

  /** GET /api/enumController/pharmacyIncomeReportViewTypes */
  getPharmacyIncomeReportViewTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/pharmacyIncomeReportViewTypes');
  }

  /** GET /api/enumController/pharmacyProcurementByBillItemViewTypes */
  getPharmacyProcurementByBillItemViewTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/pharmacyProcurementByBillItemViewTypes');
  }

  /** GET /api/enumController/pharmacySaleBillTypes */
  getPharmacySaleBillTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/pharmacySaleBillTypes');
  }

  /** GET /api/enumController/priorities~1 */
  getPriorities$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/priorities~1');
  }

  /** GET /api/enumController/priorities~2 */
  getPriorities$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/priorities~2');
  }

  /** GET /api/enumController/professionalFeeCategories */
  getProfessionalFeeCategories(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/professionalFeeCategories');
  }

  /** GET /api/enumController/reportItemTypes */
  getReportItemTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/reportItemTypes');
  }

  /** GET /api/enumController/requestStatus */
  getRequestStatus(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/requestStatus');
  }

  /** GET /api/enumController/requestTypes */
  getRequestTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/requestTypes');
  }

  /** GET /api/enumController/restAuthenticationTypes */
  getRestAuthenticationTypes(): Observable<RestAuthenticationType[]> {
    return this.http.get<RestAuthenticationType[]>('/api/enumController/restAuthenticationTypes');
  }

  /** GET /api/enumController/roomChargeType */
  getRoomChargeType(): Observable<InwardChargeType[]> {
    return this.http.get<InwardChargeType[]>('/api/enumController/roomChargeType');
  }

  /** GET /api/enumController/scheduledFrequencies */
  getScheduledFrequencies(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/scheduledFrequencies');
  }

  /** GET /api/enumController/scheduledProcesses */
  getScheduledProcesses(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/scheduledProcesses');
  }

  /** GET /api/enumController/searchDateTypes */
  getSearchDateTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/searchDateTypes');
  }

  /** GET /api/enumController/sessionNumberTypes */
  getSessionNumberTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/sessionNumberTypes');
  }

  /** GET /api/enumController/sex */
  getSex(): Observable<Sex[]> {
    return this.http.get<Sex[]>('/api/enumController/sex');
  }

  /** GET /api/enumController/smsType */
  getSmsType(): Observable<MessageType[]> {
    return this.http.get<MessageType[]>('/api/enumController/smsType');
  }

  /** GET /api/enumController/staffWelfarePeriods */
  getStaffWelfarePeriods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/staffWelfarePeriods');
  }

  /** GET /api/enumController/storeBillTypes */
  getStoreBillTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/storeBillTypes');
  }

  /** GET /api/enumController/symanticTypes */
  getSymanticTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/symanticTypes');
  }

  /** GET /api/enumController/timeses */
  getTimeses(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/timeses');
  }

  /** GET /api/enumController/title */
  getTitle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/title');
  }

  /** GET /api/enumController/titleDoctor */
  getTitleDoctor(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/enumController/titleDoctor');
  }
}
