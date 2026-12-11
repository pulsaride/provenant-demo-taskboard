package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.HistoricalRecordController;
import com.divudi.domain.core.data.HistoricalRecordType;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhHistoricalRecordControllerEndpoints {

    private final ObjectProvider<HistoricalRecordController> historicalRecordControllerProvider;

    public RhHistoricalRecordControllerEndpoints(ObjectProvider<HistoricalRecordController> historicalRecordControllerProvider) {
        this.historicalRecordControllerProvider = historicalRecordControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.HistoricalRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/historicalRecordController/fromDate")
    public ResponseEntity<Date> apiHistoricalrecordcontrollerFromdate() {
        HistoricalRecordController bean = historicalRecordControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.HistoricalRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/historicalRecordController/historicalRecordTypes")
    public ResponseEntity<List<Map<String, String>>> apiHistoricalrecordcontrollerHistoricalrecordtypes() {
        HistoricalRecordController bean = historicalRecordControllerProvider.getObject();
        var optionSource = bean.getHistoricalRecordTypes();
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

    // delegates to the retained backing bean com.divudi.bean.common.HistoricalRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/historicalRecordController/toDate")
    public ResponseEntity<Date> apiHistoricalrecordcontrollerTodate() {
        HistoricalRecordController bean = historicalRecordControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.HistoricalRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/historicalRecordController/navigateToHistoricalRecordList")
    public ResponseEntity<Void> apiHistoricalrecordcontrollerNavigatetohistoricalrecordlist() {
        HistoricalRecordController bean = historicalRecordControllerProvider.getObject();
        bean.navigateToHistoricalRecordList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.HistoricalRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/historicalRecordController/processCreateHistoricalRecord")
    public ResponseEntity<?> apiHistoricalrecordcontrollerProcesscreatehistoricalrecord(@RequestBody HistoricalRecordType body) {
        HistoricalRecordController bean = historicalRecordControllerProvider.getObject();
        {
            var allowedOptions = bean.getHistoricalRecordTypes();
            if (body != null && (allowedOptions == null || !allowedOptions.contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setHistoricalRecordType(body);
        bean.processCreateHistoricalRecord();
        return ResponseEntity.noContent().build();
    }

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {}
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.common.HistoricalRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/historicalRecordController/historicalRecordType")
    public ResponseEntity<HistoricalRecordType> apiHistoricalrecordcontrollerHistoricalrecordtype() {
        HistoricalRecordController bean = historicalRecordControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHistoricalRecordType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.HistoricalRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/historicalRecordController/navigateToHistoricalRecordGenerate")
    public ResponseEntity<Void> apiHistoricalrecordcontrollerNavigatetohistoricalrecordgenerate() {
        HistoricalRecordController bean = historicalRecordControllerProvider.getObject();
        bean.navigateToHistoricalRecordGenerate();
        return ResponseEntity.noContent().build();
    }
}
