package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.process.DesignComponentAssignmentController;
import com.divudi.core.entity.process.ProcessDefinition;
import com.divudi.core.entity.process.ProcessStepActionDefinition;
import com.divudi.core.entity.process.ProcessStepDefinition;
import com.divudi.core.entity.web.DesignComponent;
import com.divudi.core.entity.web.DesignComponentAssignment;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDesignComponentAssignmentControllerEndpoints {

    private final ObjectProvider<DesignComponentAssignmentController> designComponentAssignmentControllerProvider;

    public RhDesignComponentAssignmentControllerEndpoints(ObjectProvider<DesignComponentAssignmentController> designComponentAssignmentControllerProvider) {
        this.designComponentAssignmentControllerProvider = designComponentAssignmentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.process.DesignComponentAssignmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/designComponentAssignmentController/items")
    public ResponseEntity<List<DesignComponentAssignmentControllerItemsView>> apiDesigncomponentassignmentcontrollerItems() {
        DesignComponentAssignmentController bean = designComponentAssignmentControllerProvider.getObject();
        List<DesignComponentAssignment> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDesignComponentAssignmentControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DesignComponentAssignmentControllerItemsView(String assignedEntityType, DesignComponentAssignmentControllerItemsDesignComponentView designComponent, Long id, DesignComponentAssignmentControllerItemsProcessDefinitionView processDefinition, DesignComponentAssignmentControllerItemsProcessStepActionDefinitionView processStepActionDefinition, DesignComponentAssignmentControllerItemsProcessStepDefinitionView processStepDefinition) {}

    private static DesignComponentAssignmentControllerItemsView toDesignComponentAssignmentControllerItemsView(DesignComponentAssignment source) {
        return source == null ? null : new DesignComponentAssignmentControllerItemsView(source.getAssignedEntityType(), source.getDesignComponent() == null ? null : toDesignComponentAssignmentControllerItemsDesignComponentView(source.getDesignComponent()), source.getId(), source.getProcessDefinition() == null ? null : toDesignComponentAssignmentControllerItemsProcessDefinitionView(source.getProcessDefinition()), source.getProcessStepActionDefinition() == null ? null : toDesignComponentAssignmentControllerItemsProcessStepActionDefinitionView(source.getProcessStepActionDefinition()), source.getProcessStepDefinition() == null ? null : toDesignComponentAssignmentControllerItemsProcessStepDefinitionView(source.getProcessStepDefinition()));
    }

    public record DesignComponentAssignmentControllerItemsDesignComponentView(String name) {}

    private static DesignComponentAssignmentControllerItemsDesignComponentView toDesignComponentAssignmentControllerItemsDesignComponentView(DesignComponent source) {
        return source == null ? null : new DesignComponentAssignmentControllerItemsDesignComponentView(source.getName());
    }

    public record DesignComponentAssignmentControllerItemsProcessDefinitionView(String name) {}

    private static DesignComponentAssignmentControllerItemsProcessDefinitionView toDesignComponentAssignmentControllerItemsProcessDefinitionView(ProcessDefinition source) {
        return source == null ? null : new DesignComponentAssignmentControllerItemsProcessDefinitionView(source.getName());
    }

    public record DesignComponentAssignmentControllerItemsProcessStepActionDefinitionView(String name) {}

    private static DesignComponentAssignmentControllerItemsProcessStepActionDefinitionView toDesignComponentAssignmentControllerItemsProcessStepActionDefinitionView(ProcessStepActionDefinition source) {
        return source == null ? null : new DesignComponentAssignmentControllerItemsProcessStepActionDefinitionView(source.getName());
    }

    public record DesignComponentAssignmentControllerItemsProcessStepDefinitionView(String name) {}

    private static DesignComponentAssignmentControllerItemsProcessStepDefinitionView toDesignComponentAssignmentControllerItemsProcessStepDefinitionView(ProcessStepDefinition source) {
        return source == null ? null : new DesignComponentAssignmentControllerItemsProcessStepDefinitionView(source.getName());
    }
}
