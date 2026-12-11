package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.AreaController;
import com.divudi.bean.common.SmsController;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.dto.SmsDTO;
import com.divudi.core.entity.Sms;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSmsControllerEndpoints {

    private final ObjectProvider<AreaController> areaControllerProvider;
    private final ObjectProvider<SmsController> smsControllerProvider;

    public RhSmsControllerEndpoints(ObjectProvider<AreaController> areaControllerProvider, ObjectProvider<SmsController> smsControllerProvider) {
        this.areaControllerProvider = areaControllerProvider;
        this.smsControllerProvider = smsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/ageFrom")
    public ResponseEntity<Integer> apiSmscontrollerAgefrom() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAgeFrom());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/smsNumbersInput")
    public ResponseEntity<String> apiSmscontrollerSmsnumbersinput() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSmsNumbersInput());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/smsController/sendSmsFromWeb")
    public ResponseEntity<Void> apiSmscontrollerSendsmsfromweb(@RequestBody SmsControllerSendSmsFromWebRequest body) {
        SmsController bean = smsControllerProvider.getObject();
        bean.setSmsMessage(body.smsMessage());
        bean.setSmsNumber(body.smsNumber());
        bean.sendSmsFromWeb();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SmsControllerSendSmsFromWebRequest(String smsMessage, String smsNumber) {}

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/smsController/navigateToSendBulkSmsToNumbers")
    public ResponseEntity<Void> apiSmscontrollerNavigatetosendbulksmstonumbers() {
        SmsController bean = smsControllerProvider.getObject();
        bean.navigateToSendBulkSmsToNumbers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/fromDate")
    public ResponseEntity<Date> apiSmscontrollerFromdate() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/ageTo")
    public ResponseEntity<Integer> apiSmscontrollerAgeto() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAgeTo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/toDate")
    public ResponseEntity<Date> apiSmscontrollerTodate() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/smsController/navigateToSendBulkSmsToPatients")
    public ResponseEntity<Void> apiSmscontrollerNavigatetosendbulksmstopatients() {
        SmsController bean = smsControllerProvider.getObject();
        bean.navigateToSendBulkSmsToPatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/smsController/sendBulkSmsToNumbers")
    public ResponseEntity<Void> apiSmscontrollerSendbulksmstonumbers(@RequestBody SmsControllerSendBulkSmsToNumbersRequest body) {
        SmsController bean = smsControllerProvider.getObject();
        bean.setSmsMessage(body.smsMessage());
        bean.setSmsNumbersInput(body.smsNumbersInput());
        bean.sendBulkSmsToNumbers();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SmsControllerSendBulkSmsToNumbersRequest(String smsMessage, String smsNumbersInput) {}

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/smsNumber")
    public ResponseEntity<String> apiSmscontrollerSmsnumber() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSmsNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/selectedSms")
    public ResponseEntity<SmsControllerSelectedSmsView> apiSmscontrollerSelectedsms() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(toSmsControllerSelectedSmsView(bean.getSelectedSms()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SmsControllerSelectedSmsView(String receivedMessage) {}

    private static SmsControllerSelectedSmsView toSmsControllerSelectedSmsView(Sms source) {
        return source == null ? null : new SmsControllerSelectedSmsView(source.getReceivedMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/maxNumberToList")
    public ResponseEntity<Long> apiSmscontrollerMaxnumbertolist() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaxNumberToList());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/sex")
    public ResponseEntity<Sex> apiSmscontrollerSex() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSex());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/smsController/sendBulkSmsToPatients")
    public ResponseEntity<Void> apiSmscontrollerSendbulksmstopatients(@RequestBody SmsControllerSendBulkSmsToPatientsRequest body) {
        SmsController bean = smsControllerProvider.getObject();
        AreaController areaControllerBean = areaControllerProvider.getObject();
        var convertedArea = AreaEntityConverter.asObject(body.area(), areaControllerBean);
        bean.setAgeFrom(body.ageFrom());
        bean.setAgeTo(body.ageTo());
        bean.setArea(convertedArea);
        bean.setMaxNumberToList(body.maxNumberToList());
        bean.setSex(body.sex());
        bean.setSmsTemplate(body.smsTemplate());
        bean.sendBulkSmsToPatients();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SmsControllerSendBulkSmsToPatientsRequest(Integer ageFrom, Integer ageTo, String area, Long maxNumberToList, Sex sex, String smsTemplate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/smsDtoList")
    public ResponseEntity<List<SmsControllerSmsDtoListView>> apiSmscontrollerSmsdtolist() {
        SmsController bean = smsControllerProvider.getObject();
        List<SmsDTO> legacyItems = bean.getSmsDtoList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSmsControllerSmsDtoListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SmsControllerSmsDtoListView(String createdAt, String failureMessage, String message, String patientNameWithTitle, String recipient, @JsonInclude(JsonInclude.Include.NON_NULL) String sentAt, Long smsId, MessageType smsType, Boolean success) {}

    private static SmsControllerSmsDtoListView toSmsControllerSmsDtoListView(SmsDTO source) {
        return source == null ? null : new SmsControllerSmsDtoListView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getFailureMessage(), source.getMessage(), source.getPatientNameWithTitle(), source.getRecipient(), null, source.getSmsId(), source.getSmsType(), source.getSuccess());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/smsController/navigateToBillContactNumbers")
    public ResponseEntity<Void> apiSmscontrollerNavigatetobillcontactnumbers() {
        SmsController bean = smsControllerProvider.getObject();
        bean.navigateToBillContactNumbers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/smsMessage")
    public ResponseEntity<String> apiSmscontrollerSmsmessage() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSmsMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/smsController/navigateToSmsList")
    public ResponseEntity<Void> apiSmscontrollerNavigatetosmslist() {
        SmsController bean = smsControllerProvider.getObject();
        bean.navigateToSmsList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/smsController/searchPatientsForBulkSms")
    public ResponseEntity<Void> apiSmscontrollerSearchpatientsforbulksms(@RequestBody SmsControllerSearchPatientsForBulkSmsRequest body) {
        SmsController bean = smsControllerProvider.getObject();
        AreaController areaControllerBean = areaControllerProvider.getObject();
        var convertedArea = AreaEntityConverter.asObject(body.area(), areaControllerBean);
        bean.setAgeFrom(body.ageFrom());
        bean.setAgeTo(body.ageTo());
        bean.setArea(convertedArea);
        bean.setMaxNumberToList(body.maxNumberToList());
        bean.setSex(body.sex());
        bean.setSmsTemplate(body.smsTemplate());
        bean.searchPatientsForBulkSms();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SmsControllerSearchPatientsForBulkSmsRequest(Integer ageFrom, Integer ageTo, String area, Long maxNumberToList, Sex sex, String smsTemplate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/smsController/smsTemplate")
    public ResponseEntity<String> apiSmscontrollerSmstemplate() {
        SmsController bean = smsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSmsTemplate());
    }
}
