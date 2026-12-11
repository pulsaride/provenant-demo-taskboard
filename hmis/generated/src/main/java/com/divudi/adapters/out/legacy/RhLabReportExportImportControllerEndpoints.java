package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabReportExportImportController;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.InvestigationItemValueType;
import com.divudi.core.entity.lab.InvestigationItem;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhLabReportExportImportControllerEndpoints {

    private final ObjectProvider<LabReportExportImportController> labReportExportImportControllerProvider;

    public RhLabReportExportImportControllerEndpoints(ObjectProvider<LabReportExportImportController> labReportExportImportControllerProvider) {
        this.labReportExportImportControllerProvider = labReportExportImportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabReportExportImportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labReportExportImportController/uploadedSuccessItems")
    public ResponseEntity<List<LabReportExportImportControllerUploadedSuccessItemsView>> apiLabreportexportimportcontrollerUploadedsuccessitems() {
        LabReportExportImportController bean = labReportExportImportControllerProvider.getObject();
        List<InvestigationItem> legacyItems = bean.getUploadedSuccessItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabReportExportImportControllerUploadedSuccessItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabReportExportImportControllerUploadedSuccessItemsView(InvestigationItemType ixItemType, InvestigationItemValueType ixItemValueType, String name, boolean retired) {}

    private static LabReportExportImportControllerUploadedSuccessItemsView toLabReportExportImportControllerUploadedSuccessItemsView(InvestigationItem source) {
        return source == null ? null : new LabReportExportImportControllerUploadedSuccessItemsView(source.getIxItemType(), source.getIxItemValueType(), source.getName(), source.isRetired());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabReportExportImportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labReportExportImportController/makeNull")
    public ResponseEntity<Void> apiLabreportexportimportcontrollerMakenull() {
        LabReportExportImportController bean = labReportExportImportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
