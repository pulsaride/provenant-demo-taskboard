package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.CoveringLetterController;
import com.divudi.domain.core.data.clinical.CoveringLetterRecordType;
import com.divudi.core.data.dto.CoveringLetterRowDTO;
import com.divudi.core.entity.clinical.CoveringLetter;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhCoveringLetterControllerEndpoints {

    private final ObjectProvider<CoveringLetterController> coveringLetterControllerProvider;

    public RhCoveringLetterControllerEndpoints(ObjectProvider<CoveringLetterController> coveringLetterControllerProvider) {
        this.coveringLetterControllerProvider = coveringLetterControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/coveringLetterController/navigateBackFromPrint")
    public ResponseEntity<Void> apiCoveringlettercontrollerNavigatebackfromprint() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        bean.navigateBackFromPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/current")
    public ResponseEntity<CoveringLetterControllerCurrentView> apiCoveringlettercontrollerCurrent() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(toCoveringLetterControllerCurrentView(bean.getCurrent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CoveringLetterControllerCurrentView(String generatedHtml, String referenceNo) {}

    private static CoveringLetterControllerCurrentView toCoveringLetterControllerCurrentView(CoveringLetter source) {
        return source == null ? null : new CoveringLetterControllerCurrentView(source.getGeneratedHtml(), source.getReferenceNo());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/selectedLetter")
    public ResponseEntity<CoveringLetterControllerSelectedLetterView> apiCoveringlettercontrollerSelectedletter() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(toCoveringLetterControllerSelectedLetterView(bean.getSelectedLetter()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CoveringLetterControllerSelectedLetterView(String referenceNo) {}

    private static CoveringLetterControllerSelectedLetterView toCoveringLetterControllerSelectedLetterView(CoveringLetter source) {
        return source == null ? null : new CoveringLetterControllerSelectedLetterView(source.getReferenceNo());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/searchFromDate")
    public ResponseEntity<Date> apiCoveringlettercontrollerSearchfromdate() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/recordTypes")
    public ResponseEntity<List<Map<String, String>>> apiCoveringlettercontrollerRecordtypes() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        var optionSource = bean.getRecordTypes();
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

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/searchToDate")
    public ResponseEntity<Date> apiCoveringlettercontrollerSearchtodate() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/onlyUnsettled")
    public ResponseEntity<Boolean> apiCoveringlettercontrollerOnlyunsettled() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.isOnlyUnsettled());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/fromDate")
    public ResponseEntity<Date> apiCoveringlettercontrollerFromdate() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/rows")
    public ResponseEntity<List<CoveringLetterControllerRowsView>> apiCoveringlettercontrollerRows() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        List<CoveringLetterRowDTO> legacyItems = bean.getRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCoveringLetterControllerRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CoveringLetterControllerRowsView(@JsonInclude(JsonInclude.Include.NON_NULL) String alreadyInLetterRef, Double amount, Double companyAmount, String date, Long id, String patientName, String policyNo, String refNo) {}

    private static CoveringLetterControllerRowsView toCoveringLetterControllerRowsView(CoveringLetterRowDTO source) {
        return source == null ? null : new CoveringLetterControllerRowsView(null, source.getAmount(), source.getCompanyAmount(), source.getDate() == null ? "" : String.valueOf(source.getDate()), source.getId(), source.getPatientName(), source.getPolicyNo(), source.getRefNo());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/selectedTotal")
    public ResponseEntity<Double> apiCoveringlettercontrollerSelectedtotal() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/toDate")
    public ResponseEntity<Date> apiCoveringlettercontrollerTodate() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/searchReferenceNo")
    public ResponseEntity<String> apiCoveringlettercontrollerSearchreferenceno() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchReferenceNo());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/cancelComment")
    public ResponseEntity<String> apiCoveringlettercontrollerCancelcomment() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelComment());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/coveringLetterController/cancelSelectedLetter")
    public ResponseEntity<Void> apiCoveringlettercontrollerCancelselectedletter(@RequestBody String body) {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        bean.setCancelComment(body);
        bean.cancelSelectedLetter();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/coveringLetterController/recordTypeChanged")
    public ResponseEntity<Void> apiCoveringlettercontrollerRecordtypechanged(@RequestBody CoveringLetterRecordType body) {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        {
            var allowedOptions = bean.getRecordTypes();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setRecordType(body);
        bean.recordTypeChanged();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.CoveringLetterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/coveringLetterController/recordType")
    public ResponseEntity<CoveringLetterRecordType> apiCoveringlettercontrollerRecordtype() {
        CoveringLetterController bean = coveringLetterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRecordType());
    }
}
