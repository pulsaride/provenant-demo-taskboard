// Shapes the REST endpoints exchange, as proven by the lowering (eir::TirDto).

export interface CashInControllerCalTotalRequest {
  billCashTransactionCashValue: number | null;
  billCashTransactionChequeValue: number | null;
  billCashTransactionCreditCardValue: number | null;
  billCashTransactionQty1: number | null;
  billCashTransactionQty10: number | null;
  billCashTransactionQty100: number | null;
  billCashTransactionQty1000: number | null;
  billCashTransactionQty2: number | null;
  billCashTransactionQty20: number | null;
  billCashTransactionQty200: number | null;
  billCashTransactionQty2000: number | null;
  billCashTransactionQty5: number | null;
  billCashTransactionQty50: number | null;
  billCashTransactionQty500: number | null;
  billCashTransactionQty5000: number | null;
  billCashTransactionSlipValue: number | null;
}

export interface CashInControllerMakeNullRequest {
  billCashTransactionCashValue: number | null;
  billCashTransactionChequeValue: number | null;
  billCashTransactionCreditCardValue: number | null;
  billCashTransactionQty1: number | null;
  billCashTransactionQty10: number | null;
  billCashTransactionQty100: number | null;
  billCashTransactionQty1000: number | null;
  billCashTransactionQty2: number | null;
  billCashTransactionQty20: number | null;
  billCashTransactionQty200: number | null;
  billCashTransactionQty2000: number | null;
  billCashTransactionQty5: number | null;
  billCashTransactionQty50: number | null;
  billCashTransactionQty500: number | null;
  billCashTransactionQty5000: number | null;
  billCashTransactionSlipValue: number | null;
}

export interface CashInControllerSettleRequest {
  billCashTransactionCashValue: number | null;
  billCashTransactionChequeValue: number | null;
  billCashTransactionCreditCardValue: number | null;
  billCashTransactionQty1: number | null;
  billCashTransactionQty10: number | null;
  billCashTransactionQty100: number | null;
  billCashTransactionQty1000: number | null;
  billCashTransactionQty2: number | null;
  billCashTransactionQty20: number | null;
  billCashTransactionQty200: number | null;
  billCashTransactionQty2000: number | null;
  billCashTransactionQty5: number | null;
  billCashTransactionQty50: number | null;
  billCashTransactionQty500: number | null;
  billCashTransactionQty5000: number | null;
  billCashTransactionSlipValue: number | null;
}

export interface DrawerAdjustmentControllerSubmitAdjustmentRequestRequest {
  adjustmentDelta: number | null;
  paymentMethod: PaymentMethod | null;
  reason: string | null;
}

export interface DrawerControllerDeleteRequest {
  currentName: string | null;
}

export interface DrawerControllerPrepareAddRequest {
  currentName: string | null;
}

export interface DrawerControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface DrawerEntryControllerListMyDrawerHistoryRequest {
  fromDate: string | null;
  paymentMethod: PaymentMethod | null;
  toDate: string | null;
}

export interface FinancialTransactionControllerFillMyCompletedShiftsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface FinancialTransactionControllerFillMyShiftsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface FinancialTransactionControllerFillMyUncompletedShiftsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface FinancialTransactionControllerFundTransferDenominationTransactionsDenominationView {
  displayName: string | null;
}

export interface FinancialTransactionControllerFundTransferDenominationTransactionsView {
  denomination: FinancialTransactionControllerFundTransferDenominationTransactionsDenominationView | null;
  denominationQty: number | null;
  denominationValue: number | null;
}

export interface FinancialTransactionControllerListShiftStartBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface FinancialTransactionControllerLoggedUserDrawerView {
  agentInHandValue?: number | null;
  cardInHandValue?: number | null;
  cashInHandValue?: number | null;
  chequeInHandValue?: number | null;
  creditInHandValue?: number | null;
  ewalletInHandValue?: number | null;
  iouInHandValue?: number | null;
  multiplePaymentMethodsInHandValue?: number | null;
  noneInHandValue?: number | null;
  onlineSettlementInHandValue?: number | null;
  patientDepositInHandValue?: number | null;
  patientPointsInHandValue?: number | null;
  slipInHandValue?: number | null;
  staffInHandValue?: number | null;
  staffWelfareInHandValue?: number | null;
  totalInHand?: number | null;
  voucherInHandValue?: number | null;
  youOweMeInHandValue?: number | null;
}

export interface FinancialTransactionControllerProcessMyServiceDepartmentRevenueReportByPeriodRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface FinancialTransactionControllerRecordAndSettleShiftShortageRequest {
  currentBillComments: string | null;
  currentPaymentPaidValue: number;
}

export interface FinancialTransactionControllerSettleHandoverProofMissingBillRequest {
  currentBillComments: string | null;
  currentPaymentPaidValue: number;
}

export interface FinancialTransactionControllerSettleShiftShortageBillRequest {
  currentBillComments: string | null;
  currentPaymentPaidValue: number;
}

export interface PaymentControllerListAllChequesRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PaymentControllerListChequesRealizedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PaymentControllerListChequesToMarkAsRealizedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PaymentControllerListChequesToPayRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PaymentControllerNavigateToPaySelectedChequesRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PaymentControllerSettlePayChequesRequest {
  bankAccount: string | null;
}

export interface PaymentSettlementControllerLoadPendingRequest {
  comments: string | null;
  referenceNumber: string | null;
  selectedDepartment: string | null;
}

export interface PaymentSettlementControllerPrepareNewSettlementRequest {
  comments: string | null;
  referenceNumber: string | null;
  selectedDepartment: string | null;
}

export interface PaymentSettlementControllerSettleSelectedRequest {
  comments: string | null;
  referenceNumber: string | null;
  selectedDepartment: string | null;
}

export interface AgentReferenceBookControllerRefBookEditDetailsView {
  afterJson?: string | null;
  beforeJson?: string | null;
  eventDataTime: string | null;
  id: number | null;
  webUserId: number | null;
}

export interface AppointmentActivityControllerAddAppointmentActivityRequest {
  currentCode: string | null;
  currentDiscription: string | null;
  currentImageLink: string | null;
  currentName: string | null;
}

export interface AppointmentActivityControllerDeleteAppointMentActivityRequest {
  currentCode: string | null;
  currentDiscription: string | null;
  currentImageLink: string | null;
  currentName: string | null;
}

export interface AppointmentActivityControllerSaveCurrentRequest {
  currentCode: string | null;
  currentDiscription: string | null;
  currentImageLink: string | null;
  currentName: string | null;
}

export interface BookingControllerAppointmentActivityView {
  name: string | null;
}

export interface BookingControllerChangeListenerRequest {
  paymentScheme: string | null;
}

export interface BookingControllerListnerStaffListForSpecilitySelectedTextRequest {
  selectTextSpeciality: string | null;
  sessionStartingDate: string | null;
}

export interface BookingControllerListnerStaffRowSelectRequest {
  selectTextSpeciality: string | null;
  sessionStartingDate: string | null;
}

export interface BookingControllerSelectedServiceSessionOriginatingSessionView {
  totalFee: number;
  totalFfee: number;
}

export interface BookingControllerSelectedServiceSessionView {
  originatingSession: BookingControllerSelectedServiceSessionOriginatingSessionView | null;
}

export interface BookingControllerSessionInstanceByDoctorStaffView {
  name: string | null;
}

export interface BookingControllerSessionInstanceByDoctorView {
  id: number | null;
  name: string | null;
  sessionDate: string | null;
  staff: BookingControllerSessionInstanceByDoctorStaffView | null;
  startingTime: string | null;
}

export interface BookingControllerViewScopeCalculateCashBalanceRequest {
  strTenderedValue: string | null;
}

export interface BookingControllerViewScopeListAndFilterSessionInstancesRequest {
  sessionInstanceFilter: string | null;
}

export interface BookingControllerViewScopeMonthListAndFilterSessionInstancesRequest {
  sessionInstanceFilter: string | null;
}

export interface BookingControllerViewScopeMonthNavigateBackToBookingsFromBillSessionRequest {
  departmentPreferenceChannelBillPaperType: PaperType | null;
}

export interface BookingControllerViewScopeNavigateBackToBookingsFromBillSessionRequest {
  departmentPreferenceChannelBillPaperType: PaperType | null;
}

export interface ChannelBillControllerInstitutionView {
  ballance: number;
}

export interface ChannelBillControllerNewPatientPersonView {
  name: string | null;
  phone: string | null;
  sex: Sex | null;
  title: Title | null;
}

export interface ChannelBillControllerNewPatientView {
  person: ChannelBillControllerNewPatientPersonView | null;
}

export interface ChannelBookingUserPerformanceControllerClearRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelBookingUserPerformanceControllerProcessReportRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelBookingUserPerformanceControllerUserPerformanceListView {
  displayName: string | null;
  paidBookings: number | null;
  totalBookings: number | null;
}

export interface ChannelReportControllerCalCashierDataRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportControllerChannelSummaryView {
  string: string | null;
  value: number;
}

export interface ChannelReportControllerCreateChannelDoctorPaymentTableRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportControllerCreateUnpaidDoctorVoucherRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportControllerSummaryAbsentPatientsView {
  hospitalFee: number;
  netTotal: number;
  staffFee: number;
}

export interface ChannelReportTempControllerCreateConsultantLeavesRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTempControllerCreateStaffWiseChannelBillTypeCountTableRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerChannelBillClassListRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerChannelBillListCreatedDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerChannelBillListSessionDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerChannelConsultantCountDTOsView {
  agentBookingCount: number;
  consultantNameWithTitle: string | null;
  consultantSpeciality: string | null;
  doctorFee: number;
  holiday?: boolean;
  onCallBookingCount: number;
  onlineBookingCount: number;
  rescheduledBookingCount: number;
  sessionInstanceId: number | null;
  sessionStartingTime: string | null;
  systemBookingCount: number;
  totalBookingCount: number;
}

export interface ChannelReportTemplateControllerCreateAllChannelBillReportByCreatedDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateAllChannelBillReportBySessionDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateBillSession_report_1Request {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateChannelFeesRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateConsultantCountTableByCreatedDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateConsultantCountTableBySessionDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateDailyDoctorAnalysisDisplayRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateDailyDoctorAnalysisRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateDepartmentBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerCreateTotalDoctorAllRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerMakeNullRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerUpdateChannelRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ChannelReportTemplateControllerValueListView {
  string: string | null;
  value1: number | null;
  value2: number | null;
  value3: number | null;
}

export interface ChannelScheduleControllerHospitalFeeDTOsView {
  consultantName: string | null;
  departmentName: string | null;
  hospitalFee: number | null;
  hospitalForeignerFee: number | null;
  itemFeeId: number | null;
  sessionName: string | null;
  specialityName: string | null;
  weekdayName: string | null;
}

export interface ChannelScheduleControllerUpdateSelectedHospitalFeesRequest {
  newHospitalFee: number | null;
  newHospitalForeignerFee: number | null;
}

export interface ChannelSearchControllerCancelPaymentBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface IncomeExpensessBillControllerBillView {
  deptId: string | null;
  netTotal: number;
  paymentMethod?: PaymentMethod | null;
}

export interface IncomeExpensessBillControllerCancelExpencesBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface IncomeExpensessBillControllerCancelIncomeBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface IncomeExpensessBillControllerCurrentView {
  comments: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface IncomeExpensessBillControllerPrepareNewBillRequest {
  amount: number;
  currentComments: string | null;
  currentPaymentMethod: PaymentMethod | null;
}

export interface IncomeExpensessBillControllerSettleExpencesBillRequest {
  amount: number;
  currentComments: string | null;
  currentPaymentMethod: PaymentMethod | null;
}

export interface IncomeExpensessBillControllerSettleIncomeBillRequest {
  amount: number;
  currentComments: string | null;
  currentPaymentMethod: PaymentMethod | null;
}

export interface OnlineBookingAgentControllerAnalyticDtoView {
  absentBookingPaymentTotal: number;
  absentPatientBookings: number;
  activeBookingEarning: number;
  activeBookings: number;
  agentCancelBookings: number;
  bookingsCancelByagentThroughHospital: number;
  completedBookings: number;
  hospitalCancelBookings: number;
  lastPaidToHospitalDate: string | null;
  remainAmountNeedForHospitalCancelAndRepaidBills: number;
  totalAgencyDeposits: number;
  totalBookings: number;
  totalEarningForOnlineBooking: number;
}

export interface OnlineBookingAgentControllerCancelAgentDirectFundBillRequest {
  comment: string | null;
  paidToHospitalPaymentMethod: PaymentMethod | null;
}

export interface OnlineBookingAgentControllerCancelBillView {
  comments: string | null;
  netTotal: number;
}

export interface OnlineBookingAgentControllerPaidToHospitalBillView {
  comments: string | null;
  netTotal: number;
}

export interface OnlineBookingAgentControllerPaidToHospitalDirectFundBillView {
  comments: string | null;
  netTotal?: number;
}

export interface OnlineBookingAgentControllerPaidToHospitalListAgencyView {
  name: string | null;
}

export interface OnlineBookingAgentControllerPaidToHospitalListView {
  agency: OnlineBookingAgentControllerPaidToHospitalListAgencyView | null;
  appoinmentTotalAmount: number;
  createdAt: string | null;
  id: number | null;
  patientName: string | null;
  referenceNo: string | null;
  title: string | null;
}

export interface PatientPortalControllerChannelSettlingBillSessionView {
  serialNo: number;
}

export interface PatientPortalControllerSelectedConsultantPersonView {
  nameWithTitle: string | null;
}

export interface PatientPortalControllerSelectedConsultantSpecialityView {
  name: string | null;
}

export interface PatientPortalControllerSelectedConsultantView {
  person: PatientPortalControllerSelectedConsultantPersonView | null;
  speciality: PatientPortalControllerSelectedConsultantSpecialityView | null;
}

export interface ReportTemplateControllerItemsView {
  code: string | null;
  description: string | null;
  id: number | null;
  name: string | null;
}

export interface ClientPortalEmailRegistrationControllerRegisterRequest {
  emailAddress: string | null;
  enteredOtp: string | null;
  password: string | null;
  passwordConfirm: string | null;
}

export interface ClientPortalEmailRegistrationControllerSendOtpRequest {
  emailAddress: string | null;
  enteredOtp: string | null;
  password: string | null;
  passwordConfirm: string | null;
}

export interface ClientPortalEmailRegistrationControllerVerifyOtpRequest {
  emailAddress: string | null;
  enteredOtp: string | null;
  password: string | null;
  passwordConfirm: string | null;
}

export interface ClientPortalLoginControllerLoginRequest {
  identifier: string | null;
  password: string | null;
}

export interface ClientPortalLoginControllerLogoutRequest {
  identifier: string | null;
  password: string | null;
}

export interface ClientPortalPasswordResetControllerFindAccountRequest {
  enteredOtp: string | null;
  identifier: string | null;
  newPassword: string | null;
  newPasswordConfirm: string | null;
}

export interface ClientPortalPasswordResetControllerResetPasswordRequest {
  enteredOtp: string | null;
  identifier: string | null;
  newPassword: string | null;
  newPasswordConfirm: string | null;
}

export interface ClientPortalPasswordResetControllerSendOtpRequest {
  enteredOtp: string | null;
  identifier: string | null;
  newPassword: string | null;
  newPasswordConfirm: string | null;
}

export interface ClientPortalPasswordResetControllerVerifyOtpRequest {
  enteredOtp: string | null;
  identifier: string | null;
  newPassword: string | null;
  newPasswordConfirm: string | null;
}

export interface ClientPortalPhoneRegistrationControllerRegisterRequest {
  enteredOtp: string | null;
  password: string | null;
  passwordConfirm: string | null;
  phoneNumber: string | null;
}

export interface ClientPortalPhoneRegistrationControllerSendOtpRequest {
  enteredOtp: string | null;
  password: string | null;
  passwordConfirm: string | null;
  phoneNumber: string | null;
}

export interface ClientPortalPhoneRegistrationControllerVerifyOtpRequest {
  enteredOtp: string | null;
  password: string | null;
  passwordConfirm: string | null;
  phoneNumber: string | null;
}

export interface ClientPortalSessionControllerLoggedInAccountPersonView {
  nameWithTitle: string | null;
}

export interface ClientPortalSessionControllerLoggedInAccountView {
  person: ClientPortalSessionControllerLoggedInAccountPersonView | null;
}

export interface ClientPortalStaffRegistrationControllerRegisterRequest {
  password: string | null;
  passwordConfirm: string | null;
  searchName: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
}

export interface ClientPortalStaffRegistrationControllerSearchRequest {
  password: string | null;
  passwordConfirm: string | null;
  searchName: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
}

export interface ClinicControllerListAndFilterSessionInstancesRequest {
  sessionInstanceFilter: string | null;
}

export interface ClinicControllerNavigateBackToBookingsFromBillSessionRequest {
  departmentPreferenceChannelBillPaperType: PaperType | null;
}

export interface ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionChildItemView {
  name: string | null;
}

export interface ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView {
  childItem: ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionChildItemView | null;
  id: number | null;
}

export interface ClinicalEntityControllerDeleteRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
  currentSymanticType: SymanticType | null;
}

export interface ClinicalEntityControllerPrepareAddRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
  currentSymanticType: SymanticType | null;
}

export interface ClinicalEntityControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
  currentSymanticType: SymanticType | null;
}

export interface CoveringLetterControllerCurrentView {
  generatedHtml: string | null;
  referenceNo: string | null;
}

export interface CoveringLetterControllerRowsView {
  alreadyInLetterRef?: string | null;
  amount: number | null;
  companyAmount: number | null;
  date: string | null;
  id: number | null;
  patientName: string | null;
  policyNo: string | null;
  refNo: string | null;
}

export interface CoveringLetterControllerSelectedLetterView {
  referenceNo: string | null;
}

export interface DiagnosisControllerDownloadAsExcelRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface DiagnosisControllerPrepareAddRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface DiagnosisControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface DischargeConditionControllerDeleteRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface DischargeConditionControllerDownloadAsExcelRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface DischargeConditionControllerPrepareAddRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface DischargeConditionControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface DocumentTemplateControllerItemsView {
  autoGenerate: boolean;
  defaultTemplate: boolean;
  name: string | null;
  type: DocumentTemplateType | null;
  webUser: DocumentTemplateControllerItemsWebUserView | null;
}

export interface DocumentTemplateControllerItemsWebUserView {
  name: string | null;
}

export interface PastPatientEncounterControllerCurrentView {
  bmi?: number | null;
  comments?: string | null;
  dbp: number | null;
  height?: number | null;
  pfr?: number | null;
  pr?: number | null;
  respiratoryRate?: number | null;
  saturation?: number | null;
  sbp?: number | null;
  weight?: number | null;
}

export interface PastPatientEncounterControllerEncounterDiagnosesItemValueView {
  name: string | null;
}

export interface PastPatientEncounterControllerEncounterDiagnosesView {
  itemValue: PastPatientEncounterControllerEncounterDiagnosesItemValueView | null;
  lobValue: string | null;
}

export interface PastPatientEncounterControllerEncounterImagesView {
  id: number | null;
}

export interface PastPatientEncounterControllerEncounterInvestigationsItemValueView {
  name: string | null;
}

export interface PastPatientEncounterControllerEncounterInvestigationsView {
  itemValue: PastPatientEncounterControllerEncounterInvestigationsItemValueView | null;
  lobValue: string | null;
}

export interface PastPatientEncounterControllerEncounterMedicinesPrescriptionView {
  formattedPrescription: string | null;
}

export interface PastPatientEncounterControllerEncounterMedicinesView {
  prescription: PastPatientEncounterControllerEncounterMedicinesPrescriptionView | null;
}

export interface PastPatientEncounterControllerEncounterPlanOfActionsItemValueView {
  name: string | null;
}

export interface PastPatientEncounterControllerEncounterPlanOfActionsView {
  itemValue: PastPatientEncounterControllerEncounterPlanOfActionsItemValueView | null;
  lobValue: string | null;
}

export interface PastPatientEncounterControllerEncounterProceduresItemValueView {
  name: string | null;
}

export interface PastPatientEncounterControllerEncounterProceduresView {
  itemValue: PastPatientEncounterControllerEncounterProceduresItemValueView | null;
  lobValue: string | null;
}

export interface PatientEncounterControllerChannelBillsView {
  billDate: string | null;
  id: number | null;
  netTotal: number;
}

export interface PatientEncounterControllerEncounterImagesView {
  id: number | null;
}

export interface PatientEncounterControllerEncounterPrescreptionView {
  lobValue: string | null;
}

export interface PatientEncounterControllerOpdBillsView {
  billDate: string | null;
  billTime: string | null;
  deptId: string | null;
  id: number | null;
  netTotal: number;
}

export interface PatientEncounterControllerPatientProceduresItemValueView {
  name: string | null;
}

export interface PatientEncounterControllerPatientProceduresView {
  itemValue: PatientEncounterControllerPatientProceduresItemValueView | null;
  stringValue: string | null;
}

export interface PlanControllerDeleteRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface PlanControllerDownloadAsExcelRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface PlanControllerPrepareAddRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface PlanControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface ProcedureControllerDownloadAsExcelRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface SignControllerDeleteRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface SignControllerDownloadAsExcelRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface SignControllerPrepareAddRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface SignControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface SymptomControllerDeleteRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface SymptomControllerDownloadAsExcelRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface SymptomControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface TreatementControllerDeleteRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface TreatementControllerPrepareAddRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface TreatementControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface CollectingCentreBillControllerLastBillItemItemView {
  name: string | null;
}

export interface CollectingCentreBillControllerLastBillItemView {
  item: CollectingCentreBillControllerLastBillItemItemView | null;
}

export interface CollectingCentreSelfCommonControllerViewingNotificationNotificationView {
  createdAt: string | null;
  message: string | null;
}

export interface CollectingCentreSelfCommonControllerViewingNotificationView {
  notification?: CollectingCentreSelfCommonControllerViewingNotificationNotificationView | null;
}

export interface CollectingCentreSelfSearchControllerSearchKeywordView {
  billNo: string | null;
  patientName: string | null;
  patientPhone: string | null;
}

export interface AgentPaymentReceiveSearchControllerCancelAgencyDepositBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface AgentPaymentReceiveSearchControllerCancelCollectingCentreDepositBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface AiChatControllerAllConversationsView {
  title: string | null;
  webUser: AiChatControllerAllConversationsWebUserView | null;
}

export interface AiChatControllerAllConversationsWebUserView {
  name: string | null;
}

export interface AiChatControllerMyConversationsView {
  id: number | null;
  title: string | null;
}

export interface ApiKeyControllerCurrentView {
  dateOfExpiary: string | null;
  keyType: ApiKeyType | null;
  keyValue: string | null;
}

export interface ApiKeyControllerItemsView {
  dateOfExpiary: string | null;
  id: number | null;
  keyType: ApiKeyType | null;
  keyValue: string | null;
}

export interface AppointmentControllerReservationDTOsView {
  appointmentDate: string | null;
  appointmentNumber: string | null;
  categoryName: string | null;
  id?: number | null;
  paid: boolean | null;
  patientAgeShort: string | null;
  patientGender?: string | null;
  patientMobile?: string | null;
  patientNameWithTitle: string | null;
  procedureName: string | null;
  reservedFrom: string | null;
  reservedTo: string | null;
  roomNo: string | null;
  status?: AppointmentStatus | null;
}

export interface AppointmentRefundControllerOriginalBillToRefundView {
  deptId: string | null;
  netTotal: number;
}

export interface AppointmentScheduleTemplateControllerCurrentOverrideView {
  overriddenEndTime?: string | null;
  overriddenMaxCount?: number | null;
  overriddenStartTime?: string | null;
  overrideDate: string | null;
  overrideType: AppointmentScheduleDateOverrideType | null;
  reason: string | null;
}

export interface AppointmentScheduleTemplateControllerDateOverridesView {
  overriddenMaxCount?: number | null;
  overrideDate: string | null;
  overrideType?: AppointmentScheduleDateOverrideType | null;
  reason: string | null;
}

export interface AreaControllerDeleteRequest {
  currentName: string | null;
}

export interface AreaControllerPrepareAddRequest {
  currentName: string | null;
}

export interface AreaControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface BillControllerClearPharmacyRequest {
  comment: string | null;
  opdPaymentCredit: number;
  paymentMethod: PaymentMethod | null;
}

export interface BillControllerSaveBillPharmacyCreditRequest {
  comment: string | null;
  opdPaymentCredit: number;
  paymentMethod: PaymentMethod | null;
}

export interface BillDeptIdEditorControllerBillsView {
  billTypeAtomic: BillTypeAtomic | null;
  createdAt: string | null;
  deptId: string | null;
  id: number | null;
}

export interface BillExpenseControllerDeleteRequest {
  currentCode: string | null;
  currentConsideredForCosting: boolean;
  currentFullName: string | null;
  currentName: string | null;
  currentPrintName: string | null;
}

export interface BillExpenseControllerPrepareAddRequest {
  currentCode: string | null;
  currentConsideredForCosting: boolean;
  currentFullName: string | null;
  currentName: string | null;
  currentPrintName: string | null;
}

export interface BillExpenseControllerSaveSelectedRequest {
  currentCode: string | null;
  currentConsideredForCosting: boolean;
  currentFullName: string | null;
  currentName: string | null;
  currentPrintName: string | null;
}

export interface BillPackageControllerBatchBillView {
  billTypeAtomic?: BillTypeAtomic | null;
  deptId: string | null;
  discount: number;
  netTotal: number;
  paymentMethod?: PaymentMethod | null;
  total: number;
}

export interface BillPackageControllerCancelPackageBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface BillPackageControllerCurrentBillItemItemView {
  name: string | null;
}

export interface BillPackageControllerCurrentBillItemView {
  item: BillPackageControllerCurrentBillItemItemView | null;
}

export interface BillPackageControllerLstBillComponentsItemView {
  name: string | null;
}

export interface BillPackageControllerLstBillComponentsView {
  item: BillPackageControllerLstBillComponentsItemView | null;
}

export interface BillPackageControllerNavigateToSearchOpdPackageBillsRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface BillPackageControllerPaymentsView {
  paidValue: number;
  paymentMethod: PaymentMethod | null;
}

export interface BillReturnControllerOnPaymentMethodChangeRequest {
  paymentMethod: PaymentMethod | null;
  refundComment: string | null;
}

export interface BillReturnControllerOriginalBillItemsAvailableToReturnItemView {
  name: string | null;
}

export interface BillReturnControllerOriginalBillItemsAvailableToReturnView {
  discount: number;
  discountRate: number;
  grossValue: number;
  id: number | null;
  item: BillReturnControllerOriginalBillItemsAvailableToReturnItemView | null;
  netRate: number;
  netValue: number;
  qty: number | null;
  rate: number;
  refunded?: boolean;
}

export interface BillReturnControllerSettleOpdReturnBillRequest {
  paymentMethod: PaymentMethod | null;
  refundComment: string | null;
}

export interface BillSearchBillPaymentsView {
  comments: string | null;
  paidValue: number;
  paymentMethod: PaymentMethod | null;
}

export interface BillSearchCancelExpenseBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface BillSearchCancelIncomeBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface BillSearchCancelProfessionalPaymentBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface BillSearchSearchKeywordView {
  bank: string | null;
  billNo: string | null;
  netTotal: string | null;
  number: string | null;
  toInstitution: string | null;
}

export interface CashRecieveBillControllerBhtCreditCompaniesInstitutionView {
  name: string | null;
}

export interface CashRecieveBillControllerBhtCreditCompaniesView {
  creditLimit: number;
  institution: CashRecieveBillControllerBhtCreditCompaniesInstitutionView | null;
  policyNo: string | null;
}

export interface CategoryControllerDeleteFeeListTypeRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface CategoryControllerPrepareAddFeeListTypeRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface CategoryControllerSaveFeeListTypeRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface CollectingCentrePaymentControllerSelectedCCpaymentBillsView {
  billDate: string | null;
  billNo: string | null;
  ccTotal: number | null;
  hospitalTotal: number | null;
  id: number | null;
  patientNameWithTitle: string | null;
  referenceNumber: string | null;
}

export interface ConfigOptionControllerListDepartmentOptionsRequest {
  department: string | null;
}

export interface ConfigOptionControllerOptionDepartmentView {
  name: string | null;
}

export interface ConfigOptionControllerOptionView {
  department?: ConfigOptionControllerOptionDepartmentView | null;
  optionKey?: string | null;
  optionValue?: string | null;
}

export interface ConfigOptionControllerOptionsView {
  id: number | null;
  optionKey: string | null;
  optionValue: string | null;
  valueType?: OptionValueType | null;
}

export interface CreditCompanyBillSearchCancelCreditCompanyPaymentBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface CreditCompanyControllerDeleteRequest {
  currentAddress: string | null;
  currentContactPersonEmail: string | null;
  currentContactPersonMobile: string | null;
  currentContactPersonName: string | null;
  currentEmail: string | null;
  currentFax: string | null;
  currentInwardDiscount: number;
  currentLabBillDiscount: number;
  currentMobile: string | null;
  currentName: string | null;
  currentOpdBillDiscount: number;
  currentPharmacyDiscount: number;
}

export interface CreditCompanyControllerPrepareAddRequest {
  currentAddress: string | null;
  currentContactPersonEmail: string | null;
  currentContactPersonMobile: string | null;
  currentContactPersonName: string | null;
  currentEmail: string | null;
  currentFax: string | null;
  currentInwardDiscount: number;
  currentLabBillDiscount: number;
  currentMobile: string | null;
  currentName: string | null;
  currentOpdBillDiscount: number;
  currentPharmacyDiscount: number;
}

export interface CreditCompanyControllerSaveSelectedRequest {
  currentAddress: string | null;
  currentContactPersonEmail: string | null;
  currentContactPersonMobile: string | null;
  currentContactPersonName: string | null;
  currentEmail: string | null;
  currentFax: string | null;
  currentInwardDiscount: number;
  currentLabBillDiscount: number;
  currentMobile: string | null;
  currentName: string | null;
  currentOpdBillDiscount: number;
  currentPharmacyDiscount: number;
}

export interface DailyReturnDtoControllerBundleBundlesView {
  bundleType: string | null;
  name: string | null;
}

export interface DailyReturnDtoControllerBundleView {
  bundles: DailyReturnDtoControllerBundleBundlesView[] | null;
}

export interface DataAdministrationControllerAddBillFeesToProfessionalCancelBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerAddCompletedStateToBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerAddInstitutionToInvestigationsWithoutInstitutionRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerAddWholesalePricesRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerAssignPharmacyDepartmentTypeToPharmaceuticalItemsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerBackfillBfdForPreToSettleAtCashierBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerBackfillBfdForRetailRateAdjustmentBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerBackfillBfdForStockAdjustmentBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerClearAllJpaCachesRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerConvertNameToCodeRequest {
  code: string | null;
  name: string | null;
}

export interface DataAdministrationControllerCorrectBillFinanceDetailsSignsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectCancellationAndRefundPaymentValuesRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectCustomDateRangeBillingFeesRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectDirectIssueInwardMedicineCancellationStockValuesRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectHistoricalOpdBillingFeesRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectInpatientDirectIssueBillFinanceDetailsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectOpdAndPharmacyRetailSaleBillFinanceDetailsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectPharmacyDisbursementSignsNativeRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectPharmacyDisbursementSignsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerCorrectReturnWithoutTracingBillFinanceDetailsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerDetectWholeSaleBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerDischargeOldDuplicateEncountersRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerDischargeStaleEncountersRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerExecuteCustomDateRangeBillingFeesCorrectionRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerExecuteHistoricalOpdBillingFeesCorrectionRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerMakeRateFromPurchaseRateToSaleInTransferBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerMarkStaleHandoverCreateBillsAsCompletedRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerMigrateInwardCreditCompanyBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerMigrateTransferBillItemFinanceDetailsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerNavigateToListMissingBillDeptNumberRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerNavigateToListOpdBillsAndBillItemsFieldsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerPreviewBackfillBfdForRetailRateAdjustmentBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerPreviewBackfillBfdForStockAdjustmentBillsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerPreviewPharmacyDisbursementSignsCorrectionRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerRefreshRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface DataAdministrationControllerRemoveAllBillsAndBillItemsRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerRemoveUnsedPharmaceuticalCategoriesRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerRestBillNumberRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerRetireAllBillRelatedDataRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerRetireAllMembershipDataRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerRetireAllPharmacyRelatedDataRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DataAdministrationControllerRunSqlToCreateFieldsRequest {
  errors: string | null;
  suggestedSql: string | null;
}

export interface DataAdministrationControllerSearchKeywordView {
  billNo: string | null;
  itemName: string | null;
}

export interface DataAdministrationControllerUpdateHistoricalStockDataRequest {
  fromDate: string | null;
  staleEncounterDays: number;
  toDate: string | null;
}

export interface DatabaseMigrationControllerAvailableMigrationsView {
  affectedModulesDisplay: string | null;
  author: string | null;
  description: string | null;
  version: string | null;
}

export interface DatabaseMigrationControllerExecutedMigrationsExecutedByView {
  name: string | null;
}

export interface DatabaseMigrationControllerExecutedMigrationsView {
  description: string | null;
  executedAt: string | null;
  executedBy: DatabaseMigrationControllerExecutedMigrationsExecutedByView | null;
  executionTimeDisplay: string | null;
  status?: MigrationStatus | null;
  successful?: boolean;
  version?: string | null;
}

export interface DatabaseMigrationControllerFailedMigrationsView {
  description: string | null;
  errorMessage: string | null;
  executedAt: string | null;
  version: string | null;
}

export interface DatabaseMigrationControllerPendingMigrationsView {
  description: string | null;
  estimatedDurationMinutes: number;
  requiresDowntime: boolean;
  version: string | null;
}

export interface DefaultServiceDepartmentControllerDeleteRequest {
  category: string | null;
  item: string | null;
  orderingDepartment: string | null;
  serviceDepartment: string | null;
}

export interface DefaultServiceDepartmentControllerListDefaultServiceDepartmentsRequest {
  category: string | null;
  item: string | null;
  orderingDepartment: string | null;
  serviceDepartment: string | null;
}

export interface DefaultServiceDepartmentControllerNavigateToEditDefaultServiceDepartmentRequest {
  category: string | null;
  item: string | null;
  orderingDepartment: string | null;
  serviceDepartment: string | null;
}

export interface DefaultServiceDepartmentControllerSaveExistingDefaultServiceDepartmentRequest {
  currentBillingDepartment: string | null;
  currentCategory: string | null;
  currentItem: string | null;
  currentPerformingDepartment: string | null;
}

export interface DefaultServiceDepartmentControllerSaveNewDefaultServiceDepartmentRequest {
  category: string | null;
  item: string | null;
  orderingDepartment: string | null;
  serviceDepartment: string | null;
}

export interface DepartmentControllerDepartmentAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface DoctorSpecialityControllerDeleteRequest {
  currentDefaultProfessionalFeeCategory: InwardChargeType | null;
  currentDescription: string | null;
  currentName: string | null;
}

export interface DoctorSpecialityControllerDownloadAsExcelRequest {
  currentDefaultProfessionalFeeCategory: InwardChargeType | null;
  currentDescription: string | null;
  currentName: string | null;
}

export interface DoctorSpecialityControllerPrepareAddRequest {
  currentDefaultProfessionalFeeCategory: InwardChargeType | null;
  currentDescription: string | null;
  currentName: string | null;
}

export interface DoctorSpecialityControllerSaveSelectedRequest {
  currentDefaultProfessionalFeeCategory: InwardChargeType | null;
  currentDescription: string | null;
  currentName: string | null;
}

export interface DoctorSpecialityControllerSelectedView {
  code: string | null;
  description: string | null;
  name: string | null;
}

export interface DoctorSpecialityControllerUpdateSelectedRequest {
  selectedCode: string | null;
  selectedDescription: string | null;
  selectedName: string | null;
}

export interface EmailControllerFailedEmailsView {
  createdAt: string | null;
  id: number | null;
  messageSubject: string | null;
  receipientEmail: string | null;
}

export interface EmailControllerSendManualEmailRequest {
  body: string | null;
  recipient: string | null;
  subject: string | null;
}

export interface FeeValueControllerItemsCategoryView {
  name: string | null;
}

export interface FeeValueControllerItemsInstitutionView {
  name: string | null;
}

export interface FeeValueControllerItemsItemView {
  code: string | null;
  name: string | null;
}

export interface FeeValueControllerItemsView {
  category: FeeValueControllerItemsCategoryView | null;
  id: number | null;
  institution: FeeValueControllerItemsInstitutionView | null;
  item: FeeValueControllerItemsItemView | null;
  totalValueForForeigners: number | null;
  totalValueForLocals: number | null;
}

export interface FormFormatControllerDeleteRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface FormFormatControllerFillStaffDetailReportRequest {
  formCategory: string | null;
}

export interface FormFormatControllerPrepareAddRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface FormFormatControllerSaveSelectedRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface InstitutionControllerDeleteAgencyRequest {
  agencyAddress: string | null;
  agencyChequePrintingName: string | null;
  agencyContactPersonEmail: string | null;
  agencyContactPersonMobile: string | null;
  agencyContactPersonName: string | null;
  agencyContactPersonPhone: string | null;
  agencyDescreption: string | null;
  agencyEmail: string | null;
  agencyFax: string | null;
  agencyInactive: boolean;
  agencyInstitutionCode: string | null;
  agencyMobile: string | null;
  agencyName: string | null;
  agencyPhone: string | null;
  agencyWeb: string | null;
  selectText: string | null;
}

export interface InstitutionControllerDeleteSiteRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface InstitutionControllerFormatAgentSerialRequest {
  agencyAddress: string | null;
  agencyChequePrintingName: string | null;
  agencyContactPersonEmail: string | null;
  agencyContactPersonMobile: string | null;
  agencyContactPersonName: string | null;
  agencyContactPersonPhone: string | null;
  agencyDescreption: string | null;
  agencyEmail: string | null;
  agencyFax: string | null;
  agencyInactive: boolean;
  agencyInstitutionCode: string | null;
  agencyMobile: string | null;
  agencyName: string | null;
  agencyPhone: string | null;
  agencyWeb: string | null;
  selectText: string | null;
}

export interface InstitutionControllerInstitutionAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface InstitutionControllerPrepareAddAgencyRequest {
  agencyAddress: string | null;
  agencyChequePrintingName: string | null;
  agencyContactPersonEmail: string | null;
  agencyContactPersonMobile: string | null;
  agencyContactPersonName: string | null;
  agencyContactPersonPhone: string | null;
  agencyDescreption: string | null;
  agencyEmail: string | null;
  agencyFax: string | null;
  agencyInactive: boolean;
  agencyInstitutionCode: string | null;
  agencyMobile: string | null;
  agencyName: string | null;
  agencyPhone: string | null;
  agencyWeb: string | null;
  selectText: string | null;
}

export interface InstitutionControllerPrepareAddSiteRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface InstitutionControllerSaveSelectedAgencyRequest {
  agencyAddress: string | null;
  agencyChequePrintingName: string | null;
  agencyContactPersonEmail: string | null;
  agencyContactPersonMobile: string | null;
  agencyContactPersonName: string | null;
  agencyContactPersonPhone: string | null;
  agencyDescreption: string | null;
  agencyEmail: string | null;
  agencyFax: string | null;
  agencyInactive: boolean;
  agencyInstitutionCode: string | null;
  agencyMobile: string | null;
  agencyName: string | null;
  agencyPhone: string | null;
  agencyWeb: string | null;
  selectText: string | null;
}

export interface InstitutionControllerSaveSelectedSiteRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface InstitutionControllerUpdateAgentCreditLimitRequest {
  currentAllowedCredit: number;
  currentDescreption: string | null;
  currentMaxCreditLimit: number;
  currentStandardCreditLimit: number;
  selectText: string | null;
}

export interface InstitutionControllerUpdateCollectingCentreCreditLimitRequest {
  currentAllowedCredit: number;
  currentMaxCreditLimit: number;
  currentStandardCreditLimit: number;
}

export interface IouBillControllerMyIouConversionBillsView {
  cancelled?: boolean;
  comments: string | null;
  createdAt: string | null;
  deptId: string | null;
  total: number;
}

export interface ItemControllerAddSessionNumberTypeRequest {
  selectedCategory: string | null;
}

export interface ItemControllerAllItemFeesDepartmentView {
  name: string | null;
}

export interface ItemControllerAllItemFeesInstitutionView {
  name: string | null;
}

export interface ItemControllerAllItemFeesItemView {
  name: string | null;
}

export interface ItemControllerAllItemFeesView {
  department: ItemControllerAllItemFeesDepartmentView | null;
  fee: number;
  feeType: FeeType | null;
  ffee: number;
  id: number | null;
  institution: ItemControllerAllItemFeesInstitutionView | null;
  item: ItemControllerAllItemFeesItemView | null;
}

export interface ItemControllerCreateAllItemsFeeListRequest {
  department: string | null;
  feeType: FeeType | null;
}

export interface ItemControllerDepartmentItemCountsView {
  departmentName: string | null;
  itemCount: number | null;
}

export interface ItemControllerFilteredItemsView {
  code: string | null;
  feeName?: string | null;
  feeValue?: number | null;
  feeValueForeign?: number | null;
  name: string | null;
  total: number | null;
}

export interface ItemControllerInstitutionItemCountsView {
  institutionCode: string | null;
  institutionName: string | null;
  itemCount: number | null;
}

export interface ItemControllerInvestigationSampleComponentsView {
  id: number | null;
  name: string | null;
}

export interface ItemControllerItemFeeRowsView {
  collectingCentreFee: number | null;
  collectingCentreFeeForForeigners: number | null;
  collectingCentreFeeId: number | null;
  feeInstitution: string | null;
  hospitalFee: number | null;
  hospitalFeeForForeigners: number | null;
  hospitalFeeId: number | null;
  itemId: number | null;
  itemInstitution: string | null;
  itemName: string | null;
}

export interface ItemControllerMachineTestsView {
  code: string | null;
  descreption: string | null;
  id: number | null;
  name: string | null;
}

export interface ItemControllerMarkSelectedItemsAsDiscountableAtBillingRequest {
  selectedCategory: string | null;
}

export interface ItemControllerMarkSelectedItemsAsPrintSessionNumberRequest {
  selectedCategory: string | null;
}

export interface ItemControllerMarkSelectedItemsFeesChangableAtBillingRequest {
  selectedCategory: string | null;
}

export interface ItemControllerMarkSelectedItemsForPrintSeparateFeesRequest {
  selectedCategory: string | null;
}

export interface ItemControllerMarkSelectedItemsForRatesvisibleduringInwardBillingRequest {
  selectedCategory: string | null;
}

export interface ItemControllerMarkSelectedItemsForRequestForQuentityRequest {
  selectedCategory: string | null;
}

export interface ItemControllerMarkSelectedItemsToAllowCalculatedRequerdRequest {
  selectedCategory: string | null;
}

export interface ItemControllerMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest {
  selectedCategory: string | null;
}

export interface ItemControllerMarkSelectedItemsToAllowSnedSMSRequest {
  selectedCategory: string | null;
}

export interface ItemControllerSampleComponentParentItemView {
  name: string | null;
}

export interface ItemControllerSampleComponentView {
  name: string | null;
  parentItem: ItemControllerSampleComponentParentItemView | null;
}

export interface ItemControllerUnMarkSelectedItemsForPrintSeparateFeesRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUnMarkSelectedItemsForRatesvisibleduringInwardBillingRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUnMarkSelectedItemsForRequestForQuentityRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUnMarkSelectedItemsToAllowCalculatedRequerdRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUnMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUnMarkSelectedItemsToAllowSnedSMSRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUnmarkSelectedItemsAsDiscountableAtBillingRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUnmarkSelectedItemsAsNotToPrintSessionNumberRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUnmarkSelectedItemsFeesChangableAtBillingRequest {
  selectedCategory: string | null;
}

export interface ItemControllerUpdateItemsAndFeesRequest {
  department: string | null;
  feeType: FeeType | null;
}

export interface ItemControllerUpdateSelectedItemCategoryRequest {
  selectedCategory: string | null;
}

export interface ItemFeeManagerAssignFeeListToSelectedCentresRequest {
  globalFilterValue: string | null;
  selectedFeeListForAssignment: string | null;
}

export interface ItemFeeManagerCollectingCentreItemFeeCountsView {
  activeItemFeesCount: number | null;
  institutionCode: string | null;
  institutionName: string | null;
}

export interface ItemFeeManagerFillFeeListItemFeesRequest {
  feeListType: string | null;
}

export interface ItemFeeManagerLoadCollectingCentresForFeeAssignmentRequest {
  globalFilterValue: string | null;
  selectedFeeListForAssignment: string | null;
}

export interface ItemFeeManagerOnFeeListChangeRequest {
  feeListType: string | null;
}

export interface ItemMappingControllerAvailableItemsView {
  createdAt: string | null;
  departmentName: string | null;
  id: number | null;
  institutionName: string | null;
  itemType: string | null;
  name: string | null;
  total: number | null;
}

export interface KitchenControllerDeleteRequest {
  current: string | null;
  currentName: string | null;
}

export interface KitchenControllerPrepareAddRequest {
  current: string | null;
  currentName: string | null;
}

export interface KitchenControllerSaveSelectedRequest {
  current: string | null;
  currentName: string | null;
}

export interface LoginControllerFillLoginDtosRequest {
  fromDate: string | null;
  toDate: string | null;
  usernameFilter: string | null;
}

export interface LoginControllerLoginDtosView {
  departmentName: string | null;
  institutionName: string | null;
  ipAddress: string | null;
  logedAt: string | null;
  logoutAt: string | null;
  userCode: string | null;
  userPersonName: string | null;
  username: string | null;
}

export interface LoginControllerResetFiltersRequest {
  fromDate: string | null;
  toDate: string | null;
  usernameFilter: string | null;
}

export interface MiscellaneousStaffFeeControllerCurrentBillView {
  deptId: string | null;
}

export interface OpdBatchBillCancellationControllerBatchBillView {
  billTypeAtomic: BillTypeAtomic | null;
  deptId: string | null;
  discount: number;
  netTotal: number;
  total: number;
}

export interface OpdBillCancellationControllerBillItemsItemView {
  name: string | null;
}

export interface OpdBillCancellationControllerBillItemsView {
  item: OpdBillCancellationControllerBillItemsItemView | null;
  netValue: number;
}

export interface OpdBillCancellationControllerBillView {
  deptId: string | null;
  discount: number;
  netTotal: number;
  total: number;
}

export interface OpdBillCancellationControllerCancelOpdBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface OpdBillCancellationControllerOnPaymentMethodChangeRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface OpdPreBillControllerSearchKeywordView {
  billNo: string | null;
  netTotal: string | null;
  patientName: string | null;
  total: string | null;
}

export interface OpdPreBillReportControllerCreateCashierTableByAllUserPaymentDetailRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface OpdPreBillReportControllerCreateCashierTableByAllUserPaymentSummeryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface OpdPreBillReportControllerCreateCashierTableByUserPaymentForDetailRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface OpdPreSettleControllerCalculateDiscountRequest {
  paymentScheme: string | null;
}

export interface OpdPreSettleControllerPreBillView {
  discount: number;
  netTotal: number;
  paymentMethod: PaymentMethod | null;
  total: number;
}

export interface OpdPreSettleControllerSettleRequest {
  cashPaid: number;
  paymentMethod: PaymentMethod | null;
}

export interface OpdTokenControllerFillOpdTokensRequest {
  counter: string | null;
}

export interface OpdTokenControllerNavigateToNewOpdBillForCashierRequest {
  counter: string | null;
}

export interface OpdTokenControllerNavigateToNewOpdBillForCashierTabViewRequest {
  counter: string | null;
}

export interface OpdTokenControllerNavigateToSettleOpdPreBillRequest {
  counter: string | null;
}

export interface OpdTokenControllerToggleCalledStatusRequest {
  counter: string | null;
}

export interface OpdTokenControllerToggleCompletedStatusRequest {
  counter: string | null;
}

export interface PackageItemControllerItemsDepartmentView {
  name: string | null;
}

export interface PackageItemControllerItemsInstitutionView {
  name: string | null;
}

export interface PackageItemControllerItemsItemView {
  canRemoveItemfromPackage: boolean;
  name: string | null;
}

export interface PackageItemControllerItemsView {
  department: PackageItemControllerItemsDepartmentView | null;
  id: number | null;
  institution: PackageItemControllerItemsInstitutionView | null;
  item: PackageItemControllerItemsItemView | null;
}

export interface PasswordResetReportControllerRowsView {
  activated: boolean;
  activatedAt?: string | null;
  lastLoginAt: string | null;
  lastPasswordResetAt: string | null;
  retired: boolean;
  retiredAt?: string | null;
  retiredText: string | null;
  staffName: string | null;
  statusText: string | null;
  updatedBy: string | null;
  updatedBySeverity: string | null;
  username: string | null;
}

export interface PatientControllerCancelBillView {
  comments: string | null;
}

export interface PatientControllerCheckBeforeSaveAndGoToAdmissionRequest {
  currentCode: string | null;
  currentComments: string | null;
  currentCreditLimit: number | null;
  currentHasAnAccount: boolean | null;
  currentMobileNumberStringTransient: string | null;
  currentPersonAddress: string | null;
  currentPersonAgeDaysComponent: number;
  currentPersonAgeMonthsComponent: number;
  currentPersonAgeYearsComponent: number;
  currentPersonArea: string | null;
  currentPersonBloodGroup: string | null;
  currentPersonCivilStatus: string | null;
  currentPersonDob: string | null;
  currentPersonEmail: string | null;
  currentPersonForeigner: boolean;
  currentPersonFullName: string | null;
  currentPersonName: string | null;
  currentPersonNameWithInitials: string | null;
  currentPersonNic: string | null;
  currentPersonOccupation: string | null;
  currentPersonRace: string | null;
  currentPersonReligion: string | null;
  currentPersonSex: Sex | null;
  currentPersonTitle: Title | null;
  currentPhn: string | null;
  currentPhoneNumberStringTransient: string | null;
  currentSpecificStatus: SpecificPatientStatus | null;
  currentSpecificStatusComment: string | null;
}

export interface PatientControllerCheckBeforeSavePatientRequest {
  currentCode: string | null;
  currentComments: string | null;
  currentCreditLimit: number | null;
  currentHasAnAccount: boolean | null;
  currentMobileNumberStringTransient: string | null;
  currentPersonAddress: string | null;
  currentPersonAgeDaysComponent: number;
  currentPersonAgeMonthsComponent: number;
  currentPersonAgeYearsComponent: number;
  currentPersonArea: string | null;
  currentPersonBloodGroup: string | null;
  currentPersonCivilStatus: string | null;
  currentPersonDob: string | null;
  currentPersonEmail: string | null;
  currentPersonForeigner: boolean;
  currentPersonFullName: string | null;
  currentPersonName: string | null;
  currentPersonNameWithInitials: string | null;
  currentPersonNic: string | null;
  currentPersonOccupation: string | null;
  currentPersonRace: string | null;
  currentPersonReligion: string | null;
  currentPersonSex: Sex | null;
  currentPersonTitle: Title | null;
  currentPhn: string | null;
  currentPhoneNumberStringTransient: string | null;
  currentSpecificStatus: SpecificPatientStatus | null;
  currentSpecificStatusComment: string | null;
}

export interface PatientControllerClearSearchDetailsRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerNavigateToAddNewPatientForOpdRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerNavigateToAddNewPatientForOpticianRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerNavigateToAdmitFromPatientProfileRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerNavigateToBillingForCashierFromPatientProfileRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerNavigateToInwardAppointmentFromPatientProfileRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerNavigateToOpticianBillingRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerNavigateToOpticianProfileRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerNavigateToSaleFromOpticianRepairRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerPatientPersonView {
  ageAsString: string | null;
  mobile: string | null;
  nameWithTitle: string | null;
  phone: string | null;
  sex: Sex | null;
}

export interface PatientControllerPatientView {
  person: PatientControllerPatientPersonView | null;
  phn: string | null;
}

export interface PatientControllerReportKeyWordView {
  additionalDetails: boolean;
}

export interface PatientControllerSaveAndNavigateToAdmissionProfileRequest {
  currentCode: string | null;
  currentComments: string | null;
  currentCreditLimit: number | null;
  currentHasAnAccount: boolean | null;
  currentMobileNumberStringTransient: string | null;
  currentPersonAddress: string | null;
  currentPersonAgeDaysComponent: number;
  currentPersonAgeMonthsComponent: number;
  currentPersonAgeYearsComponent: number;
  currentPersonArea: string | null;
  currentPersonBloodGroup: string | null;
  currentPersonCivilStatus: string | null;
  currentPersonDob: string | null;
  currentPersonEmail: string | null;
  currentPersonForeigner: boolean;
  currentPersonFullName: string | null;
  currentPersonName: string | null;
  currentPersonNameWithInitials: string | null;
  currentPersonNic: string | null;
  currentPersonOccupation: string | null;
  currentPersonRace: string | null;
  currentPersonReligion: string | null;
  currentPersonSex: Sex | null;
  currentPersonTitle: Title | null;
  currentPhn: string | null;
  currentPhoneNumberStringTransient: string | null;
  currentSpecificStatus: SpecificPatientStatus | null;
  currentSpecificStatusComment: string | null;
}

export interface PatientControllerSearchFamilyByAddressRequest {
  searchMembershipCardNo: string | null;
  searchNic: string | null;
  searchPatientAddress: string | null;
  searchText: string | null;
}

export interface PatientControllerSearchFamilyByChhNameRequest {
  searchMembershipCardNo: string | null;
  searchNic: string | null;
  searchPatientAddress: string | null;
  searchText: string | null;
}

export interface PatientControllerSearchFamilyByNICRequest {
  searchMembershipCardNo: string | null;
  searchNic: string | null;
  searchPatientAddress: string | null;
  searchText: string | null;
}

export interface PatientControllerSearchFamilyRequest {
  searchMembershipCardNo: string | null;
  searchNic: string | null;
  searchPatientAddress: string | null;
  searchText: string | null;
}

export interface PatientControllerSearchPatientForOpdRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerSearchPatientForOpticianRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerSearchPatientForPatientDepostRequest {
  searchMrn: string | null;
  searchName: string | null;
  searchPhone: string | null;
}

export interface PatientControllerSearchPersonsRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerSearchedPersonsView {
  address: string | null;
  ageAsString: string | null;
  mobile: string | null;
  name: string | null;
  phone: string | null;
  sex?: Sex | null;
}

export interface PatientControllerToAddNewPatientRequest {
  searchBillId: string | null;
  searchName: string | null;
  searchNic: string | null;
  searchPatientCode: string | null;
  searchPatientId: string | null;
  searchPhn: string | null;
  searchPhone: string | null;
  searchSampleId: string | null;
}

export interface PatientControllerYearMonthDayView {
  day: string | null;
  month: string | null;
  year: string | null;
}

export interface PatientInsuranceControllerInsuranceProfilesCreditCompanyView {
  name: string | null;
}

export interface PatientInsuranceControllerInsuranceProfilesView {
  active?: boolean;
  creditCompany?: PatientInsuranceControllerInsuranceProfilesCreditCompanyView | null;
  creditLimit?: number;
  expired?: boolean;
  memberId?: string | null;
  policyNo?: string | null;
  primary?: boolean;
  referenceNo?: string | null;
  validFrom?: string | null;
  validTo?: string | null;
}

export interface PaymentGatewayControllerNewPaymentGatewayTransactionView {
  idStr: string | null;
}

export interface PaymentItemControllerDeleteRequest {
  currentCode: string | null;
  currentConsideredForCosting: boolean;
  currentFullName: string | null;
  currentName: string | null;
  currentPrintName: string | null;
}

export interface PaymentItemControllerPrepareAddRequest {
  currentCode: string | null;
  currentConsideredForCosting: boolean;
  currentFullName: string | null;
  currentName: string | null;
  currentPrintName: string | null;
}

export interface PaymentItemControllerSaveSelectedRequest {
  currentCode: string | null;
  currentConsideredForCosting: boolean;
  currentFullName: string | null;
  currentName: string | null;
  currentPrintName: string | null;
}

export interface PersonInstitutionControllerWithOutInstitutionPersonsStaffsPersonView {
  name: string | null;
}

export interface PersonInstitutionControllerWithOutInstitutionPersonsStaffsSpecialityView {
  name: string | null;
}

export interface PersonInstitutionControllerWithOutInstitutionPersonsStaffsView {
  id: number | null;
  person: PersonInstitutionControllerWithOutInstitutionPersonsStaffsPersonView | null;
  speciality: PersonInstitutionControllerWithOutInstitutionPersonsStaffsSpecialityView | null;
}

export interface PersonRelationshipControllerCurrentView {
  apToBpRelationship: Relationship | null;
}

export interface PettyCashBillControllerSettleReturnBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
  returnAmount: number;
}

export interface PettyCashBillSearchBillView {
  deptId: string | null;
  netTotal: number;
  paymentMethod: PaymentMethod | null;
}

export interface QuickBookReportControllerQuickBookFormatsView {
  accnt?: string | null;
  amount?: number;
  custFld1: string | null;
  custFld2: string | null;
  custFld3: string | null;
  custFld4: string | null;
  custFld5: string | null;
  custFld6: string | null;
  date: string | null;
  docNum: string | null;
  invItem?: string | null;
  invItemType?: string | null;
  memo: string | null;
  name: string | null;
  poNum: string | null;
  qbClass: string | null;
  rowType: string | null;
  trnsType: string | null;
}

export interface RelationControllerDeleteRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface RelationControllerFillItemsRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface RelationControllerPrepareAddRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface RelationControllerSaveSelectedRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface ReportsControllerSearchKeywordView {
  billNo: string | null;
  itemName: string | null;
}

export interface RequestControllerApprovePettyCashCancellationRequestRequest {
  currentRequestBillPaymentMethod: PaymentMethod | null;
}

export interface RevenueControllerFillRevenueReportRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface RevenueControllerFillRevenueSummeryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface RevenueControllerRowsView {
  boldDbl1: boolean;
  boldDbl2: boolean;
  boldDbl3: boolean;
  boldDbl4: boolean;
  boldStr1: boolean;
  boldStr2: boolean;
  boldStr3: boolean;
  dbl1: number;
  dbl2: number;
  dbl3: number;
  dbl4: number;
  str1: string | null;
  str2: string | null;
  str3: string | null;
}

export interface RevinewReportControllerCreateCashierTableByDepartmentRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface RevinewReportControllerWebUserInstitutionView {
  name: string | null;
}

export interface RevinewReportControllerWebUserView {
  institution: RevinewReportControllerWebUserInstitutionView | null;
  webUserPerson: RevinewReportControllerWebUserWebUserPersonView | null;
}

export interface RevinewReportControllerWebUserWebUserPersonView {
  name: string | null;
}

export interface SearchControllerAddToStockRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerBillListReportDtosView {
  billClass: string | null;
  billId?: number | null;
  billNumber: string | null;
  billTypeAtomic: string | null;
  cancelled?: boolean | null;
  createdAt: string | null;
  createdUserName: string | null;
  discount: number | null;
  netTotal: number | null;
  patientName: string | null;
  paymentMethod: string | null;
  refunded?: boolean | null;
  retired?: boolean | null;
  total: number | null;
}

export interface SearchControllerCashierPreBillSearchDtosView {
  cancelled?: boolean | null;
  cancelledBillCreatedAt?: string | null;
  cancelledBillCreatorName?: string | null;
  createdAt: string | null;
  creatorName: string | null;
  departmentName: string | null;
  deptId: string | null;
  discount: number | null;
  id: number | null;
  netTotal: number | null;
  patientName?: string | null;
  paymentMethod: PaymentMethod | null;
  paymentSchemeName?: string | null;
  referenceBillCancelled?: boolean | null;
  referenceBillCreatedAt?: string | null;
  referenceBillCreatorName?: string | null;
  referenceBillDeptId?: string | null;
  referenceBillId?: number | null;
  referenceBillRefunded?: boolean | null;
  refunded?: boolean | null;
  refundedBillCreatedAt?: string | null;
  refundedBillCreatorName?: string | null;
  retired?: boolean | null;
  retiredAt?: string | null;
  toDepartmentName?: string | null;
  toInstitutionName?: string | null;
  toStaffName?: string | null;
  total: number | null;
}

export interface SearchControllerCreateChannelDueBillFeeByAgentRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateCreditBillsWithPharmacyBillRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateDisposalIssueTableToApproveRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateDisposalIssueTableToFinalizeRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateDueFeeTableAllRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateDueFeeTableInwardAllRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateIssueForRequestTableToApproveRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateIssueForRequestTableToFinalizeRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreatePettyApproveTableRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreatePettyCashToApproveTableRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreatePharmacyPaymentRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreatePharmacyPrescriptionBillTableRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreatePreBillsNotPaidRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateReceiveTableToApproveRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateReceiveTableToFinalizeRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateStorePaharmacyPaymentRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateStorePaymentRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerCreateTableByBillTypeAllDepartmentRequest {
  fromDate: string | null;
  maxResult: number;
  toDate: string | null;
}

export interface SearchControllerCreateTableByBillTypeRequest {
  fromDate: string | null;
  maxResult: number;
  toDate: string | null;
}

export interface SearchControllerCreateTableByKeywordForPharmacyDisposalIssueRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerDisposalIssueBillDtosView {
  billCreatedAt: string | null;
  billDepartmentName: string | null;
  billDeptId: string | null;
  billFromInstitutionName: string | null;
  billId: number | null;
  billNetTotal: number | null;
  cancelled: boolean | null;
  refunded: boolean | null;
}

export interface SearchControllerDisposalIssueBillItemDtosView {
  billCreatedAt: string | null;
  billDeptId: string | null;
  billFromInstitutionName: string | null;
  billId: number | null;
  itemCode: string | null;
  itemName: string | null;
  itemValue: number | null;
  qty: number | null;
}

export interface SearchControllerFillPatientLabreportTableRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerGenerateAllCashierSummaryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerGenerateMyCashierDetailedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerGenerateMyCashierSummaryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerNavigateToAddToStockBillListRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerNavigateToListSingleUserBillsRequest {
  endBillId: number | null;
  startBillId: number | null;
}

export interface SearchControllerOpdSaleSummaryDtosView {
  bhtNo: string | null;
  billItemId: number | null;
  billedDate: string | null;
  categoryId?: number | null;
  categoryName: string | null;
  discountAmount: number | null;
  grossAmount: number | null;
  hospitalFee: number | null;
  itemCount: number | null;
  itemId: number | null;
  itemName: string | null;
  netTotal: number | null;
  patientName: string | null;
  professionalFee: number | null;
  serviceCharge: number | null;
  staffName: string | null;
}

export interface SearchControllerPatientsPersonView {
  address: string | null;
  nameWithTitle: string | null;
  phone: string | null;
  sex: Sex | null;
}

export interface SearchControllerPatientsView {
  age: string | null;
  person: SearchControllerPatientsPersonView | null;
}

export interface SearchControllerPharmacyAdjustmentBillItemDtosView {
  billCreatedAt: string | null;
  billDeptId: string | null;
  billId: number | null;
  billTypeAtomic: BillTypeAtomic | null;
  cancelledAt?: string | null;
  itemCode: string | null;
  itemName: string | null;
  referenceBillCancelled?: boolean | null;
  referenceBillRefunded?: boolean | null;
  refundedAt?: string | null;
}

export interface SearchControllerPreBillSearchDtosView {
  billTypeAtomic?: BillTypeAtomic | null;
  cancelled: boolean | null;
  cancelledBillCreatedAt?: string | null;
  cancelledBillCreatorName?: string | null;
  createdAt: string | null;
  creatorName: string | null;
  deptId: string | null;
  id: number | null;
  netTotal: number | null;
  patientName: string | null;
  paymentMethod: PaymentMethod | null;
  referenceBillId: number | null;
}

export interface SearchControllerProcessAllFinancialTransactionalBillListBySingleUserByIdsRequest {
  endBillId: number | null;
  startBillId: number | null;
}

export interface SearchControllerProcessAllFinancialTransactionalSummarybySingleUserByIdsRequest {
  endBillId: number | null;
  startBillId: number | null;
}

export interface SearchControllerReportSettledPharmacyBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerSearchApprovedReportsWithCancelledOrReturnedBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SearchControllerSearchPharmacyBillsByBillTypeRequest {
  billType: BillType | null;
  fromDate: string | null;
  maxResult: number;
  toDate: string | null;
}

export interface SearchControllerTransferRequestDtosIssuedBillsView {
  billId: number | null;
  cancelled: boolean | null;
  deptId: string | null;
}

export interface SearchControllerTransferRequestDtosView {
  billId: number | null;
  cancelled: boolean | null;
  cancelledAt?: string | null;
  cancellerName?: string | null;
  createdAt: string | null;
  creatorName: string | null;
  deptId: string | null;
  fromDepartmentName: string | null;
  fullyIssued: boolean | null;
  issuedBills: SearchControllerTransferRequestDtosIssuedBillsView[] | null;
}

export interface ServiceCategoryControllerDeleteRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface ServiceCategoryControllerPrepareAddRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface ServiceCategoryControllerSaveSelectedRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface ServiceSubCategoryControllerDeleteRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface ServiceSubCategoryControllerPrepareAddRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface ServiceSubCategoryControllerSaveSelectedRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface SessionControllerAcceptOnlineBookingForAllSessionsRequest {
  currentPreferenceApplicationInstitution: ApplicationInstitution | null;
  currentPreferenceBhtNumberWithOutAdmissionType: boolean;
  currentPreferenceBhtNumberWithYear: boolean;
  currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor: boolean | null;
  currentPreferenceCcItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceChannelBillDouble: boolean;
  currentPreferenceChannelBillPaperType: PaperType | null;
  currentPreferenceChannelSettleWithoutPatientPhoneNumber: boolean;
  currentPreferenceChannelWithOutReferenceNumber: boolean;
  currentPreferenceChannelingBillHeaderTemplate: string | null;
  currentPreferenceChannellingPaymentMethod: PaymentMethod | null;
  currentPreferenceCheckPaymentSchemeValidation: boolean;
  currentPreferenceDepNumGenFromToDepartment: boolean;
  currentPreferenceFamilyMembership: boolean;
  currentPreferenceFiveFivePaperWithHeadings: boolean;
  currentPreferenceGenarateOpdTokenNumbersToCounterWise: boolean;
  currentPreferenceGrnBillDetailed: boolean;
  currentPreferenceInpatientFinalBillPrintHeader: string | null;
  currentPreferenceInwardAddServiceBillTimeCheck: boolean;
  currentPreferenceInwardChangeAdmissionFee: boolean;
  currentPreferenceInwardDepositBillTemplate: string | null;
  currentPreferenceInwardDepositCancelBillTemplate: string | null;
  currentPreferenceInwardDepositPaymentBillPaper: PaperType | null;
  currentPreferenceInwardItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceInwardMoChargeCalculateInitialTime: boolean;
  currentPreferenceInwardServiceBillPaperType: PaperType | null;
  currentPreferenceLogoName: string | null;
  currentPreferenceMembershipExpires: boolean;
  currentPreferenceMicroBiologyFont: string | null;
  currentPreferenceNeedAreaForPatientRegistration: boolean;
  currentPreferenceNeedNicForPatientRegistration: boolean;
  currentPreferenceNeedPhoneNumberForPatientRegistration: boolean;
  currentPreferenceNumberOfCCBillCopies: number | null;
  currentPreferenceNumberOfChannellingBillCopies: number | null;
  currentPreferenceNumberOfOPDBillCopies: number | null;
  currentPreferenceOpdBillPaperType: PaperType | null;
  currentPreferenceOpdBillTemplate: string | null;
  currentPreferenceOpdItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceOpdSettleWithoutCashTendered: boolean;
  currentPreferenceOpdSettleWithoutPatientArea: boolean;
  currentPreferenceOpdSettleWithoutPatientPhoneNumber: boolean;
  currentPreferenceOpdSettleWithoutReferralDetails: boolean;
  currentPreferencePartialPaymentOfOpdBillsAllowed: boolean;
  currentPreferencePartialPaymentOfOpdPreBillsAllowed: boolean;
  currentPreferencePartialPaymentOfPharmacyBillsAllowed: boolean;
  currentPreferencePharmacyBillPrabodha: boolean;
  currentPreferencePharmacyBillWithOutItem: boolean;
  currentPreferencePharmayPurchaseWithLastRate: boolean;
  currentPreferencePrintBarcodeInOpdBill: boolean | null;
  currentPreferenceSendSmsOnChannelBooking: boolean;
  currentPreferenceSendSmsOnChannelBookingCancellation: boolean;
  currentPreferenceSendSmsOnChannelBookingCompletion: boolean;
  currentPreferenceSendSmsOnChannelBookingDocterPayment: boolean;
  currentPreferenceSendSmsOnChannelBookingNoShow: boolean;
  currentPreferenceSendSmsOnChannelDoctorArrival: boolean;
  currentPreferenceSentDailySmsSummeryForReferringDoctors: boolean | null;
  currentPreferenceSentEmailWithInvestigationReportApproval: boolean | null;
  currentPreferenceSentSmsWithInvestigationRequestApproval: boolean | null;
  currentPreferenceShowBarCodeInChannelBookingBill: boolean;
  currentPreferenceShowBillWiseDetails: boolean;
  currentPreferenceShowOnlyMarkedDoctors: boolean;
  currentPreferenceSmsTemplateForChannelBooking: string | null;
  currentPreferenceSmsTemplateForChannelBookingCancellation: string | null;
  currentPreferenceSmsTemplateForChannelBookingCompletion: string | null;
  currentPreferenceSmsTemplateForChannelBookingDoctorPayment: string | null;
  currentPreferenceSmsTemplateForChannelBookingNoShow: string | null;
  currentPreferenceSmsTemplateForChannelDoctorArrival: string | null;
  currentPreferenceTranferNetTotalbyRetailRate: boolean;
  department: string | null;
  departmentPreferencePharmacyBillPaperType: PaperType | null;
  departmentPreferencePharmacyWholesaleBillTemplate: string | null;
}

export interface SessionControllerApplicationPreferenceView {
  inwardAddmissionStatemenetEnglish?: string | null;
  inwardAddmissionStatemenetSinhala?: string | null;
  loggingHeader?: string | null;
  loggingText?: string | null;
  logoUrl?: string | null;
  smsMessageParameterName?: string | null;
  smsPassword?: string | null;
  smsPasswordParameterName?: string | null;
  smsPhoneNumberParameterName?: string | null;
  smsUserAlias?: string | null;
  smsUserAliasParameterName?: string | null;
  smsUsername?: string | null;
  smsUsernameParameterName?: string | null;
}

export interface SessionControllerChangePasswordRequest {
  newPasswordConfirm: string | null;
  oldPassword: string | null;
  password: string | null;
}

export interface SessionControllerCreateFirstLoginRequest {
  departmentName: string | null;
  institutionName: string | null;
  password: string | null;
  userName: string | null;
}

