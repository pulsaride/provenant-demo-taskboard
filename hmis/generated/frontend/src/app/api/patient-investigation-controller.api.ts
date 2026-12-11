// Typed client of the REST endpoints that replace the JSF backing bean `patientInvestigationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectingCentreBillingType, PatientInvestigationControllerInvestSummeryView, PatientInvestigationControllerListPatientSamplesDTORequest, PatientInvestigationControllerListPatientSamplesRequest, PatientInvestigationControllerMarkSelectedAsReceivedRequest, PatientInvestigationControllerMarkYetToReceiveOnesRequest, PatientInvestigationControllerSampleDTOListView, PatientInvestigationControllerSampleTubeLabelsView, PatientInvestigationControllerSentRequestToAnalyzerRequest, PatientInvestigationControllerSentRequestToDeleteToAnalyzerRequest, PatientInvestigationControllerStopSendingRequestToAnalyzerRequest, PatientInvestigationStatus, Priority, SearchDateType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientInvestigationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientInvestigationController/ccFeeTotal */
  getCcFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/ccFeeTotal');
  }

  /** GET /api/patientInvestigationController/collectingCentreBillingType */
  getCollectingCentreBillingType(): Observable<CollectingCentreBillingType> {
    return this.http.get<CollectingCentreBillingType>('/api/patientInvestigationController/collectingCentreBillingType');
  }

  /** GET /api/patientInvestigationController/collectingCentreBillingTypes */
  getCollectingCentreBillingTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/patientInvestigationController/collectingCentreBillingTypes');
  }

  /** GET /api/patientInvestigationController/comments */
  getComments(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/comments');
  }

  /** GET /api/patientInvestigationController/discountTotal */
  getDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/discountTotal');
  }

  /** GET /api/patientInvestigationController/externalDoctor */
  getExternalDoctor(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/externalDoctor');
  }

  /** GET /api/patientInvestigationController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/fromDate');
  }

  /** GET /api/patientInvestigationController/fromId */
  getFromId(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/fromId');
  }

  /** GET /api/patientInvestigationController/grossFeeTotal */
  getGrossFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/grossFeeTotal');
  }

  /** GET /api/patientInvestigationController/hospitalFeeTotal */
  getHospitalFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/hospitalFeeTotal');
  }

  /** GET /api/patientInvestigationController/inputBillId */
  getInputBillId(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/inputBillId');
  }

  /** GET /api/patientInvestigationController/investSummery */
  getInvestSummery(): Observable<PatientInvestigationControllerInvestSummeryView[]> {
    return this.http.get<PatientInvestigationControllerInvestSummeryView[]>('/api/patientInvestigationController/investSummery');
  }

  /** GET /api/patientInvestigationController/investigationName */
  getInvestigationName(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/investigationName');
  }

  /** GET /api/patientInvestigationController/itemName */
  getItemName(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/itemName');
  }

  /** POST /api/patientInvestigationController/listPatientSamples */
  listPatientSamples(body: PatientInvestigationControllerListPatientSamplesRequest): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/listPatientSamples', body);
  }

  /** POST /api/patientInvestigationController/listPatientSamplesDTO */
  listPatientSamplesDTO(body: PatientInvestigationControllerListPatientSamplesDTORequest): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/listPatientSamplesDTO', body);
  }

  /** POST /api/patientInvestigationController/markSelectedAsReceived */
  markSelectedAsReceived(body: PatientInvestigationControllerMarkSelectedAsReceivedRequest): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/markSelectedAsReceived', body);
  }

  /** POST /api/patientInvestigationController/markYetToReceiveOnes */
  markYetToReceiveOnes(body: PatientInvestigationControllerMarkYetToReceiveOnesRequest): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/markYetToReceiveOnes', body);
  }

  /** POST /api/patientInvestigationController/navigateToAcceptSamples */
  navigateToAcceptSamples(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToAcceptSamples', null);
  }

  /** POST /api/patientInvestigationController/navigateToCollectSamples */
  navigateToCollectSamples(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToCollectSamples', null);
  }

  /** POST /api/patientInvestigationController/navigateToCreatePatientReportBypassingSampleProcess */
  navigateToCreatePatientReportBypassingSampleProcess(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToCreatePatientReportBypassingSampleProcess', null);
  }

  /** POST /api/patientInvestigationController/navigateToDivideSamples */
  navigateToDivideSamples(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToDivideSamples', null);
  }

  /** POST /api/patientInvestigationController/navigateToGenerateBarcodes */
  navigateToGenerateBarcodes(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToGenerateBarcodes', null);
  }

  /** POST /api/patientInvestigationController/navigateToGenerateBarcodesForLab */
  navigateToGenerateBarcodesForLab(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToGenerateBarcodesForLab', null);
  }

  /** POST /api/patientInvestigationController/navigateToLabBillItemList */
  navigateToLabBillItemList(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToLabBillItemList', null);
  }

  /** POST /api/patientInvestigationController/navigateToManageInvestigation */
  navigateToManageInvestigation(params: { patientInvestigationId: number }): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToManageInvestigation', null, { params: query(params) });
  }

  /** POST /api/patientInvestigationController/navigateToRejectSamples */
  navigateToRejectSamples(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToRejectSamples', null);
  }

  /** POST /api/patientInvestigationController/navigateToRevertSamples */
  navigateToRevertSamples(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToRevertSamples', null);
  }

  /** POST /api/patientInvestigationController/navigateToSentToLab */
  navigateToSentToLab(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToSentToLab', null);
  }

  /** POST /api/patientInvestigationController/navigateToTestHistory */
  navigateToTestHistory(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToTestHistory', null);
  }

  /** POST /api/patientInvestigationController/navigateToThePatientSampleList */
  navigateToThePatientSampleList(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/navigateToThePatientSampleList', null);
  }

  /** GET /api/patientInvestigationController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/netTotal');
  }

  /** GET /api/patientInvestigationController/patientInvestigationStatus */
  getPatientInvestigationStatus(): Observable<PatientInvestigationStatus> {
    return this.http.get<PatientInvestigationStatus>('/api/patientInvestigationController/patientInvestigationStatus');
  }

  /** GET /api/patientInvestigationController/patientName */
  getPatientName(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/patientName');
  }

  /** POST /api/patientInvestigationController/prepareSampleCollection */
  prepareSampleCollection(body: string): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/prepareSampleCollection', body);
  }

  /** GET /api/patientInvestigationController/printIndividualBarcodes */
  getPrintIndividualBarcodes(): Observable<boolean> {
    return this.http.get<boolean>('/api/patientInvestigationController/printIndividualBarcodes');
  }

  /** GET /api/patientInvestigationController/priority */
  getPriority(): Observable<Priority> {
    return this.http.get<Priority>('/api/patientInvestigationController/priority');
  }

  /** GET /api/patientInvestigationController/requestReCollected */
  getRequestReCollected(): Observable<boolean> {
    return this.http.get<boolean>('/api/patientInvestigationController/requestReCollected');
  }

  /** GET /api/patientInvestigationController/sampleCollectionCancelReason */
  getSampleCollectionCancelReason(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/sampleCollectionCancelReason');
  }

  /** GET /api/patientInvestigationController/sampleDTOList */
  getSampleDTOList(): Observable<PatientInvestigationControllerSampleDTOListView[]> {
    return this.http.get<PatientInvestigationControllerSampleDTOListView[]>('/api/patientInvestigationController/sampleDTOList');
  }

  /** GET /api/patientInvestigationController/sampleId */
  getSampleId(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/sampleId');
  }

  /** GET /api/patientInvestigationController/sampleRejectionComment */
  getSampleRejectionComment(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/sampleRejectionComment');
  }

  /** GET /api/patientInvestigationController/sampleSearchStrategy */
  getSampleSearchStrategy(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/sampleSearchStrategy');
  }

  /** POST /api/patientInvestigationController/sampleSeparateAndCreateNewSample */
  sampleSeparateAndCreateNewSample(body: string): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/sampleSeparateAndCreateNewSample', body);
  }

  /** GET /api/patientInvestigationController/sampleTubeLabels */
  getSampleTubeLabels(): Observable<PatientInvestigationControllerSampleTubeLabelsView[]> {
    return this.http.get<PatientInvestigationControllerSampleTubeLabelsView[]>('/api/patientInvestigationController/sampleTubeLabels');
  }

  /** GET /api/patientInvestigationController/sampledOutsideDate */
  getSampledOutsideDate(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/sampledOutsideDate');
  }

  /** GET /api/patientInvestigationController/searchDateType */
  getSearchDateType(): Observable<SearchDateType> {
    return this.http.get<SearchDateType>('/api/patientInvestigationController/searchDateType');
  }

  /** GET /api/patientInvestigationController/selectText */
  getSelectText(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/selectText');
  }

  /** POST /api/patientInvestigationController/sentRequestToAnalyzer */
  sentRequestToAnalyzer(body: PatientInvestigationControllerSentRequestToAnalyzerRequest): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/sentRequestToAnalyzer', body);
  }

  /** POST /api/patientInvestigationController/sentRequestToDeleteToAnalyzer */
  sentRequestToDeleteToAnalyzer(body: PatientInvestigationControllerSentRequestToDeleteToAnalyzerRequest): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/sentRequestToDeleteToAnalyzer', body);
  }

  /** GET /api/patientInvestigationController/staffFeeTotal */
  getStaffFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/staffFeeTotal');
  }

  /** POST /api/patientInvestigationController/stopSendingRequestToAnalyzer */
  stopSendingRequestToAnalyzer(body: PatientInvestigationControllerStopSendingRequestToAnalyzerRequest): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/stopSendingRequestToAnalyzer', body);
  }

  /** GET /api/patientInvestigationController/testDetails */
  getTestDetails(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/testDetails');
  }

  /** GET /api/patientInvestigationController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/toDate');
  }

  /** GET /api/patientInvestigationController/toId */
  getToId(): Observable<number> {
    return this.http.get<number>('/api/patientInvestigationController/toId');
  }

  /** POST /api/patientInvestigationController/toPrintWorksheets */
  toPrintWorksheets(): Observable<void> {
    return this.http.post<void>('/api/patientInvestigationController/toPrintWorksheets', null);
  }

  /** GET /api/patientInvestigationController/type */
  getType(): Observable<string> {
    return this.http.get<string>('/api/patientInvestigationController/type');
  }
}
