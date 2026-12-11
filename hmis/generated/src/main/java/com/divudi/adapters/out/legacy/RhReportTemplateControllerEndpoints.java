package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.analytics.ReportTemplateController;
import com.divudi.domain.core.data.analytics.ReportTemplateType;
import com.divudi.core.entity.ReportTemplate;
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
public class RhReportTemplateControllerEndpoints {

    private final ObjectProvider<ReportTemplateController> reportTemplateControllerProvider;

    public RhReportTemplateControllerEndpoints(ObjectProvider<ReportTemplateController> reportTemplateControllerProvider) {
        this.reportTemplateControllerProvider = reportTemplateControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportTemplateController/navigateToEditReportTemplate")
    public ResponseEntity<Void> apiReporttemplatecontrollerNavigatetoeditreporttemplate() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        bean.navigateToEditReportTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportTemplateController/navigateToAddNewReportTemplate")
    public ResponseEntity<Void> apiReporttemplatecontrollerNavigatetoaddnewreporttemplate() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        bean.navigateToAddNewReportTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportTemplateController/reportTemplateTypes")
    public ResponseEntity<List<Map<String, String>>> apiReporttemplatecontrollerReporttemplatetypes() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        var optionSource = bean.getReportTemplateTypes();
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

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportTemplateController/toDate")
    public ResponseEntity<Date> apiReporttemplatecontrollerTodate() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportTemplateController/fromDate")
    public ResponseEntity<Date> apiReporttemplatecontrollerFromdate() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportTemplateController/navigateToGenerateReport")
    public ResponseEntity<Void> apiReporttemplatecontrollerNavigatetogeneratereport() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        bean.navigateToGenerateReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportTemplateController/date")
    public ResponseEntity<Date> apiReporttemplatecontrollerDate() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportTemplateController/items")
    public ResponseEntity<List<ReportTemplateControllerItemsView>> apiReporttemplatecontrollerItems() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        List<ReportTemplate> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReportTemplateControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReportTemplateControllerItemsView(String code, String description, Long id, String name) {}

    private static ReportTemplateControllerItemsView toReportTemplateControllerItemsView(ReportTemplate source) {
        return source == null ? null : new ReportTemplateControllerItemsView(source.getCode(), source.getDescription(), source.getId(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.analytics.ReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reportTemplateController/navigateToReportTemplateList")
    public ResponseEntity<Void> apiReporttemplatecontrollerNavigatetoreporttemplatelist() {
        ReportTemplateController bean = reportTemplateControllerProvider.getObject();
        bean.navigateToReportTemplateList();
        return ResponseEntity.noContent().build();
    }
}
