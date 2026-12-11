package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.EncounterLaboratoryChartViewController;
import com.divudi.core.data.dto.InvestigationDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhEncounterLaboratoryChartViewControllerEndpoints {

    private final ObjectProvider<EncounterLaboratoryChartViewController> encounterLaboratoryChartViewControllerProvider;

    public RhEncounterLaboratoryChartViewControllerEndpoints(ObjectProvider<EncounterLaboratoryChartViewController> encounterLaboratoryChartViewControllerProvider) {
        this.encounterLaboratoryChartViewControllerProvider = encounterLaboratoryChartViewControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.EncounterLaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/encounterLaboratoryChartViewController/navigateToBackInpatientDashboard")
    public ResponseEntity<Void> apiEncounterlaboratorychartviewcontrollerNavigatetobackinpatientdashboard() {
        EncounterLaboratoryChartViewController bean = encounterLaboratoryChartViewControllerProvider.getObject();
        bean.navigateToBackInpatientDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.EncounterLaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/encounterLaboratoryChartViewController/lineModel")
    public ResponseEntity<String> apiEncounterlaboratorychartviewcontrollerLinemodel() {
        EncounterLaboratoryChartViewController bean = encounterLaboratoryChartViewControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLineModel());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.EncounterLaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/encounterLaboratoryChartViewController/investigationList")
    public ResponseEntity<List<EncounterLaboratoryChartViewControllerInvestigationListView>> apiEncounterlaboratorychartviewcontrollerInvestigationlist() {
        EncounterLaboratoryChartViewController bean = encounterLaboratoryChartViewControllerProvider.getObject();
        List<InvestigationDTO> legacyItems = bean.getInvestigationList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toEncounterLaboratoryChartViewControllerInvestigationListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record EncounterLaboratoryChartViewControllerInvestigationListView(Long count, Long id, String name) {}

    private static EncounterLaboratoryChartViewControllerInvestigationListView toEncounterLaboratoryChartViewControllerInvestigationListView(InvestigationDTO source) {
        return source == null ? null : new EncounterLaboratoryChartViewControllerInvestigationListView(source.getCount(), source.getId(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.EncounterLaboratoryChartViewController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/encounterLaboratoryChartViewController/processChart")
    public ResponseEntity<CommandAnswer> apiEncounterlaboratorychartviewcontrollerProcesschart(@RequestParam(name = "investigationId", required = true) Long investigationId) {
        EncounterLaboratoryChartViewController bean = encounterLaboratoryChartViewControllerProvider.getObject();
        bean.processChart(investigationId);
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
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
}
