package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.InvestigationCategoryController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInvestigationCategoryControllerEndpoints {

    private final ObjectProvider<InvestigationCategoryController> investigationCategoryControllerProvider;

    public RhInvestigationCategoryControllerEndpoints(ObjectProvider<InvestigationCategoryController> investigationCategoryControllerProvider) {
        this.investigationCategoryControllerProvider = investigationCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToInvestigationBulkUnDelete")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoinvestigationbulkundelete() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToInvestigationBulkUnDelete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToInvestigationListToRemove")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoinvestigationlisttoremove() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToInvestigationListToRemove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToEditInvestigationCategory")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoeditinvestigationcategory() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToEditInvestigationCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToOpdService")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoopdservice() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToOpdService();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationCategoryController/navigateToManageInvestigationCategoris")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetomanageinvestigationcategoris() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToManageInvestigationCategoris();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToOpdListToRemove")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoopdlisttoremove() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToOpdListToRemove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToAddInvestigationCategory")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoaddinvestigationcategory() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToAddInvestigationCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/saveSelected")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerSaveselected(@RequestBody InvestigationCategoryControllerSaveSelectedRequest body) {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        boolean controlRendered0 = true;
        if (controlRendered0) { Object leaf = bean.getCurrent(); controlRendered0 = leaf != null; }
        boolean controlRendered0Again = true;
        if (controlRendered0Again) { Object leaf = bean.getCurrent(); controlRendered0Again = leaf != null; }
        if (controlRendered0 && controlRendered0Again) { bean.getCurrent().setName(body.currentName()); }
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationCategoryControllerSaveSelectedRequest(String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/delete")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerDelete() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToListInvestigationCategories")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetolistinvestigationcategories() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToListInvestigationCategories();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToFormFormatCategory")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoformformatcategory() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToFormFormatCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToFormFormat")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoformformat() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToFormFormat();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToItemBulkDelete")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoitembulkdelete() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToItemBulkDelete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToItemsAndServiceCountsByDepartment")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoitemsandservicecountsbydepartment() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToItemsAndServiceCountsByDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToOpdServiceCategory")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoopdservicecategory() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToOpdServiceCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationCategoryController/navigateToInvestigations")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoinvestigations() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToInvestigations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToMetaDataSuperCategory")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetometadatasupercategory() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToMetaDataSuperCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationCategoryController/navigateToInvestigationFormat")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoinvestigationformat() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToInvestigationFormat();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToOpdServiceSubCategory")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoopdservicesubcategory() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToOpdServiceSubCategory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToTheatreService")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetotheatreservice() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToTheatreService();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToItemsAndServices")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoitemsandservices() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToItemsAndServices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToReligion")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoreligion() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToReligion();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToItemsAndServiceCountsByInstitution")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoitemsandservicecountsbyinstitution() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToItemsAndServiceCountsByInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToInwardService")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoinwardservice() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToInwardService();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationCategoryController/navigateToRelationships")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetorelationships() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToRelationships();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationCategoryController/navigateToInvestigationFees")
    public ResponseEntity<Void> apiInvestigationcategorycontrollerNavigatetoinvestigationfees() {
        InvestigationCategoryController bean = investigationCategoryControllerProvider.getObject();
        bean.navigateToInvestigationFees();
        return ResponseEntity.noContent().build();
    }
}
