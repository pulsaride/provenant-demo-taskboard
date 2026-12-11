package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.ReportFormatController;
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
public class RhReportFormatControllerEndpoints {

    private final ObjectProvider<ReportFormatController> reportFormatControllerProvider;

    public RhReportFormatControllerEndpoints(ObjectProvider<ReportFormatController> reportFormatControllerProvider) {
        this.reportFormatControllerProvider = reportFormatControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.ReportFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reportFormatController/fileUrl")
    public ResponseEntity<String> apiReportformatcontrollerFileurl() {
        ReportFormatController bean = reportFormatControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFileUrl());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.ReportFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reportFormatController/navigateToReportTemplateImageUpload")
    public ResponseEntity<Void> apiReportformatcontrollerNavigatetoreporttemplateimageupload() {
        ReportFormatController bean = reportFormatControllerProvider.getObject();
        bean.navigateToReportTemplateImageUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.ReportFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportFormatController/items")
    public ResponseEntity<List<Map<String, String>>> apiReportformatcontrollerItems() {
        ReportFormatController bean = reportFormatControllerProvider.getObject();
        var optionSource = bean.getItems();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.lab.ReportFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportFormatController/viewImageType")
    public ResponseEntity<String> apiReportformatcontrollerViewimagetype() {
        ReportFormatController bean = reportFormatControllerProvider.getObject();
        return ResponseEntity.ok(bean.getViewImageType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.ReportFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportFormatController/uploadPage")
    public ResponseEntity<Integer> apiReportformatcontrollerUploadpage() {
        ReportFormatController bean = reportFormatControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUploadPage());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.ReportFormatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportFormatController/uploadPageChoices")
    public ResponseEntity<List<Integer>> apiReportformatcontrollerUploadpagechoices() {
        ReportFormatController bean = reportFormatControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUploadPageChoices());
    }
}