export interface SessionControllerCurrentPreferenceView {
  allowtoChangePaymentMethodDuringPayment?: boolean;
  applicationInstitution?: ApplicationInstitution | null;
  autodisplayMenu: boolean;
  bhtNumberWithOutAdmissionType: boolean;
  bhtNumberWithYear?: boolean;
  canSettleOpdBillWithInvestigationsWithoutReferringDoctor: boolean | null;
  ccItemListingStrategy: ItemListingStrategy | null;
  changeTextCasesPatientName?: string | null;
  channelBillDouble?: boolean;
  channelBillPaperType?: PaperType | null;
  channelDoctorArivalMsgSend?: boolean;
  channelSettleWithoutPatientPhoneNumber?: boolean;
  channelWithOutReferenceNumber?: boolean;
  channelingBillHeaderTemplate: string | null;
  channellingPaymentMethod?: PaymentMethod | null;
  checkPaymentSchemeValidation?: boolean;
  depNumGenFromToDepartment?: boolean;
  emailRegex?: string | null;
  familyMembership?: boolean;
  fiveFivePaperWithHeadings?: boolean;
  genarateOpdTokenNumbersToCounterWise: boolean;
  grnBillDetailed?: boolean;
  hasAwebsiteAsFrontEnd?: boolean;
  inpatientFinalBillPrintHeader: string | null;
  institutionRestrictedBilling?: boolean;
  institutionSpecificItems?: boolean;
  inwardAddServiceBillTimeCheck?: boolean;
  inwardAddmissionStatemenetEnglish?: string | null;
  inwardAddmissionStatemenetSinhala?: string | null;
  inwardChangeAdmissionFee?: boolean;
  inwardDepositBillTemplate?: string | null;
  inwardDepositCancelBillTemplate?: string | null;
  inwardDepositPaymentBillPaper: PaperType | null;
  inwardItemListingStrategy: ItemListingStrategy | null;
  inwardMoChargeCalculateInitialTime?: boolean;
  inwardServiceBillPaperType: PaperType | null;
  lengthOfOTPIndexes?: string | null;
  loggingHeader?: string | null;
  loggingText?: string | null;
  logoName?: string | null;
  logoUrl?: string | null;
  longDateFormat?: string | null;
  longDateTimeFormat?: string | null;
  longTimeFormat?: string | null;
  membershipExpires?: boolean;
  microBiologyFont?: string | null;
  mobileRegex?: string | null;
  nameRegex?: string | null;
  needAreaForPatientRegistration?: boolean;
  needNicForPatientRegistration?: boolean;
  needPhoneNumberForPatientRegistration?: boolean;
  nicRegex?: string | null;
  numberOfCCBillCopies: number | null;
  numberOfChannellingBillCopies: number | null;
  numberOfOPDBillCopies: number | null;
  opdBillPaperType?: PaperType | null;
  opdBillTemplate: string | null;
  opdBillingAftershiftStart?: boolean;
  opdItemListingStrategy: ItemListingStrategy | null;
  opdSettleWithoutCashTendered?: boolean;
  opdSettleWithoutPatientArea: boolean;
  opdSettleWithoutPatientPhoneNumber?: boolean;
  opdSettleWithoutReferralDetails?: boolean;
  partialPaymentOfOpdBillsAllowed?: boolean;
  partialPaymentOfOpdPreBillsAllowed?: boolean;
  partialPaymentOfPharmacyBillsAllowed: boolean;
  paymentMethodAllowedInInwardMatrix?: boolean;
  pharmacyBillFooter?: string | null;
  pharmacyBillHeader?: string | null;
  pharmacyBillPaperType?: PaperType | null;
  pharmacyBillPrabodha?: boolean;
  pharmacyBillWithOutItem?: boolean;
  pharmayPurchaseWithLastRate?: boolean;
  printBarcodeInOpdBill?: boolean | null;
  sendSmsOnChannelBooking: boolean;
  sendSmsOnChannelBookingCancellation: boolean;
  sendSmsOnChannelBookingCompletion: boolean;
  sendSmsOnChannelBookingDocterPayment: boolean;
  sendSmsOnChannelBookingNoShow: boolean;
  sendSmsOnChannelDoctorArrival: boolean;
  sentDailySmsSummeryForReferringDoctors?: boolean | null;
  sentEmailWithInvestigationReportApproval?: boolean | null;
  sentSmsWithInvestigationRequestApproval?: boolean | null;
  shortDateFormat?: string | null;
  shortDateTimeFormat?: string | null;
  shortTimeFormat?: string | null;
  showBarCodeInChannelBookingBill: boolean;
  showBillWiseDetails: boolean;
  showOnlyMarkedDoctors?: boolean;
  smsAuthenticationType?: RestAuthenticationType | null;
  smsMessageParameterName?: string | null;
  smsPassword?: string | null;
  smsPasswordParameterName?: string | null;
  smsPhoneNumberParameterName?: string | null;
  smsTemplateForChannelBooking: string | null;
  smsTemplateForChannelBookingCancellation: string | null;
  smsTemplateForChannelBookingCompletion: string | null;
  smsTemplateForChannelBookingDoctorPayment: string | null;
  smsTemplateForChannelBookingNoShow: string | null;
  smsTemplateForChannelDoctorArrival: string | null;
  smsTemplateForOpdBillSetting?: string | null;
  smsUrl?: string | null;
  smsUserAlias?: string | null;
  smsUserAliasParameterName?: string | null;
  smsUsername?: string | null;
  smsUsernameParameterName?: string | null;
  themeName?: string | null;
  tranferNetTotalbyRetailRate?: boolean;
}

export interface SessionControllerFillCurrentPreferencesRequest {
  currentPreferenceApplicationInstitution: ApplicationInstitution | null;
  currentPreferenceBhtNumberWithOutAdmissionType: boolean;
  currentPreferenceBhtNumberWithYear: boolean;
  currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor: boolean | null;
  currentPreferenceCcItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceChannelBillDouble: boolean;
  currentPreferenceChannelBillPaperType: PaperType | null;
  currentPreferenceChannelSettleWithoutPatientPhoneNumber: boolean;
  currentPreferenceChannelWithOutReferenceNumber: boolean;
  currentPreferenceChannelingBillHeaderTemplate: string | null;
  currentPreferenceChannellingPaymentMethod: PaymentMethod | null;
  currentPreferenceCheckPaymentSchemeValidation: boolean;
  currentPreferenceDepNumGenFromToDepartment: boolean;
  currentPreferenceFamilyMembership: boolean;
  currentPreferenceFiveFivePaperWithHeadings: boolean;
  currentPreferenceGenarateOpdTokenNumbersToCounterWise: boolean;
  currentPreferenceGrnBillDetailed: boolean;
  currentPreferenceInpatientFinalBillPrintHeader: string | null;
  currentPreferenceInwardAddServiceBillTimeCheck: boolean;
  currentPreferenceInwardChangeAdmissionFee: boolean;
  currentPreferenceInwardDepositBillTemplate: string | null;
  currentPreferenceInwardDepositCancelBillTemplate: string | null;
  currentPreferenceInwardDepositPaymentBillPaper: PaperType | null;
  currentPreferenceInwardItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceInwardMoChargeCalculateInitialTime: boolean;
  currentPreferenceInwardServiceBillPaperType: PaperType | null;
  currentPreferenceLogoName: string | null;
  currentPreferenceMembershipExpires: boolean;
  currentPreferenceMicroBiologyFont: string | null;
  currentPreferenceNeedAreaForPatientRegistration: boolean;
  currentPreferenceNeedNicForPatientRegistration: boolean;
  currentPreferenceNeedPhoneNumberForPatientRegistration: boolean;
  currentPreferenceNumberOfCCBillCopies: number | null;
  currentPreferenceNumberOfChannellingBillCopies: number | null;
  currentPreferenceNumberOfOPDBillCopies: number | null;
  currentPreferenceOpdBillPaperType: PaperType | null;
  currentPreferenceOpdBillTemplate: string | null;
  currentPreferenceOpdItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceOpdSettleWithoutCashTendered: boolean;
  currentPreferenceOpdSettleWithoutPatientArea: boolean;
  currentPreferenceOpdSettleWithoutPatientPhoneNumber: boolean;
  currentPreferenceOpdSettleWithoutReferralDetails: boolean;
  currentPreferencePartialPaymentOfOpdBillsAllowed: boolean;
  currentPreferencePartialPaymentOfOpdPreBillsAllowed: boolean;
  currentPreferencePartialPaymentOfPharmacyBillsAllowed: boolean;
  currentPreferencePharmacyBillPrabodha: boolean;
  currentPreferencePharmacyBillWithOutItem: boolean;
  currentPreferencePharmayPurchaseWithLastRate: boolean;
  currentPreferencePrintBarcodeInOpdBill: boolean | null;
  currentPreferenceSendSmsOnChannelBooking: boolean;
  currentPreferenceSendSmsOnChannelBookingCancellation: boolean;
  currentPreferenceSendSmsOnChannelBookingCompletion: boolean;
  currentPreferenceSendSmsOnChannelBookingDocterPayment: boolean;
  currentPreferenceSendSmsOnChannelBookingNoShow: boolean;
  currentPreferenceSendSmsOnChannelDoctorArrival: boolean;
  currentPreferenceSentDailySmsSummeryForReferringDoctors: boolean | null;
  currentPreferenceSentEmailWithInvestigationReportApproval: boolean | null;
  currentPreferenceSentSmsWithInvestigationRequestApproval: boolean | null;
  currentPreferenceShowBarCodeInChannelBookingBill: boolean;
  currentPreferenceShowBillWiseDetails: boolean;
  currentPreferenceShowOnlyMarkedDoctors: boolean;
  currentPreferenceSmsTemplateForChannelBooking: string | null;
  currentPreferenceSmsTemplateForChannelBookingCancellation: string | null;
  currentPreferenceSmsTemplateForChannelBookingCompletion: string | null;
  currentPreferenceSmsTemplateForChannelBookingDoctorPayment: string | null;
  currentPreferenceSmsTemplateForChannelBookingNoShow: string | null;
  currentPreferenceSmsTemplateForChannelDoctorArrival: string | null;
  currentPreferenceTranferNetTotalbyRetailRate: boolean;
  department: string | null;
  departmentPreferencePharmacyBillPaperType: PaperType | null;
  departmentPreferencePharmacyWholesaleBillTemplate: string | null;
}

export interface SessionControllerGenerateOpdBillTemplateRequest {
  currentPreferenceApplicationInstitution: ApplicationInstitution | null;
  currentPreferenceBhtNumberWithOutAdmissionType: boolean;
  currentPreferenceBhtNumberWithYear: boolean;
  currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor: boolean | null;
  currentPreferenceCcItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceChannelBillDouble: boolean;
  currentPreferenceChannelBillPaperType: PaperType | null;
  currentPreferenceChannelSettleWithoutPatientPhoneNumber: boolean;
  currentPreferenceChannelWithOutReferenceNumber: boolean;
  currentPreferenceChannelingBillHeaderTemplate: string | null;
  currentPreferenceChannellingPaymentMethod: PaymentMethod | null;
  currentPreferenceCheckPaymentSchemeValidation: boolean;
  currentPreferenceDepNumGenFromToDepartment: boolean;
  currentPreferenceFamilyMembership: boolean;
  currentPreferenceFiveFivePaperWithHeadings: boolean;
  currentPreferenceGenarateOpdTokenNumbersToCounterWise: boolean;
  currentPreferenceGrnBillDetailed: boolean;
  currentPreferenceInpatientFinalBillPrintHeader: string | null;
  currentPreferenceInwardAddServiceBillTimeCheck: boolean;
  currentPreferenceInwardChangeAdmissionFee: boolean;
  currentPreferenceInwardDepositBillTemplate: string | null;
  currentPreferenceInwardDepositCancelBillTemplate: string | null;
  currentPreferenceInwardDepositPaymentBillPaper: PaperType | null;
  currentPreferenceInwardItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceInwardMoChargeCalculateInitialTime: boolean;
  currentPreferenceInwardServiceBillPaperType: PaperType | null;
  currentPreferenceLogoName: string | null;
  currentPreferenceMembershipExpires: boolean;
  currentPreferenceMicroBiologyFont: string | null;
  currentPreferenceNeedAreaForPatientRegistration: boolean;
  currentPreferenceNeedNicForPatientRegistration: boolean;
  currentPreferenceNeedPhoneNumberForPatientRegistration: boolean;
  currentPreferenceNumberOfCCBillCopies: number | null;
  currentPreferenceNumberOfChannellingBillCopies: number | null;
  currentPreferenceNumberOfOPDBillCopies: number | null;
  currentPreferenceOpdBillPaperType: PaperType | null;
  currentPreferenceOpdBillTemplate: string | null;
  currentPreferenceOpdItemListingStrategy: ItemListingStrategy | null;
  currentPreferenceOpdSettleWithoutCashTendered: boolean;
  currentPreferenceOpdSettleWithoutPatientArea: boolean;
  currentPreferenceOpdSettleWithoutPatientPhoneNumber: boolean;
  currentPreferenceOpdSettleWithoutReferralDetails: boolean;
  currentPreferencePartialPaymentOfOpdBillsAllowed: boolean;
  currentPreferencePartialPaymentOfOpdPreBillsAllowed: boolean;
  currentPreferencePartialPaymentOfPharmacyBillsAllowed: boolean;
  currentPreferencePharmacyBillPrabodha: boolean;
  currentPreferencePharmacyBillWithOutItem: boolean;
  currentPreferencePharmayPurchaseWithLastRate: boolean;
  currentPreferencePrintBarcodeInOpdBill: boolean | null;
  currentPreferenceSendSmsOnChannelBooking: boolean;
  currentPreferenceSendSmsOnChannelBookingCancellation: boolean;
  currentPreferenceSendSmsOnChannelBookingCompletion: boolean;
  currentPreferenceSendSmsOnChannelBookingDocterPayment: boolean;
  currentPreferenceSendSmsOnChannelBookingNoShow: boolean;
  currentPreferenceSendSmsOnChannelDoctorArrival: boolean;
  currentPreferenceSentDailySmsSummeryForReferringDoctors: boolean | null;
  currentPreferenceSentEmailWithInvestigationReportApproval: boolean | null;
  currentPreferenceSentSmsWithInvestigationRequestApproval: boolean | null;
  currentPreferenceShowBarCodeInChannelBookingBill: boolean;
  currentPreferenceShowBillWiseDetails: boolean;
  currentPreferenceShowOnlyMarkedDoctors: boolean;
  currentPreferenceSmsTemplateForChannelBooking: string | null;
  currentPreferenceSmsTemplateForChannelBookingCancellation: string | null;
  currentPreferenceSmsTemplateForChannelBookingCompletion: string | null;
  currentPreferenceSmsTemplateForChannelBookingDoctorPayment: string | null;
  currentPreferenceSmsTemplateForChannelBookingNoShow: string | null;
  currentPreferenceSmsTemplateForChannelDoctorArrival: string | null;
  currentPreferenceTranferNetTotalbyRetailRate: boolean;
  department: string | null;
  departmentPreferencePharmacyBillPaperType: PaperType | null;
  departmentPreferencePharmacyWholesaleBillTemplate: string | null;
}

export interface SessionControllerLoggedPreferenceView {
  pharmacyBillFooter?: string | null;
}

export interface SessionControllerLoggedSiteView {
  name?: string | null;
}

export interface SessionControllerLoginActionWithoutDepartmentRequest {
  password: string | null;
  userName: string | null;
}

export interface SessionControllerLoginForChannelingTabViewRequest {
  password: string | null;
  userName: string | null;
}

export interface SessionControllerSelectDepartmentForChannelingTabViewRequest {
  department: string | null;
}

export interface SessionControllerSelectDepartmentRequest {
  department: string | null;
}

export interface SessionControllerUserPreferenceView {
  pharmacyBillFooter?: string | null;
}

export interface SmsControllerSearchPatientsForBulkSmsRequest {
  ageFrom: number | null;
  ageTo: number | null;
  area: string | null;
  maxNumberToList: number | null;
  sex: Sex | null;
  smsTemplate: string | null;
}

export interface SmsControllerSelectedSmsView {
  receivedMessage: string | null;
}

export interface SmsControllerSendBulkSmsToNumbersRequest {
  smsMessage: string | null;
  smsNumbersInput: string | null;
}

export interface SmsControllerSendBulkSmsToPatientsRequest {
  ageFrom: number | null;
  ageTo: number | null;
  area: string | null;
  maxNumberToList: number | null;
  sex: Sex | null;
  smsTemplate: string | null;
}

export interface SmsControllerSendSmsFromWebRequest {
  smsMessage: string | null;
  smsNumber: string | null;
}

export interface SmsControllerSmsDtoListView {
  createdAt: string | null;
  failureMessage: string | null;
  message: string | null;
  patientNameWithTitle: string | null;
  recipient: string | null;
  sentAt?: string | null;
  smsId: number | null;
  smsType: MessageType | null;
  success: boolean | null;
}

export interface SpecialityControllerDeleteRequest {
  currentDefaultProfessionalFeeCategory: InwardChargeType | null;
  currentDescription: string | null;
  currentId: number | null;
  currentName: string | null;
}

export interface SpecialityControllerDownloadAsExcelRequest {
  currentDefaultProfessionalFeeCategory: InwardChargeType | null;
  currentDescription: string | null;
  currentId: number | null;
  currentName: string | null;
}

export interface SpecialityControllerPrepareAddRequest {
  currentDefaultProfessionalFeeCategory: InwardChargeType | null;
  currentDescription: string | null;
  currentId: number | null;
  currentName: string | null;
}

export interface SpecialityControllerSaveSelectedRequest {
  currentDefaultProfessionalFeeCategory: InwardChargeType | null;
  currentDescription: string | null;
  currentId: number | null;
  currentName: string | null;
}

export interface TheatreControllerDeleteRequest {
  current: string | null;
  currentName: string | null;
}

export interface TheatreControllerPrepareAddRequest {
  current: string | null;
  currentName: string | null;
}

export interface TheatreControllerSaveSelectedRequest {
  current: string | null;
  currentName: string | null;
}

export interface TokenControllerCallTokenRequest {
  counter: string | null;
}

export interface TokenControllerFillPharmacyTokensCalledCounterWiseRequest {
  selectedCounter: string | null;
}

export interface TokenControllerFillPharmacyTokensCompletedRequest {
  counter: string | null;
}

export interface TokenControllerFillPharmacyTokensRequest {
  counter: string | null;
}

export interface TokenControllerLogoutFromTvScreenRequest {
  selectedCounter: string | null;
}

export interface TokenControllerNavigateToNewPharmacyBillForCashierRequest {
  counter: string | null;
}

export interface TokenControllerNavigateToNewPharmacyRetailSaleRequest {
  counter: string | null;
}

export interface TokenControllerNavigateToSaleForCashierRequest {
  counter: string | null;
}

export interface TokenControllerNavigateToSettlePharmacyPreBillRequest {
  counter: string | null;
}

export interface TokenControllerToggleCalledStatusRequest {
  counter: string | null;
}

export interface TokenControllerToggleCompletedStatusAndRefreshPharmacyTokensRequest {
  counter: string | null;
}

export interface TriggerSubscriptionControllerTriggerSubscriptionsDepartmentView {
  name: string | null;
}

export interface TriggerSubscriptionControllerTriggerSubscriptionsView {
  department?: TriggerSubscriptionControllerTriggerSubscriptionsDepartmentView | null;
  id: number | null;
  orderNumber: number;
  triggerType: TriggerType | null;
}

export interface TwoFactorAuthControllerAuthLogsView {
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface UploadControllerItemsView {
  webContent: UploadControllerItemsWebContentView | null;
}

export interface UploadControllerItemsWebContentView {
  name: string | null;
  orderNo: number;
}

export interface UploadControllerSaveRequest {
  selectedComments: string | null;
  selectedWebContentName: string | null;
}

export interface UploadControllerSelectedView {
  comments: string | null;
  idStr: string | null;
  webContent: UploadControllerSelectedWebContentView | null;
}

export interface UploadControllerSelectedWebContentView {
  name: string | null;
  orderNo: number;
}

export interface UploadControllerUploadRequest {
  selectedWebContentName: string | null;
  selectedWebContentOrderNo: number;
}

export interface UserDashboardControllerAllDepartmentsView {
  accessCount?: number | null;
  accessed: boolean;
  assignedViaPrivilege: boolean;
  departmentName: string | null;
  institutionName: string | null;
  lastAccessedAt?: string | null;
}

export interface UserDashboardControllerLoadTransactionsRequest {
  transactionFromDate: string | null;
  transactionToDate: string | null;
}

export interface UserDashboardControllerRecentLoginsView {
  browser: string | null;
  departmentName: string | null;
  institutionName: string | null;
  ipAddress: string | null;
  logedAt: string | null;
  logoutAt?: string | null;
  operatingSystem: string | null;
}

export interface UserDashboardControllerResetTransactionFiltersRequest {
  transactionFromDate: string | null;
  transactionToDate: string | null;
}

export interface UserDashboardControllerTransactionsView {
  additionalInfo: string | null;
  amount: number | null;
  description: string | null;
  patientName: string | null;
  status: string | null;
  transactionDate: string | null;
  transactionNumber: string | null;
  transactionType: string | null;
}

export interface UserDashboardControllerUserDetailsView {
  createdAt: string | null;
  dateJoined?: string | null;
  departmentName: string | null;
  designationName?: string | null;
  email: string | null;
  employeeStatus?: string | null;
  gradeName?: string | null;
  institutionName: string | null;
  lastPasswordResetAt: string | null;
  personName: string | null;
  roleName: string | null;
  specialityName?: string | null;
  staffCategoryName?: string | null;
  staffCode?: string | null;
  staffQualification?: string | null;
  staffRegistration?: string | null;
  telNo: string | null;
  userCode: string | null;
  username: string | null;
}

export interface UserIconControllerAddUserIconRequest {
  department: string | null;
  icon: Icon | null;
}

export interface UserIconControllerFillDepartmentIconRequest {
  department: string | null;
  icon: Icon | null;
}

export interface UserIconControllerFillIconTreeSelectionsRequest {
  department: string | null;
  iconSearchText: string | null;
}

export interface UserIconControllerMoveSelectedUserIconDownRequest {
  department: string | null;
  icon: Icon | null;
}

export interface UserIconControllerMoveSelectedUserIconUpRequest {
  department: string | null;
  icon: Icon | null;
}

export interface UserIconControllerRemoveUserIconRequest {
  department: string | null;
  icon: Icon | null;
}

export interface UserIconControllerSaveIconsFromTreeRequest {
  department: string | null;
  iconSearchText: string | null;
}

export interface UserIconControllerSetDepartmentToLoggedUserRequest {
  department: string | null;
  icon: Icon | null;
}

export interface UserIconControllerUserIconsDepartmentView {
  name: string | null;
}

export interface UserIconControllerUserIconsView {
  department?: UserIconControllerUserIconsDepartmentView | null;
  icon: Icon | null;
  id: number | null;
  orderNumber: number;
}

export interface UserIconControllerUserView {
  name: string | null;
}

export interface UserNotificationControllerCurrentView {
  retireComments: string | null;
}

export interface UserPrivilageControllerFilterPrivilegesRequest {
  department: string | null;
  searchText: string | null;
}

export interface UserPrivilageControllerSavePrivilegesRequest {
  department: string | null;
  searchText: string | null;
}

export interface UserPrivilageControllerWebUserRoleView {
  name: string | null;
}

export interface UserRoleIconControllerUserIconsView {
  icon: Icon | null;
  id: number | null;
  orderNumber: number;
}

export interface UserRoleIconControllerUserRoleView {
  name: string | null;
}

export interface UserRoleManagementControllerCurrentUserView {
  name: string | null;
}

export interface UserRoleTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView {
  name: string | null;
}

export interface UserRoleTriggerSubscriptionControllerTriggerSubscriptionsView {
  department?: UserRoleTriggerSubscriptionControllerTriggerSubscriptionsDepartmentView | null;
  id: number | null;
  orderNumber: number;
  triggerType: TriggerType | null;
}

export interface UserRoleTriggerSubscriptionControllerUserRoleView {
  name: string | null;
}

export interface VocabularyControllerDownloadAsExcelRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface WebContentControllerItemsView {
  longContext: string | null;
  name: string | null;
  shortContext: string | null;
  type: WebContentType | null;
  webLanguage: WebContentControllerItemsWebLanguageView | null;
}

export interface WebContentControllerItemsWebLanguageView {
  name: string | null;
}

export interface WebContentControllerSaveSelectedRequest {
  selectedEnglish: string | null;
  selectedName: string | null;
  selectedOrderNo: number;
  selectedSinhala: string | null;
  selectedTamil: string | null;
}

export interface WebUserControllerWebUserDashboardsView {
  dashboard: Dashboard | null;
}

export interface WebUserRoleControllerDeleteCurrentRequest {
  currentDescription: string | null;
  currentLoginPage: LoginPage | null;
  currentName: string | null;
}

export interface WebUserRoleControllerNavigateToManageWebUserRoleIconsRequest {
  currentDescription: string | null;
  currentLoginPage: LoginPage | null;
  currentName: string | null;
}

export interface WebUserRoleControllerNavigateToManageWebUserRolePrivilegesRequest {
  currentDescription: string | null;
  currentLoginPage: LoginPage | null;
  currentName: string | null;
}

export interface WebUserRoleControllerNavigateToManageWebUserTriggerSubscriptionsRequest {
  currentDescription: string | null;
  currentLoginPage: LoginPage | null;
  currentName: string | null;
}

export interface WebUserRoleControllerSaveCurrentRequest {
  currentDescription: string | null;
  currentLoginPage: LoginPage | null;
  currentName: string | null;
}

export interface WebUserRoleControllerToAddNewUserRoleRequest {
  currentDescription: string | null;
  currentLoginPage: LoginPage | null;
  currentName: string | null;
}

export interface FamilyControllerFamiliesMembershipSchemeView {
  name: string | null;
}

export interface FamilyControllerFamiliesView {
  id: number | null;
  membershipCardNo: number | null;
  membershipScheme: FamilyControllerFamiliesMembershipSchemeView | null;
  phoneNo: string | null;
}

export interface DataUploadControllerClearUploadErrorsRequest {
  selectedFeeList: string | null;
}

export interface DataUploadControllerRejecteditemFeesView {
  code: string | null;
  name: string | null;
}

export interface DataUploadControllerSurgeriesDepartmentView {
  name: string | null;
}

export interface DataUploadControllerSurgeriesInstitutionView {
  name: string | null;
}

export interface DataUploadControllerSurgeriesToSkipedView {
  name: string | null;
  total: number | null;
}

export interface DataUploadControllerSurgeriesView {
  department: DataUploadControllerSurgeriesDepartmentView | null;
  institution: DataUploadControllerSurgeriesInstitutionView | null;
  name: string | null;
  total: number | null;
}

export interface DataUploadControllerUploadFeeListItemFeesRequest {
  selectedFeeList: string | null;
}

export interface DesignationControllerDeleteRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface DesignationControllerPrepareAddRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface DesignationControllerSaveSelectedRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface FingerPrintRecordControllerCreateFingerPrintRecordTableCreatedAtRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface FingerPrintRecordControllerCreateFingerPrintRecordTableSiftDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface GradeControllerDeleteRequest {
  currentName: string | null;
}

export interface GradeControllerPrepareAddRequest {
  currentName: string | null;
}

export interface GradeControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface HrReportControllerApproveRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerBackRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateFingerPrintApprovedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateFingerPrintHistoryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateFingerPrintNotApprovedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateFingerPrintRecordAllRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateFingerPrintRecordLoggedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateFingerPrintRecordNoShiftSettedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateMonthEndReportRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateMonthEndStaffShiftReportRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateMonthEndWorkTimeReportBySalaryGenerationMethodRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateMonthEndWorkTimeReportForMonthRequest {
  salaryCycle: string | null;
}

export interface HrReportControllerCreateMonthEndWorkTimeReportNoPayRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateMonthEndWorkTimeReportRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffLeaveDetailRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftEarlyInRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftEarlyOutRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftExtraRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftHistoryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftLateInRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftLateOutRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftLieAllowedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftLieAllowedWorkedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftOnlyOtRequest {
  dayTypesSelected: DayType[] | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffShiftWorkedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffWorkingTimeBelow28Request {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffWorkingTimeRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface HrReportControllerCreateStaffWrokedDetailRequest {
  salaryCycle: string | null;
}

export interface HrReportControllerResetRequest {
  salaryCycle: string | null;
}

export interface HrReportControllerSalaryGeneratedStaffsDesignationView {
  name: string | null;
}

export interface HrReportControllerSalaryGeneratedStaffsGradeView {
  name: string | null;
}

export interface HrReportControllerSalaryGeneratedStaffsPersonView {
  name: string | null;
  nameWithTitle: string | null;
}

export interface HrReportControllerSalaryGeneratedStaffsRosterView {
  name: string | null;
}

export interface HrReportControllerSalaryGeneratedStaffsStaffCategoryView {
  name: string | null;
}

export interface HrReportControllerSalaryGeneratedStaffsView {
  codeInterger: number | null;
  designation: HrReportControllerSalaryGeneratedStaffsDesignationView | null;
  grade: HrReportControllerSalaryGeneratedStaffsGradeView | null;
  person: HrReportControllerSalaryGeneratedStaffsPersonView | null;
  roster: HrReportControllerSalaryGeneratedStaffsRosterView | null;
  staffCategory: HrReportControllerSalaryGeneratedStaffsStaffCategoryView | null;
}

export interface HrReportControllerSalaryNotGeneratedStaffsDesignationView {
  name: string | null;
}

export interface HrReportControllerSalaryNotGeneratedStaffsGradeView {
  name: string | null;
}

export interface HrReportControllerSalaryNotGeneratedStaffsPersonView {
  name: string | null;
  nameWithTitle: string | null;
}

export interface HrReportControllerSalaryNotGeneratedStaffsRosterView {
  name: string | null;
}

export interface HrReportControllerSalaryNotGeneratedStaffsStaffCategoryView {
  name: string | null;
}

export interface HrReportControllerSalaryNotGeneratedStaffsView {
  codeInterger: number | null;
  designation: HrReportControllerSalaryNotGeneratedStaffsDesignationView | null;
  grade: HrReportControllerSalaryNotGeneratedStaffsGradeView | null;
  person: HrReportControllerSalaryNotGeneratedStaffsPersonView | null;
  roster: HrReportControllerSalaryNotGeneratedStaffsRosterView | null;
  staffCategory: HrReportControllerSalaryNotGeneratedStaffsStaffCategoryView | null;
}

export interface HrReportControllerSelectDepartmentsInstitutionView {
  name: string | null;
}

export interface HrReportControllerSelectDepartmentsView {
  departmentCode: string | null;
  institution: HrReportControllerSelectDepartmentsInstitutionView | null;
  name: string | null;
}

export interface HrReportControllerShiftListsNextShiftView {
  name: string | null;
}

export interface HrReportControllerShiftListsPreviousShiftView {
  name: string | null;
}

export interface HrReportControllerShiftListsRosterView {
  name: string | null;
}

export interface HrReportControllerShiftListsView {
  dayType: DayType | null;
  durationMin: number;
  endingTime?: string | null;
  firstShift: boolean;
  halfShift: boolean;
  hideShift: boolean;
  lastShift: boolean;
  leaveHourFull: number;
  leaveHourHalf: number;
  name: string | null;
  nextShift: HrReportControllerShiftListsNextShiftView | null;
  previousShift: HrReportControllerShiftListsPreviousShiftView | null;
  roster: HrReportControllerShiftListsRosterView | null;
  startingTime?: string | null;
}

export interface HrReportControllerStaffLeaveSystemFormView {
  comments: string | null;
}

export interface HrReportControllerStaffLeaveSystemView {
  form: HrReportControllerStaffLeaveSystemFormView | null;
  id: number | null;
  leaveDate: string | null;
  leaveType: LeaveType | null;
  qty: number;
}

export interface HrmVariablesControllerAddTaxRangeRequest {
  currentEpfCompanyRate: number;
  currentEpfRate: number;
  currentEtfCompanyRate: number;
  currentEtfRate: number;
  currentPayeeTaxRangeFromSalary: number;
  currentPayeeTaxRangeTaxRate: number;
  currentPayeeTaxRangeToSalary: number;
}

export interface HrmVariablesControllerCurrentPayeeTaxRangeView {
  fromSalary: number;
  taxRate: number;
  toSalary: number;
}

export interface HrmVariablesControllerCurrentTaxRangesView {
  fromSalary: number;
  taxRate: number;
  toSalary: number;
}

export interface HrmVariablesControllerCurrentView {
  epfCompanyRate: number;
  epfRate: number;
  etfCompanyRate: number;
  etfRate: number;
  taxRanges: HrmVariablesControllerCurrentTaxRangesView[] | null;
}

export interface HrmVariablesControllerSaveSelectedRequest {
  currentEpfCompanyRate: number;
  currentEpfRate: number;
  currentEtfCompanyRate: number;
  currentEtfRate: number;
  currentPayeeTaxRangeFromSalary: number;
  currentPayeeTaxRangeTaxRate: number;
  currentPayeeTaxRangeToSalary: number;
}

export interface LoanControllerDeleteRequest {
  currentFixedDeduction: number;
  currentInterestCalculationType: InterestCalculationType | null;
  currentInterestRate: number;
  currentLoanValue: number;
  currentName: string | null;
}

export interface LoanControllerPrepareAddRequest {
  currentFixedDeduction: number;
  currentInterestCalculationType: InterestCalculationType | null;
  currentInterestRate: number;
  currentLoanValue: number;
  currentName: string | null;
}

export interface LoanControllerSaveSelectedRequest {
  currentFixedDeduction: number;
  currentInterestCalculationType: InterestCalculationType | null;
  currentInterestRate: number;
  currentLoanValue: number;
  currentName: string | null;
}

export interface PaysheetComponentControllerPrepareAddRequest {
  currentComponentType: PaysheetComponentType | null;
  currentIncludeForAllowance: boolean;
  currentIncludedForEpf: boolean;
  currentIncludedForEtf: boolean;
  currentIncludedForNoPay: boolean;
  currentIncludedForOt: boolean;
  currentIncludedForPayTax: boolean;
  currentIncludedForPh: boolean;
  currentName: string | null;
  currentOrderNo: number;
}

export interface PaysheetComponentSystemControllerPrepareAddRequest {
  currentComponentType: PaysheetComponentType | null;
  currentIncludeForAllowance: boolean;
  currentIncludedForEpf: boolean;
  currentIncludedForEtf: boolean;
  currentIncludedForNoPay: boolean;
  currentIncludedForOt: boolean;
  currentIncludedForPayTax: boolean;
  currentIncludedForPh: boolean;
  currentName: string | null;
  currentOrderNo: number;
}

export interface PhDateControllerDeleteRequest {
  currentName: string | null;
  currentPhDate: string | null;
  currentPhType: DayType | null;
}

export interface PhDateControllerPrepareAddRequest {
  currentName: string | null;
  currentPhDate: string | null;
  currentPhType: DayType | null;
}

export interface PhDateControllerSaveSelectedRequest {
  currentName: string | null;
  currentPhDate: string | null;
  currentPhType: DayType | null;
}

export interface RosterStaffControllerAddRequest {
  currentRoster: string | null;
}

export interface RosterStaffControllerCreateStaffRequest {
  currentRoster: string | null;
}

export interface RosterStaffControllerRemoveRequest {
  currentRoster: string | null;
}

export interface RosterStaffControllerStaffListPersonView {
  nameWithTitle: string | null;
}

export interface RosterStaffControllerStaffListView {
  code: string | null;
  person: RosterStaffControllerStaffListPersonView | null;
}

export interface SalaryCycleControllerDeleteRequest {
  currentDayOffPhFromDate: string | null;
  currentDayOffPhToDate: string | null;
  currentSalaryAdvanceFromDate: string | null;
  currentSalaryAdvanceToDate: string | null;
  currentSalaryFromDate: string | null;
  currentSalaryToDate: string | null;
  currentWorkedFromDate: string | null;
  currentWorkedToDate: string | null;
}

export interface SalaryCycleControllerFillStaffAndSalaryComponentsRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffPayRollBlockedDepartmentWiseRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffPayRollBlockedNewRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffPayRollBlockedRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffPayRollBlockedrosterWiseRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffPayRollDepartmentWiseRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffPayRollNewRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffPayRollRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffPayRollrosterWiseRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffSalaryByDepartmentRequest {
  current: string | null;
}

export interface SalaryCycleControllerFillStaffSalaryRequest {
  current: string | null;
}

export interface SalaryCycleControllerListAllSalaryCyclesRequest {
  currentDayOffPhFromDate: string | null;
  currentDayOffPhToDate: string | null;
  currentSalaryAdvanceFromDate: string | null;
  currentSalaryAdvanceToDate: string | null;
  currentSalaryFromDate: string | null;
  currentSalaryToDate: string | null;
  currentWorkedFromDate: string | null;
  currentWorkedToDate: string | null;
}

export interface SalaryCycleControllerPrepareAddRequest {
  currentDayOffPhFromDate: string | null;
  currentDayOffPhToDate: string | null;
  currentSalaryAdvanceFromDate: string | null;
  currentSalaryAdvanceToDate: string | null;
  currentSalaryFromDate: string | null;
  currentSalaryToDate: string | null;
  currentWorkedFromDate: string | null;
  currentWorkedToDate: string | null;
}

export interface SalaryCycleControllerSaveSelectedRequest {
  currentDayOffPhFromDate: string | null;
  currentDayOffPhToDate: string | null;
  currentSalaryAdvanceFromDate: string | null;
  currentSalaryAdvanceToDate: string | null;
  currentSalaryFromDate: string | null;
  currentSalaryToDate: string | null;
  currentWorkedFromDate: string | null;
  currentWorkedToDate: string | null;
}

export interface SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsAdditionView {
  componantValue: number;
}

export interface SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsSubtractionView {
  componantValue: number;
}

export interface SalaryCycleControllerStaffSalarysGroupView {
  adjustmentToAllowance: number;
  adjustmentToBasic: number;
  basicValue: number;
  dayOffAllowance: number;
  departmentString: string | null;
  epfCompanyValue: number;
  epfStaffValue: number;
  etfCompanyValue: number;
  merchantileAllowanceValue: number;
  noPayValueAllowance: number;
  noPayValueBasic: number;
  poyaAllowanceValue: number;
  rosterString: string | null;
  sleepingDayAllowance: number;
  transEpfEtfDiductableSalary: number;
  transGrossSalary: number;
  transNetSalry: number;
  transStaffSalaryComponantsAddition: SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsAdditionView[] | null;
  transStaffSalaryComponantsSubtraction: SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsSubtractionView[] | null;
  transTotalAllowance: number;
  transTotalDeduction: number;
}

export interface ShiftFingerPrintAnalysisControllerMakeTableNullRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ShiftFingerPrintAnalysisControllerSelectRosterLstenerRequest {
  roster: string | null;
}

export interface ShiftTableControllerAddingToCellView {
  date: string | null;
}

export interface ShiftTableControllerAddingToShiftView {
  name: string | null;
}

export interface ShiftTableControllerFetchShiftTableRequest {
  fromDate: string | null;
  roster: string | null;
  selectedFilterStaffId: number | null;
  selectedShiftId: number | null;
  staffToAddId: number | null;
  toDate: string | null;
}

export interface ShiftTableControllerGenerateAutoRosterRequest {
  fromDate: string | null;
  roster: string | null;
  selectedFilterStaffId: number | null;
  selectedShiftId: number | null;
  staffToAddId: number | null;
  toDate: string | null;
}

export interface ShiftTableControllerMakeNullRequest {
  fromDate: string | null;
  roster: string | null;
  selectedFilterStaffId: number | null;
  selectedShiftId: number | null;
  staffToAddId: number | null;
  toDate: string | null;
}

export interface ShiftTableControllerMakeTableNullRequest {
  fromDate: string | null;
  roster: string | null;
  toDate: string | null;
}

export interface ShiftTableControllerSaveRequest {
  fromDate: string | null;
  roster: string | null;
  selectedFilterStaffId: number | null;
  selectedShiftId: number | null;
  staffToAddId: number | null;
  toDate: string | null;
}

export interface ShiftTableControllerSelectRosterLstenerRequest {
  roster: string | null;
}

export interface StaffCategoryControllerDeleteRequest {
  currentName: string | null;
}

export interface StaffCategoryControllerPrepareAddRequest {
  currentName: string | null;
}

export interface StaffCategoryControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface StaffControllerFormItemsView {
  cssColor?: string | null;
  cssStyle: string | null;
  ixItemType?: InvestigationItemType | null;
  name?: string | null;
  retired?: boolean;
}

export interface StaffControllerListFormItemsRequest {
  formCategory: string | null;
}

export interface StaffLeaveApplicationFormControllerCreateStaffleaveTableRequest {
  fromDate: string | null;
  leaveType: LeaveType | null;
  toDate: string | null;
}

export interface StaffLeaveApplicationFormControllerCreateStaffleaveTablebyLeaveDateRequest {
  fromDate: string | null;
  leaveType: LeaveType | null;
  toDate: string | null;
}

export interface StaffLeaveApplicationFormControllerStaffShiftsShiftView {
  name: string | null;
}

export interface StaffLeaveApplicationFormControllerStaffShiftsView {
  shift: StaffLeaveApplicationFormControllerStaffShiftsShiftView | null;
  shiftEndTime: string | null;
  shiftStartTime: string | null;
}

export interface StaffLeaveFromLateAndEarlyControllerReportKeyWordView {
  from: number | null;
  to: number | null;
}

export interface StaffPaySheetComponentAllPerformanceAllowanceControllerPaysheetComponentView {
  name: string | null;
}

export interface StaffPaySheetComponentAllPerformancePercentageControllerPaysheetComponentView {
  name: string | null;
}

export interface StaffSalaryControllerGenerateForCheckRequest {
  salaryCycle: string | null;
}

export interface StaffShiftControllerCreateStaffShiftTablebyCreatedDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface StaffShiftControllerCreateStaffShiftTablebyShiftDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface WorkingTimeControllerStaffPaymentsCompletedProfessinoalPaymentBillView {
  billDate: string | null;
  netTotal: number;
}

export interface WorkingTimeControllerStaffPaymentsCompletedView {
  professinoalPaymentBill: WorkingTimeControllerStaffPaymentsCompletedProfessinoalPaymentBillView | null;
}

export interface WorkingTimeControllerWorkingTimeForPaymentEndRecordView {
  recordTimeStamp: string | null;
}

export interface WorkingTimeControllerWorkingTimeForPaymentStartRecordView {
  recordTimeStamp: string | null;
}

export interface WorkingTimeControllerWorkingTimeForPaymentView {
  endRecord: WorkingTimeControllerWorkingTimeForPaymentEndRecordView | null;
  startRecord: WorkingTimeControllerWorkingTimeForPaymentStartRecordView | null;
}

export interface AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView {
  advance: number;
  bhtNo: string | null;
  billBalance: number;
  categoryName: string | null;
  discount: number;
  hospitalAmount: number;
  invoiceAmount: number;
  patientAmount: number;
  patientBalance: number;
  patientName: string | null;
  professionalFees: number;
  sponsorAmount: number;
}

export interface AdmissionControllerPendingAppointmentConversionBillView {
  billDate: string | null;
  deptId: string | null;
  paymentMethod: PaymentMethod | null;
  total: number;
}

export interface AdmissionControllerPendingAppointmentConversionView {
  bill: AdmissionControllerPendingAppointmentConversionBillView | null;
}

export interface AdmissionControllerPendingAppointmentsView {
  appointmentDate: string | null;
  appointmentId: number | null;
  appointmentNumber: string | null;
  appointmentTimeFrom: string | null;
  billId: number | null;
  paidLabel: string | null;
  patientNameWithTitle: string | null;
  patientPhone: string | null;
  procedureName: string | null;
  roomName: string | null;
  typeLabel: string | null;
}

export interface AdmissionNumberControllerSelectedView {
  lastAdmissionNumber: number | null;
}

export interface AdmissionPatientChangeControllerOriginalPatientPersonView {
  nameWithTitle: string | null;
}

export interface AdmissionPatientChangeControllerOriginalPatientView {
  id: number | null;
  person: AdmissionPatientChangeControllerOriginalPatientPersonView | null;
  phn: string | null;
}

export interface AdmissionPatientChangeControllerPatientPersonView {
  nameWithTitle: string | null;
}

export interface AdmissionPatientChangeControllerPatientView {
  id: number | null;
  person: AdmissionPatientChangeControllerPatientPersonView | null;
  phn: string | null;
}

export interface AdmissionTypeControllerCategoryItemListItemView {
  name: string | null;
}

export interface AdmissionTypeControllerCategoryItemListView {
  id: number | null;
  item: AdmissionTypeControllerCategoryItemListItemView | null;
}

export interface AdmissionTypeControllerDeleteRequest {
  currentAdditionToCount: number;
  currentAdmissionFee: number;
  currentAdmissionTypeEnum: AdmissionTypeEnum | null;
  currentCode: string | null;
  currentGenerateSeparateAdmissionNumber: boolean;
  currentName: string | null;
  currentRoomChargesAllowed: boolean;
  currentRoomFacilityCharge: string | null;
}

export interface AdmissionTypeControllerPrepareAddRequest {
  currentAdditionToCount: number;
  currentAdmissionFee: number;
  currentAdmissionTypeEnum: AdmissionTypeEnum | null;
  currentCode: string | null;
  currentGenerateSeparateAdmissionNumber: boolean;
  currentName: string | null;
  currentRoomChargesAllowed: boolean;
  currentRoomFacilityCharge: string | null;
}

export interface AdmissionTypeControllerSaveSelectedRequest {
  currentAdditionToCount: number;
  currentAdmissionFee: number;
  currentAdmissionTypeEnum: AdmissionTypeEnum | null;
  currentCode: string | null;
  currentGenerateSeparateAdmissionNumber: boolean;
  currentName: string | null;
  currentRoomChargesAllowed: boolean;
  currentRoomFacilityCharge: string | null;
}

export interface BedBoardControllerCurrentDepartmentView {
  name: string | null;
}

export interface BedBoardControllerCurrentSiteView {
  name: string | null;
}

export interface BhtSummeryControllerCurrentView {
  id: number | null;
}

export interface BhtSummeryControllerUnifiedGanttBarsView {
  barColor: string | null;
  offsetPct: string | null;
  roomName: string | null;
  wide?: boolean;
  widthPct: string | null;
}

export interface BhtSummeryFinalizedControllerBillBillItemsView {
  discount: number;
  grossValue: number;
  inwardChargeType: InwardChargeType | null;
  netValue: number;
}

export interface BhtSummeryFinalizedControllerBillView {
  billItems: BhtSummeryFinalizedControllerBillBillItemsView[] | null;
  discount: number;
  grantTotal: number;
  netTotal: number;
}

export interface BhtSummeryFinalizedControllerChargeTypeTotalsView {
  heading: string | null;
  total: number;
}

export interface BhtSummeryFinalizedControllerCreditPaymentBillView {
  deptId: string | null;
}

export interface BhtSummeryFinalizedControllerCreditPaymentView {
  bill: BhtSummeryFinalizedControllerCreditPaymentBillView | null;
  createdAt: string | null;
  netValue: number;
}

export interface BhtSummeryFinalizedControllerPaidbyPatientBillListView {
  deptId: string | null;
  netTotal: number;
}

export interface InpatientClinicalDataControllerClinicalAssessmentsDepartmentView {
  name: string | null;
}

export interface InpatientClinicalDataControllerClinicalAssessmentsView {
  bp: string | null;
  comments: string | null;
  department: InpatientClinicalDataControllerClinicalAssessmentsDepartmentView | null;
  encounterDateTime: string | null;
  pr: number | null;
  saturation: number | null;
  temperature: number | null;
}

export interface InpatientClinicalDataControllerEncounterImagesView {
  id: number | null;
}

export interface InpatientClinicalDataControllerEncounterPrescreptionView {
  lobValue: string | null;
}

export interface InpatientClinicalDataControllerEncountersView {
  bmiFormatted: string | null;
  bp: string | null;
  comments: string | null;
  encounterDate: string | null;
}

export interface InpatientClinicalDataControllerSelectedWardMedicineToOmitPrescriptionView {
  formattedPrescription: string | null;
}

export interface InpatientClinicalDataControllerSelectedWardMedicineToOmitView {
  prescription: InpatientClinicalDataControllerSelectedWardMedicineToOmitPrescriptionView | null;
}

export interface InpatientEmailComposeControllerCurrentEncounterCreditCompanyInstitutionView {
  name: string | null;
}

export interface InpatientEmailComposeControllerCurrentEncounterCreditCompanyView {
  institution: InpatientEmailComposeControllerCurrentEncounterCreditCompanyInstitutionView | null;
}

export interface InpatientPharmacyItemMovementControllerItemsView {
  cancelledQty: number;
  cancelledValue: number;
  directIssueQty: number;
  directIssueValue: number;
  itemName: string | null;
  netQty: number;
  netValue: number;
  requestIssueQty: number;
  requestIssueValue: number;
  returnQty: number;
  returnValue: number;
}

export interface InwardChargeTypeDetailControllerReportRowsView {
  bhtNo: string | null;
  dateOfAdmission: string | null;
  dateOfDischarge: string | null;
  discount: number;
  fromTime?: string | null;
  grossValue: number;
  itemName: string | null;
  netValue: number;
  patientName: string | null;
  toTime?: string | null;
}

export interface InwardCombinedPaymentReportControllerGenerateReportRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
  viewMode: string | null;
}

export interface InwardCombinedPaymentReportControllerGroupsView {
  cancelled: number;
  cashIn: number;
  cashOut: number;
  count: number;
  groupLabel: string | null;
  total: number;
}

export interface InwardDocumentUploadControllerSelectedDocumentView {
  fileName?: string | null;
  id?: number | null;
}

export interface InwardDocumentUploadControllerUploadDocumentRequest {
  comments: string | null;
  selectedUploadType: UploadType | null;
}

export interface InwardFormControllerCurrentEntryDesignComponentView {
  name: string | null;
}

export interface InwardFormControllerCurrentEntryView {
  comments?: string | null;
  designComponent?: InwardFormControllerCurrentEntryDesignComponentView | null;
}

export interface InwardIntrimBillSearchControllerResultsView {
  bhtNo: string | null;
  cancelled?: boolean | null;
  cancelledAt?: string | null;
  cancelledByName?: string | null;
  cancelledComments?: string | null;
  createdAt: string | null;
  createrName: string | null;
  deptId: string | null;
  id: number | null;
  patientName: string | null;
  paymentMethod: PaymentMethod | null;
  refundedComments?: string | null;
  total: number | null;
}

export interface InwardLaboratoryControllerClearFiltersRequest {
  bhtNumber: string | null;
  billNumber: string | null;
}

export interface InwardLaboratoryControllerSearchInwardLabBillsRequest {
  bhtNumber: string | null;
  billNumber: string | null;
}

export interface InwardLaboratoryControllerSearchPatientReportsRequest {
  bhtNumber: string | null;
  billNumber: string | null;
}

export interface InwardLaboratoryControllerSearchPatientSamplesRequest {
  bhtNumber: string | null;
  billNumber: string | null;
}

export interface InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView {
  billId: number | null;
  billNumber: string | null;
  billTypeAtomic: string | null;
  cancelled: boolean | null;
  createdAt: string | null;
  createdUserName: string | null;
  discount: number | null;
  netTotal: number | null;
  refunded?: boolean | null;
  serviceCharge: number | null;
  total: number | null;
}

export interface InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView {
  departmentName: string | null;
  discount: number;
  margin: number;
  netTotal: number;
  qty: number;
  total: number;
}

export interface InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView {
  discount: number;
  itemCode: string | null;
  itemName: string | null;
  margin: number;
  netTotal: number;
  qty: number;
  total: number;
}

export interface InwardPharmacyEncounterReportControllerFilterWardPharmacyRequestsRequest {
  wardPharmacyRequestDepartmentFilter: string | null;
  wardPharmacyRequestFromDate: string | null;
  wardPharmacyRequestPatientFilter: string | null;
  wardPharmacyRequestStatusFilter: string | null;
  wardPharmacyRequestToDate: string | null;
}

export interface InwardPharmacyEncounterReportControllerNavigateToNursingDashboardRequest {
  wardPharmacyRequestDepartmentFilter: string | null;
  wardPharmacyRequestFromDate: string | null;
  wardPharmacyRequestPatientFilter: string | null;
  wardPharmacyRequestStatusFilter: string | null;
  wardPharmacyRequestToDate: string | null;
}

export interface InwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView {
  billId: number | null;
  billNumber: string | null;
  cancelled: boolean | null;
  createdAt: string | null;
  createdUserName: string | null;
  netTotal: number | null;
  referenceBillNumber: string | null;
}

export interface InwardReportController1FinalValuesView {
  string: string | null;
  value1: number;
}

export interface InwardReportController1InwardChargesView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
}

export interface InwardReportController1PaidbyPatientView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface InwardReportController1PatientRoomsPatientEncounterView {
  bhtNo: string | null;
}

export interface InwardReportController1PatientRoomsView {
  addedAdministrationCharge: number;
  addedLinenCharge: number;
  addedMaintainCharge: number;
  addedMedicalCareCharge: number;
  addedMoCharge: number;
  addedNursingCharge: number;
  addedRoomCharge: number;
  admittedAt: string | null;
  calculatedAdministrationCharge: number;
  calculatedLinenCharge: number;
  calculatedMaintainCharge: number;
  calculatedMedicalCareCharge: number;
  calculatedMoCharge: number;
  calculatedNursingCharge: number;
  calculatedRoomCharge: number;
  dischargedAt: string | null;
  discountAdministrationCharge: number;
  discountLinenCharge: number;
  discountMaintainCharge: number;
  discountMedicalCareCharge: number;
  discountMoCharge: number;
  discountNursingCharge: number;
  discountRoomCharge: number;
  patientEncounter: InwardReportController1PatientRoomsPatientEncounterView | null;
  tmpStayedTime: number;
}

export interface InwardReportController1ProcessForItemsWithInwardMatrixRequest {
  department: string | null;
}

export interface InwardReportController1TimedServicesView {
  string: string | null;
  value1: number;
  value2: number;
}

export interface InwardReportControllerBhtCreditPaymentBillView {
  deptId: string | null;
}

export interface InwardReportControllerBhtCreditPaymentView {
  bill: InwardReportControllerBhtCreditPaymentBillView | null;
  createdAt: string | null;
  netValue: number;
}

export interface InwardReportControllerBhtFinalBillBackwardReferenceBillsView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface InwardReportControllerBhtFinalBillView {
  backwardReferenceBills: InwardReportControllerBhtFinalBillBackwardReferenceBillsView[] | null;
  discount: number;
  grantTotal: number;
  netTotal: number;
  paidAmount: number;
}

export interface InwardReportControllerBhtInwardChargesView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
}

