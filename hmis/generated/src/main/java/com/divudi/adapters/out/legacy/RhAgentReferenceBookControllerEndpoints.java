package com.divudi.adapters.out.legacy;

import com.divudi.bean.channel.AgentReferenceBookController;
import com.divudi.core.entity.AuditEvent;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhAgentReferenceBookControllerEndpoints {

    private final ObjectProvider<AgentReferenceBookController> agentReferenceBookControllerProvider;

    public RhAgentReferenceBookControllerEndpoints(ObjectProvider<AgentReferenceBookController> agentReferenceBookControllerProvider) {
        this.agentReferenceBookControllerProvider = agentReferenceBookControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.AgentReferenceBookController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/agentReferenceBookController/navigateToBackCCBookSearch")
    public ResponseEntity<Void> apiAgentreferencebookcontrollerNavigatetobackccbooksearch() {
        AgentReferenceBookController bean = agentReferenceBookControllerProvider.getObject();
        bean.navigateToBackCCBookSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.AgentReferenceBookController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/agentReferenceBookController/frmDate")
    public ResponseEntity<Date> apiAgentreferencebookcontrollerFrmdate() {
        AgentReferenceBookController bean = agentReferenceBookControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFrmDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.AgentReferenceBookController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/agentReferenceBookController/toDate")
    public ResponseEntity<Date> apiAgentreferencebookcontrollerTodate() {
        AgentReferenceBookController bean = agentReferenceBookControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.AgentReferenceBookController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/agentReferenceBookController/comment")
    public ResponseEntity<String> apiAgentreferencebookcontrollerComment() {
        AgentReferenceBookController bean = agentReferenceBookControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.AgentReferenceBookController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/agentReferenceBookController/refBookEditDetails")
    public ResponseEntity<List<AgentReferenceBookControllerRefBookEditDetailsView>> apiAgentreferencebookcontrollerRefbookeditdetails() {
        AgentReferenceBookController bean = agentReferenceBookControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getRefBookEditDetails();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAgentReferenceBookControllerRefBookEditDetailsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AgentReferenceBookControllerRefBookEditDetailsView(@JsonInclude(JsonInclude.Include.NON_NULL) String afterJson, @JsonInclude(JsonInclude.Include.NON_NULL) String beforeJson, String eventDataTime, Long id, Long webUserId) {}

    private static AgentReferenceBookControllerRefBookEditDetailsView toAgentReferenceBookControllerRefBookEditDetailsView(AuditEvent source) {
        return source == null ? null : new AgentReferenceBookControllerRefBookEditDetailsView(null, null, source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getId(), source.getWebUserId());
    }
}
