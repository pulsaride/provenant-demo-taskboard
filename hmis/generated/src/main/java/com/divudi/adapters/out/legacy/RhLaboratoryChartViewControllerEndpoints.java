package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.lab.LaboratoryChartViewController;
import com.divudi.core.data.dto.InvestigationDTO;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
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
public class RhLaboratoryChartViewControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<LaboratoryChartViewController> laboratoryChartViewControllerProvider;

    public RhLaboratoryChartViewControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<LaboratoryChartViewController> laboratoryChartViewControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.laboratoryChartViewControllerProvider = laboratoryChartViewControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryChartViewController/investigationList")
    public ResponseEntity<List<LaboratoryChartViewControllerInvestigationListView>> apiLaboratorychartviewcontrollerInvestigationlist() {
        LaboratoryChartViewController bean = laboratoryChartViewControllerProvider.getObject();
        List<InvestigationDTO> legacyItems = bean.getInvestigationList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLaboratoryChartViewControllerInvestigationListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LaboratoryChartViewControllerInvestigationListView(Long count, Long id, String name) {}

    private static LaboratoryChartViewControllerInvestigationListView toLaboratoryChartViewControllerInvestigationListView(InvestigationDTO source) {
        return source == null ? null : new LaboratoryChartViewControllerInvestigationListView(source.getCount(), source.getId(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryChartViewController/patient")
    public ResponseEntity<LaboratoryChartViewControllerPatientView> apiLaboratorychartviewcontrollerPatient() {
        LaboratoryChartViewController bean = laboratoryChartViewControllerProvider.getObject();
        return ResponseEntity.ok(toLaboratoryChartViewControllerPatientView(bean.getPatient()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LaboratoryChartViewControllerPatientView(LaboratoryChartViewControllerPatientPersonView person) {}

    private static LaboratoryChartViewControllerPatientView toLaboratoryChartViewControllerPatientView(Patient source) {
        return source == null ? null : new LaboratoryChartViewControllerPatientView(source.getPerson() == null ? null : toLaboratoryChartViewControllerPatientPersonView(source.getPerson()));
    }

    public record LaboratoryChartViewControllerPatientPersonView(String nameWithTitle) {}

    private static LaboratoryChartViewControllerPatientPersonView toLaboratoryChartViewControllerPatientPersonView(Person source) {
        return source == null ? null : new LaboratoryChartViewControllerPatientPersonView(source.getNameWithTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryChartViewController/lineModel")
    public ResponseEntity<String> apiLaboratorychartviewcontrollerLinemodel() {
        LaboratoryChartViewController bean = laboratoryChartViewControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLineModel());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryChartViewController/fromDate")
    public ResponseEntity<Date> apiLaboratorychartviewcontrollerFromdate() {
        LaboratoryChartViewController bean = laboratoryChartViewControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryChartViewController/toDate")
    public ResponseEntity<Date> apiLaboratorychartviewcontrollerTodate() {
        LaboratoryChartViewController bean = laboratoryChartViewControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryChartViewController/processInvestigationsInPatient")
    public ResponseEntity<Void> apiLaboratorychartviewcontrollerProcessinvestigationsinpatient(@RequestBody LaboratoryChartViewControllerProcessInvestigationsInPatientRequest body) {
        LaboratoryChartViewController bean = laboratoryChartViewControllerProvider.getObject();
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
        bean.processInvestigationsInPatient();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LaboratoryChartViewControllerProcessInvestigationsInPatientRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryChartViewController/navigateToPatientList")
    public ResponseEntity<Void> apiLaboratorychartviewcontrollerNavigatetopatientlist(@RequestBody LaboratoryChartViewControllerNavigateToPatientListRequest body) {
        LaboratoryChartViewController bean = laboratoryChartViewControllerProvider.getObject();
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
        bean.navigateToPatientList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LaboratoryChartViewControllerNavigateToPatientListRequest(String fromDate, String toDate) {}
}