export interface InwardReportControllerBhtLabBillItemsToPatientEncounterBillView {
  billTypeAtomic: BillTypeAtomic | null;
}

export interface InwardReportControllerBhtLabBillItemsToPatientEncounterItemView {
  name: string | null;
  printName: string | null;
}

export interface InwardReportControllerBhtLabBillItemsToPatientEncounterView {
  bill: InwardReportControllerBhtLabBillItemsToPatientEncounterBillView | null;
  item: InwardReportControllerBhtLabBillItemsToPatientEncounterItemView | null;
  netValue: number;
  qty: number | null;
}

export interface InwardReportControllerBhtNavigateToInwardPaymentBillListForDepartmentRequest {
  bhtNoFilter: string | null;
  fromDate: string | null;
  patientNameFilter: string | null;
  toDate: string | null;
}

export interface InwardReportControllerBhtPaidbyPatientBillListView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface InwardReportControllerBhtPaymentBillDtosForDepartmentView {
  bhtNo: string | null;
  billId: number | null;
  billTypeAtomic?: string | null;
  cancelled: boolean | null;
  createdAt: string | null;
  createdUserName: string | null;
  deptId: string | null;
  discount: number | null;
  netTotal: number | null;
  patientName: string | null;
  paymentMethod: string | null;
  refunded?: boolean | null;
  total: number | null;
}

export interface InwardReportControllerBhtPaymentBillDtosToPatientEncounterView {
  bhtNo: string | null;
  billId: number | null;
  billTypeAtomic?: string | null;
  cancelled: boolean | null;
  createdAt: string | null;
  deptId: string | null;
  discount: number | null;
  netTotal: number | null;
  paymentMethod: string | null;
  refunded?: boolean | null;
  total: number | null;
}

export interface InwardReportControllerBhtPharmacyIssueDtosToPatientEncounterView {
  billCancelled?: boolean | null;
  billTypeAtomic: BillTypeAtomic | null;
  cancellationOrReturn?: boolean | null;
  discount?: number | null;
  grossValue?: number | null;
  itemName: string | null;
  marginValue?: number | null;
  netValue: number | null;
  qty: number | null;
  rate: number | null;
  referenceBillItemId: number | null;
}

export interface InwardReportControllerBhtPharmacyNetSummaryDtosToPatientEncounterView {
  itemName: string | null;
  netDiscount?: number | null;
  netGrossValue?: number | null;
  netQty: number | null;
  netServiceCharge?: number | null;
  netValue: number | null;
}

export interface InwardReportControllerBhtProfessionalsView {
  string: string | null;
  value1: number;
}

export interface InwardReportControllerBhtServiceBillDtosToPatientEncounterView {
  bhtNo: string | null;
  billId: number | null;
  billTypeAtomic?: string | null;
  cancelled: boolean | null;
  createdAt: string | null;
  deptId: string | null;
  discount: number | null;
  netTotal: number | null;
  refunded?: boolean | null;
  serviceCharge: number | null;
  total: number | null;
}

export interface InwardReportControllerBhtServiceIssueDtosToPatientEncounterView {
  billCreatedAt: string | null;
  cancellation: boolean | null;
  departmentName: string | null;
  itemName: string | null;
  netValue: number | null;
  refund: boolean | null;
}

export interface InwardReportControllerBhtTimedServicesView {
  string: string | null;
  value1: number;
  value2: number;
}

export interface InwardReportControllerListBhtViceIncomeRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface InwardReportControllerPaymentTypeAdmissionCountListView {
  cash: number;
  cashToBeClaim: number;
  credit: number;
  isGrandTotal: boolean;
  monthName: string | null;
  total: number;
}

export interface InwardReportControllerSurgeryCountSurgeryWiseListView {
  april?: number;
  august?: number;
  december?: number;
  february?: number;
  grandTotal: boolean;
  january?: number;
  july?: number;
  june?: number;
  march?: number;
  may?: number;
  november?: number;
  october?: number;
  september?: number;
  surgeryCategory: string | null;
  surgeryName: string | null;
  yearTotal: number;
}

export interface InwardReportControllerTotalValuesSpcDocIncomeView {
  docFee: number | null;
  hosFee: number | null;
  totalCharge: number | null;
}

export interface InwardReservationControllerCurrentReservationDTOView {
  ageAndGender: string | null;
  appointmentNumber: string | null;
  patientMobile: string | null;
  patientNameWithTitle: string | null;
  refDoctorNameWithTitle: string | null;
  reservedFrom: string | null;
  reservedTo: string | null;
  roomNo: string | null;
  status?: AppointmentStatus | null;
}

