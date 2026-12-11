package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.InstitutionLabSumeryController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.table.String1Value1;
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
public class RhInstitutionLabSumeryControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<InstitutionLabSumeryController> institutionLabSumeryControllerProvider;

    public RhInstitutionLabSumeryControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<InstitutionLabSumeryController> institutionLabSumeryControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.institutionLabSumeryControllerProvider = institutionLabSumeryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/toDate")
    public ResponseEntity<Date> apiInstitutionlabsumerycontrollerTodate() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/totalBill")
    public ResponseEntity<Double> apiInstitutionlabsumerycontrollerTotalbill() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBill());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/paymentMethord")
    public ResponseEntity<PaymentMethod[]> apiInstitutionlabsumerycontrollerPaymentmethord() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethord());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/labHandover")
    public ResponseEntity<Double> apiInstitutionlabsumerycontrollerLabhandover() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLabHandover());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/profTot")
    public ResponseEntity<Double> apiInstitutionlabsumerycontrollerProftot() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getProfTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/totalRef")
    public ResponseEntity<Double> apiInstitutionlabsumerycontrollerTotalref() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRef());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/netTot")
    public ResponseEntity<Double> apiInstitutionlabsumerycontrollerNettot() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionLabSumeryController/listAllPatientInvestigations")
    public ResponseEntity<Void> apiInstitutionlabsumerycontrollerListallpatientinvestigations(@RequestBody InstitutionLabSumeryControllerListAllPatientInvestigationsRequest body) {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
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
        bean.setTxtSearch(body.txtSearch());
        bean.listAllPatientInvestigations();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionLabSumeryControllerListAllPatientInvestigationsRequest(String fromDate, String toDate, String txtSearch) {}

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/netTotal")
    public ResponseEntity<Double> apiInstitutionlabsumerycontrollerNettotal() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/totalCan")
    public ResponseEntity<Double> apiInstitutionlabsumerycontrollerTotalcan() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCan());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionLabSumeryController/createPatientInvestigaationList")
    public ResponseEntity<Void> apiInstitutionlabsumerycontrollerCreatepatientinvestigaationlist(@RequestBody InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest body) {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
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
        bean.setTxtSearch(body.txtSearch());
        bean.createPatientInvestigaationList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionLabSumeryControllerCreatePatientInvestigaationListRequest(String fromDate, String toDate, String txtSearch) {}

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/string1Value1s")
    public ResponseEntity<List<InstitutionLabSumeryControllerString1Value1sView>> apiInstitutionlabsumerycontrollerString1value1s() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getString1Value1s();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInstitutionLabSumeryControllerString1Value1sView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InstitutionLabSumeryControllerString1Value1sView(String string, double value) {}

    private static InstitutionLabSumeryControllerString1Value1sView toInstitutionLabSumeryControllerString1Value1sView(String1Value1 source) {
        return source == null ? null : new InstitutionLabSumeryControllerString1Value1sView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/fromDate")
    public ResponseEntity<Date> apiInstitutionlabsumerycontrollerFromdate() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInstitutionlabsumerycontrollerPaymentmethod() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/txtSearch")
    public ResponseEntity<String> apiInstitutionlabsumerycontrollerTxtsearch() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTxtSearch());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InstitutionLabSumeryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionLabSumeryController/disTot")
    public ResponseEntity<Double> apiInstitutionlabsumerycontrollerDistot() {
        InstitutionLabSumeryController bean = institutionLabSumeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDisTot());
    }
}
