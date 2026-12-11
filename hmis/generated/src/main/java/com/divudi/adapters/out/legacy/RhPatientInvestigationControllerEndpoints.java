package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.core.data.dto.SampleDTO;
import com.divudi.domain.core.data.lab.CollectingCentreBillingType;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.domain.core.data.lab.Priority;
import com.divudi.domain.core.data.lab.SampleTubeLabel;
import com.divudi.domain.core.data.lab.SearchDateType;
import com.divudi.core.entity.lab.Investigation;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientInvestigationControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<PatientInvestigationController> patientInvestigationControllerProvider;

    public RhPatientInvestigationControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<PatientInvestigationController> patientInvestigationControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.patientInvestigationControllerProvider = patientInvestigationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/sampleSeparateAndCreateNewSample")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerSampleseparateandcreatenewsample(@RequestBody String body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.setComments(body);
        bean.sampleSeparateAndCreateNewSample();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/selectText")
    public ResponseEntity<String> apiPatientinvestigationcontrollerSelecttext() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectText());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToGenerateBarcodesForLab")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetogeneratebarcodesforlab() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToGenerateBarcodesForLab();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/fromDate")
    public ResponseEntity<Date> apiPatientinvestigationcontrollerFromdate() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/discountTotal")
    public ResponseEntity<Double> apiPatientinvestigationcontrollerDiscounttotal() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/priority")
    public ResponseEntity<Priority> apiPatientinvestigationcontrollerPriority() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPriority());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/listPatientSamplesDTO")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerListpatientsamplesdto(@RequestBody PatientInvestigationControllerListPatientSamplesDTORequest body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.listPatientSamplesDTO();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientInvestigationControllerListPatientSamplesDTORequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientInvestigationController/navigateToManageInvestigation")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetomanageinvestigation(@RequestParam(name = "patientInvestigationId", required = true) Long patientInvestigationId) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToManageInvestigation(patientInvestigationId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/markSelectedAsReceived")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerMarkselectedasreceived(@RequestBody PatientInvestigationControllerMarkSelectedAsReceivedRequest body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.markSelectedAsReceived();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientInvestigationControllerMarkSelectedAsReceivedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/toPrintWorksheets")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerToprintworksheets() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.toPrintWorksheets();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/staffFeeTotal")
    public ResponseEntity<Double> apiPatientinvestigationcontrollerStafffeetotal() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStaffFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/collectingCentreBillingType")
    public ResponseEntity<CollectingCentreBillingType> apiPatientinvestigationcontrollerCollectingcentrebillingtype() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCollectingCentreBillingType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/toDate")
    public ResponseEntity<Date> apiPatientinvestigationcontrollerTodate() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/sampleTubeLabels")
    public ResponseEntity<List<PatientInvestigationControllerSampleTubeLabelsView>> apiPatientinvestigationcontrollerSampletubelabels() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        List<SampleTubeLabel> legacyItems = bean.getSampleTubeLabels();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientInvestigationControllerSampleTubeLabelsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientInvestigationControllerSampleTubeLabelsView(String barcode, String textAboveBarcode, String textBelowBarcode) {}

    private static PatientInvestigationControllerSampleTubeLabelsView toPatientInvestigationControllerSampleTubeLabelsView(SampleTubeLabel source) {
        return source == null ? null : new PatientInvestigationControllerSampleTubeLabelsView(source.getBarcode(), source.getTextAboveBarcode(), source.getTextBelowBarcode());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToRevertSamples")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetorevertsamples() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToRevertSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientInvestigationController/navigateToTestHistory")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetotesthistory() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToTestHistory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToDivideSamples")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetodividesamples() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToDivideSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToCollectSamples")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetocollectsamples() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToCollectSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/itemName")
    public ResponseEntity<String> apiPatientinvestigationcontrollerItemname() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/sampleDTOList")
    public ResponseEntity<List<PatientInvestigationControllerSampleDTOListView>> apiPatientinvestigationcontrollerSampledtolist() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        List<SampleDTO> legacyItems = bean.getSampleDTOList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientInvestigationControllerSampleDTOListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientInvestigationControllerSampleDTOListView(String analyzerName, String billNumber, Long id, String patientName, String sampleDate, Long sampleId) {}

    private static PatientInvestigationControllerSampleDTOListView toPatientInvestigationControllerSampleDTOListView(SampleDTO source) {
        return source == null ? null : new PatientInvestigationControllerSampleDTOListView(source.getAnalyzerName(), source.getBillNumber(), source.getId(), source.getPatientName(), source.getSampleDate() == null ? "" : String.valueOf(source.getSampleDate()), source.getSampleId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/patientName")
    public ResponseEntity<String> apiPatientinvestigationcontrollerPatientname() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/sentRequestToAnalyzer")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerSentrequesttoanalyzer(@RequestBody PatientInvestigationControllerSentRequestToAnalyzerRequest body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.sentRequestToAnalyzer();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientInvestigationControllerSentRequestToAnalyzerRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientInvestigationController/navigateToThePatientSampleList")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetothepatientsamplelist() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToThePatientSampleList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/fromId")
    public ResponseEntity<Long> apiPatientinvestigationcontrollerFromid() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientInvestigationController/printIndividualBarcodes")
    public ResponseEntity<Boolean> apiPatientinvestigationcontrollerPrintindividualbarcodes() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintIndividualBarcodes());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/sentRequestToDeleteToAnalyzer")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerSentrequesttodeletetoanalyzer(@RequestBody PatientInvestigationControllerSentRequestToDeleteToAnalyzerRequest body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.sentRequestToDeleteToAnalyzer();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientInvestigationControllerSentRequestToDeleteToAnalyzerRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/sampleSearchStrategy")
    public ResponseEntity<String> apiPatientinvestigationcontrollerSamplesearchstrategy() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampleSearchStrategy());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToAcceptSamples")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetoacceptsamples() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToAcceptSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/searchDateType")
    public ResponseEntity<SearchDateType> apiPatientinvestigationcontrollerSearchdatetype() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchDateType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/inputBillId")
    public ResponseEntity<String> apiPatientinvestigationcontrollerInputbillid() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInputBillId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/hospitalFeeTotal")
    public ResponseEntity<Double> apiPatientinvestigationcontrollerHospitalfeetotal() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHospitalFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/comments")
    public ResponseEntity<String> apiPatientinvestigationcontrollerComments() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComments());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/patientInvestigationStatus")
    public ResponseEntity<PatientInvestigationStatus> apiPatientinvestigationcontrollerPatientinvestigationstatus() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientInvestigationStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/toId")
    public ResponseEntity<Long> apiPatientinvestigationcontrollerToid() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientInvestigationController/sampleRejectionComment")
    public ResponseEntity<String> apiPatientinvestigationcontrollerSamplerejectioncomment() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampleRejectionComment());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToGenerateBarcodes")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetogeneratebarcodes() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToGenerateBarcodes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/investigationName")
    public ResponseEntity<String> apiPatientinvestigationcontrollerInvestigationname() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvestigationName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/listPatientSamples")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerListpatientsamples(@RequestBody PatientInvestigationControllerListPatientSamplesRequest body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.listPatientSamples();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientInvestigationControllerListPatientSamplesRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/ccFeeTotal")
    public ResponseEntity<Double> apiPatientinvestigationcontrollerCcfeetotal() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/grossFeeTotal")
    public ResponseEntity<Double> apiPatientinvestigationcontrollerGrossfeetotal() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrossFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientInvestigationController/navigateToCreatePatientReportBypassingSampleProcess")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetocreatepatientreportbypassingsampleprocess() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToCreatePatientReportBypassingSampleProcess();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/prepareSampleCollection")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerPreparesamplecollection(@RequestBody String body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.setInputBillId(body);
        bean.prepareSampleCollection();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToRejectSamples")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetorejectsamples() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToRejectSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/stopSendingRequestToAnalyzer")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerStopsendingrequesttoanalyzer(@RequestBody PatientInvestigationControllerStopSendingRequestToAnalyzerRequest body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.stopSendingRequestToAnalyzer();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientInvestigationControllerStopSendingRequestToAnalyzerRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/type")
    public ResponseEntity<String> apiPatientinvestigationcontrollerType() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/investSummery")
    public ResponseEntity<List<PatientInvestigationControllerInvestSummeryView>> apiPatientinvestigationcontrollerInvestsummery() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        List<Investigation> legacyItems = bean.getInvestSummery();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientInvestigationControllerInvestSummeryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientInvestigationControllerInvestSummeryView(String code, String name) {}

    private static PatientInvestigationControllerInvestSummeryView toPatientInvestigationControllerInvestSummeryView(Investigation source) {
        return source == null ? null : new PatientInvestigationControllerInvestSummeryView(source.getCode(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/sampleId")
    public ResponseEntity<Long> apiPatientinvestigationcontrollerSampleid() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampleId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/netTotal")
    public ResponseEntity<Double> apiPatientinvestigationcontrollerNettotal() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/testDetails")
    public ResponseEntity<String> apiPatientinvestigationcontrollerTestdetails() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTestDetails());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToSentToLab")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetosenttolab() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToSentToLab();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientInvestigationController/sampledOutsideDate")
    public ResponseEntity<Date> apiPatientinvestigationcontrollerSampledoutsidedate() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampledOutsideDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/navigateToLabBillItemList")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerNavigatetolabbillitemlist() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        bean.navigateToLabBillItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/sampleCollectionCancelReason")
    public ResponseEntity<String> apiPatientinvestigationcontrollerSamplecollectioncancelreason() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampleCollectionCancelReason());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientInvestigationController/requestReCollected")
    public ResponseEntity<Boolean> apiPatientinvestigationcontrollerRequestrecollected() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isRequestReCollected());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientInvestigationController/markYetToReceiveOnes")
    public ResponseEntity<Void> apiPatientinvestigationcontrollerMarkyettoreceiveones(@RequestBody PatientInvestigationControllerMarkYetToReceiveOnesRequest body) {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setSelectText(body.selectText());
        bean.setToDate(dateValueToDate);
        bean.markYetToReceiveOnes();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientInvestigationControllerMarkYetToReceiveOnesRequest(String fromDate, String selectText, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/collectingCentreBillingTypes")
    public ResponseEntity<List<Map<String, String>>> apiPatientinvestigationcontrollerCollectingcentrebillingtypes() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        var optionSource = bean.getCollectingCentreBillingTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientInvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientInvestigationController/externalDoctor")
    public ResponseEntity<String> apiPatientinvestigationcontrollerExternaldoctor() {
        PatientInvestigationController bean = patientInvestigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getExternalDoctor());
    }
}