export interface InwardReservationControllerFindReservationsRequest {
  calanderStatus: AppointmentStatus | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface InwardReservationControllerFindTheatreReservationsRequest {
  calanderStatus: AppointmentStatus | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface InwardSearchCancelBillPaymentRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface InwardSearchCancelBillRefundRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface InwardSearchCancelDepositBillPaymentRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface InwardSearchCancelFinalBillPaymentRequest {
  comment: string | null;
  expectedBillId: string | null;
}

export interface InwardSearchCancelInwardDepositBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface InwardSearchCancelPaymentBillRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface InwardSearchCancelProfessionalRequest {
  comment: string | null;
  expectedBillId: string | null;
}

export interface InwardSearchCancelProvisionalBillPaymentRequest {
  comment: string | null;
  expectedBillId: string | null;
}

export interface InwardSearchNavigateToProfessionalFeeListRequest {
  comment: string | null;
  expectedBillId: string | null;
}

export interface InwardSearchRefillPaymentDetailRequest {
  comment: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface InwardServiceRefundControllerCalculateRefundTotalRequest {
  comment: string | null;
}

export interface InwardServiceRefundControllerNavigateBackToInpatientProfileRequest {
  comment: string | null;
}

export interface InwardServiceRefundControllerNavigateBackToReprintRequest {
  comment: string | null;
}

export interface InwardServiceRefundControllerNavigateToInwardServiceSearchRequest {
  comment: string | null;
}

export interface InwardServiceRefundControllerRefundInwardServiceBillRequest {
  comment: string | null;
}

export interface InwardStaffPaymentBillControllerDocPayListDischargedView {
  string1: string | null;
  string2: string | null;
  value: number;
}

export interface InwardStaffPaymentBillControllerDocPayListNotDischargedView {
  string1: string | null;
  string2: string | null;
  value: number;
}

export interface MedicationAdministrationControllerAdministeringCfvPrescriptionView {
  formattedPrescriptionWithoutIndoorOutdoor: string | null;
}

export interface MedicationAdministrationControllerAdministeringCfvView {
  prescription: MedicationAdministrationControllerAdministeringCfvPrescriptionView | null;
}

export interface MedicationAdministrationControllerRecordToRetireItemView {
  name: string | null;
}

export interface MedicationAdministrationControllerRecordToRetireView {
  administeredAt: string | null;
  item: MedicationAdministrationControllerRecordToRetireItemView | null;
  status: MedicationAdministrationStatus | null;
}

export interface NursingDischargeControllerCancelNursingDischargeRequest {
  currentEncounterNursingDischargeNotes: string | null;
}

export interface NursingDischargeControllerConfirmNursingDischargeRequest {
  currentEncounterNursingDischargeNotes: string | null;
}

export interface NursingDischargeControllerLoadPendingLabInvestigationsRequest {
  currentEncounterNursingDischargeNotes: string | null;
}

export interface NursingDischargeControllerLoadPendingPharmacyItemsRequest {
  currentEncounterNursingDischargeNotes: string | null;
}

export interface NursingDischargeControllerPendingLabInvestigationsView {
  investigationName: string | null;
  orderedAt: string | null;
  statusLabel: string | null;
}

export interface NursingDischargeControllerPendingPharmacyItemsView {
  billDate: string | null;
  billNumber: string | null;
  pendingTypeLabel: string | null;
  requestedBy: string | null;
  requestedTo: string | null;
}

export interface NursingWorkBenchControllerBhtListView {
  admissionId: number | null;
  bhtNo: string | null;
  currentRoomNo: string | null;
}

export interface NursingWorkBenchControllerRoomListView {
  admissionId: number | null;
  bhtNo: string | null;
  currentRoomNo: string | null;
}

export interface OutsideChargeReportControllerReportRowsView {
  bhtNo: string | null;
  cancelledOrRefundedLabel: string | null;
  createdDate: string | null;
  createrName: string | null;
  description: string | null;
  dischargedOn: string | null;
  dueAmount: number | null;
  invoiceAddedAmount: number | null;
  invoiceNo: string | null;
  inwardChargeType: InwardChargeType | null;
  memo: string | null;
  mrn: string | null;
  paid: boolean | null;
  paidAmount: number | null;
  paidDate: string | null;
  patientName: string | null;
}

export interface PatientHistoryControllerInvestigationsView {
  createdAt: string | null;
}

export interface PatientHistoryControllerServiceView {
  createdAt: string | null;
}

export interface PatientHistoryControllerTimedItemsView {
  createdAt: string | null;
}

export interface ProfessionalPaymentHoldControllerConfirmHoldRequest {
  currentEncounterProfessionalPaymentsHoldNotes: string | null;
}

export interface ProfessionalPaymentHoldControllerReleaseHoldRequest {
  currentEncounterProfessionalPaymentsHoldNotes: string | null;
}

export interface RoomCategoryControllerDeleteRequest {
  currentName: string | null;
}

export interface RoomCategoryControllerPrepareAddRequest {
  currentName: string | null;
}

export interface RoomCategoryControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface RoomChangeControllerCurrentPatientRoomRoomFacilityChargeView {
  name: string | null;
}

export interface RoomChangeControllerCurrentPatientRoomView {
  admittedAt: string | null;
  roomFacilityCharge: RoomChangeControllerCurrentPatientRoomRoomFacilityChargeView | null;
}

export interface RoomChangeReportControllerRoomChangeReportDtoListView {
  acceptedAt: string | null;
  acceptedByName: string | null;
  bhtNo: string | null;
  dateOfAdmission: string | null;
  fromBedType: string | null;
  fromDepartment: string | null;
  fromHospital: string | null;
  fromPrimaryConsultant: string | null;
  fromWardRoomName: string | null;
  notes: string | null;
  patientAge: number | null;
  patientName: string | null;
  patientPhn: string | null;
  patientSex: string | null;
  status: TransferRequestStatus | null;
  toBedType: string | null;
  toDepartment: string | null;
  toHospital: string | null;
  toPrimaryConsultant: string | null;
  toWardRoomName: string | null;
  transferRequestId: number | null;
}

export interface RoomControllerDeleteRequest {
  currentFilled: boolean;
  currentName: string | null;
  currentParentCategory: string | null;
}

export interface RoomControllerPrepareAddRequest {
  currentFilled: boolean;
  currentName: string | null;
  currentParentCategory: string | null;
}

export interface RoomControllerSaveSelectedRequest {
  currentFilled: boolean;
  currentName: string | null;
  currentParentCategory: string | null;
}

export interface RoomFacilityChargeControllerRoomFacilityChargesDepartmentView {
  name: string | null;
}

export interface RoomFacilityChargeControllerRoomFacilityChargesView {
  adminstrationCharge: number;
  department: RoomFacilityChargeControllerRoomFacilityChargesDepartmentView | null;
  linenCharge: number | null;
  maintananceCharge: number | null;
  medicalCareCharge: number;
  moCharge: number | null;
  name: string | null;
  nursingCharge: number | null;
  roomCharge: number | null;
}

export interface SurgeryBillControllerBlockingBillsForDeleteView {
  billType: BillType | null;
  createdAt: string | null;
  deptId: string | null;
  surgeryBillType: SurgeryBillType | null;
  total: number;
}

export interface SurgeryCountReportControllerDownloadExcelWithChartRequest {
  barChartImageBase64: string | null;
  fromYearStartDate: string | null;
  lineChartImageBase64: string | null;
  surgeryCountChartType: string | null;
  toYearEndDate: string | null;
}

export interface SurgeryCountReportControllerDownloadPdfWithChartRequest {
  barChartImageBase64: string | null;
  fromYearStartDate: string | null;
  lineChartImageBase64: string | null;
  surgeryCountChartType: string | null;
  toYearEndDate: string | null;
}

export interface SurgeryCountReportControllerProcessSurgeryCountTypeReportRequest {
  barChartImageBase64: string | null;
  fromYearStartDate: string | null;
  lineChartImageBase64: string | null;
  surgeryCountChartType: string | null;
  toYearEndDate: string | null;
}

export interface SurgeryReportControllerReportListView {
  admissionDate: string | null;
  consultantName: string | null;
  mrn: string | null;
  otRoomName: string | null;
  otStatus: string | null;
  patientName: string | null;
  procedureName: string | null;
  surgeonName: string | null;
  title: Title | null;
  wardName: string | null;
}

export interface SurgeryTypeControllerDeleteRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface SurgeryTypeControllerPrepareAddRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface SurgeryTypeControllerSaveSelectedRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface TimedItemCategoryControllerDeleteRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface TimedItemCategoryControllerPrepareAddRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface TimedItemCategoryControllerSaveSelectedRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface TimedItemFeeControllerChargesView {
  durationHours: number;
  durationUnit: TimedItemDurationUnit | null;
  fee: number;
  ffee: number;
  name: string | null;
  oneTime: boolean;
  overShootHours: number;
  repeating: boolean;
  sortOrder: number;
}

export interface TimedItemFeeControllerCurrentFeeView {
  booleanValue?: boolean;
  durationHours?: number;
  durationUnit?: TimedItemDurationUnit | null;
  fee?: number;
  feeType?: FeeType | null;
  ffee?: number;
  name?: string | null;
  overShootHours?: number;
  repeating?: boolean;
  sortOrder?: number;
}

export interface AntibioticControllerDeleteRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface AntibioticControllerPrepareAddRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface AntibioticControllerSaveSelectedRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface CollectingCentreControllerBillView {
  comments: string | null;
  netTotal: number;
  paymentMethod: PaymentMethod | null;
}

export interface CollectingCentreControllerFixAllRemainingRecordsRequest {
  agentHistoryBalanceAfterTransaction: number;
  agentHistoryBalanceBeforeTransaction: number;
  agentHistoryHistoryType: HistoryType | null;
  agentHistoryTransactionValue: number;
}

export interface CollectingCentreControllerFixEndingBalanceRequest {
  agentHistoryBalanceAfterTransaction: number;
  agentHistoryBalanceBeforeTransaction: number;
  agentHistoryHistoryType: HistoryType | null;
  agentHistoryTransactionValue: number;
}

export interface CollectingCentreControllerFixStartingBalanceFromLastEntryRequest {
  agentHistoryBalanceAfterTransaction: number;
  agentHistoryBalanceBeforeTransaction: number;
  agentHistoryHistoryType: HistoryType | null;
  agentHistoryTransactionValue: number;
}

export interface CollectingCentreControllerSaveAgentHistoryAndNavigateBackToCcStatementRequest {
  agentHistoryBalanceAfterTransaction: number;
  agentHistoryBalanceBeforeTransaction: number;
  agentHistoryHistoryType: HistoryType | null;
  agentHistoryTransactionValue: number;
}

export interface CollectingCentreControllerSaveAgentHistoryAndNavigateToNextRecordRequest {
  agentHistoryBalanceAfterTransaction: number;
  agentHistoryBalanceBeforeTransaction: number;
  agentHistoryHistoryType: HistoryType | null;
  agentHistoryTransactionValue: number;
}

export interface EncounterLaboratoryChartViewControllerInvestigationListView {
  count: number | null;
  id: number | null;
  name: string | null;
}

export interface InvestigationCategoryControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface InvestigationControllerDownloadAsExcelForEmrRequest {
  currentCode: string | null;
  currentDescreption: string | null;
  currentName: string | null;
}

export interface InvestigationControllerInvestigationDtosView {
  categoryName: string | null;
  departmentName: string | null;
  id: number | null;
  institutionName: string | null;
  machineName: string | null;
  name: string | null;
  retired: boolean | null;
}

export interface InvestigationControllerInvestigationListDtosView {
  categoryName: string | null;
  code: string | null;
  departmentName: string | null;
  id: number | null;
  institutionName: string | null;
  legacyCategoryName: string | null;
  name: string | null;
}

export interface InvestigationControllerIxWithoutSamplesView {
  name: string | null;
}

export interface InvestigationControllerMakeSymanticTypeForAllIxRequest {
  currentCode: string | null;
  currentFullName: string | null;
  currentName: string | null;
  currentPrintName: string | null;
  selectText: string | null;
}

export interface InvestigationTubeControllerDeleteRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface InvestigationTubeControllerPrepareAddRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface InvestigationTubeControllerSaveSelectedRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface InvestigationWiseReportReportDataView {
  age: string | null;
  createdAt: string | null;
  gender: string | null;
  investigationName: string | null;
  laboratoryName: string | null;
  mrn: string | null;
  patientName: string | null;
  visitType: string | null;
}

export interface LabAmpControllerAmpAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface LabAmpControllerLabAmpListDtosView {
  allowFractions: boolean | null;
  barcode: string | null;
  categoryName: string | null;
  code: string | null;
  consumptionAllowed: boolean | null;
  discountAllowed: boolean | null;
  dosageFormName: string | null;
  inactive: boolean | null;
  name: string | null;
  numberOfDaysToMarkAsShortExpiary: number;
  refundsAllowed: boolean | null;
  vmpName: string | null;
}

export interface LabAmppControllerAmppAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface LabAmppControllerLabAmppListDtosView {
  ampName: string | null;
  code: string | null;
  dblValue: number | null;
  inactive: boolean | null;
  name: string | null;
  packUnitName: string | null;
}

export interface LabAtmControllerAtmAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface LabAtmControllerLabAtmListDtosView {
  code: string | null;
  descreption: string | null;
  inactive: boolean | null;
  name: string | null;
  vtmName: string | null;
}

export interface LabBillWiseIncomeReportControllerGrandTotalsView {
  billCount: number;
  cancelledBillCount: number;
  cancelledNet: number;
  discount: number;
  gross: number;
  net: number;
  netIncome: number;
  refundedNet: number;
  refundedTestCount: number;
  testCount: number;
}

export interface LabReportExportImportControllerUploadedSuccessItemsView {
  ixItemType: InvestigationItemType | null;
  ixItemValueType: InvestigationItemValueType | null;
  name: string | null;
  retired: boolean;
}

export interface LabVmpControllerLabVmpListDtosView {
  code: string | null;
  descreption: string | null;
  dosageFormName: string | null;
  inactive: boolean | null;
  name: string | null;
  vtmName: string | null;
}

export interface LabVmpControllerVmpAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface LabVmppControllerLabVmppListDtosView {
  code: string | null;
  inactive: boolean | null;
  name: string | null;
  vmpName: string | null;
}

export interface LabVmppControllerVmppAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface LabVtmControllerLabVtmListDtosView {
  code: string | null;
  descreption: string | null;
  inactive: boolean | null;
  instructions: string | null;
  name: string | null;
}

export interface LabVtmControllerVtmAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface LaborataryReportControllerBillLightsView {
  billDate: string | null;
  billItemNames: string | null;
  billNo: string | null;
  patientAge: string | null;
  patientName: string | null;
}

export interface LaborataryReportControllerCancelledLabBillsView {
  absoluteAmount: number | null;
  billTypeLabel: string | null;
  billedAt: string | null;
  cancelBillNumber: string | null;
  cancelledAt: string | null;
  cancelledByDisplay: string | null;
  originalBillNumber: string | null;
  paymentMethod: PaymentMethod | null;
  reasonForCancel: string | null;
}

export interface LaborataryReportControllerDownloadInvestigationPriceListExcelRequest {
  department: string | null;
}

export interface LaborataryReportControllerGenerateInvestigationPriceListRequest {
  department: string | null;
}

export interface LaborataryReportControllerInvestigationPriceListView {
  code: string | null;
  name: string | null;
  total: number | null;
}

export interface LaborataryReportControllerItemListView {
  bhtNo: string | null;
  billDate: string | null;
  billNumber: string | null;
  gender: Sex | null;
  patientAge: string | null;
  patientName: string | null;
  patientTitle: Title | null;
}

export interface LaborataryReportControllerProcessLaboratoryAllIncomeSummaryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface LaborataryReportControllerTestWiseCountDtosView {
  ccFee?: number | null;
  count: number | null;
  discount?: number | null;
  hosFee?: number | null;
  otherFee?: number | null;
  proFee?: number | null;
  reagentFee?: number | null;
  testName: string | null;
  total: number | null;
}

export interface LaborataryReportControllerTestWiseCountsView {
  ccFee?: number | null;
  count: number | null;
  discount?: number | null;
  hosFee?: number | null;
  otherFee?: number | null;
  proFee?: number | null;
  reagentFee?: number | null;
  testName: string | null;
  total: number | null;
}

export interface LaboratoryChartViewControllerInvestigationListView {
  count: number | null;
  id: number | null;
  name: string | null;
}

export interface LaboratoryChartViewControllerNavigateToPatientListRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface LaboratoryChartViewControllerPatientPersonView {
  nameWithTitle: string | null;
}

export interface LaboratoryChartViewControllerPatientView {
  person: LaboratoryChartViewControllerPatientPersonView | null;
}

export interface LaboratoryChartViewControllerProcessInvestigationsInPatientRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface OrganismAntibioticSensitivityReportPatientView {
  phn: string | null;
}

export interface OrganismAntibioticSensitivityReportReportDataView {
  antibiotic: string | null;
  investigationName: string | null;
  mrn: string | null;
  patientLocation: string | null;
  patientName: string | null;
  remarks: string | null;
  sampleId: string | null;
  sensitivity: string | null;
  specimen: string | null;
  visitType: string | null;
}

export interface PatientInvestigationControllerInvestSummeryView {
  code: string | null;
  name: string | null;
}

export interface PatientInvestigationControllerListPatientSamplesDTORequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PatientInvestigationControllerListPatientSamplesRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PatientInvestigationControllerMarkSelectedAsReceivedRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PatientInvestigationControllerMarkYetToReceiveOnesRequest {
  fromDate: string | null;
  selectText: string | null;
  toDate: string | null;
}

export interface PatientInvestigationControllerSampleDTOListView {
  analyzerName: string | null;
  billNumber: string | null;
  id: number | null;
  patientName: string | null;
  sampleDate: string | null;
  sampleId: number | null;
}

export interface PatientInvestigationControllerSampleTubeLabelsView {
  barcode: string | null;
  textAboveBarcode: string | null;
  textBelowBarcode: string | null;
}

export interface PatientInvestigationControllerSentRequestToAnalyzerRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PatientInvestigationControllerSentRequestToDeleteToAnalyzerRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PatientInvestigationControllerStopSendingRequestToAnalyzerRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PatientReportControllerSendSmsRequest {
  smsMessage: string | null;
  smsNumber: string | null;
}

export interface PatientSampleControllerListPatientSamplesRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PatientSampleControllerSaveSelectedRequest {
  currentSampleId: number | null;
}

export interface SampleControllerDeleteRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface SampleControllerPrepareAddRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface SampleControllerSaveSelectedRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface TatHourlyReportReportDataView {
  bucket0_1: number;
  bucket10Plus: number;
  bucket1_2: number;
  bucket2_3: number;
  bucket3_4: number;
  bucket4_5: number;
  bucket5_6: number;
  bucket6_7: number;
  bucket7_8: number;
  bucket8_9: number;
  bucket9_10: number;
  departmentName: string | null;
  investigationName: string | null;
  pendingCount: number;
  processedCount: number;
}

export interface MembershipSchemeControllerDeleteRequest {
  currentCode: string | null;
  currentName: string | null;
}

export interface PaymentSchemeControllerCreateRestrictedPaymentMethodsRequest {
  current: string | null;
}

export interface PaymentSchemeControllerDeleteAllowedPaymentMethodRequest {
  current: string | null;
  currentAllowedPaymentMethodPaymentMethod: PaymentMethod | null;
}

export interface PaymentSchemeControllerDeleteRestrictedPaymentMethodRequest {
  current: string | null;
  currentRestrictedPaymentMethodPaymentMethod: PaymentMethod | null;
}

export interface PaymentSchemeControllerDuplicateSelectedRequest {
  currentDepartment: string | null;
  currentExpiryDate: string | null;
  currentMemberOrFamilyRequired: boolean;
  currentMemberRequired: boolean;
  currentName: string | null;
  currentOrderNo: number;
  currentPregnantMotherRequired: boolean;
  currentPrintingName: string | null;
  currentSeniorCitizenRequired: boolean;
  currentStaffOrFamilyRequired: boolean;
  currentStaffRequired: boolean;
  currentValidForBilledBills: boolean;
  currentValidForChanneling: boolean;
  currentValidForInpatientBills: boolean;
  currentValidForPharmacy: boolean;
}

export interface PaymentSchemeControllerPrepareAddAllowedPaymentMethodRequest {
  current: string | null;
  currentAllowedPaymentMethodPaymentMethod: PaymentMethod | null;
}

export interface PaymentSchemeControllerPrepareAddRestrictedPaymentMethodRequest {
  current: string | null;
  currentRestrictedPaymentMethodPaymentMethod: PaymentMethod | null;
}

export interface PaymentSchemeControllerResetAllowedPaymentMethodFormRequest {
  current: string | null;
  currentAllowedPaymentMethodPaymentMethod: PaymentMethod | null;
}

export interface PaymentSchemeControllerResetRestrictedPaymentMethodFormRequest {
  current: string | null;
  currentRestrictedPaymentMethodPaymentMethod: PaymentMethod | null;
}

export interface PaymentSchemeControllerSaveSelectedRequest {
  currentDepartment: string | null;
  currentExpiryDate: string | null;
  currentMemberOrFamilyRequired: boolean;
  currentMemberRequired: boolean;
  currentName: string | null;
  currentOrderNo: number;
  currentPregnantMotherRequired: boolean;
  currentPrintingName: string | null;
  currentSeniorCitizenRequired: boolean;
  currentStaffOrFamilyRequired: boolean;
  currentStaffRequired: boolean;
  currentValidForBilledBills: boolean;
  currentValidForChanneling: boolean;
  currentValidForInpatientBills: boolean;
  currentValidForPharmacy: boolean;
}

export interface PaymentSchemeControllerSaveSelectedRestrictedPaymentMethodRequest {
  current: string | null;
  currentRestrictedPaymentMethodPaymentMethod: PaymentMethod | null;
}

export interface AdminOpdBillDiscountControllerApplyDiscountSchemeRequest {
  adminComment: string | null;
  newPaymentScheme: string | null;
}

export interface AdminOpdBillDiscountControllerCalculatePreviewRequest {
  adminComment: string | null;
  newPaymentScheme: string | null;
}

export interface OpdReportControllerBillItemReportBundleView {
  grandDiscountTotal: number | null;
  grandHospitalFeeTotal: number | null;
  grandStaffFeeTotal: number | null;
  grandTotal: number | null;
}

export interface OpdReportControllerBundleReportReportTemplateRowsView {
  cardValue: number;
  cashValue: number;
  creditValue: number;
  discount: number | null;
  itemName: string | null;
  long1: number | null;
  long2: number | null;
  long3: number | null;
  serviceCharge: number | null;
  total: number | null;
}

export interface OpdReportControllerBundleReportView {
  reportTemplateRows?: OpdReportControllerBundleReportReportTemplateRowsView[] | null;
}

export interface OpdReportControllerHospitalDoctorFeeBundleView {
  grandDoctorFeeTotal: number | null;
  grandHospitalFeeTotal: number | null;
  grandTotal: number | null;
}

export interface OpdReportControllerLabDailySummaryDtosView {
  cardValue: number | null;
  cashValue: number | null;
  creditValue: number | null;
  discount: number | null;
  inwardCreditValue: number | null;
  itemName: string | null;
  onlineSettlementValue: number | null;
  otherValue: number | null;
  serviceCharge: number | null;
  total: number | null;
}

export interface OpticianSaleControllerBillItemView {
  netValue: number;
  rate: number;
}

export interface AdjustmentCategoryControllerDeleteRequest {
  currentName: string | null;
}

export interface AdjustmentCategoryControllerPrepareAddRequest {
  currentName: string | null;
}

export interface AdjustmentCategoryControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface AmpControllerAmpAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface AmpControllerPharmacyAmpListDtosView {
  allowFractions: boolean | null;
  barcode: string | null;
  categoryName: string | null;
  code: string | null;
  consumptionAllowed: boolean | null;
  discountAllowed: boolean | null;
  dosageFormName: string | null;
  inactive: boolean | null;
  name: string | null;
  numberOfDaysToMarkAsShortExpiary: number;
  refundsAllowed: boolean | null;
  vmpName: string | null;
}

export interface AmppControllerAmppAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface AmppControllerPharmacyAmppListDtosView {
  ampName: string | null;
  code: string | null;
  dblValue: number | null;
  inactive: boolean | null;
  name: string | null;
  packUnitName: string | null;
}

export interface AssetCategoryControllerItemsParentCategoryView {
  name: string | null;
}

export interface AssetCategoryControllerItemsView {
  code: string | null;
  id: number | null;
  name: string | null;
  parentCategory: AssetCategoryControllerItemsParentCategoryView | null;
}

export interface AtmControllerAtmAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface AtmControllerItemsView {
  name: string | null;
  vtm: AtmControllerItemsVtmView | null;
}

export interface AtmControllerItemsVtmView {
  name: string | null;
}

export interface AtmControllerPharmacyAtmListDtosView {
  code: string | null;
  descreption: string | null;
  inactive: boolean | null;
  name: string | null;
  vtmName: string | null;
}

export interface BhtIssueReturnControllerReturnBillView {
  margin?: number;
  netTotal?: number;
  total: number;
}

export interface BhtIssueReturnControllerRunningStatusRowsView {
  balanceQty: number;
  itemName: string | null;
  previouslyReturnedQty: number;
  saleQty: number;
  thisTimeReturnedQty: number;
  totalReturnedQty: number;
}

export interface ConsumableCategoryControllerItemsParentCategoryView {
  name: string | null;
}

export interface ConsumableCategoryControllerItemsView {
  code: string | null;
  id: number | null;
  name: string | null;
  parentCategory: ConsumableCategoryControllerItemsParentCategoryView | null;
}

export interface DealerControllerDeleteRequest {
  currentAddress: string | null;
  currentFax: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface DealerControllerGenerateCodeForDealorRequest {
  currentAccountNo: string | null;
  currentAddress: string | null;
  currentBankName: string | null;
  currentBranchName: string | null;
  currentCode: string | null;
  currentContactPersonName: string | null;
  currentEmail: string | null;
  currentFax: string | null;
  currentInactive: boolean;
  currentInstitutionCode: string | null;
  currentLegalCompany: string | null;
  currentMobile: string | null;
  currentName: string | null;
  currentPaymentCompanyName: string | null;
  currentPhone: string | null;
  currentQbSupplierName: string | null;
  currentWeb: string | null;
}

export interface DealerControllerPrepareAddRequest {
  currentAddress: string | null;
  currentFax: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface DealerControllerSaveSelectedRequest {
  currentAddress: string | null;
  currentFax: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface DealorPaymentBillSearchCancelBillRequest {
  billPaymentMethod: PaymentMethod | null;
  comment: string | null;
}

export interface DealorPaymentBillSearchReturnBillRequest {
  billPaymentMethod: PaymentMethod | null;
  comment: string | null;
}

export interface DirectIssueReturnRequestControllerSelectedIssueBillView {
  deptId: string | null;
}

export interface DirectIssueReturnRequestControllerSelectedRequestItemsItemView {
  name: string | null;
}

export interface DirectIssueReturnRequestControllerSelectedRequestItemsView {
  item: DirectIssueReturnRequestControllerSelectedRequestItemsItemView | null;
  qty: number | null;
}

export interface DirectPurchaseReturnControllerReturnBillView {
  comments: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface DiscardCategoryControllerDeleteRequest {
  currentName: string | null;
}

export interface DiscardCategoryControllerPrepareAddRequest {
  currentName: string | null;
}

export interface DiscardCategoryControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface DosageFormControllerDeleteRequest {
  currentCode: string | null;
  currentDescription: string | null;
  currentName: string | null;
}

export interface DosageFormControllerDownloadAsExcelRequest {
  currentCode: string | null;
  currentDescription: string | null;
  currentName: string | null;
}

export interface DosageFormControllerPrepareAddRequest {
  currentCode: string | null;
  currentDescription: string | null;
  currentName: string | null;
}

export interface DosageFormControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescription: string | null;
  currentName: string | null;
}

export interface GoodsReturnControllerBillView {
  paymentMethod: PaymentMethod | null;
}

export interface GrnControllerBillExpensesItemView {
  name: string | null;
}

export interface GrnControllerBillExpensesView {
  descreption: string | null;
  item: GrnControllerBillExpensesItemView | null;
  netValue: number;
}

export interface GrnNativeSqlControllerHeaderView {
  createdAt?: string | null;
  createdByName?: string | null;
  departmentAddress?: string | null;
  departmentEmail?: string | null;
  departmentFax?: string | null;
  departmentName?: string | null;
  departmentPrintingName?: string | null;
  departmentTelephone1?: string | null;
  discount?: number;
  expenseTotal?: number;
  expensesConsideredForCosting?: number;
  expensesNotConsideredForCosting?: number;
  grnNumber?: string | null;
  invoiceNumber?: string | null;
  netTotal?: number;
  paymentMethod?: string | null;
  poApproverName?: string | null;
  poCreatedAt?: string | null;
  poNumber?: string | null;
  supplierName?: string | null;
  tax?: number;
  total?: number;
  totalBillValue?: number;
  totalCostValue?: number;
  totalRetailSaleValue?: number;
}

export interface GrnNativeSqlControllerItemsView {
  batchNumber: string | null;
  doe: string | null;
  freeQuantity: number;
  issueUnitName: string | null;
  itemCode: string | null;
  itemName: string | null;
  lineDiscountRate: number;
  lineGrossRate: number;
  lineNetTotal: number;
  quantity: number;
  retailSaleRate: number;
  retailSaleRatePerUnit: number;
  totalCost: number;
  totalQuantityByUnits: number;
}

export interface GrnReturnApprovalControllerPendingReturnsView {
  deptId: string | null;
}

export interface GrnReturnWithCostingControllerReturnBillBillFinanceDetailsView {
  netTotal: number | null;
}

export interface GrnReturnWithCostingControllerReturnBillView {
  billFinanceDetails: GrnReturnWithCostingControllerReturnBillBillFinanceDetailsView | null;
  comments: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface ImporterControllerDeleteRequest {
  currentAddress: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface ImporterControllerPrepareAddRequest {
  currentAddress: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface ImporterControllerSaveSelectedRequest {
  currentAddress: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView {
  itemName: string | null;
}

export interface InpatientDirectIssueNativeSqlControllerPreBillView {
  discount: number;
  netTotal: number;
  total: number;
}

export interface InpatientDirectIssueNativeSqlControllerSubstituteStocksView {
  code: string | null;
  dateOfExpire: string | null;
  itemName: string | null;
  retailRate: number | null;
  stockId: number | null;
  stockQty: number | null;
}

export interface ItemBatchArchivalControllerLastResultView {
  archivedCount: number;
  batchesRun: number;
  candidateCount: number;
  durationMillis: number;
  endedAt: string | null;
  message: string | null;
  startedAt: string | null;
}

export interface ItemBatchArchivalControllerTrackerView {
  progressPercent: number;
}

export interface ItemsDistributorsControllerItemsItemView {
  barcode: string | null;
  code: string | null;
  name: string | null;
}

export interface ItemsDistributorsControllerItemsView {
  item: ItemsDistributorsControllerItemsItemView | null;
}

export interface ItemsDistributorsControllerSearchKeywordView {
  category: string | null;
  code: string | null;
  institution: string | null;
  itemName: string | null;
}

export interface MakeControllerCreateRequest {
  selectedName: string | null;
}

export interface MakeControllerSelectedView {
  name: string | null;
}

export interface ManufacturerControllerDeleteRequest {
  currentAddress: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface ManufacturerControllerPrepareAddRequest {
  currentAddress: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface ManufacturerControllerSaveSelectedRequest {
  currentAddress: string | null;
  currentInstitutionCode: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface MeasurementUnitControllerDeleteRequest {
  currentDurationUnit: boolean;
  currentFrequencyUnit: boolean;
  currentIssueUnit: boolean;
  currentName: string | null;
  currentPackUnit: boolean;
  currentStrengthUnit: boolean;
}

export interface MeasurementUnitControllerPrepareAddRequest {
  currentDurationUnit: boolean;
  currentFrequencyUnit: boolean;
  currentIssueUnit: boolean;
  currentName: string | null;
  currentPackUnit: boolean;
  currentStrengthUnit: boolean;
}

export interface MeasurementUnitControllerSaveSelectedRequest {
  currentDurationUnit: boolean;
  currentFrequencyUnit: boolean;
  currentIssueUnit: boolean;
  currentName: string | null;
  currentPackUnit: boolean;
  currentStrengthUnit: boolean;
}

export interface PharmaceuticalItemCategoryControllerDeleteRequest {
  currentCode: string | null;
  currentDescription: string | null;
  currentName: string | null;
  currentProfitMargin: number;
  currentSaleMargin: number | null;
  currentWholeSaleMargin: number | null;
}

export interface PharmaceuticalItemCategoryControllerDownloadAsExcelRequest {
  currentCode: string | null;
  currentDescription: string | null;
  currentName: string | null;
  currentProfitMargin: number;
  currentSaleMargin: number | null;
  currentWholeSaleMargin: number | null;
}

export interface PharmaceuticalItemCategoryControllerPrepareAddRequest {
  currentCode: string | null;
  currentDescription: string | null;
  currentName: string | null;
  currentProfitMargin: number;
  currentSaleMargin: number | null;
  currentWholeSaleMargin: number | null;
}

export interface PharmaceuticalItemCategoryControllerSaveSelectedRequest {
  currentCode: string | null;
  currentDescription: string | null;
  currentName: string | null;
  currentProfitMargin: number;
  currentSaleMargin: number | null;
  currentWholeSaleMargin: number | null;
}

export interface PharmaceuticalItemTypeControllerDeleteRequest {
  currentName: string | null;
}

export interface PharmaceuticalItemTypeControllerPrepareAddRequest {
  currentName: string | null;
}

export interface PharmaceuticalItemTypeControllerSaveSelectedRequest {
  currentName: string | null;
}

export interface PharmacyAdjustmentControllerCostRateStockDtosView {
  batchNo: string | null;
  costRate: number | null;
  dateOfExpire: string | null;
  newCostRate: number | null;
  purchaseRate: number | null;
  retailRate: number | null;
  stockQty: number | null;
  wholesaleRate: number | null;
}

export interface PharmacyAdjustmentControllerFillDepartmentAdjustmentByBillItemRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
}

export interface PharmacyAdjustmentControllerFillExpiryDateAdjustmentReportRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
}

export interface PharmacyAdjustmentControllerRetailRateStockDtosView {
  batchNo: string | null;
  costRate: number | null;
  dateOfExpire: string | null;
  newRetailRate: number | null;
  purchaseRate: number | null;
  retailRate: number | null;
  stockQty: number | null;
  wholesaleRate: number | null;
}

export interface PharmacyAdjustmentControllerSelectedStockDtoView {
  code?: string | null;
  costRate?: number | null;
  dateOfExpire?: string | null;
  itemBatchId: number | null;
  itemName?: string | null;
  purchaseRate?: number | null;
  retailRate?: number | null;
  stockId: number | null;
  stockQty?: number | null;
  wholesaleRate?: number | null;
}

export interface PharmacyAdjustmentControllerTransferAllDepartmentStockAsAdjustmentRequest {
  fromDepartment: string | null;
  toDepartment: string | null;
}

export interface PharmacyBillSearchPharmacyGrnCancelRequest {
  billComments: string | null;
}

export interface PharmacyBillSearchPharmacyGrnReturnCancelRequest {
  billComments: string | null;
  billPaymentMethod: PaymentMethod | null;
}

export interface PharmacyBillSearchPharmacyPoCancelRequest {
  billPaymentMethod: PaymentMethod | null;
  comment: string | null;
}

export interface PharmacyBillSearchPharmacyPoRequestCancelRequest {
  billComments: string | null;
  billPaymentMethod: PaymentMethod | null;
}

export interface PharmacyBillSearchPharmacyPurchaseCancelRequest {
  billComments: string | null;
}

export interface PharmacyBillSearchPharmacyRetailCancelBillRequest {
  billComments: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface PharmacyBillSearchPharmacyRetailCancelBillWithStockRequest {
  billComments: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface PharmacyBillSearchPharmacyReturnBhtCancelRequest {
  billComments: string | null;
}

export interface PharmacyBillSearchPharmacyReturnCashCancelRequest {
  billComments: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface PharmacyBillSearchPharmacyReturnPreCancelRequest {
  billComments: string | null;
  paymentMethod: PaymentMethod | null;
}

export interface PharmacyBillSearchPharmacyTransferIssueCancelRequest {
  billComments: string | null;
}

export interface PharmacyBillSearchPharmacyTransferIssueInpatientCancelRequest {
  billComments: string | null;
}

export type TransactionType = 'SALES' | 'PURCHASES' | 'TRANSFERS' | 'ADJUSTMENTS';

export interface PharmacyDailyStockDrillDownLevel2ControllerBillsView {
  billDate: string | null;
  billTypeAtomic: BillTypeAtomic | null;
  discount: number | null;
  netTotal: number | null;
  serviceCharge: number | null;
  total: number | null;
  totalCostValue: number | null;
  totalPurchaseValue: number | null;
  totalRetailSaleValue: number | null;
}

export interface PharmacyDailyStockDrillDownLevel2ControllerDepartmentView {
  name: string | null;
}

export interface PharmacyDailyStockDrillDownLevel2ControllerInstitutionView {
  name: string | null;
}

export interface PharmacyDailyStockDrillDownLevel2ControllerSiteView {
  name: string | null;
}

export interface PharmacyDirectPurchaseControllerEditingBillItemBillItemFinanceDetailsView {
  freeQuantity: number | null;
  lineDiscountRate: number | null;
  lineGrossRate: number | null;
  quantity: number | null;
  retailSaleRate: number | null;
  wholesaleRate: number | null;
}

export interface PharmacyDirectPurchaseControllerEditingBillItemItemView {
  name: string | null;
}

export interface PharmacyDirectPurchaseControllerEditingBillItemView {
  billItemFinanceDetails: PharmacyDirectPurchaseControllerEditingBillItemBillItemFinanceDetailsView | null;
  item?: PharmacyDirectPurchaseControllerEditingBillItemItemView | null;
}

export interface PharmacyErrorCheckingBinCardEntriesView {
  batchNo: string | null;
  billId?: number | null;
  billType?: BillType | null;
  billTypeAtomic?: BillTypeAtomic | null;
  createdAt: string | null;
  id?: number | null;
  itemStock: number | null;
  qty?: number | null;
  stockQty: number | null;
  transAbsoluteQtyPlusFreeQty: number;
  transThisIsStockIn: boolean;
  transThisIsStockOut?: boolean;
}

export interface PharmacyIssueControllerPreBillView {
  comments?: string | null;
  departmentType?: DepartmentType | null;
  invoiceNumber?: string | null;
  netTotal?: number;
  referenceNumber?: string | null;
}

export interface PharmacyIssueControllerRecentToDepartmentsView {
  name: string | null;
}

export interface PharmacyItemExcelManagerItemNotPresentView {
  item10_PackUnit: string | null;
  item1_itemCatName: string | null;
  item2_ampName: string | null;
  item3_code: string | null;
  item4_barcode: string | null;
  item5_genericName: string | null;
  item6_StrengthOfIssueUnit: number;
  item7_StrengthUnit: string | null;
  item8_IssueUnitsPerPack: number;
  item9_IssueUnit: string | null;
}

export interface PharmacyOrderingAnalyticsControllerDepartmentView {
  name: string | null;
}

export interface PharmacyOrderingAnalyticsControllerRowsView {
  avgMonthlyConsumption: number;
  consumption: number;
  currentBalance: number;
  decision: string | null;
  estimatedCost: number;
  itemName: string | null;
  lastSupplier: string | null;
  order: boolean;
  purchaseRateUnknown?: boolean;
  quantityToOrder: number;
  stockCover: number | null;
  stockCoverDisplay: string | null;
  targetStock: number;
  urgent: boolean;
}

export interface PharmacyPreSettleControllerBackToSearchWithoutSettlingRequest {
  cashPaid: number;
  preBillPaymentMethod: PaymentMethod | null;
  preBillPaymentScheme: string | null;
}

export interface PharmacyPreSettleControllerSettlePaymentAndNavigateToPrintRequest {
  cashPaid: number;
  preBillPaymentMethod: PaymentMethod | null;
  preBillPaymentScheme: string | null;
}

export interface PharmacyPreSettleControllerUpdateTotalsRequest {
  cashPaid: number;
  preBillPaymentMethod: PaymentMethod | null;
  preBillPaymentScheme: string | null;
}

export interface PharmacyProcurementReportControllerDonationBillsView {
  billDate: string | null;
  billNo: string | null;
  departmentName: string | null;
  institutionName: string | null;
  netValue: number | null;
  patientName: string | null;
  userName: string | null;
}

export interface PharmacyPurchaseControllerBillExpensesItemView {
  name: string | null;
}

export interface PharmacyPurchaseControllerBillExpensesView {
  descreption: string | null;
  item: PharmacyPurchaseControllerBillExpensesItemView | null;
  netValue: number;
}

export interface PharmacyRefundForItemReturnsControllerBillDTOsView {
  cancelled: boolean | null;
  cancelledBillCreatedAt?: string | null;
  cancelledBillCreatorName?: string | null;
  createdAt: string | null;
  creatorName: string | null;
  deptId: string | null;
  id: number | null;
  netTotal: number | null;
  paid: boolean | null;
  paidBillCreatedAt?: string | null;
  paidBillCreatorName?: string | null;
  paymentMethod?: PaymentMethod | null;
}

export interface PharmacyRefundForItemReturnsControllerRefundBillView {
  deptId?: string | null;
  discount?: number;
  netTotal?: number;
  paymentMethod: PaymentMethod | null;
  total?: number;
}

export interface PharmacyRefundForItemReturnsControllerSearchKeywordView {
  billNo: string | null;
  netTotal: string | null;
  patientName: string | null;
  total: string | null;
}

export interface PharmacyRequestForBhtControllerBillItemForEditItemView {
  name: string | null;
}

export interface PharmacyRequestForBhtControllerBillItemForEditView {
  item: PharmacyRequestForBhtControllerBillItemForEditItemView | null;
}

export interface PharmacyRequestForBhtControllerItemsWithoutStocksView {
  id: number | null;
  name: string | null;
  vmp: PharmacyRequestForBhtControllerItemsWithoutStocksVmpView | null;
}

export interface PharmacyRequestForBhtControllerItemsWithoutStocksVmpView {
  name: string | null;
}

export interface PharmacyReturnFromWardReceiveControllerPendingReturnBillsView {
  createdAt: string | null;
  createrPersonName: string | null;
  deptId: string | null;
  fromDepartmentName: string | null;
  id: number | null;
  toStaffNameWithTitle: string | null;
}

export interface PharmacySaleBhtControllerBhtIssueStockReportView {
  issuedQty: number | null;
  message: string | null;
  requestedItemName: string | null;
  requestedQty: number | null;
  severity: string | null;
  statusLabel: string | null;
}

export interface PharmacySaleBhtControllerDischargeConversionReportView {
  issuedQty: number | null;
  message: string | null;
  prescribedText: string | null;
  requiredQty: number | null;
  resolvedItemName: string | null;
  severity: string | null;
  statusLabel: string | null;
}

export interface PharmacySaleBhtControllerSubstituteStocksView {
  batchNo: string | null;
  dateOfExpire: string | null;
  id: number | null;
  itemName: string | null;
  purchaseRate?: number | null;
  retailRate?: number | null;
  stockQty: number | null;
}

export interface PharmacySaleForCashierController1BillItemView {
  netRate: number;
  netValue: number;
}

export interface PharmacySaleForCashierController2BillItemView {
  netRate: number;
  netValue: number;
}

export interface PharmacySaleForCashierController3BillItemView {
  netRate: number;
  netValue: number;
}

export interface PharmacySaleForCashierControllerBillItemView {
  netRate: number;
  netValue: number;
}

export interface PharmacySaleWithoutStockControllerBillItemView {
  netRate: number;
  netValue: number;
}

export interface PharmacyStockTakeControllerUnmatchedRowsView {
  addAsNewBatch?: boolean;
  batchNo: string | null;
  code: string | null;
  expiryDate: string | null;
  itemName: string | null;
  name: string | null;
  quantity: number | null;
  reason: string | null;
  resolvable: boolean;
  retailRate: number | null;
  rowNo: number;
}

export interface PharmacyStockTakeControllerVarianceDetailedRowsView {
  addedDuringStockTake: boolean;
  batchNo: string | null;
  category: string | null;
  code: string | null;
  costRate: number | null;
  dosageForm: string | null;
  itemName: string | null;
  purchaseRate: number | null;
  qtyAfter: number | null;
  qtyBefore: number | null;
  qtyVariance: number | null;
  retailRate: number | null;
  source: string | null;
  valueAfterAtCostRate: number | null;
  valueAfterAtPurchaseRate: number | null;
  valueAfterAtRetailRate: number | null;
  valueBeforeAtCostRate: number | null;
  valueBeforeAtPurchaseRate: number | null;
  valueBeforeAtRetailRate: number | null;
  valueVarianceAtCostRate: number | null;
  valueVarianceAtPurchaseRate: number | null;
  valueVarianceAtRetailRate: number | null;
}

export interface PharmacyStockTakeControllerVarianceRowsView {
  addedDuringStockTake: boolean;
  batchNo: string | null;
  billItemId: number | null;
  category: string | null;
  code: string | null;
  costRate: number | null;
  dosageForm: string | null;
  initialQty: number | null;
  itemName: string | null;
  purchaseRate: number | null;
  retailRate: number | null;
  source: string | null;
  sumVariance: number | null;
}

export interface PharmacySummaryReportControllerBundleReportReportTemplateRowsView {
  billClassType: BillClassType | null;
  billType: BillType | null;
  billTypeAtomic: BillTypeAtomic | null;
  discount: number | null;
  grossTotal: number | null;
  total: number | null;
}

export interface PharmacySummaryReportControllerBundleReportView {
  discount: number | null;
  grossTotal: number | null;
  reportTemplateRows: PharmacySummaryReportControllerBundleReportReportTemplateRowsView[] | null;
  total: number | null;
}

export interface PharmacyUpdateBulkControllerAmpsCategoryView {
  name: string | null;
}

export interface PharmacyUpdateBulkControllerAmpsView {
  category: PharmacyUpdateBulkControllerAmpsCategoryView | null;
  code: string | null;
  discountAllowed: boolean | null;
  name: string | null;
}

export interface PreReturnControllerBillView {
  billDate: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface PreReturnControllerReturnBillView {
  total: number;
}

export interface PrescriptionListControllerRowsView {
  billId: number | null;
  billNo: string | null;
  createdAt: string | null;
  departmentName?: string | null;
  discount?: number | null;
  doctorName?: string | null;
  grossTotal?: number | null;
  netTotal?: number | null;
  patientName?: string | null;
  paymentMethod?: PaymentMethod | null;
  rowType?: string | null;
}

export interface PurchaseOrderApprovingNativeSqlControllerRequestedBillView {
  comments: string | null;
}

export interface PurchaseOrderControllerRequestedBillView {
  comments: string | null;
}

export interface PurchaseOrderSmsControllerSendSmsRequest {
  smsMessage: string | null;
  smsNumber: string | null;
}

export interface PurchaseOrderStatusReportControllerRowsView {
  approvalDeptId?: string | null;
  approvedAt?: string | null;
  approvedByName?: string | null;
  billId: number | null;
  createdAt: string | null;
  creatorName: string | null;
  departmentName: string | null;
  deptId: string | null;
  finalizedAt: string | null;
  finalizedByName: string | null;
  netTotal: number | null;
  supplierName: string | null;
}

export interface ReferringDoctorSaleReportControllerBillRowsView {
  billId: number | null;
  billNo: string | null;
  billTypeLabel: string | null;
  createdAt: string | null;
  departmentName: string | null;
  discount: number | null;
  doctorName: string | null;
  grossTotal: number | null;
  netTotal: number | null;
  patientName: string | null;
  paymentMethod: PaymentMethod | null;
  rowType: string | null;
}

export interface ReferringDoctorSaleReportControllerItemRowsView {
  doctorName: string | null;
  itemName: string | null;
  netValue: number | null;
  quantity: number | null;
}

export interface ReferringDoctorSaleReportControllerSummaryRowsView {
  cancelCount: number;
  cancelValue: number;
  doctorId: number | null;
  doctorName: string | null;
  netValue: number;
  returnCount: number;
  returnValue: number;
  saleCount: number;
  saleDiscount: number;
  saleGross: number;
  saleNet: number;
}

export interface ReorderControllerGenerateUserSelectedItemsFromUserSelectedReordersRequest {
  department: string | null;
}

export interface ReorderControllerItemsItemView {
  name: string | null;
}

export interface ReorderControllerItemsView {
  bufferStocks: number;
  demandInUnitsPerDay: number;
  item: ReorderControllerItemsItemView | null;
  leadTimeInDays: number;
  monthsConsideredForShortTermAnalysis: number;
  purchaseCycleDurationInDays: number;
  rol: number;
  roq: number;
  yearsConsideredForLognTermAnalysis: number;
}

export interface ReorderControllerListAllItemsRequest {
  department: string | null;
}

export interface ReorderControllerListItemsBelowRolRequest {
  department: string | null;
}

export interface ReorderControllerUserSelectedItemsView {
  name: string | null;
}

export interface ReorderControllerUserSelectedReordersItemView {
  name: string | null;
}

export interface ReorderControllerUserSelectedReordersView {
  item: ReorderControllerUserSelectedReordersItemView | null;
}

export interface ReportsStockFillAllDistributorStocksRequest {
  department: string | null;
}

export interface ReportsStockFillCategoryStocksByCatagoryRequest {
  department: string | null;
}

export interface ReportsStockFillDepartmentNonEmptyItemStocksRequest {
  department: string | null;
}

export interface ReportsStockFillDepartmentNonEmptyProductStocksRequest {
  department: string | null;
}

export interface ReportsStockFillDepartmentNonEmptyStocksByVmpRequest {
  department: string | null;
}

export interface ReportsStockFillDepartmentStockByItemOrderByVmpRequest {
  department: string | null;
}

export interface ReportsStockFillDepartmentStocksError2Request {
  date: string | null;
  department: string | null;
}

export interface ReportsStockFillDepartmentStocksForDownloadRequest {
  department: string | null;
}

export interface ReportsStockFillDepartmentStocksMinusRequest {
  department: string | null;
}

export interface ReportsStockFillDepartmentStocksRequest {
  department: string | null;
}

export interface ReportsStockFillDistributorStocksRequest {
  department: string | null;
}

export interface ReportsStockPrepareForPrintRequest {
  department: string | null;
}

export interface ReportsStockPrepareForViewRequest {
  department: string | null;
}

export interface ReportsStockReportKeyWordView {
  string: string | null;
}

export interface ReportsStockSiteView {
  name: string | null;
}

export interface ReportsStockStockDtosView {
  batchNo?: string | null;
  categoryName?: string | null;
  code?: string | null;
  costRate?: number | null;
  dateOfExpire?: string | null;
  departmentType?: DepartmentType | null;
  dosageFormName: string | null;
  itemName: string | null;
  purchaseRate?: number | null;
  retailRate?: number | null;
  stockQty?: number | null;
}

export interface ReportsStockVariantRecordedBillAfterView {
  createdAt: string | null;
  netTotal: number;
  total: number;
}

export interface ReportsStockVariantRecordedBillView {
  createdAt: string | null;
  total: number;
}

export interface ReportsStockVariantRecordsAfterItemView {
  name: string | null;
}

export interface ReportsStockVariantRecordsAfterReferenceStockVariantBillItemView {
  purchaseRate: number;
  systemStock: number;
}

export interface ReportsStockVariantRecordsAfterView {
  item: ReportsStockVariantRecordsAfterItemView | null;
  purchaseRate: number;
  referenceStockVariantBillItem: ReportsStockVariantRecordsAfterReferenceStockVariantBillItemView | null;
  systemStock: number;
}

export interface ReportsStockVariantRecordsItemView {
  name: string | null;
}

export interface ReportsStockVariantRecordsView {
  item: ReportsStockVariantRecordsItemView | null;
  purchaseRate: number;
  systemStock: number;
}

export interface ReportsStockZeroStockReportDepartmentView {
  name: string | null;
}

export interface ReportsTransferCreateDepartmentIssueRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
}

export interface ReportsTransferDisposalIssueBillDtosView {
  billCreatedAt: string | null;
  billDeptId: string | null;
  billNetTotal: number | null;
  billTotal: number | null;
}

export interface ReportsTransferDisposalIssueBillItemDtosView {
  batchNo: string | null;
  billNetTotal: number | null;
  billTotal: number | null;
  itemName: string | null;
  marginValue: number | null;
  purchaseRate: number | null;
  qty: number | null;
  retailRate: number | null;
}

export interface ReportsTransferFillDepartmentTransfersIssueByBillEntityRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface ReportsTransferFillDepartmentTransfersReceiveRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface ReportsTransferFillDepartmentUnitIssueByBillRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface ReportsTransferFillFastMovingRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface ReportsTransferFillItemCountsBhtStoreRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
}

export interface ReportsTransferFillItemCountsStoreRequest {
  category: string | null;
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface ReportsTransferFillSlowMovingRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface ReportsTransferFillTheaterTransfersReceiveWithBHTIssueRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface ReportsTransferListzView {
  string: string | null;
  value1: number | null;
  value2: number | null;
  value3: number | null;
}

export interface ReportsTransferTransferIssueBillItemDtosView {
  billClassSimpleName: string | null;
  billId: number | null;
  costRate?: number | null;
  costValue?: number | null;
  createdAt: string | null;
  deptId: string | null;
  itemCode: string | null;
  itemName: string | null;
  purchaseRate?: number | null;
  purchaseValue?: number | null;
  qty: number | null;
  retailRate?: number | null;
  retailValue?: number | null;
  transferRate?: number | null;
  transferValue?: number | null;
}

export interface ReportsTransferTransferListView {
  costValue?: number | null;
  fromDepartment: string | null;
  purchaseValue?: number | null;
  retailValue?: number | null;
  toDepartment: string | null;
  transferValue?: number | null;
}

export interface ReportsTransferTransferReceiveBillItemDtosView {
  billId: number | null;
  costRate?: number | null;
  costValue?: number | null;
  createdAt: string | null;
  deptId: string | null;
  itemCode: string | null;
  itemName: string | null;
  purchaseRate?: number | null;
  purchaseValue?: number | null;
  qty: number | null;
  retailRate?: number | null;
  retailValue?: number | null;
  signedCostValue?: number | null;
  signedPurchaseValue?: number | null;
  signedQty: number | null;
  signedRetailValue?: number | null;
  signedTransferValue?: number | null;
  transferRate?: number | null;
  transferValue?: number | null;
}

export interface RetailSaleForCashierNativeSqlControllerBillItemDataListView {
  doe: string | null;
  itemName: string | null;
  netValue: number;
  qty: number;
  rate: number;
  stockId: number | null;
}

export interface RetailSaleForCashierNativeSqlControllerBillItemView {
  netRate: number;
}

export interface RetailSaleForCashierNativeSqlControllerCalculateBillItemListnerRequest {
  intQty: number | null;
  stockDto: StockDTO | null;
}

export interface RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView {
  itemName: string | null;
}

export interface RetailSaleNativeSqlController1BillItemDataListView {
  doe: string | null;
  itemName: string | null;
  netValue: number;
  qty: number;
  rate: number;
}

export interface RetailSaleNativeSqlController1BillItemView {
  netRate: number;
}

export interface RetailSaleNativeSqlController1CalculateBillItemListnerRequest {
  intQty: number | null;
  stockDto: StockDTO | null;
}

export interface RetailSaleNativeSqlController1ItemDataForSubstitutionView {
  itemName: string | null;
}

export interface RetailSaleNativeSqlController2BillItemDataListView {
  doe: string | null;
  itemName: string | null;
  netValue: number;
  qty: number;
  rate: number;
}

export interface RetailSaleNativeSqlController2BillItemView {
  netRate: number;
}

export interface RetailSaleNativeSqlController2CalculateBillItemListnerRequest {
  intQty: number | null;
  stockDto: StockDTO | null;
}

export interface RetailSaleNativeSqlController2ItemDataForSubstitutionView {
  itemName: string | null;
}

export interface RetailSaleNativeSqlController3BillItemDataListView {
  doe: string | null;
  itemName: string | null;
  netValue: number;
  qty: number;
  rate: number;
}

export interface RetailSaleNativeSqlController3BillItemView {
  netRate: number;
}

export interface RetailSaleNativeSqlController3CalculateBillItemListnerRequest {
  intQty: number | null;
  stockDto: StockDTO | null;
}

export interface RetailSaleNativeSqlController3ItemDataForSubstitutionView {
  itemName: string | null;
}

export interface RetailSaleNativeSqlControllerBillItemDataListView {
  doe: string | null;
  itemName: string | null;
  netValue: number;
  qty: number;
  rate: number;
}

export interface RetailSaleNativeSqlControllerBillItemView {
  netRate: number;
}

export interface RetailSaleNativeSqlControllerCalculateBillItemListnerRequest {
  intQty: number | null;
  stockDto: StockDTO | null;
}

export interface RetailSaleNativeSqlControllerItemDataForSubstitutionView {
  itemName: string | null;
}

export interface SaleReturnControllerReturnBillView {
  discount: number;
  netTotal: number;
  total: number;
}

export interface StockControllerSelectedItemExpiaringStocksDepartmentView {
  name: string | null;
}

export interface StockControllerSelectedItemExpiaringStocksItemBatchView {
  dateOfExpire: string | null;
}

export interface StockControllerSelectedItemExpiaringStocksView {
  department: StockControllerSelectedItemExpiaringStocksDepartmentView | null;
  itemBatch: StockControllerSelectedItemExpiaringStocksItemBatchView | null;
  stock: number | null;
}

export interface StockControllerSelectedItemStocksDepartmentView {
  name: string | null;
}

export interface StockControllerSelectedItemStocksItemBatchView {
  dateOfExpire: string | null;
}

export interface StockControllerSelectedItemStocksView {
  department: StockControllerSelectedItemStocksDepartmentView | null;
  itemBatch: StockControllerSelectedItemStocksItemBatchView | null;
  stock: number | null;
}

export interface StockControllerSelectedItemView {
  name: string | null;
}

export interface StockHistoryArchivalControllerLastResultView {
  archivedCount: number;
  batchesRun: number;
  candidateCount: number;
  durationMillis: number;
  endedAt: string | null;
  message: string | null;
  startedAt: string | null;
}

export interface StockHistoryArchivalControllerTrackerView {
  progressPercent: number;
}

export interface StockHistoryControllerPharmacyStockHistoriesArchiveDepartmentView {
  name: string | null;
}

export interface StockHistoryControllerPharmacyStockHistoriesArchiveItemView {
  name: string | null;
}

export interface StockHistoryControllerPharmacyStockHistoriesArchiveView {
  archivedAt: string | null;
  department?: StockHistoryControllerPharmacyStockHistoriesArchiveDepartmentView | null;
  id: number | null;
  item: StockHistoryControllerPharmacyStockHistoriesArchiveItemView | null;
  stockPurchaseValue?: number;
  stockQty: number;
  stockSaleValue?: number;
}

export interface SupplierPaymentControllerApprovePaymentRequest {
  billPaymentApprovalComments: string | null;
}

export interface SupplierPaymentControllerCompleteApprovedAndSettledSupplierPaymentRequest {
  currentPaymentCompletionComments: string | null;
  currentPaymentMethod: PaymentMethod | null;
}

export interface SupplierPaymentControllerCompletePaymentRequest {
  billPaymentCompletionComments: string | null;
}

export interface SupplierPaymentControllerCurrentSummeryBillItemsItemView {
  code: string | null;
  name: string | null;
}

export interface SupplierPaymentControllerCurrentSummeryBillItemsPharmaceuticalBillItemView {
  doe: string | null;
  freeQty: number;
  freeQtyInUnit: number;
  purchaseRate: number;
  qty: number;
  qtyInUnit: number;
  retailRate: number;
  stringValue: string | null;
}

export interface SupplierPaymentControllerCurrentSummeryBillItemsView {
  item: SupplierPaymentControllerCurrentSummeryBillItemsItemView | null;
  pharmaceuticalBillItem: SupplierPaymentControllerCurrentSummeryBillItemsPharmaceuticalBillItemView | null;
}

export interface SupplierPaymentControllerDealorCreditAgeView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
}

export interface SupplierPaymentControllerFillAllCreditBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillApprovedSupplierPaymentsToCompleteRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillPharmacyDueRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillSettledCreditBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillSettledCreditPharmacyBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillSettledCreditStoreBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillSupplierPaymentsDoneRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillSupplierPaymentsToApproveRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillSupplierPaymentsToSettleRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillUnsettledCreditBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillUnsettledCreditPharmacyReturnBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerNavigateToPrepareSupplierPaymentForAllSelectedBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerNavigateToStartSupplierPaymentOfSelectedBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface SupplierPaymentControllerSettleApproveSupplierPaymentRequest {
  currentPaymentApprovalComments: string | null;
}

export interface TransferIssueDirectControllerRecentToDepartmentsView {
  name: string | null;
}

export interface TransferIssueForRequestsControllerRequestedBillView {
  departmentType: DepartmentType | null;
}

export interface TransferReceiveNativeSqlControllerSelectedItemRowView {
  batchNo?: string | null;
  costRate?: number;
  dateOfExpire?: string | null;
  itemName?: string | null;
  purchaseRate?: number;
  retailRate?: number;
}

export interface VmpControllerPharmacyVmpListDtosView {
  code: string | null;
  descreption: string | null;
  dosageFormName: string | null;
  inactive: boolean | null;
  name: string | null;
  vtmName: string | null;
}

export interface VmpControllerVmpAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface VmppControllerPharmacyVmppListDtosView {
  code: string | null;
  dblValue: number | null;
  inactive: boolean | null;
  name: string | null;
  packUnitName: string | null;
  vmpName: string | null;
}

export interface VmppControllerVmppAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface VtmControllerItemsView {
  code: string | null;
  name: string | null;
}

export interface VtmControllerPharmacyVtmListDtosView {
  code: string | null;
  descreption: string | null;
  inactive: boolean | null;
  instructions: string | null;
  name: string | null;
}

export interface VtmControllerVtmAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface WardPharmacyBhtIssueReceiveControllerNavigateToPendingListRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface WardPharmacyBhtIssueReceiveControllerNavigateToReceiveRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView {
  deptId: string | null;
}

export interface WholesaleSaleNativeSqlControllerBillItemDataListView {
  doe: string | null;
  itemName: string | null;
  netValue: number;
  qty: number;
  rate: number;
}

export interface WholesaleSaleNativeSqlControllerBillItemView {
  netRate: number;
}

export interface WholesaleSaleNativeSqlControllerCalculateBillItemListnerRequest {
  intQty: number | null;
  stockDto: StockDTO | null;
}

export interface WholesaleSaleNativeSqlControllerItemDataForSubstitutionView {
  itemName: string | null;
}

export interface DesignComponentAssignmentControllerItemsDesignComponentView {
  name: string | null;
}

export interface DesignComponentAssignmentControllerItemsProcessDefinitionView {
  name: string | null;
}

export interface DesignComponentAssignmentControllerItemsProcessStepActionDefinitionView {
  name: string | null;
}

export interface DesignComponentAssignmentControllerItemsProcessStepDefinitionView {
  name: string | null;
}

export interface DesignComponentAssignmentControllerItemsView {
  assignedEntityType: string | null;
  designComponent: DesignComponentAssignmentControllerItemsDesignComponentView | null;
  id: number | null;
  processDefinition: DesignComponentAssignmentControllerItemsProcessDefinitionView | null;
  processStepActionDefinition: DesignComponentAssignmentControllerItemsProcessStepActionDefinitionView | null;
  processStepDefinition: DesignComponentAssignmentControllerItemsProcessStepDefinitionView | null;
}

export interface ProcessControllerProcessStepDefinitionView {
  name: string | null;
}

export interface ProcessDefinitionControllerAddNewProcessRequest {
  currentActive: boolean;
  currentDescription: string | null;
  currentName: string | null;
  currentVersion: string | null;
}

export interface ProcessDefinitionControllerResetRequest {
  currentActive: boolean;
  currentDescription: string | null;
  currentName: string | null;
  currentVersion: string | null;
}

export interface ProcessDefinitionControllerSaveOrUpdateProcessRequest {
  currentActive: boolean;
  currentDescription: string | null;
  currentName: string | null;
  currentVersion: string | null;
}

export interface AnalyzerInvestigationCountControllerItemsView {
  analyzerName: string | null;
  code: string | null;
  count: number | null;
  departmentName: string | null;
  investigationId: number | null;
  testName: string | null;
}

export interface BookKeepingSummeryBksrView {
  hosFee: number;
  proFee: number;
  reagentFee: number;
}

export interface BookKeepingSummeryBookKeepingSummeryRowsCreditView {
  catCount?: number;
  catRow?: boolean;
  categoryName?: string | null;
  hosFee?: number;
  itemName?: string | null;
  proFee?: number;
  totalRow?: boolean;
}

export interface BookKeepingSummeryBookKeepingSummeryRowsInwardView {
  catCount: number;
  catRow?: boolean;
  itemName: string | null;
  reagentFee?: number;
  total: number;
  totalRow?: boolean;
}

export interface BookKeepingSummeryBookKeepingSummeryRowsView {
  catCount: number;
  catRow?: boolean;
  categoryName?: string | null;
  hosFee?: number;
  itemName: string | null;
  proFee?: number;
  reagentFee?: number;
  totalRow?: boolean;
}

export interface BookKeepingSummeryChannelBillsDtoListView {
  billCount: number;
  categoryName: string | null;
  totalValue: number;
}

export interface BookKeepingSummeryCollections2HosView {
  string: string | null;
  value1: number;
}

export interface BookKeepingSummeryFinalValuesView {
  string: string | null;
  value1: number;
}

export interface BookKeepingSummeryInwardCollectionsDtoListView {
  billCount: number;
  categoryName: string | null;
  totalValue: number;
}

export interface BookKeepingSummeryOpdCashDtoListView {
  billCount: number;
  categoryName: string | null;
  totalValue: number;
}

export interface BookKeepingSummeryOpdCreditDtoListView {
  billCount: number;
  categoryName: string | null;
  totalValue: number;
}

export interface BookKeepingSummeryPharmacySalesDtoListView {
  billCount: number;
  categoryName: string | null;
  totalValue: number;
}

export interface BookKeepingSummeryPharmacyWholeSalesDtoListView {
  billCount: number;
  categoryName: string | null;
  totalValue: number;
}

export interface BookKeepingSummeryVatTableOpdCashView {
  string: string | null;
  value1: number;
}

export interface BookKeepingSummeryVatTableOpdCreditView {
  string: string | null;
  value1: number;
}

export interface CardPaymentReportControllerRowsView {
  bankName: string | null;
  billId?: number | null;
  billNo: string | null;
  billTypeLabel: string | null;
  cashierName: string | null;
  comments: string | null;
  departmentName: string | null;
  paidValue: number;
  patientName: string | null;
  paymentDate: string | null;
  paymentMethodLabel: string | null;
  reference: string | null;
}

export interface CashSummeryControllerBankingDataView {
  string: string | null;
}

export interface CashSummeryControllerCollections2HosView {
  string: string | null;
  value: number;
}

export interface CashSummeryControllerCollections2View {
  string: string | null;
  value: number;
}

export interface CashSummeryControllerCollectionsView {
  string: string | null;
  value: number;
}

export interface CashSummeryControllerExcel1BankingDataView {
  string: string | null;
}

export interface CashSummeryControllerExcel1Collections2HosView {
  string: string | null;
  value: number;
}

export interface CashSummeryControllerExcel1FinalSumeryView {
  string: string | null;
  value?: number;
}

export interface CashSummeryControllerFinalSummeryView {
  string: string | null;
  value?: number;
}

export interface CashSummeryControllerMakeNullRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashSummeryControllerSummerizeTableAfterView {
  string: string | null;
  value: number;
}

export interface CashSummeryControllerSummerizeTableView {
  string: string | null;
  value: number;
}

export interface CashierReportControllerCalCashierDataCashierRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashierReportControllerCalCashierDataChannelRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashierReportControllerCalCashierDataRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashierReportControllerCalCashierDataTotalOnlyCashierRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashierReportControllerCalCashierDataTotalOnlyChannelRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashierReportControllerCalCashierDataTotalOnlyRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashierReportControllerCalCashierDataTotalOnlyWithoutProRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashierReportControllerCurrentCashierView {
  name: string | null;
}

export interface CashierReportControllerDownloadAsCashierSummeryExcelRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CashierReportControllerExcelLisnerRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReport1CreateGRNBillItemForAssetRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReport1CreateOpdBillListRequest {
  fromDate: string | null;
  paymentScheme: string | null;
  toDate: string | null;
}

export interface CommonReportBlankBillsView {
}

export interface CommonReportCashChequeCreditSummeryView {
  string: string | null;
  value: number;
}

export interface CommonReportCashChequeSumAfterView {
  string: string | null;
  value: number;
}

export interface CommonReportCashChequeSumView {
  string: string | null;
  value: number;
}

export interface CommonReportCreateCollectingCenterSummeryTableRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReportCreateGRNBillItemForStoreRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReportCreateTableByBillTypeRequest {
  billType: BillType | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReportCreditSlipSumAfterView {
  string: string | null;
  value: number;
}

export interface CommonReportCreditSlipSumView {
  string: string | null;
  value: number;
}

export interface CommonReportDataTableDataByType2View {
  string: string | null;
  value: number;
}

export interface CommonReportDataTableDataView {
  string: string | null;
  value: number;
}

export interface CommonReportFillBillTypeBillsRequest {
  billType: BillType | null;
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface CommonReportFillChannellingReferralBillSummaryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReportFillDoctorReferralBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReportFillInpatientReferralBillSummaryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReportFillInstitutionReferralBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReportFillOpdReferralBillSummaryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface CommonReportGRNPaymentTotalView {
  string: string | null;
  value: number;
}

export interface CommonReportGrnTotalExpensesView {
  string: string | null;
  value: number;
}

export interface CommonReportGrnTotalView {
  string: string | null;
  value?: number;
  value2?: number;
}

export interface CommonReportPharmacyCashBilledBillsView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface CommonReportPharmacyCashCancelBillsView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface CommonReportPharmacyCashReturnbillView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface CommonReportPharmacyCreditBilledBillsView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface CommonReportPharmacyCreditCancelBillsView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface CommonReportPharmacyCreditReturnbillView {
  createdAt: string | null;
  deptId: string | null;
  netTotal: number;
}

export interface CommonReportPurchaseTotalView {
  string: string | null;
  value: number;
  value2: number;
}

export interface ConsolidatedIncomeReportControllerCollectingCentreRowsView {
  name: string | null;
  netTotal: number;
}

export interface ConsolidatedIncomeReportControllerProcessReportRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface ConsolidatedIncomeReportControllerServiceRowsView {
  name: string | null;
  netTotal: number;
}

export interface ConsolidatedIncomeReportControllerWardRowsView {
  count: number;
  discount: number;
  medicine: number;
  name: string | null;
  netTotal: number;
  other: number;
  professionalFee: number;
}

export interface CreditSummeryControllerVatTableOpdCreditView {
  string: string | null;
  value1: number;
}

export interface InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest {
  fromDate: string | null;
  toDate: string | null;
  txtSearch: string | null;
}

export interface InstitutionLabSumeryControllerListAllPatientInvestigationsRequest {
  fromDate: string | null;
  toDate: string | null;
  txtSearch: string | null;
}

export interface InstitutionLabSumeryControllerString1Value1sView {
  string: string | null;
  value: number;
}

export interface InvestigationMonthSummeryOwnControllerExportInvestigationReportToExcelRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface InvestigationMonthSummeryOwnControllerProcessInvestigationMonthEndDetailRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface InvestigationMonthSummeryOwnControllerSessionBilllistTotalView {
  netTotal: number;
}

export interface InvestigationMonthSummeryOwnControllerSessionCreateItemNewChangesSummeryRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface InwardReportDashboardControllerBedOccupancySummaryView {
  count: number | null;
  status: string | null;
}

export interface InwardReportDashboardControllerOpdRevenueDashboardDtosView {
  serviceCategoryName: string | null;
  total: number | null;
}

export interface MdInwardReportControllerListBhtFinalBillsRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface MdInwardReportControllerListInwardPaymentBillRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PatientDepositBalanceReportControllerPatientDepositBalanceDtosView {
  balance: number | null;
  departmentName: string | null;
  institutionName: string | null;
  patientName: string | null;
  patientPhn: string | null;
  siteName: string | null;
}

export interface PatientDepositHistoryControllerPatientDepositHistoryDtosView {
  balanceAfterTransaction: number | null;
  balanceBeforeTransaction: number | null;
  billNumber: string | null;
  billTypeAtomic: BillTypeAtomic | null;
  cancelled?: boolean;
  createdAt: string | null;
  departmentName: string | null;
  institutionName: string | null;
  patientPhn: string | null;
  refunded?: boolean;
  siteName: string | null;
  transactionValue?: number | null;
}

export interface PatientDepositHistoryControllerPatientPersonView {
  nameWithTitle: string | null;
}

export interface PatientDepositHistoryControllerPatientView {
  person: PatientDepositHistoryControllerPatientPersonView | null;
}

export interface PatientDepositSearchControllerPatientDepositBillDtosView {
  cancelled?: boolean;
  cancelledBillComments?: string | null;
  cancelledBillCreatedAt?: string | null;
  cancelledBillCreaterName?: string | null;
  cancelledBillDeptId?: string | null;
  cancelledBillId?: number | null;
  comments: string | null;
  createdAt: string | null;
  createrName: string | null;
  departmentName: string | null;
  deptId: string | null;
  id: number | null;
  netTotal: number | null;
  patientName: string | null;
  patientPhn: string | null;
  refunded?: boolean;
  refundedBillComments?: string | null;
}

export interface PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView {
  balance: number | null;
  departmentName: string | null;
  institutionName: string | null;
  siteName: string | null;
}

export interface PharmacyReportControllerBillItemsDtosView {
  batchNo: string | null;
  billCreatedAt: string | null;
  billDeptId: string | null;
  costRate: number | null;
  itemCode: string | null;
  itemName: string | null;
  qty: number | null;
  retailRate: number | null;
}

export interface PharmacyReportControllerDtoListView {
  billDate: string | null;
  billId: number | null;
  billNo: string | null;
  freeQuantity: number;
  itemName: string | null;
  purchaseRate: number;
  purchaseValue: number;
  quantity: number;
  saleRate: number;
  saleValue: number;
}

export interface PharmacyReportControllerOpDrugReturnRowDtosView {
  billId: number | null;
  billItemId: number | null;
  billTypeAtomic: BillTypeAtomic | null;
  costRate: number | null;
  costValue: number | null;
  createdAt: string | null;
  deptId: string | null;
  discount: number | null;
  itemCode: string | null;
  itemName: string | null;
  mrpRate: number | null;
  mrpValue: number | null;
  paymentMethod: PaymentMethod | null;
  purchaseRate: number | null;
  purchaseValue: number | null;
  qty: number | null;
  referenceBillDeptId: string | null;
  referenceBillId?: number | null;
  total: number | null;
}

export interface PharmacyReportControllerStockConsumptionItemDtosView {
  batchNo: string | null;
  billId: number | null;
  billItemId: number | null;
  comments: string | null;
  costRate: number;
  costValue: number;
  createdAt: string | null;
  deptId: string | null;
  itemCode: string | null;
  itemName: string | null;
  measurementUnitName: string | null;
  netTotal: number;
  purchaseRate: number;
  purchaseValue: number;
  qty: number;
  referenceBillDeptId: string | null;
  referenceBillId?: number | null;
  retailRate: number;
  retailValue: number;
  toDepartmentName: string | null;
}

export interface PharmacyReportControllerStockCorrectionRowsView {
  afterAdjustment: number;
  beforeAdjustment: number;
  costRate: number;
  itemName: string | null;
  preciseOldValue: number | null;
  quantity: number | null;
}

export interface PharmacyReportControllerStockLedgerDtosView {
  batchCostRate?: number | null;
  batchNo?: string | null;
  billDeptId?: string | null;
  categoryName?: string | null;
  createdAt?: string | null;
  dateOfExpire?: string | null;
  departmentName?: string | null;
  documentTypeLabel?: string | null;
  dosageFormName?: string | null;
  fromDepartmentName?: string | null;
  instituionBatchQty?: number | null;
  institutionBatchStockValueAtCostRate?: number | null;
  institutionBatchStockValueAtPurchaseRate?: number | null;
  institutionBatchStockValueAtSaleRate?: number | null;
  institutionItemStock?: number | null;
  institutionItemStockValueAtCostRate?: number | null;
  institutionItemStockValueAtPurchaseRate?: number | null;
  institutionItemStockValueAtSaleRate?: number | null;
  itemCode?: string | null;
  itemName?: string | null;
  itemStock?: number | null;
  itemStockValueAtCostRate?: number | null;
  itemStockValueAtPurchaseRate?: number | null;
  itemStockValueAtSaleRate?: number | null;
  measurementUnitName?: string | null;
  purchaseRate?: number | null;
  retailRate?: number | null;
  stockCostValue?: number | null;
  stockInQty?: number | null;
  stockOutQty?: number | null;
  stockPurchaseValue?: number | null;
  stockQty?: number | null;
  stockSaleValue?: number | null;
  toStoreOrBillDepartment?: string | null;
  totalBatchQty?: number | null;
  totalBatchStockValueAtCostRate?: number | null;
  totalBatchStockValueAtPurchaseRate?: number | null;
  totalBatchStockValueAtSaleRate?: number | null;
  totalItemStock?: number | null;
  totalItemStockValueAtCostRate?: number | null;
  totalItemStockValueAtPurchaseRate?: number | null;
  totalItemStockValueAtSaleRate?: number | null;
  transThisIsStockIn?: boolean | null;
}

export interface PharmacySaleReportControllerBhtIssuesView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
}

export interface PharmacySaleReportControllerBilledPaymentSummeryBillsView {
  date: string | null;
  value1: number;
  value2: number;
  value3: number;
}

export interface PharmacySaleReportControllerBilledPaymentSummeryView {
  bills: PharmacySaleReportControllerBilledPaymentSummeryBillsView[] | null;
  cardTotal: number;
  cashTotal: number;
  creditTotal: number;
}

export interface PharmacySaleReportControllerBilledSummeryBillsView {
  date: string | null;
  longValue1: number | null;
  string: string | null;
  value1: number | null;
  value2: number | null;
  value3: number | null;
}

export interface PharmacySaleReportControllerBilledSummeryView {
  billedTotal: number | null;
  bills: PharmacySaleReportControllerBilledSummeryBillsView[] | null;
  cancelledTotal: number | null;
  count: number | null;
  refundedTotal: number | null;
}

export interface PharmacySaleReportControllerCategoryMovementReportDtosView {
  departmentIssue: number | null;
  disposal: number | null;
  disposalQty: number | null;
  inwardIssue: number | null;
  itemCode: string | null;
  itemId: number | null;
  itemName: string | null;
  marginValue: number | null;
  opdSale: number | null;
  purchaseValue: number | null;
  rowType: string | null;
  total: number | null;
  totalQty: number | null;
  transferReceive: number | null;
  wholesale: number | null;
}

export interface PharmacySaleReportControllerCreatePharmacyIssueBHTRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PharmacySaleReportControllerCreatePharmacyReportRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface PharmacySaleReportControllerFillNonMovingRequest {
  department: string | null;
}

export interface PharmacySaleReportControllerItemsCategoryView {
  name: string | null;
}

export interface PharmacySaleReportControllerItemsView {
  category: PharmacySaleReportControllerItemsCategoryView | null;
  code: string | null;
  id: number | null;
  name: string | null;
  vmp: PharmacySaleReportControllerItemsVmpView | null;
}

export interface PharmacySaleReportControllerItemsVmpView {
  name: string | null;
}

export interface PharmacySaleReportControllerPaymentSchemeSummeryWholeSaleView {
  billTotal: number;
  cancelBillTotal: number;
  discountTotal: number;
  paymentScheme: string | null;
  refundBillTotal: number;
}

export interface PharmacySaleReportControllerPaymentSchemeSummerysView {
  billTotal: number;
  cancelBillTotal: number;
  discountTotal: number;
  paymentScheme: string | null;
  refundBillTotal: number;
}

export interface PharmacySaleReportControllerPharmacyGrnBillItemDTOSView {
  departmentName?: string | null;
  freeQuantity: number | null;
  grnBillId?: number | null;
  grnNo: string | null;
  itemName: string | null;
  netTotal?: number | null;
  poBillId?: number | null;
  poNo: string | null;
  purchaseRate: number | null;
  quantity: number | null;
  saleValue?: number | null;
  supplierName: string | null;
}

export interface PharmacySaleReportControllerSaleValuesCardView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerSaleValuesCashView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerSaleValuesChequeView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerSaleValuesCreditView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerSaleValuesSlipView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerUnitIssuesView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
}

export interface PharmacySaleReportControllerWholeSaleValuesCardView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerWholeSaleValuesCashView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerWholeSaleValuesChequeView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerWholeSaleValuesCreditView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface PharmacySaleReportControllerWholeSaleValuesSlipView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
  value5: number;
  value6: number;
  value7: number;
}

export interface ReportControllerDurationServiceReportRowsView {
  adjustedAmount: number | null;
  basePrice: number | null;
  bhtNo: string | null;
  checkedAt?: string | null;
  checkedByName: string | null;
  consultantName: string | null;
  creatingLocation: string | null;
  creatorName: string | null;
  discountAmount: number | null;
  duration: string | null;
  endTime: string | null;
  mrnNo: string | null;
  patientAmount: number | null;
  serviceDepartmentName: string | null;
  serviceGroupName: string | null;
  serviceName: string | null;
  sponsorDiscount: number | null;
  sponsorNet: number | null;
  startTime: string | null;
  surgeryName: string | null;
  title: Title | null;
}

export interface ReportControllerPatientJourneyRowsView {
  description: string | null;
  transactionDate: string | null;
  transactionName: string | null;
  transactionNumber: string | null;
  userName: string | null;
  visitNo: string | null;
}

export interface ReportControllerPrescriptionSummaryReportRowsView {
  doctorId: number | null;
  doctorName: string | null;
  prescriptionCount: number | null;
  prescriptionValue: number | null;
}

export interface ReportControllerReportListItemsView {
  testCount: number | null;
  testName: string | null;
}

export interface ReportControllerReportListView {
  category: string | null;
  items: ReportControllerReportListItemsView[] | null;
  total: number | null;
}

export interface ReportControllerReportOpdServiceCountView {
  doctor: string | null;
  doctorId: number | null;
  service: string | null;
  serviceCount: number | null;
  serviceId: number | null;
}

export interface ServiceSummeryBillItemsItemView {
  name: string | null;
}

export interface ServiceSummeryBillItemsView {
  createdAt: string | null;
  deptId: string | null;
  item: ServiceSummeryBillItemsItemView | null;
  netValue: number;
}

export interface ServiceSummeryCreateServiceSummeryLabNewRequest {
  department: string | null;
  fromDate: string | null;
  paymentMethod: PaymentMethod | null;
  service: string | null;
  toDate: string | null;
}

export interface ServiceSummeryStaffWelfarePaymentBreakdownSummaryView {
  staffEpfNo: string | null;
  staffNameWithTitle: string | null;
  totalPaidValue: number | null;
}

export interface ServiceSummeryStaffWelfarePaymentBreakdownView {
  billDeptId: string | null;
  paidValue: number | null;
  paymentMethodLabel: string | null;
  staffEpfNo: string | null;
  staffNameWithTitle: string | null;
}

export interface ServiceSummeryStaffWelfarePaymentsView {
  billDeptId: string | null;
  createdAt: string | null;
  discountValue: number;
  grossAmount: number;
  paidValue: number | null;
  pharmacyBill?: boolean;
  staffEpfNo: string | null;
  staffNameWithTitle: string | null;
}

export interface ServiceSummeryStaffWelfareSummaryView {
  staffEpfNo: string | null;
  staffNameWithTitle: string | null;
  totalDiscount: number | null;
  totalGrossAmount: number | null;
  totalPaidValue: number | null;
}

export interface ServiceSummeryStaffsPersonView {
  nameWithTitle: string | null;
}

export interface ServiceSummeryStaffsView {
  annualWelfareQualified: number;
  annualWelfareUtilized: number;
  epfNo: string | null;
  person: ServiceSummeryStaffsPersonView | null;
}

export interface ServiceSummeryString1Value5View {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
}

export interface StoreAdjustmentControllerSelectedItemStockItemBatchView {
  dateOfExpire: string | null;
  purcahseRate: number;
  retailsaleRate: number;
}

export interface StoreAdjustmentControllerSelectedItemStockView {
  id: number | null;
  itemBatch: StoreAdjustmentControllerSelectedItemStockItemBatchView | null;
  stock: number | null;
}

export interface StoreAmpControllerAmpAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface StoreAmpControllerStoreAmpListDtosView {
  allowFractions: boolean | null;
  barcode: string | null;
  categoryName: string | null;
  code: string | null;
  consumptionAllowed: boolean | null;
  discountAllowed: boolean | null;
  dosageFormName: string | null;
  inactive: boolean | null;
  name: string | null;
  numberOfDaysToMarkAsShortExpiary: number;
  refundsAllowed: boolean | null;
  vmpName: string | null;
}

export interface StoreAmppControllerAmppAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface StoreAmppControllerStoreAmppListDtosView {
  ampName: string | null;
  code: string | null;
  dblValue: number | null;
  inactive: boolean | null;
  name: string | null;
  packUnitName: string | null;
}

export interface StoreAtmControllerAtmAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface StoreAtmControllerStoreAtmListDtosView {
  code: string | null;
  descreption: string | null;
  inactive: boolean | null;
  name: string | null;
  vtmName: string | null;
}

export interface StoreBhtIssueReturnControllerReturnBillView {
  total: number;
}

export interface StoreBillSearchPharmacyGrnCancelRequest {
  billComments: string | null;
  billPaymentMethod: PaymentMethod | null;
}

export interface StoreBillSearchPharmacyGrnReturnCancelRequest {
  billComments: string | null;
  billPaymentMethod: PaymentMethod | null;
}

export interface StoreBillSearchPharmacyPoCancelRequest {
  billComments: string | null;
  billPaymentMethod: PaymentMethod | null;
}

export interface StoreBillSearchPharmacyPurchaseCancelRequest {
  billComments: string | null;
  billPaymentMethod: PaymentMethod | null;
}

export interface StoreBillSearchPharmacyReturnBhtCancelRequest {
  billComments: string | null;
}

export interface StoreBillSearchPharmacyTransferIssueCancelRequest {
  billComments: string | null;
  billPaymentMethod: PaymentMethod | null;
}

export interface StoreBillSearchPharmacyTransferReceiveCancelRequest {
  billComments: string | null;
  billPaymentMethod: PaymentMethod | null;
}

export interface StoreBillSearchStoreRetailCancelBillWithStockBhtIssueRequest {
  billComments: string | null;
}

export interface StoreBillSearchUnitCancellRequest {
  billComments: string | null;
}

export interface StoreController1AverageByDateRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreController1AverageByMonthRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreController1CreateTableRequest {
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreController1PharmacyItemView {
  name?: string | null;
}

export interface StoreDealorControllerDeleteRequest {
  currentAddress: string | null;
  currentChequePrintingName: string | null;
  currentContactPersonEmail: string | null;
  currentContactPersonMobile: string | null;
  currentContactPersonName: string | null;
  currentEmail: string | null;
  currentFax: string | null;
  currentInstitutionCode: string | null;
  currentMobile: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface StoreDealorControllerPrepareAddRequest {
  currentAddress: string | null;
  currentChequePrintingName: string | null;
  currentContactPersonEmail: string | null;
  currentContactPersonMobile: string | null;
  currentContactPersonName: string | null;
  currentEmail: string | null;
  currentFax: string | null;
  currentInstitutionCode: string | null;
  currentMobile: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface StoreDealorControllerSaveSelectedRequest {
  currentAddress: string | null;
  currentChequePrintingName: string | null;
  currentContactPersonEmail: string | null;
  currentContactPersonMobile: string | null;
  currentContactPersonName: string | null;
  currentEmail: string | null;
  currentFax: string | null;
  currentInstitutionCode: string | null;
  currentMobile: string | null;
  currentName: string | null;
  currentPhone: string | null;
}

export interface StoreGrnControllerBillExpensesItemView {
  name: string | null;
}

export interface StoreGrnControllerBillExpensesView {
  descreption: string | null;
  item: StoreGrnControllerBillExpensesItemView | null;
  netValue: number;
}

export interface StoreIssueControllerBillItemView {
  netRate: number;
  netValue: number;
}

export interface StoreIssueReturnControllerReturnBillView {
  total: number;
}

export interface StoreItemsDistributorsControllerItemsItemView {
  barcode: string | null;
  code: string | null;
  name: string | null;
}

export interface StoreItemsDistributorsControllerItemsView {
  item: StoreItemsDistributorsControllerItemsItemView | null;
}

export interface StoreItemsDistributorsControllerSearchKeywordView {
  category: string | null;
  code: string | null;
  institution: string | null;
  itemName: string | null;
}

export interface StorePurchaseOrderControllerAprovedBillView {
  netTotal: number;
  paymentMethod: PaymentMethod | null;
}

export interface StoreReportsStockFillAllDistributorStocksRequest {
  department: string | null;
}

export interface StoreReportsStockFillDepartmentExpiaryStocksRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreReportsStockFillDepartmentInventryStocksRequest {
  department: string | null;
  fromDate: string | null;
  item: string | null;
  reportKeyWordAddress: string | null;
  reportKeyWordBool1: boolean;
  toDate: string | null;
}

export interface StoreReportsStockFillDepartmentNonEmptyItemStocksRequest {
  department: string | null;
}

export interface StoreReportsStockFillDepartmentNonmovingStocksRequest {
  department: string | null;
  fromDateE: string | null;
  toDateE: string | null;
}

export interface StoreReportsStockFillDepartmentStocksMinusRequest {
  department: string | null;
}

export interface StoreReportsStockFillDepartmentStocksRequest {
  department: string | null;
}

export interface StoreReportsStockFillInventoryAssetsRequest {
  department: string | null;
}

export interface StoreReportsStockFillOneYearExpiaryRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreReportsStockFillOneYearNonmovingRequest {
  department: string | null;
  fromDateE: string | null;
  toDateE: string | null;
}

export interface StoreReportsStockFillSixMonthsExpiaryRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreReportsStockFillSixMonthsNonmovingRequest {
  department: string | null;
  fromDateE: string | null;
  toDateE: string | null;
}

export interface StoreReportsStockFillThreeMonthsExpiaryRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreReportsStockFillThreeMonthsNonmovingRequest {
  department: string | null;
  fromDateE: string | null;
  toDateE: string | null;
}

export interface StoreReportsStockPrepareForPrintRequest {
  department: string | null;
}

export interface StoreReportsStockPrepareForViewRequest {
  department: string | null;
}

export interface StoreReportsStockReportKeyWordView {
  address: string | null;
  bool1: boolean;
}

export interface StoreReportsStockUpdateTagSerialNoRequest {
  selectedInventoryStockItemBatchBatchNo: string | null;
}

export interface StoreReportsTransferCreateDepartmentIssueStoreRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreReportsTransferCreateStoreIssueCategoryReportRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferCreateStoreIssueReportRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferFillAssetTransferlistRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferFillDepartmentIssueByBillItemRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferFillDepartmentTransfersIssueByBillItemRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferFillDepartmentTransfersReceiveRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferFillDepartmentTransfersRecieveByBillRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferFillDepartmentUnitIssueByBillItemStoreRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferFillDepartmentUnitIssueByBillStoreRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
  toDepartment: string | null;
}

export interface StoreReportsTransferFillFastMovingRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreReportsTransferFillFromDepartmentUnitIssueByBillStoreRequest {
  fromDate: string | null;
  fromDepartment: string | null;
  toDate: string | null;
}

export interface StoreReportsTransferFillSlowMovingRequest {
  department: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface StoreReportsTransferListzView {
  string: string | null;
  value1: number | null;
}

export interface StoreSaleReportBilledPaymentSummeryBillsView {
  string: string | null;
  value1: number;
  value2: number;
  value3: number;
  value4: number;
}

export interface StoreSaleReportBilledPaymentSummeryView {
  bills: StoreSaleReportBilledPaymentSummeryBillsView[] | null;
  cardTotal: number;
  cashTotal: number;
  creditTotal: number;
}

export interface StoreSaleReportBilledSummeryBillsView {
  string: string | null;
  value1: number | null;
  value2: number | null;
  value3: number | null;
}

export interface StoreSaleReportBilledSummeryView {
  billedTotal: number | null;
  bills: StoreSaleReportBilledSummeryBillsView[] | null;
  cancelledTotal: number | null;
  refundedTotal: number | null;
}

export interface StoreTransferReceiveControllerReceivedBillView {
  comments: string | null;
}

export interface StoreVmpControllerStoreVmpListDtosView {
  code: string | null;
  descreption: string | null;
  dosageFormName: string | null;
  inactive: boolean | null;
  name: string | null;
  vtmName: string | null;
}

export interface StoreVmpControllerVmpAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface StoreVmppControllerStoreVmppListDtosView {
  code: string | null;
  inactive: boolean | null;
  name: string | null;
  vmpName: string | null;
}

export interface StoreVmppControllerVmppAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface StoreVtmControllerStoreVtmListDtosView {
  code: string | null;
  descreption: string | null;
  inactive: boolean | null;
  instructions: string | null;
  name: string | null;
}

export interface StoreVtmControllerVtmAuditEventsView {
  difference: string | null;
  eventDataTime: string | null;
  eventStatus: string | null;
  eventTrigger: string | null;
  id: number | null;
  ipAddress: string | null;
  webUserId: number | null;
}

export interface CaptureComponentControllerItemsView {
  description: string | null;
  name: string | null;
}

export interface DesignComponentControllerCurrentChoiceView {
  label: string | null;
  value: string | null;
}

export interface DesignComponentControllerCurrentDataEntryFormView {
  description: string | null;
  formCssClass: string | null;
  name: string | null;
}

export interface DesignComponentControllerCurrentDataEntryItemView {
  code: string | null;
  componentDataType: ComponentDataType | null;
  componentPresentationType: ComponentPresentationType | null;
  description: string | null;
  editHtml: string | null;
  maxRating: number | null;
  maxValue: number | null;
  minValue: number | null;
  name: string | null;
  offLabel: string | null;
  onLabel: string | null;
  orderNo: number | null;
  placeholder: string | null;
  required: boolean;
  stepSize: number | null;
  viewHtml: string | null;
}

export interface DesignComponentControllerCurrentItemChoicesView {
  label: string | null;
  orderNo: number | null;
  value: string | null;
}

export interface DesignComponentControllerListOfDataEntryFormsView {
  description: string | null;
  name: string | null;
}

export interface DesignComponentControllerListView {
  description: string | null;
  name: string | null;
}

export interface DesignComponentControllerNavigateToAddComponentsToDataEntryFormRequest {
  currentDataEntryFormDescription: string | null;
  currentDataEntryFormFormCssClass: string | null;
  currentDataEntryFormName: string | null;
}

export interface DesignComponentControllerNavigateToEditDesignComponentRequest {
  currentDataEntryFormDescription: string | null;
  currentDataEntryFormFormCssClass: string | null;
  currentDataEntryFormName: string | null;
}

export interface DesignComponentControllerSaveCurrentDataEntryFormRequest {
  currentDataEntryFormDescription: string | null;
  currentDataEntryFormFormCssClass: string | null;
  currentDataEntryFormName: string | null;
}

export interface DesignComponentControllerSaveDataEntryComponentOfFormRequest {
  currentChoiceLabel: string | null;
  currentChoiceValue: string | null;
  currentDataEntryItemCode: string | null;
  currentDataEntryItemComponentDataType: ComponentDataType | null;
  currentDataEntryItemComponentPresentationType: ComponentPresentationType | null;
  currentDataEntryItemDescription: string | null;
  currentDataEntryItemEditHtml: string | null;
  currentDataEntryItemName: string | null;
  currentDataEntryItemOffLabel: string | null;
  currentDataEntryItemOnLabel: string | null;
  currentDataEntryItemPlaceholder: string | null;
  currentDataEntryItemRequired: boolean;
  currentDataEntryItemViewHtml: string | null;
}

export interface TemplateComponentControllerCurrentView {
  description: string | null;
  name: string | null;
}

export interface TemplateComponentControllerSaveCurrentRequest {
  currentDescription: string | null;
  currentName: string | null;
}

export interface WebTemplateControllerItemsView {
  description: string | null;
  name: string | null;
}

export type ApiKeyType = 'Finance' | 'Clinical' | 'Config' | 'General' | 'Admin' | 'Token' | 'FHIR';

export type ApplicationInstitution = 'Ruhuna' | 'Cooperative' | 'Arogya' | 'Reliable' | 'KML' | 'Roseth' | 'Suwani' | 'BMS' | 'Digasiri' | 'Probhodha' | 'Sethma' | 'Rmh';

export type AppointmentScheduleDateOverrideType = 'BLOCKED' | 'CUSTOM_LIMIT' | 'CUSTOM_TIME';

export type AppointmentStatus = 'PENDING' | 'COMPLETE' | 'CANCEL';

export type BillClassType = 'Bill' | 'BilledBill' | 'CancelledBill' | 'RefundBill' | 'PreBill' | 'OtherBill';

export type BillType = 'ChannelCashFlow' | 'ChannelCreditFlow' | 'OpdBathcBill' | 'OpdBathcBillPre' | 'OpdProfessionalFeePayment' | 'SurgeryBill' | 'LabBill' | 'CollectingCentreBill' | 'CollectingCentreAgentPayment' | 'CollectingCentreAgentPaymentCancel' | 'CollectingCentreBatchBill' | 'PaymentBill' | 'OpdBill' | 'OpdPreBill' | 'InwardPaymentBill' | 'PostFinalBillInwardPayment' | 'InwardFinalBill' | 'InwardOriginalFinalBill' | 'InwardProvisionalBill' | 'InwardFinalBillCCPayment' | 'InwardAppointmentBill' | 'InwardBill' | 'InwardProfessional' | 'InwardProfessionalEstimates' | 'InwardIntrimBill' | 'InwardAdditionalBill' | 'InwardOutSideBill' | 'AdmissionBill' | 'CashRecieveBill' | 'PettyCash' | 'PettyCashReturn' | 'PettyCashCancelApprove' | 'IouIssue' | 'IouSettle' | 'AgentPaymentReceiveBill' | 'AgentCreditNoteBill' | 'AgentDebitNoteBill' | 'PatientPaymentReceiveBill' | 'PatientPaymentRefundBill' | 'PatientPaymentCanceldBill' | 'CollectingCentrePaymentReceiveBill' | 'CollectingCentrePaymentMadeBill' | 'CollectingCentreCreditNoteBill' | 'CollectingCentreDebitNoteBill' | 'PharmacyBill' | 'PharmacySale' | 'PharmacySaleWithoutStock' | 'PharmacyWholeSale' | 'SandryGrn' | 'PharmacyIssue' | 'PharmacyDisposalIssue' | 'PharmacyBhtIssue' | 'PharmacyBhtPre' | 'InwardPharmacyRequest' | 'InwardServiceItemRequest' | 'StoreBhtIssue' | 'StoreBhtPre' | 'StoreIssue' | 'StoreTransferIssue' | 'StoreTransferReceive' | 'StoreTransferRequest' | 'PharmacyPre' | 'PharmacyWholesalePre' | 'PharmacyOrder' | 'PharmacyOrderApprove' | 'PharmacyGrnBill' | 'PharmacyGrnBillImport' | 'PharmacyGrnReturn' | 'PharmacyReturnWithoutTraising' | 'GrnPayment' | 'GrnPaymentPreparation' | 'GrnPaymentPre' | 'PharmacyPurchaseBill' | 'PurchaseReturn' | 'PharmacyDonationBill' | 'PharmacyTransferRequest' | 'PharmacyTransferIssue' | 'PharmacyDirectIssue' | 'PharmacyTransferReceive' | 'PharmacyDirectReceive' | 'PharmacyAdjustment' | 'PharmacyAdjustmentDepartmentStock' | 'PharmacyAdjustmentDepartmentSingleStock' | 'PharmacyAdjustmentStaffStock' | 'PharmacyAdjustmentSaleRate' | 'PharmacyAdjustmentWholeSaleRate' | 'PharmacyAdjustmentPurchaseRate' | 'PharmacyAdjustmentCostRate' | 'PharmacyAdjustmentExpiryDate' | 'PharmacyAddtoStock' | 'DrawerAdjustment' | 'PharmacyMajorAdjustment' | 'PharmacySnapshotBill' | 'PharmacyPhysicalCountBill' | 'PharmacyStockAdjustmentBill' | 'PharmacyAdjustmentApprovalRequest' | 'ChannelCash' | 'ChannelPaid' | 'ChannelAgent' | 'ChannelOnCall' | 'ChannelStaff' | 'ChannelResheduleWithOutPayment' | 'ChannelResheduleWithPayment' | 'ChannelProPayment' | 'ChannelAgencyPayment' | 'ChannelAgencyCommission' | 'ChannelOnlineBookingAgentPaidToHospital' | 'ChannelOnlineBookingAgentPaidToHospitalBillCancellation' | 'gpBooking' | 'gpSettling' | 'Appointment' | 'GrnPaymentBill' | 'GrnPaymentReturn' | 'GrnPaymentCancell' | 'GrnPaymentCancellReturn' | 'CashIn' | 'CashOut' | 'ChannelCredit' | 'ClinicalOpdBooking' | 'StorePurchase' | 'StoreGrnBill' | 'StoreAdjustment' | 'StoreSale' | 'StoreOrderApprove' | 'StoreGrnReturn' | 'StorePre' | 'StoreOrder' | 'StorePurchaseReturn' | 'ChannelCashOld' | 'ChannelPaidOld' | 'ChannelAgentOld' | 'ChannelOnCallOld' | 'ChannelStaffOld' | 'ChannelIncomeBill' | 'ChannelExpenesBill' | 'Channel' | 'XrayScan' | 'ShiftStartFundBill' | 'ShiftEndFundBill' | 'CashHandoverCreateBill' | 'CashHandoverAcceptBill' | 'RecordShiftEndCash' | 'FundTransferBill' | 'FundTransferReceivedBill' | 'FundTransferRequestBill' | 'DepositFundBill' | 'WithdrawalFundBill' | 'ShiftShortage' | 'ShiftShortageSettlement' | 'ShiftExcess' | 'HandoverProofMissing' | 'HandoverProofMissingSettlement' | 'PaymentSettlementBill' | 'PaymentTransfer' | 'TransactionHandoverBill' | 'TransactionVerificationBill' | 'FinancialReconciliationBill' | 'FinancialAuditingBill' | 'StaffCreditSettle' | 'FUND_SHIFT_COMPONANT_HANDOVER_CREATE' | 'FUND_SHIFT_COMPONANT_HANDOVER_ACCEPT' | 'SUPPLEMENTARY_INCOME' | 'SUPPLEMENTARY_INCOME_CANCELLED' | 'OPERATIONAL_EXPENSES' | 'OPERATIONAL_EXPENSES_CANCELLED' | 'CHEQUE_PAID' | 'CHEQUE_REALIZED' | 'PharmacyAdjustmentBatchChange' | 'InwardDirectIssueReturnRequest';

export type BillTypeAtomic = 'INWARD_PHARMACY_REQUEST' | 'INWARD_SERVICE_BATCH_BILL' | 'INWARD_SERVICE_BATCH_BILL_CANCELLATION' | 'INWARD_SERVICE_BILL' | 'INWARD_SERVICE_BILL_CANCELLATION' | 'INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION' | 'INWARD_OUTSIDE_CHARGES_BILL' | 'INWARD_OUTSIDE_CHARGES_BILL_CANCELLATION' | 'INWARD_PROFESSIONAL_FEE_BILL' | 'INWARD_PROFESSIONAL_FEE_BILL_CANCELLATION' | 'INWARD_ESTIMATED_PROFESSIONAL_FEE_BILL' | 'INWARD_THEATRE_PROFESSIONAL_FEE_BILL' | 'INWARD_THEATRE_PROFESSIONAL_FEE_BILL_CANCELLATION' | 'INWARD_APPOINTMENT_BILL' | 'INWARD_APPOINTMENT_CANCEL_BILL' | 'INWARD_APPOINTMENT_BILL_REFUND' | 'INWARD_SERVICE_BATCH_BILL_REFUND' | 'INWARD_SERVICE_BILL_REFUND' | 'INWARD_SERVICE_PROFESSIONAL_PAYMENT_BILL' | 'INWARD_DEPOSIT' | 'INWARD_DEPOSIT_CANCELLATION' | 'INWARD_DEPOSIT_REFUND' | 'INWARD_DEPOSIT_REFUND_CANCELLATION' | 'INWARD_PAYMENT' | 'INWARD_PAYMENT_CANCELLATION' | 'INWARD_PAYMENT_REFUND' | 'INWARD_PAYMENT_REFUND_CANCELLATION' | 'POST_FINAL_BILL_INWARD_PAYMENT' | 'POST_FINAL_BILL_INWARD_PAYMENT_CANCELLATION' | 'POST_FINAL_BILL_INWARD_PAYMENT_REFUND' | 'INWARD_FINAL_BILL' | 'INWARD_PROVISIONAL_BILL' | 'INWARD_PROVISIONAL_BILL_CANCELLATION' | 'INWARD_ORIGINAL_FINAL_BILL' | 'INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY' | 'INWARD_INTERIM_BILL' | 'INWARD_ESTIMATE_BILL' | 'CANCELLED_INWARD_FINAL_BILL' | 'CANCELLED_INWARD_INTERIM_BILL' | 'CANCELLED_INWARD_ESTIMATE_BILL' | 'DIRECT_ISSUE_INWARD_MEDICINE' | 'DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION' | 'DIRECT_ISSUE_INWARD_MEDICINE_RETURN' | 'DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE' | 'DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION' | 'DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN' | 'DIRECT_ISSUE_THEATRE_MEDICINE' | 'DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION' | 'DIRECT_ISSUE_THEATRE_MEDICINE_RETURN' | 'REQUEST_MEDICINE_INWARD' | 'REQUEST_MEDICINE_INWARD_PRE' | 'REQUEST_MEDICINE_INWARD_CANCELLATION' | 'REQUEST_MEDICINE_THEATRE' | 'REQUEST_MEDICINE_THEATRE_CANCELLATION' | 'ISSUE_MEDICINE_ON_REQUEST_INWARD' | 'ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION' | 'ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN' | 'ISSUE_MEDICINE_ON_REQUEST_THEATRE' | 'ISSUE_MEDICINE_ON_REQUEST_THEATRE_CANCELLATION' | 'ACCEPT_ISSUED_MEDICINE_INWARD' | 'INWARD_SERVICE_ITEM_REQUEST' | 'INWARD_SERVICE_ITEM_REQUEST_CANCELLATION' | 'INWARD_SERVICE_ITEM_REJECTION' | 'WARD_MEDICINE_ADMINISTRATION_CONSUMPTION' | 'ACCEPT_ISSUED_MEDICINE_THEATRE' | 'RETURN_MEDICINE_INWARD' | 'RETURN_MEDICINE_INWARD_CANCELLATION' | 'ACCEPT_RETURN_MEDICINE_INWARD' | 'RETURN_MEDICINE_THEATRE' | 'ACCEPT_RETURN_MEDICINE_THEATRE' | 'STORE_ORDER' | 'STORE_ORDER_PRE' | 'STORE_ORDER_CANCELLED' | 'STORE_ORDER_APPROVAL' | 'STORE_ORDER_APPROVAL_CANCELLED' | 'STORE_DIRECT_PURCHASE' | 'STORE_DIRECT_PURCHASE_CANCELLED' | 'STORE_DIRECT_PURCHASE_REFUND' | 'STORE_GRN' | 'STORE_GRN_CANCELLED' | 'STORE_GRN_REFUND' | 'STORE_GRN_RETURN' | 'STORE_DEPAERTMENT_STOCK_ADJUSTMENT' | 'STORE_STAFF_STOCK_ADJUSTMENT' | 'STORE_PURCHASE_RATE_ADJUSTMENT' | 'STORE_SALE_RATE_ADJUSTMENT' | 'STORE_EXPIRY_DATE_ADJUSTMENT' | 'DIRECT_ISSUE_STORE_INWARD' | 'DIRECT_ISSUE_STORE_INWARD_CANCELLATION' | 'DIRECT_ISSUE_STORE_INWARD_RETURN' | 'DIRECT_ISSUE_STORE_THEATRE' | 'DIRECT_ISSUE_STORE_THEATRE_CANCELLATION' | 'DIRECT_ISSUE_STORE_THEATRE_RETURN' | 'STORE_REQUEST_INWARD' | 'STORE_REQUEST_INWARD_CANCELLATION' | 'STORE_REQUEST_THEATRE' | 'STORE_REQUEST_THEATRE_CANCELLATION' | 'STORE_ISSUE_ON_REQUEST_INWARD' | 'STORE_ISSUE_ON_REQUEST_INWARD_CANCELLATION' | 'STORE_ISSUE_ON_REQUEST_THEATRE' | 'STORE_ISSUE_ON_REQUEST_THEATRE_CANCELLATION' | 'ACCEPT_ISSUED_STORE_INWARD' | 'ACCEPT_ISSUED_STORE_THEATRE' | 'RETURN_STORE_INWARD' | 'ACCEPT_RETURN_STORE_INWARD' | 'RETURN_STORE_THEATRE' | 'ACCEPT_RETURN_STORE_THEATRE' | 'PHARMACY_RETAIL_SALE' | 'PHARMACY_RETAIL_SALE_WITHOUT_STOCKS' | 'PHARMACY_RETAIL_SALE_PRE' | 'PHARMACY_RETAIL_SALE_PRE_WITHOUT_STOCKS' | 'PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER' | 'PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER' | 'PHARMACY_RETAIL_SALE_CANCELLED' | 'PHARMACY_RETAIL_SALE_CANCELLED_PRE' | 'PHARMACY_RETAIL_SALE_REFUND' | 'PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY' | 'PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS' | 'PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS' | 'PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS_PREBILL' | 'PHARMACY_SALE_WITHOUT_STOCK' | 'PHARMACY_SALE_WITHOUT_STOCK_PRE' | 'PHARMACY_SALE_WITHOUT_STOCK_CANCELLED' | 'PHARMACY_SALE_WITHOUT_STOCK_REFUND' | 'PHARMACY_RETAIL_SALE_PRE_ADD_TO_STOCK_BATCH_BILL' | 'PHARMACY_RETAIL_SALE_PRE_ADD_TO_STOCK' | 'PHARMACY_WHOLESALE' | 'PHARMACY_WHOLESALE_PRE' | 'PHARMACY_WHOLESALE_CANCELLED' | 'PHARMACY_WHOLESALE_REFUND' | 'PHARMACY_ORDER' | 'PHARMACY_ORDER_PRE' | 'PHARMACY_ORDER_CANCELLED' | 'PHARMACY_ORDER_APPROVAL' | 'PHARMACY_ORDER_APPROVAL_CANCELLED' | 'PHARMACY_DIRECT_PURCHASE' | 'PHARMACY_DIRECT_PURCHASE_CANCELLED' | 'PHARMACY_DIRECT_PURCHASE_REFUND' | 'PHARMACY_DIRECT_PURCHASE_PRE' | 'PHARMACY_GRN' | 'PHARMACY_GRN_PRE' | 'PHARMACY_GRN_WHOLESALE' | 'PHARMACY_GRN_CANCELLED' | 'PHARMACY_GRN_REFUND' | 'PHARMACY_GRN_RETURN' | 'PHARMACY_GRN_RETURN_CANCELLATION' | 'PHARMACY_WHOLESALE_DIRECT_PURCHASE_BILL' | 'PHARMACY_WHOLESALE_DIRECT_PURCHASE_BILL_CANCELLED' | 'PHARMACY_WHOLESALE_DIRECT_PURCHASE_BILL_REFUND' | 'PHARMACY_DONATION_BILL' | 'PHARMACY_DONATION_BILL_CANCELLED' | 'PHARMACY_DONATION_BILL_REFUND' | 'PHARMACY_WHOLESALE_GRN_BILL' | 'PHARMACY_WHOLESALE_GRN_BILL_CANCELLED' | 'PHARMACY_WHOLESALE_GRN_BILL_REFUND' | 'PHARMACY_GRN_PAYMENT' | 'PHARMACY_GRN_PAYMENT_CANCELLED' | 'PHARMACY_ADJUSTMENT' | 'PHARMACY_ADJUSTMENT_CANCELLED' | 'PHARMACY_PURCHASE_RATE_ADJUSTMENT' | 'PHARMACY_RETAIL_RATE_ADJUSTMENT' | 'PHARMACY_COST_RATE_ADJUSTMENT' | 'PHARMACY_WHOLESALE_RATE_ADJUSTMENT' | 'PHARMACY_STOCK_ADJUSTMENT' | 'PHARMACY_STAFF_STOCK_ADJUSTMENT' | 'PHARMACY_STOCK_ADJUSTMENT_REQUEST' | 'PHARMACY_STAFF_STOCK_ADJUSTMENT_REQUEST' | 'PHARMACY_PURCHASE_RATE_ADJUSTMENT_REQUEST' | 'PHARMACY_COST_RATE_ADJUSTMENT_REQUEST' | 'PHARMACY_RETAIL_RATE_ADJUSTMENT_REQUEST' | 'PHARMACY_WHOLESALE_RATE_ADJUSTMENT_REQUEST' | 'PHARMACY_TRANSFER_REQUEST' | 'PHARMACY_TRANSFER_REQUEST_PRE' | 'PHARMACY_TRANSFER_REQUEST_CANCELLED' | 'PHARMACY_ISSUE_PRE' | 'PHARMACY_ISSUE' | 'PHARMACY_ISSUE_CANCELLED' | 'PHARMACY_ISSUE_RETURN' | 'PHARMACY_DIRECT_ISSUE' | 'PHARMACY_DIRECT_ISSUE_CANCELLED' | 'PHARMACY_DISPOSAL_ISSUE_PRE' | 'PHARMACY_DISPOSAL_ISSUE' | 'PHARMACY_DISPOSAL_ISSUE_CANCELLED' | 'PHARMACY_DISPOSAL_ISSUE_RETURN' | 'PHARMACY_RECEIVE' | 'PHARMACY_RECEIVE_PRE' | 'PHARMACY_RECEIVE_CANCELLED' | 'MULTIPLE_PHARMACY_ORDER_CANCELLED_BILL' | 'PHARMACY_RETURN_ITEMS_AND_PAYMENTS_CANCELLATION' | 'PHARMACY_STOCK_EXPIRY_DATE_AJUSTMENT' | 'PHARMACY_STOCK_EXPIRY_DATE_ADJUSTMENT_REQUEST' | 'PHARMACY_SNAPSHOT_GENERATION' | 'PHARMACY_PHYSICAL_COUNT_ENTRY' | 'PHARMACY_STOCK_ADJUSTMENT_BILL' | 'PHARMACY_RETURN_WITHOUT_TREASING' | 'CHANNEL_BOOKING_WITH_PAYMENT' | 'CHANNEL_BOOKING_FOR_PAYMENT_ONLINE_PENDING_PAYMENT' | 'CHANNEL_BOOKING_FOR_PAYMENT_ONLINE_COMPLETED_PAYMENT' | 'CHANNEL_RESHEDULE_WITH_PAYMENT' | 'CHANNEL_RESHEDULE_WITH_OUT_PAYMENT' | 'CHANNEL_BOOKING_PAYMENT' | 'CHANNEL_BOOKING_WITH_PAYMENT_ONLINE' | 'CHANNEL_BOOKING_WITH_PAYMENT_PENDING_ONLINE' | 'CHANNEL_BOOKING_WITHOUT_PAYMENT' | 'CHANNEL_PAYMENT_FOR_BOOKING_BILL' | 'CHANNEL_CANCELLATION_WITH_PAYMENT' | 'CHANNEL_CANCELLATION_WITH_PAYMENT_FOR_CREDIT_SETTLED_BOOKINGS' | 'CHANNEL_REFUND_WITH_PAYMENT' | 'CHANNEL_REFUND_WITH_PAYMENT_FOR_CREDIT_SETTLED_BOOKINGS' | 'CHANNEL_CANCELLATION_WITHOUT_PAYMENT' | 'CHANNEL_CANCELLATION_WITH_PAYMENT_ONLINE_BOOKING' | 'CHANNEL_REFUND' | 'CHANNEL_AGENT_PAID_TO_HOSPITAL_FOR_ONLINE_BOOKINGS_BILL' | 'CHANNEL_AGENT_PAID_TO_HOSPITAL_FOR_ONLINE_BOOKINGS_BILL_CANCELLATION' | 'CHANNEL_AGENT_PAID_TO_HOSPITAL_DIRECT_FUND_FOR_ONLINE_BOOKINGS_BILL' | 'CHANNEL_AGENT_PAID_TO_HOSPITAL_DIRECT_FUND_FOR_ONLINE_BOOKINGS_BILL_CANCELLATION' | 'OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER' | 'OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER' | 'OPD_BATCH_BILL_WITH_PAYMENT' | 'OPD_BATCH_BILL_CANCELLATION' | 'OPD_BILL_TO_COLLECT_PAYMENT_AT_CASHIER' | 'OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER' | 'OPD_BILL_WITH_PAYMENT' | 'OPD_BILL_CANCELLATION' | 'OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION' | 'OPD_BILL_REFUND' | 'OPD_PROFESSIONAL_PAYMENT_BILL' | 'OPD_PROFESSIONAL_PAYMENT_BILL_RETURN' | 'PACKAGE_OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER' | 'PACKAGE_OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER' | 'PACKAGE_OPD_BATCH_BILL_WITH_PAYMENT' | 'PACKAGE_OPD_BATCH_BILL_CANCELLATION' | 'PACKAGE_OPD_BILL_TO_COLLECT_PAYMENT_AT_CASHIER' | 'PACKAGE_OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER' | 'PACKAGE_OPD_BILL_WITH_PAYMENT' | 'PACKAGE_OPD_BILL_CANCELLATION' | 'PACKAGE_OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION' | 'PACKAGE_OPD_BILL_REFUND' | 'CC_BILL' | 'CC_BILL_CANCELLATION' | 'CC_BILL_REFUND' | 'CC_PAYMENT_RECEIVED_BILL' | 'CC_PAYMENT_CANCELLATION_BILL' | 'CC_CREDIT_NOTE' | 'CC_DEBIT_NOTE' | 'CC_CREDIT_NOTE_CANCELLATION' | 'CC_DEBIT_NOTE_CANCELLATION' | 'CC_AGENT_PAYMENT' | 'CC_AGENT_PAYMENT_CANCELLATION' | 'CC_PAYMENT_MADE_BILL' | 'CC_PAYMENT_MADE_CANCELLATION_BILL' | 'FUND_SHIFT_START_BILL' | 'FUND_SHIFT_START_BILL_CANCELLED' | 'FUND_SHIFT_END_BILL' | 'FUND_SHIFT_HANDOVER_CREATE' | 'FUND_SHIFT_COMPONANT_HANDOVER_CREATE' | 'FUND_SHIFT_DENOMINATION_HANDOVER_CREATE' | 'FUND_SHIFT_HANDOVER_ACCEPT' | 'FUND_SHIFT_COMPONANT_HANDOVER_ACCEPT' | 'FUND_SHIFT_END_BILL_CANCELLED' | 'FUND_SHIFT_END_CASH_RECORD' | 'FUND_TRANSFER_BILL' | 'FUND_TRANSFER_BILL_CANCELLED' | 'FUND_TRANSFER_BILL_DECLINED' | 'FUND_TRANSFER_RECEIVED_BILL' | 'FUND_TRANSFER_RECEIVED_BILL_CANCELLED' | 'FUND_TRANSFER_REQUEST' | 'FUND_TRANSFER_REQUEST_CANCELLED' | 'FUND_TRANSFER_DENOMINATION_BILL' | 'FUND_TRANSFER_RECEIVED_DENOMINATION_BILL' | 'FUND_TRANSFER_REQUEST_DENOMINATION_BILL' | 'FUND_SHIFT_SHORTAGE_BILL' | 'FUND_SHIFT_SHORTAGE_BILL_CANCELLED' | 'FUND_SHIFT_SHORTAGE_SETTLEMENT_BILL' | 'FUND_SHIFT_SHORTAGE_SETTLEMENT_BILL_CANCELLED' | 'HANDOVER_PROOF_MISSING_BILL' | 'HANDOVER_PROOF_MISSING_BILL_CANCELLED' | 'HANDOVER_PROOF_MISSING_SETTLEMENT_BILL' | 'HANDOVER_PROOF_MISSING_SETTLEMENT_BILL_CANCELLED' | 'PAYMENT_SETTLEMENT_BILL' | 'PAYMENT_SETTLEMENT_BILL_CANCELLED' | 'FUND_SHIFT_EXCESS_BILL' | 'FUND_SHIFT_EXCESS_BILL_CANCELLED' | 'TRANSFER_PAYMENT_METHOD_BILL' | 'TRANSFER_PAYMENT_METHOD_BILL_CANCELLED' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES_RETURN' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN' | 'MISCELLANEOUS_STAFF_FEE_BILL' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE' | 'PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN' | 'PETTY_CASH_PRE' | 'PETTY_CASH_ISSUE' | 'PETTY_CASH_RETURN' | 'PETTY_CASH_BILL_CANCELLATION' | 'IOU_CASH_ISSUE' | 'IOU_SETTLE' | 'IOU_TO_CASH_CONVERSION' | 'IOU_TO_CASH_CONVERSION_CANCELLED' | 'STAFF_CREDIT_SETTLE' | 'PATIENT_DEPOSIT' | 'PATIENT_DEPOSIT_REFUND' | 'PATIENT_DEPOSIT_CANCELLED' | 'AGENCY_PAYMENT_RECEIVED' | 'AGENCY_PAYMENT_CANCELLATION' | 'AGENCY_CREDIT_NOTE' | 'AGENCY_CREDIT_NOTE_CANCELLATION' | 'AGENCY_DEBIT_NOTE' | 'AGENCY_DEBIT_NOTE_CANCELLATION' | 'OPD_CREDIT_COMPANY_PAYMENT_RECEIVED' | 'OPD_CREDIT_COMPANY_PAYMENT_CANCELLATION' | 'OPD_CREDIT_COMPANY_CREDIT_NOTE' | 'OPD_CREDIT_COMPANY_DEBIT_NOTE' | 'PHARMACY_CREDIT_COMPANY_PAYMENT_RECEIVED' | 'PHARMACY_CREDIT_COMPANY_PAYMENT_CANCELLATION' | 'PHARMACY_CREDIT_COMPANY_CREDIT_NOTE' | 'PHARMACY_CREDIT_COMPANY_DEBIT_NOTE' | 'INPATIENT_CREDIT_COMPANY_PAYMENT_RECEIVED' | 'INPATIENT_CREDIT_COMPANY_PAYMENT_CANCELLATION' | 'INPATIENT_CREDIT_COMPANY_CREDIT_NOTE' | 'INPATIENT_CREDIT_COMPANY_DEBIT_NOTE' | 'CHANNELLING_CREDIT_COMPANY_PAYMENT_RECEIVED' | 'CHANNELLING_CREDIT_COMPANY_PAYMENT_CANCELLATION' | 'CHANNELLING_CREDIT_COMPANY_CREDIT_NOTE' | 'CHANNELLING_CREDIT_COMPANY_DEBIT_NOTE' | 'FUND_DEPOSIT_BILL' | 'FUND_DEPOSIT_BILL_CANCELLED' | 'FUND_WITHDRAWAL_BILL' | 'FUND_WITHDRAWAL_BILL_CANCELLED' | 'CREDIT_COMPANY_OPD_PATIENT_PAYMENT' | 'CREDIT_COMPANY_OPD_PATIENT_PAYMENT_CANCELLATION' | 'CREDIT_COMPANY_OPD_PATIENT_PAYMENT_REFUND' | 'CREDIT_COMPANY_INPATIENT_PAYMENT' | 'CREDIT_COMPANY_INPATIENT_PAYMENT_CANCELLATION' | 'CREDIT_COMPANY_INPATIENT_PAYMENT_REFUND' | 'CREDIT_SETTLE_FOR_OPD_SERVICES_BY_PATIENT' | 'CREDIT_SETTLE_FOR_OPD_SERVICES_BY_PATIENT_CANCELLATION' | 'CREDIT_SETTLE_FOR_OPD_SERVICES_BY_PATIENT_REFUND' | 'CREDIT_SETTLE_FOR_INPATIENT_SERVICES_BY_PATIENT' | 'CREDIT_SETTLE_FOR_INPATIENT_SERVICES_BY_PATIENT_CANCELLATION' | 'CREDIT_SETTLE_FOR_INPATIENT_SERVICES_BY_PATIENT_REFUND' | 'SUPPLEMENTARY_INCOME' | 'SUPPLEMENTARY_INCOME_CANCELLED' | 'CHEQUE_REALIZED' | 'CHEQUE_REALIZED_CANCELLATION' | 'CHEQUE_PAID' | 'CHEQUE_PAID_CANCELLATION' | 'OPERATIONAL_EXPENSES' | 'OPERATIONAL_EXPENSES_CANCELLED' | 'SUPPLIER_PAYMENT' | 'SUPPLIER_PAYMENT_PREPERATION' | 'SUPPLIER_PAYMENT_CANCELLED' | 'SUPPLIER_PAYMENT_RETURNED' | 'DRAWER_ADJUSTMENT' | 'REQUEST_DIRECT_ISSUE_RETURN_INWARD';

export type CssVerticalAlign = 'Baseline' | 'Sub' | 'Super' | 'Top' | 'TextTop' | 'Middle' | 'Bottom' | 'TextBottom' | 'Inherit';

export type Dashboard = 'Opd' | 'Lab' | 'Pharmacy' | 'Channelling';

export type DepartmentListMethod = 'LoggedDepartmentOnly' | 'AllDepartmentsOfLoggedInstitution' | 'AllDepartmentsOfAllInstitutions' | 'AllPharmaciesOfLoggedInstitution' | 'AllPharmaciesOfAllInstitutions' | 'ActiveDepartmentsOfLoggedInstitution' | 'ActiveDepartmentsOfAllInstitutions';

export type DepartmentType = 'Clinical' | 'NonClinical' | 'Pharmacy' | 'Lab' | 'External_Lab' | 'Channelling' | 'Opd' | 'Inward' | 'Theatre' | 'Etu' | 'CollectingCentre' | 'Store' | 'Inventry' | 'Kitchen' | 'Optician' | 'Counter' | 'Cashier' | 'Office' | 'Ict' | 'Other';

export type FeeType = 'Staff' | 'Member' | 'Outpatient' | 'OtherInstitution' | 'OwnInstitution' | 'Chemical' | 'Department' | 'Tax' | 'Issue' | 'Additional' | 'Service' | 'CollectingCentre' | 'Referral';

export type HistoricalRecordType = 'PHARMACY_STOCK_VALUE_PURCHASE_RATE' | 'PHARMACY_STOCK_VALUE_RETAIL_RATE' | 'PHARMACY_STOCK_VALUE_COST_RATE' | 'COLLECTION_CENTRE_BALANCE' | 'CREDIT_COMPANY_BALANCE' | 'ASYNC_REPORT' | 'DRAWER_BALANCE';

export type HistoryType = 'Sale' | 'Issue' | 'Order' | 'GoodReceive' | 'Stock' | 'ChannelBooking' | 'ChannelBalanceReset' | 'ChannelBookingCancel' | 'ChannelDeposit' | 'ChannelDepositCancel' | 'ChannelCreditNote' | 'ChannelCreditNoteCancel' | 'ChannelDebitNote' | 'ChannelDebitNoteCancel' | 'PatientDeposit' | 'PatientDepositCancel' | 'PatientDepositReturn' | 'PatientDepositUtilization' | 'PatientDepositUtilizationCancel' | 'PatientDepositUtilizationReturn' | 'PatientDepositTransfer' | 'PatientDepositTransferCancel' | 'AgentBalanceUpdateBill' | 'CollectingCentreBalanceUpdateBill' | 'CollectingCentreDeposit' | 'CollectingCentreDepositCancel' | 'CollectingCentreCreditNote' | 'CollectingCentreCreditNoteCancel' | 'CollectingCentreDebitNote' | 'CollectingCentreDebitNoteCancel' | 'CollectingCentreBilling' | 'CollectingCentreBillingCancel' | 'CollectingCentreBillingRefund' | 'CollectingentrePaymentMadeBill' | 'RepaymentToCollectingCentre' | 'RepaymentToCollectingCentreCancel' | 'CollectingentrePaymentMadeBillCancelled' | 'MonthlyRecord';

export type Icon = 'Patient_Lookup' | 'Patient_Add_New' | 'Opd_Billing' | 'Billing_For_Cashier' | 'Collecting_Centre_Billing' | 'Medical_Package_Billing' | 'Scan_to_Pay' | 'Accept_Payments' | 'Accept_Payments_For_OPD_Bills' | 'Accept_Payments_For_OPD_Batch_Bills' | 'Accept_Payments_For_Pharmacy_Bills' | 'Refunds' | 'RefundsforOPDBills' | 'RefundsforPharmacyBills' | 'Search_Opd_Bill' | 'Search_Opd_Bill_Item' | 'Search_Opd_Payment' | 'Search_Collecting_Centre_Bill' | 'Search_Bill_to_Pay' | 'Search_Credit_Paid_Bill' | 'Search_Credit_Paid_Bill_with_OPD_Bill' | 'Doctor_Mark_in' | 'Doctor_Mark_out' | 'Doctor_Working_Times' | 'Manage_Token' | 'Lab_Report_Print' | 'OPD_Summaries' | 'OPD_Analytics' | 'pharmacy_sale' | 'pharmacy_sale_for_cashier' | 'pharmacy_sale_without_stock' | 'pharmacy_Search_sale_bill' | 'pharmacy_search_sale_pre_bill' | 'pharmacy_search_sale_bill_item' | 'pharmacy_return_items_only' | 'pharmacy_return_items_and_payments' | 'pharmacy_search_return_bill' | 'pharmacy_add_to_stock' | 'wholesale_sale' | 'wholesale_sale_for_cashier' | 'wholesale_Search_sale_bill' | 'wholesale_Search_sale_bill_to_pay' | 'wholesale_search_sale_bill_item' | 'wholesale_return_items_only' | 'wholesale_return_items_and_payments' | 'wholesale_search_return_bill_item' | 'wholesale_add_to_stock' | 'wholesale_purchase' | 'direct_issue_to_BHTs' | 'direct_issue_to_BHTs_native' | 'direct_issue_to_theatre' | 'BHT_issue_requests' | 'search_inpatint_direct_issue_by_bill' | 'search_inpatint_direct_issue_by_item' | 'search_inpatint_direct_issue_returns_by_bill' | 'search_inpatint_direct_issue_returns_by_item' | 'Create_Purchase_Order' | 'Auto_Order_P_Model' | 'Auto_Order_Q_Model' | 'Direct_Purchase' | 'Purchase_Orders_Approval' | 'Goods_Receipt' | 'Return_Received_Goods' | 'Return_without_Receipt' | 'Multiple_Purchase_Order_Cancellation' | 'pharmacy_issue' | 'pharmacy_search_issue_bill' | 'pharmacy_search_issue_bill_items' | 'pharmacy_search_issue_return_bill' | 'pharmacy_uint_issue_margin' | 'pharmacy_request' | 'pharmacy_issue_for_request' | 'pharmacy_direct_issue' | 'pharmacy_receive' | 'pharmacy_disbursement_reports' | 'adjustments_Depaetment_stock' | 'adjustments_staff_stock' | 'adjustments_purchase_rate' | 'adjustments_sale_rate' | 'adjustments_wholesale_rate' | 'adjustments_expiry_date' | 'adjustments_search_adjustment_bill' | 'adjustments_transfer_all_stock' | 'supplier_due_search' | 'supplier_payment_management' | 'dealer_due_by_age' | 'payment_by_supplier' | 'payment_by_bill' | 'GRN_payment_approve' | 'GRN_payment_done_search' | 'credit_dues_and_access' | 'pharmacy_item_search' | 'pharmacy_generate_report' | 'pharmacy_summary_views' | 'pharmacy_analytics' | 'Goods_Receipt_With_Approval' | 'Pharmacy_Order_Cancellation' | 'Optician_EMR' | 'Optician_Patient_Management' | 'Optician_Appointment_Management' | 'Optician_Stock_Management' | 'Optician_Product_Catalog' | 'Optician_Repair_Management' | 'Optician_Retail_Sale' | 'Appointments' | 'Channel_Booking' | 'Cashier_Summaries' | 'Shift_End_Summary' | 'Day_End_Summary' | 'Admit' | 'Inpatient_Appointments' | 'Search_Admissions' | 'Investigation_Trace' | 'Manage_Shift_Fund_Bills' | 'Cashier_Drawer' | 'Financial_Transaction_Manager' | 'Channel_Booking_by_Dates' | 'Channel_Scheduling' | 'Goods_Receipt_Costing' | 'Report_Execution_Logs' | 'Purchase_Orders_Finalize' | 'pharmacy_bill_search' | 'pharmacy_bill_search_new' | 'pharmacy_disposal_issue' | 'Patient_Deposit_Management' | 'Edit_Admission_Details' | 'Change_Patient_for_Admission' | 'Appointment_Admission' | 'Manage_Appointment' | 'Room_Reservations' | 'Room_Occupancy' | 'Room_Vacancy' | 'Admit_Room' | 'Room_Change' | 'Guardian_Room_Change' | 'Add_Services_Investigations' | 'Add_Services_With_Payments' | 'Add_Outside_Charges' | 'Add_Professional_Fee' | 'Add_Estimated_Professional_Fee' | 'Add_Timed_Services' | 'Interim_Bill' | 'Interim_Bill_Estimated' | 'Interim_Bill_Search' | 'Search_Service_Bill' | 'Search_Professional_Bill' | 'Search_Estimated_Professional_Bill' | 'Search_Provisional_Bill' | 'Search_Final_Bill' | 'Search_Final_Bill_By_Discharge_Date' | 'Request_Medicines_From_Pharmacy' | 'View_Pharmacy_Requests' | 'Inward_Analytics' | 'Bed_Board' | 'Patient_Lookup_Registration' | 'Initiate_Transfer' | 'Accept_Patients' | 'Accept_Returns_from_Ward' | 'Nursing_Work_Bench';

export type InstitutionType = 'Agency' | 'OnlineBookingAgent' | 'Bank' | 'Site' | 'branch' | 'CollectingCentre' | 'Company' | 'CreditCompany' | 'Dealer' | 'Distributor' | 'EducationalInstitute' | 'Government' | 'Hospital' | 'Importer' | 'Lab' | 'Manufacturer' | 'NonProfit' | 'Other' | 'Pharmacy' | 'PrivatePractice' | 'StoreDealor' | 'Wholesaler';

export type InvestigationItemType = 'Label' | 'Value' | 'Calculation' | 'Flag' | 'DynamicLabel' | 'Css' | 'Barcode' | 'BarcodeVertical' | 'QrCode' | 'Investigation' | 'Template' | 'AntibioticList' | 'Antibiotic' | 'Image' | 'ExternalImage' | 'Html' | 'MeasurementUnit' | 'ReportImage' | 'WarningFlag' | 'OrganismComment' | 'List' | 'Speciality' | 'Staff' | 'Person' | 'User' | 'Patient' | 'ItemsCatetgory';

export type InvestigationItemValueType = 'Varchar' | 'Memo' | 'Double' | 'Integer' | 'Long' | 'List' | 'Image' | 'Line' | 'Rectangle' | 'Circle' | 'Item' | 'Category' | 'Person' | 'Institution' | 'Bundle' | 'Other';

export type InwardAppointmentCategory = 'ROOM_ADMISSION' | 'PROCEDURE' | 'CONSULTANT' | 'DEPARTMENT' | 'CONSULTANT_AND_PROCEDURE' | 'CONSULTANT_AND_DEPARTMENT' | 'PROCEDURE_AND_DEPARTMENT' | 'CONSULTANT_PROCEDURE_AND_DEPARTMENT';

export type ItemListingStrategy = 'ALL_ITEMS' | 'SITE_FEE_ITEMS' | 'ITEMS_OF_LOGGED_DEPARTMENT' | 'ITEMS_OF_LOGGED_INSTITUTION' | 'ITEMS_OF_SELECTED_DEPARTMENT' | 'ITEMS_OF_SELECTED_INSTITUTIONS' | 'ITEMS_MAPPED_TO_LOGGED_DEPARTMENT' | 'ITEMS_MAPPED_TO_LOGGED_INSTITUTION' | 'ITEMS_MAPPED_TO_SELECTED_DEPARTMENT' | 'ITEMS_MAPPED_TO_SELECTED_INSTITUTION';

export type LoginPage = 'HOME' | 'CHANNELLING_QUEUE_PAGE' | 'CHANNELLING_TV_DISPLAY' | 'OPD_QUEUE_PAGE' | 'OPD_TOKEN_DISPLAY' | 'PHARMACY_TOKEN_DISPLAY' | 'COURIER_LANDING_PAGE' | 'LABORATORY_DOCTER_DASHBOARD' | 'COLLECTING_CENTRE_SELF_BILLING_HOME';

export type MedicationAdministrationStatus = 'GIVEN' | 'REFUSED' | 'HELD';

export type MessageType = 'LabReport' | 'OpdBillSettle' | 'Marketing' | 'BillCancellationInformationMail' | 'BillReturnInfromationMail' | 'ChannelBooking' | 'ChannelDoctorArrival' | 'ChannelCancellation' | 'ChannelCompletion' | 'ChannelNoShow' | 'ChannelDoctorPayment' | 'ChannelCustom' | 'ChannelPatientFeedback' | 'ChannelPatientReschedule' | 'ChannelReminder' | 'ChannelBookingCancellation' | 'ChannelTimeDateChange' | 'ChannelDoctorReminder' | 'ChannelStatusUpdate' | 'DoctorPayment' | 'BulkPatientSms' | 'BulkNumberSms' | 'ConfirmationEmail' | 'CustomSMS' | 'OTP' | 'PatientPortalOTP' | 'PatientPortal_Link' | 'InpatientDocumentUpload' | 'InpatientFilledForm' | 'InpatientClinicalDocument' | 'ClientPortalRegistrationOTP' | 'ClientPortalPasswordResetOTP' | 'ClientPortalEmailRegistrationOTP' | 'InwardFinalBillEmail' | 'InpatientComposedEmail' | 'UserNotification' | 'PurchaseOrderSms' | 'StaffTwoFactorOTP';

export type MigrationStatus = 'PENDING' | 'EXECUTING' | 'SUCCESS' | 'FAILED' | 'ROLLED_BACK' | 'ROLLBACK_FAILED';

export type OnlineBookingStatus = 'PENDING' | 'ACTIVE' | 'ABSENT' | 'COMPLETED' | 'PATIENT_CANCELED' | 'DOCTOR_CANCELED';

export type OptionValueType = 'LONG_TEXT' | 'SHORT_TEXT' | 'BOOLEAN' | 'LONG' | 'DOUBLE' | 'INTEGER' | 'ENUM' | 'COLOR';

export type PaperType = 'PosPaper' | 'PosPrintedPaper' | 'FiveFivePaper' | 'FiveFivePaperCoustom1' | 'FiveFivePrintedPaper' | 'A4Paper' | 'A4PrintedPaper' | 'Paper24_2x9_3' | 'FiveFivePaperBatchBill' | 'FiveFivePrintedPaperBatchBill' | 'PosBatchPaper' | 'PosPrintedBatchPaper' | 'PosHeaderPaper' | 'FiveFIvePaperCustom2' | 'FiveFiveCustom3' | 'FiveEightInchPaper' | 'FiveFiveCustom4';

export type PatientMergeStatus = 'ACTIVE' | 'REVERSED';

export type PaymentMethod = 'OnCall' | 'Cash' | 'Card' | 'MultiplePaymentMethods' | 'Staff' | 'Credit' | 'Staff_Welfare' | 'Voucher' | 'IOU' | 'Agent' | 'Cheque' | 'Slip' | 'ewallet' | 'PatientDeposit' | 'PatientPoints' | 'OnlineSettlement' | 'None' | 'OnlineBookingAgent' | 'YouOweMe';

export type PettyCashType = 'STAFF' | 'DEPARTMENT' | 'PERSON' | 'NEWPERSON';

export type ReportViewType = 'BY_BILL' | 'BY_BILL_ITEM' | 'BY_ITEM' | 'BY_BILL_TYPE' | 'BY_PAYMENT_METHOD' | 'BY_INSTITUTION' | 'BY_DEPARTMENT' | 'BY_DISCOUNT_TYPE_AND_ADMISSION_TYPE' | 'BY_BILL_TYPE_AND_DISCOUNT_TYPE_AND_ADMISSION_TYPE' | 'BY_STAFF' | 'BY_PATIENT_CATEGORY' | 'BY_ITEM_CATEGORY' | 'BY_DATE' | 'BY_USER';

export type RequestStatus = 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED' | 'EXPIRED';

export type RequestType = 'BILL_CANCELLATION' | 'ITEM_REFUND' | 'FULL_REFUND' | 'PARTIAL_REFUND' | 'SERVICE_REFUND' | 'EDIT_REQUEST' | 'INFORMATION_UPDATE' | 'QUANTITY_CHANGE' | 'DATE_MODIFICATION' | 'DRAWER_ADJUSTMENT' | 'NON_CASH_SETTLEMENT_APPROVAL' | 'PETTYCASH_APROVEL' | 'PETTYCASH_CANCELLATION' | 'PHARMACY_RETAIL_SALE_RETURN_APPROVAL' | 'PHARMACY_STOCK_QTY_ADJUSTMENT_APPROVAL' | 'PHARMACY_PRICE_ADJUSTMENT_APPROVAL' | 'PHARMACY_EXPIRY_DATE_ADJUSTMENT_APPROVAL';

export type RestAuthenticationType = 'NONE' | 'BASIC' | 'API_KEY' | 'OAUTH2' | 'KEYCLOACK';

export type Sex = 'Male' | 'Female' | 'Unknown' | 'Other';

export type SpecificPatientStatus = 'NORMAL' | 'VIP' | 'VVIP' | 'STAFF';

export type StaffMappingType = 'SAMPLE_TRANSPORTER';

export type SymanticType = 'Symantic' | 'Symantic_Type_Entity' | 'Physical_Object' | 'Organism' | 'Plant' | 'Fungus' | 'Virus' | 'Bacterium' | 'Archaeon' | 'Eukaryote' | 'Animal' | 'Vertebrate' | 'Amphibian' | 'Bird' | 'Fish' | 'Reptile' | 'Mammal' | 'Human' | 'Anatomical_Structure' | 'Embryonic_Structure' | 'Anatomical_Abnormality' | 'Congenital_Abnormality' | 'Acquired_Abnormality' | 'Fully_Formed_Anatomical_Structure' | 'Body_Part_Organ_or_Organ_Component' | 'Tissue' | 'Cell' | 'Cell_Component' | 'Gene_or_Genome' | 'Manufactured_Object' | 'Medical_Device' | 'Drug_Delivery_Device' | 'Research_Device' | 'Clinical_Drug' | 'Substance' | 'Chemical' | 'Chemical_Viewed_Functionally' | 'Pharmacologic_Substance' | 'Antibiotic' | 'Biomedical_or_Dental_Material' | 'Biologically_Active_Substance' | 'Neuroreactive_Substance_or_Biogenic_Amine' | 'Hormone' | 'Enzyme' | 'Vitamin' | 'Immunologic_Factor' | 'Receptor' | 'Indicator_Reagent_or_Diagnostic_Acid' | 'Hazardous_or_Poisonous_Substance' | 'Chemical_Viewed_Structurally' | 'Organic_Chemical' | 'Nucleic_Acid_Nucleoside_or_Nucleotide' | 'Organophosphorus_Compound' | 'Amino_Acid_Peptide_or_Protein' | 'Carbohydrate' | 'Lipid' | 'Steroid' | 'Eicosanoid' | 'Inorganic_Chemical' | 'Element_Ion_or_Isotope' | 'BodySubstance' | 'Food' | 'ConceptualEntity' | 'Idea_or_Concept' | 'Temporal_Concept' | 'Qualitative_Concept' | 'Quantitative_Concept' | 'Functional_Concept' | 'Body_System' | 'Spatial_Concept' | 'Body_Space_or_Junction' | 'Body_Location_or_Region' | 'Molecular_Sequence' | 'Nucleotide_Sequence' | 'Amino_Acid_Sequence' | 'Carbohydrate_Sequence' | 'Geographic_Area' | 'Finding' | 'Laboratory_or_Test_Result' | 'Sign_or_Symptom' | 'Sign' | 'Symptom' | 'Organism_Attribute' | 'Clinical_Attribute' | 'Intellectual_Product' | 'Classification' | 'Regulation_or_Law' | 'Language' | 'Occupation_or_Discipline' | 'Biomedical_Occupation_or_Discipline' | 'Organization' | 'Health_Care_Related_Organization' | 'Professional_Society' | 'Self_help_or_Relief_Organization' | 'Group_Attribute' | 'Group' | 'Professional_or_Occupational_Group' | 'Population_Group' | 'Family_Group' | 'Age_Group' | 'Patient_or_Disabled_Group' | 'Symantic_Type_Event' | 'Activity' | 'Behavior' | 'Social_Behavior' | 'Individual_Behavior' | 'Daily_or_Recreational_Activity' | 'Occupational_Activity' | 'Health_Care_Activity' | 'Laboratory_Procedure' | 'Diagnostic_Procedure' | 'Therapeutic_or_Preventive_Procedure' | 'Therapeutic_Procedure' | 'Preventive_Procedure' | 'Research_Activity' | 'Molecular_Biology_Research_Technique' | 'Governmental_or_Regulatory_Activity' | 'Educational_Activity' | 'Machine_Activity' | 'Phenomenon_or_Process' | 'Human_caused_Phenomenon_or_Process' | 'Environmental_Effect_of_Humans' | 'Natural_Phenomenon_or_Process' | 'Biologic_Function' | 'Physiologic_Function' | 'Organism_Function' | 'Mental_Process' | 'Organ_or_Tissue_Function' | 'Cell_Function' | 'Molecular_Function' | 'Genetic_Function' | 'Pathologic_Function' | 'Disease_or_Syndrome' | 'Mental_or_Behavioral_Dysfunction' | 'Neoplastic_Process' | 'Cell_or_Molecular_Dysfunction' | 'Experimental_Model_of_Disease' | 'Injury_or_Poisoning' | 'Religion' | 'Race' | 'Employment' | 'Blood_Group' | 'Civil_status' | 'Relationships' | 'Discharge_Condition';

export type Title = 'Mr' | 'Mrs' | 'Miss' | 'Ms' | 'Master' | 'Baby' | 'Rev' | 'RtRev' | 'Hon' | 'RtHon' | 'Dr' | 'DrMrs' | 'DrMs' | 'DrMiss' | 'Prof' | 'ProfMrs' | 'Other' | 'Baby_Of';

export type TriggerType = 'Order_Request' | 'Order_Request_Sms' | 'Order_Request_Email' | 'Transfer_Issue' | 'PURCHASE_ORDER_REQUEST' | 'PURCHASE_ORDER_REQUEST_SMS' | 'PURCHASE_ORDER_REQUEST_EMAIL' | 'INPATIENT_ORDER_REQUEST' | 'INPATIENT_ORDER_REQUEST_SMS' | 'INPATIENT_ORDER_REQUEST_EMAIL' | 'TRANSFER_REQUEST' | 'TRANSFER_REQUEST_SMS' | 'TRANSFER_REQUEST_EMAIL' | 'TRANSFER_ISSUE' | 'TRANSFER_ISSUE_SMS' | 'TRANSFER_ISSUE_EMAIL' | 'DIRECT_ISSUE' | 'DIRECT_ISSUE_SMS' | 'DIRECT_ISSUE_EMAIL' | 'PURCHASE_ORDER_APPROVAL' | 'PURCHASE_ORDER_APPROVAL_SMS' | 'PURCHASE_ORDER_APPROVAL_EMAIL' | 'INWARD_PATIENT_DISCHARGED' | 'INWARD_PATIENT_DISCHARGED_SMS' | 'INWARD_PATIENT_DISCHARGED_EMAIL' | 'OPD_BILL_CANCELLATION' | 'OPD_BILL_CANCELLATION_SMS' | 'OPD_BILL_CANCELLATION_EMAIL' | 'FLOAT_TRANSFER_REQUEST' | 'FLOAT_TRANSFER_REQUEST_SMS' | 'FLOAT_TRANSFER_REQUEST_EMAIL' | 'INWARD_PATIENT_CLINICAL_DISCHARGED' | 'INWARD_PATIENT_CLINICAL_DISCHARGED_SMS' | 'INWARD_PATIENT_CLINICAL_DISCHARGED_EMAIL' | 'INWARD_PATIENT_ROOM_DISCHARGED' | 'INWARD_PATIENT_ROOM_DISCHARGED_SMS' | 'INWARD_PATIENT_ROOM_DISCHARGED_EMAIL' | 'INWARD_PATIENT_ROOM_ADDED' | 'INWARD_PATIENT_ROOM_ADDED_SMS' | 'INWARD_PATIENT_ROOM_ADDED_EMAIL' | 'INWARD_PATIENT_ROOM_CHANGED' | 'INWARD_PATIENT_ROOM_CHANGED_SMS' | 'INWARD_PATIENT_ROOM_CHANGED_EMAIL' | 'INWARD_PATIENT_NURSING_DISCHARGED' | 'INWARD_PATIENT_NURSING_DISCHARGED_SMS' | 'INWARD_PATIENT_NURSING_DISCHARGED_EMAIL' | 'INWARD_PATIENT_PHYSICAL_DISCHARGED' | 'INWARD_PATIENT_PHYSICAL_DISCHARGED_SMS' | 'INWARD_PATIENT_PHYSICAL_DISCHARGED_EMAIL' | 'INWARD_FINAL_BILL_CREATED' | 'INWARD_FINAL_BILL_CREATED_SMS' | 'INWARD_FINAL_BILL_CREATED_EMAIL' | 'INWARD_FINAL_BILL_APPROVED' | 'INWARD_FINAL_BILL_APPROVED_SMS' | 'INWARD_FINAL_BILL_APPROVED_EMAIL';

export type UploadType = 'User_Signature' | 'Lab_Report' | 'Web_Image' | 'Report_background_image' | 'Background_Image' | 'Diagnosis_Card_Template' | 'Inward_Consent_Form' | 'Inward_Insurance_Document' | 'Inward_Referral_Letter' | 'Inward_GOP' | 'Inward_Other' | 'PVC_Card_Front_Background' | 'PVC_Card_Back_Background' | 'Lab_Report_Page_Background';

export type WebContentType = 'LongText' | 'ShortText' | 'Image' | 'List';

export type CoveringLetterColumn = 'REF_NO' | 'DATE' | 'PATIENT' | 'POLICY_NO' | 'AMOUNT' | 'COMPANY_AMOUNT';

export type CoveringLetterRecordType = 'Admission' | 'OpdBill';

export type DocumentTemplateType = 'Prescription' | 'MedicalCertificate' | 'FitnessCertificate' | 'Referral' | 'InpatientDiagnosisCard' | 'InpatientLetter' | 'InpatientEmail' | 'CoveringLetter';

export interface YearMonthDay {
  year: string | null;
  month: string | null;
  day: string | null;
}

export type StockDTO = Record<string, unknown>;

export type DayType = 'Normal' | 'DayOff' | 'SleepingDay' | 'Poya' | 'PublicHoliday' | 'MurchantileHoliday' | 'Weekday' | 'Saturday' | 'Sunday' | 'Holiday' | 'All' | 'Extra';

export type InterestCalculationType = 'Fixed_Flat' | 'Declining_Balance' | 'Declining_Balance_equal_installments' | 'Non_equal_installments_due_to_rounding_and_first_repayment_date';

export type LeaveType = 'Casual' | 'CasualHalf' | 'Annual' | 'AnnualHalf' | 'Medical' | 'Maternity1st' | 'Maternity2nd' | 'Maternity1stHalf' | 'Maternity2ndHalf' | 'DutyLeave' | 'DutyLeaveHalf' | 'Lieu' | 'LieuHalf' | 'No_Pay' | 'No_Pay_Half' | 'Sick' | 'Maternity' | 'Absent';

export type PaysheetComponentType = 'addition' | 'PerformanceAllowancePercentage' | 'BasicSalary' | 'FixedAllowance' | 'VariableAllowance' | 'Bonus' | 'OT' | 'ExtraDuty' | 'ExtraDutyNormal' | 'ExtraDutyMerchantile' | 'ExtraDutyPoya' | 'ExtraDutyDayOff' | 'ExtraDutySleepingDay' | 'PerformanceAllowance' | 'HolidayAllowance' | 'MerchantileAllowance' | 'PoyaAllowance' | 'DayOffAllowance' | 'SleepingDayAllowance' | 'AdjustmentBasicAdd' | 'AdjustmentAllowanceAdd' | 'subtraction' | 'FixedDeduction' | 'VariableDeduction' | 'VariableDeductionToGrossSalary' | 'VariableDeductionToNetSalary' | 'VariableDeductionToBasicSalary' | 'LoanInstallemant' | 'LoanNetSalary' | 'Institution_Deduction' | 'Advance_Payment_Deduction' | 'Salary_Advance_Deduction' | 'No_Pay_Deduction' | 'No_Pay_Deduction_Basic' | 'No_Pay_Deduction_Allowance' | 'AdjustmentBasicSub' | 'AdjustmentAllowanceSub';

export type Relationship = 'NextOfKin' | 'Guardian' | 'Dependent' | 'Spouse' | 'Parent' | 'Child' | 'Sibling' | 'EmergencyContact' | 'Other';

export type AdmissionStatus = 'ADMITTED_BUT_NOT_DISCHARGED' | 'DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED' | 'DISCHARGED_AND_FINAL_BILL_COMPLETED' | 'ANY_STATUS';

export type AdmissionTypeEnum = 'Admission' | 'DayCase';

export type InwardChargeType = 'AdmissionFee' | 'AmbulanceCharges' | 'AdministrationCharge' | 'BloodTransfusioncharges' | 'CT' | 'DressingCharges' | 'Equipment' | 'ECG_EEG' | 'ETUCharges' | 'GeneralIssuing' | 'HomeVisiting' | 'Immunization' | 'IntensiveCareManagement' | 'LarbourRoomCharges' | 'LinenCharges' | 'Laboratory' | 'MealCharges' | 'MedicalCareICU' | 'MedicalServices' | 'Medicine' | 'CancelledReturnedMedicine' | 'MedicinesAndSurgicalSupplies' | 'MOCharges' | 'MaintainCharges' | 'DoctorAndNurses' | 'NursingCharges' | 'OxygenCharges' | 'OtherCharges' | 'OperationTheatreCharges' | 'ProfessionalCharge' | 'TechnicianAndParamedicalCharge' | 'ReimbursementCharges' | 'RoomCharges' | 'physiotherapy' | 'Scanning' | 'TreatmentCharges' | 'X_Ray' | 'WardProcedures' | 'CardiacMonitoring' | 'Nebulisation' | 'Echo' | 'SyringePump' | 'OperationTheatreNursingCharges' | 'OperationTheatreMachineryCharges' | 'TheaterConsumbale' | 'VAT' | 'AccessoryCharges' | 'EyeLence' | 'RoomChargesVAT' | 'ProfessionalChargeVAT' | 'LensFee' | 'PackageFee' | 'PackageExcessCharges' | 'HospitalSupportService' | 'ExtraMedicine' | 'DialysisTreatment' | 'Dental' | 'Eye' | 'Investigations' | 'MedicalCare' | 'MedicalCareWard' | 'BabyCare' | 'LabourCharges' | 'ConsultantCharges' | 'Andrology' | 'AudiogramTest' | 'CathLabEOMachine' | 'Channel' | 'CSSDCharges' | 'Dialysis' | 'ECG' | 'EEG' | 'ExerciseECG' | 'Fertility' | 'HolterMoniteringCharges' | 'LaboratoryInvestigation' | 'MedicalService' | 'MedicalServiceOPD' | 'MRIUnit' | 'OPD' | 'Others' | 'Procedure' | 'Radiology' | 'ReportingCharges' | 'WardProcedure' | 'ABIdentification' | 'AirMattress' | 'AmbulatoryBPMonitoring' | 'Audiogram' | 'BabyWarmerUse' | 'BakriBalloonPPH' | 'BloodBankCharges' | 'BloodDTCharges' | 'BloodGasProcedure' | 'BloodGrouping' | 'CataractSurgeryInstrumentCharges' | 'CatheterRemoval' | 'CBSCharges' | 'Colonoscopy' | 'CompositeDentalSplinting' | 'CarotidDoppler' | 'CriticalCareCharges' | 'CryoTransfusion' | 'CTReportingCharges' | 'CTGCharges' | 'CystoscopyInstruments' | 'DCShockProcedure' | 'DisposableItems' | 'DopplerScan' | 'EarWash' | 'EndoscopyCharges' | 'EpiduralProcedure' | 'ETUProcedure' | 'EveningCare' | 'EyeIrrigation' | 'FNAC' | 'FoleyInsertion' | 'ForeignBodyRemoval' | 'HIOObservation' | 'HolterMonitoring' | 'IDProcedure' | 'ICTubeRemoval' | 'IMInjection' | 'InfusionPump' | 'InstrumentCharges' | 'IntubationProcedure' | 'IVCharges' | 'KneeAspiration' | 'LabourRoomCharges' | 'Laparoscopy' | 'LargeSplint' | 'LensCharges' | 'LewisPanel' | 'LiquidNitrogen' | 'LumbarPuncture' | 'MRIReporting' | 'MRIScan' | 'Nebulization' | 'NebulizationWithOxygen' | 'UltrasoundScan' | 'VaccineHospitalFee' | 'WardCatheterization' | 'XRayReportingCharges' | 'IUCDInsertion' | 'IUCDInsertionRemoval' | 'OPDDressingCharges' | 'FFPTransfusion' | 'KiwiVacuum' | 'MediumDressing' | 'MorningCare' | 'NebulizationInward' | 'NeckScan' | 'NerveConductionTest' | 'NGTubeInsertionProcedure' | 'PEGTubeInsertionProcedure' | 'PeritonealFluidRemoval' | 'PeritonealTappingDone' | 'PhotocromicOptic' | 'Platelets' | 'PlateletsTransfusion' | 'POPBackSlab' | 'POPCutting' | 'PPEKitCharges' | 'RenalArterialDoppler' | 'SerumLithiumLevel' | 'Sigmoidoscopy' | 'Spectacles' | 'STDIProcedure' | 'SteamInhalation' | 'Suction' | 'SutureRemovalSmall' | 'SuturingSmallWound' | 'TVSScan' | 'UrineHCG' | 'UrineAlbuminProcedure' | 'Venesection' | 'WardNGTubeInsertion' | 'WoundDressingCharges' | 'WoundToiletDone' | 'ExtraLinenSet' | 'SpeechTherapy' | 'PhototherapyPerHour' | 'Opd_Medicine' | 'Etu_Medicine' | 'Pharmacy_Medicine' | 'Inward_Medicine' | 'Theatre_Medicine' | 'Store_Medicine' | 'Inventry_Medicine' | 'Other_Medicine' | 'ComputedVAT';

export type SurgeryBillType = 'ProfessionalFee' | 'Service' | 'PharmacyItem' | 'TimedService';

export type TheatreOccupancyStatus = 'SCHEDULED' | 'SENT_TO_THEATRE' | 'RECEIVED_IN_THEATRE' | 'IN_THEATRE' | 'PROCEDURE_COMPLETED' | 'IN_RECOVERY' | 'RETURNED_TO_WARD' | 'CANCELLED';

export type TimedItemDurationUnit = 'ONE_TIME' | 'MINUTE' | 'HOUR' | 'DAY';

export type TransferRequestStatus = 'PENDING' | 'ACCEPTED' | 'CANCELLED';

export type CollectingCentreBillingType = 'AGENT_BILLING' | 'HOSPITAL_BILLING';

export type PatientInvestigationStatus = 'ORDERED' | 'SAMPLE_GENERATED' | 'SAMPLE_COLLECTED' | 'SAMPLE_SENT' | 'SAMPLE_ACCEPTED' | 'SAMPLE_REJECTED' | 'SAMPLE_REVERTED' | 'SAMPLE_RESENT' | 'SAMPLE_RECOLLECTED' | 'SAMPLE_INTERFACED' | 'SAMPLE_APPROVED' | 'SAMPLE_REPEATED' | 'SAMPLE_APPROVED_AND_REPEATED' | 'REPORT_PRINTED' | 'REPORT_DISTRIBUTED' | 'REPORT_REACHED_COLLECTING_CENTRE' | 'REPORT_HANDED_OVER' | 'REPORT_CREATED' | 'REPORT_APPROVED' | 'SAMPLE_SENT_TO_OUTLAB' | 'SAMPLE_RECOLLECTION_REQUESTED' | 'SAMPLE_RECOLLECTION_PENDING' | 'SAMPLE_RECOLLECTION_COMPLETE' | 'SAMPLE_REGENERATED' | 'SEPARATE_AND_SAMPLE_GENERATED' | 'SENT_SAMPLE_RETRIEVING' | 'SAMPLE_SENT_TO_INTERNAL_LAB';

export type Priority = 'Stat' | 'Asap' | 'Routeine' | 'DELAYED' | 'Other' | 'NORMAL' | 'HIGH' | 'URGENT' | 'CRITICAL';

export type SearchDateType = 'ORDERED_DATE' | 'SAMPLE_GENERATED_DATE' | 'SAMPLE_COLLECTED_DATE' | 'SAMPLE_SENT_DATE' | 'SAMPLE_ACCEPTED_DATE' | 'REPORT_AUTHORIZED' | 'REPORT_PRINTED';

export type ComponentDataType = 'Short_Text' | 'Long_Text' | 'Long' | 'Integer' | 'Short' | 'Double' | 'Coded_Item' | 'Boolean' | 'Byte_Array' | 'Date';

export type ComponentPresentationType = 'Input_text' | 'Input_text_Area' | 'Input_Number' | 'MultiSelectListBox' | 'Rating' | 'SelectBooleanButton' | 'SelectBooleanCheckBox' | 'SelectOneRadio' | 'SelectCheckBoxMenu' | 'SelectOneMenu' | 'SelectOneListBox' | 'SelectManyButton' | 'Signature' | 'Slider' | 'Spinner' | 'TextEditor' | 'ToggleSwitch' | 'TriStateCheckBox' | 'AutoComplete' | 'Calendar' | 'DataEntryForm';

export interface WebLanguage {
  id: number | null;
  name: string | null;
  code: string | null;
  retired: boolean;
  orderNo: number;
  defaultLanguage: boolean;
}

export interface WebTemplate {
  id: number | null;
  name: string | null;
  description: string | null;
  css: string | null;
  js: string | null;
  defaultTemplate: boolean;
  cached: boolean;
}

export type ItemScope = 'INVESTIGATION' | 'SERVICE' | 'INWARD_SERVICE';
