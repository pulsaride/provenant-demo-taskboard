package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.QuickBookReportController;
import com.divudi.domain.core.data.dataStructure.QuickBookFormat;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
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
public class RhQuickBookReportControllerEndpoints {

    private final ObjectProvider<QuickBookReportController> quickBookReportControllerProvider;

    public RhQuickBookReportControllerEndpoints(ObjectProvider<QuickBookReportController> quickBookReportControllerProvider) {
        this.quickBookReportControllerProvider = quickBookReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.QuickBookReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/quickBookReportController/fromDate")
    public ResponseEntity<Date> apiQuickbookreportcontrollerFromdate() {
        QuickBookReportController bean = quickBookReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.QuickBookReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/quickBookReportController/toDate")
    public ResponseEntity<Date> apiQuickbookreportcontrollerTodate() {
        QuickBookReportController bean = quickBookReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.QuickBookReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/quickBookReportController/report")
    public ResponseEntity<String> apiQuickbookreportcontrollerReport() {
        QuickBookReportController bean = quickBookReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReport());
    }

    // delegates to the retained backing bean com.divudi.bean.common.QuickBookReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/quickBookReportController/navigateToDailyReturnImportForQbReport")
    public ResponseEntity<Void> apiQuickbookreportcontrollerNavigatetodailyreturnimportforqbreport() {
        QuickBookReportController bean = quickBookReportControllerProvider.getObject();
        bean.navigateToDailyReturnImportForQbReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.QuickBookReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/quickBookReportController/withProfessionalFee")
    public ResponseEntity<Boolean> apiQuickbookreportcontrollerWithprofessionalfee() {
        QuickBookReportController bean = quickBookReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithProfessionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.common.QuickBookReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/quickBookReportController/listnerReportNameChange")
    public ResponseEntity<Void> apiQuickbookreportcontrollerListnerreportnamechange() {
        QuickBookReportController bean = quickBookReportControllerProvider.getObject();
        bean.listnerReportNameChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.QuickBookReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/quickBookReportController/quickBookFormats")
    public ResponseEntity<List<QuickBookReportControllerQuickBookFormatsView>> apiQuickbookreportcontrollerQuickbookformats() {
        QuickBookReportController bean = quickBookReportControllerProvider.getObject();
        List<QuickBookFormat> legacyItems = bean.getQuickBookFormats();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toQuickBookReportControllerQuickBookFormatsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record QuickBookReportControllerQuickBookFormatsView(@JsonInclude(JsonInclude.Include.NON_NULL) String accnt, @JsonInclude(JsonInclude.Include.NON_NULL) Double amount, String custFld1, String custFld2, String custFld3, String custFld4, String custFld5, String custFld6, String date, String docNum, @JsonInclude(JsonInclude.Include.NON_NULL) String invItem, @JsonInclude(JsonInclude.Include.NON_NULL) String invItemType, String memo, String name, String poNum, String qbClass, String rowType, String trnsType) {}

    private static QuickBookReportControllerQuickBookFormatsView toQuickBookReportControllerQuickBookFormatsView(QuickBookFormat source) {
        return source == null ? null : new QuickBookReportControllerQuickBookFormatsView(null, null, source.getCustFld1(), source.getCustFld2(), source.getCustFld3(), source.getCustFld4(), source.getCustFld5(), source.getCustFld6(), source.getDate(), source.getDocNum(), null, null, source.getMemo(), source.getName(), source.getPoNum(), source.getQbClass(), source.getRowType(), source.getTrnsType());
    }
}
