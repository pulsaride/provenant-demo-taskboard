package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.InvestigationMonthSummeryOwnControllerSession;
import com.divudi.adapters.out.legacy.bean.report.InvestigationMonthSummeryOwnControllerSession.BillListTotal;
import com.divudi.domain.core.data.BillType;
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
public class RhInvestigationMonthSummeryOwnControllerSessionEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<InvestigationMonthSummeryOwnControllerSession> investigationMonthSummeryOwnControllerSessionProvider;

    public RhInvestigationMonthSummeryOwnControllerSessionEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<InvestigationMonthSummeryOwnControllerSession> investigationMonthSummeryOwnControllerSessionProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.investigationMonthSummeryOwnControllerSessionProvider = investigationMonthSummeryOwnControllerSessionProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/billlistTotal")
    public ResponseEntity<InvestigationMonthSummeryOwnControllerSessionBilllistTotalView> apiInvestigationmonthsummeryowncontrollersessionBilllisttotal() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(toInvestigationMonthSummeryOwnControllerSessionBilllistTotalView(bean.getBilllistTotal()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InvestigationMonthSummeryOwnControllerSessionBilllistTotalView(double netTotal) {}

    private static InvestigationMonthSummeryOwnControllerSessionBilllistTotalView toInvestigationMonthSummeryOwnControllerSessionBilllistTotalView(BillListTotal source) {
        return source == null ? null : new InvestigationMonthSummeryOwnControllerSessionBilllistTotalView(source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationMonthSummeryOwnControllerSession/createItemNewChangesSummery")
    public ResponseEntity<Void> apiInvestigationmonthsummeryowncontrollersessionCreateitemnewchangessummery(@RequestBody InvestigationMonthSummeryOwnControllerSessionCreateItemNewChangesSummeryRequest body) {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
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
        bean.createItemNewChangesSummery();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationMonthSummeryOwnControllerSessionCreateItemNewChangesSummeryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/countTotal2")
    public ResponseEntity<Long> apiInvestigationmonthsummeryowncontrollersessionCounttotal2() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getCountTotal2());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationMonthSummeryOwnControllerSession/listnerSummeryTpe")
    public ResponseEntity<Void> apiInvestigationmonthsummeryowncontrollersessionListnersummerytpe(@RequestBody String body) {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        bean.setSummeryType(body);
        bean.listnerSummeryTpe();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/billTypeByInvestigation")
    public ResponseEntity<List<Map<String, String>>> apiInvestigationmonthsummeryowncontrollersessionBilltypebyinvestigation() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        var optionSource = bean.getBillTypeByInvestigation();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationMonthSummeryOwnControllerSession/createInvestigationTable")
    public ResponseEntity<Void> apiInvestigationmonthsummeryowncontrollersessionCreateinvestigationtable() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        bean.createInvestigationTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/summeryType")
    public ResponseEntity<String> apiInvestigationmonthsummeryowncontrollersessionSummerytype() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getSummeryType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/billType")
    public ResponseEntity<BillType> apiInvestigationmonthsummeryowncontrollersessionBilltype() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/grantTotal")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollersessionGranttotal() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getGrantTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/totalCount")
    public ResponseEntity<Long> apiInvestigationmonthsummeryowncontrollersessionTotalcount() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationMonthSummeryOwnControllerSession/createInvestigationExistTable")
    public ResponseEntity<Void> apiInvestigationmonthsummeryowncontrollersessionCreateinvestigationexisttable() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        bean.createInvestigationExistTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/totalType")
    public ResponseEntity<String> apiInvestigationmonthsummeryowncontrollersessionTotaltype() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getTotalType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/itemValue")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollersessionItemvalue() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getItemValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/toDate")
    public ResponseEntity<Date> apiInvestigationmonthsummeryowncontrollersessionTodate() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationMonthSummeryOwnControllerSession/clearList")
    public ResponseEntity<Void> apiInvestigationmonthsummeryowncontrollersessionClearlist() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        bean.clearList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnControllerSession (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationMonthSummeryOwnControllerSession/fromDate")
    public ResponseEntity<Date> apiInvestigationmonthsummeryowncontrollersessionFromdate() {
        InvestigationMonthSummeryOwnControllerSession bean = investigationMonthSummeryOwnControllerSessionProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
