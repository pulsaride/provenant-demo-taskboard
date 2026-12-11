package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.entity.AuditEvent;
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
public class RhDepartmentControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;

    public RhDepartmentControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/departmentController/departmentsOfInstitutionAndSite")
    public ResponseEntity<List<Map<String, String>>> apiDepartmentcontrollerDepartmentsofinstitutionandsite() {
        DepartmentController bean = departmentControllerProvider.getObject();
        var optionSource = bean.getDepartmentsOfInstitutionAndSite();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/departmentController/completeDeptPharmacy")
    public ResponseEntity<List<Map<String, String>>> apiDepartmentcontrollerCompletedeptpharmacy(@RequestParam(name = "query", required = false) String query) {
        DepartmentController bean = departmentControllerProvider.getObject();
        var optionSource = bean.completeDeptPharmacy(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/departmentController/logedDepartments")
    public ResponseEntity<List<Map<String, String>>> apiDepartmentcontrollerLogeddepartments() {
        DepartmentController bean = departmentControllerProvider.getObject();
        var optionSource = bean.getLogedDepartments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/departmentController/fillDepartmentAuditEvents")
    public ResponseEntity<Void> apiDepartmentcontrollerFilldepartmentauditevents() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.fillDepartmentAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/departmentController/detectDuplicateDepartments")
    public ResponseEntity<Void> apiDepartmentcontrollerDetectduplicatedepartments() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.detectDuplicateDepartments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/departmentController/removeSelectedItems")
    public ResponseEntity<Void> apiDepartmentcontrollerRemoveselecteditems() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.removeSelectedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/departmentController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiDepartmentcontrollerInstitutiondepatrments() {
        DepartmentController bean = departmentControllerProvider.getObject();
        var optionSource = bean.getInstitutionDepatrments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/departmentController/setFilterToActive")
    public ResponseEntity<Void> apiDepartmentcontrollerSetfiltertoactive() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/departmentController/fillSearchItems")
    public ResponseEntity<Void> apiDepartmentcontrollerFillsearchitems() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.fillSearchItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/departmentController/departmentType")
    public ResponseEntity<List<Map<String, String>>> apiDepartmentcontrollerDepartmenttype() {
        DepartmentController bean = departmentControllerProvider.getObject();
        var optionSource = bean.getDepartmentType();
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

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/departmentController/navigateToDuplicateDepartments")
    public ResponseEntity<Void> apiDepartmentcontrollerNavigatetoduplicatedepartments() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.navigateToDuplicateDepartments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/departmentController/labs")
    public ResponseEntity<List<Map<String, String>>> apiDepartmentcontrollerLabs() {
        DepartmentController bean = departmentControllerProvider.getObject();
        var optionSource = bean.getLabs();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/departmentController/filterStatusDisplay")
    public ResponseEntity<String> apiDepartmentcontrollerFilterstatusdisplay() {
        DepartmentController bean = departmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFilterStatusDisplay());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/departmentController/toAddNewDepartment")
    public ResponseEntity<Void> apiDepartmentcontrollerToaddnewdepartment() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.toAddNewDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/departmentController/deleteDepartment")
    public ResponseEntity<Void> apiDepartmentcontrollerDeletedepartment() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.deleteDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/departmentController/setFilterToAll")
    public ResponseEntity<Void> apiDepartmentcontrollerSetfiltertoall() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/departmentController/toEditDepartment")
    public ResponseEntity<Void> apiDepartmentcontrollerToeditdepartment() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.toEditDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/departmentController/completeDept")
    public ResponseEntity<List<Map<String, String>>> apiDepartmentcontrollerCompletedept(@RequestParam(name = "query", required = false) String query) {
        DepartmentController bean = departmentControllerProvider.getObject();
        var optionSource = bean.completeDept(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/departmentController/toggleDepartmentStatus")
    public ResponseEntity<Void> apiDepartmentcontrollerToggledepartmentstatus() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.toggleDepartmentStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/departmentController/setFilterToInactive")
    public ResponseEntity<Void> apiDepartmentcontrollerSetfiltertoinactive() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/departmentController/toListDepartments")
    public ResponseEntity<Void> apiDepartmentcontrollerTolistdepartments() {
        DepartmentController bean = departmentControllerProvider.getObject();
        bean.toListDepartments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/departmentController/departmentAuditEvents")
    public ResponseEntity<List<DepartmentControllerDepartmentAuditEventsView>> apiDepartmentcontrollerDepartmentauditevents() {
        DepartmentController bean = departmentControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getDepartmentAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDepartmentControllerDepartmentAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DepartmentControllerDepartmentAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static DepartmentControllerDepartmentAuditEventsView toDepartmentControllerDepartmentAuditEventsView(AuditEvent source) {
        return source == null ? null : new DepartmentControllerDepartmentAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/departmentController/completeDepartments")
    public ResponseEntity<List<Map<String, String>>> apiDepartmentcontrollerCompletedepartments(@RequestParam(name = "query", required = false) String query) {
        DepartmentController bean = departmentControllerProvider.getObject();
        var optionSource = bean.completeDepartments(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
