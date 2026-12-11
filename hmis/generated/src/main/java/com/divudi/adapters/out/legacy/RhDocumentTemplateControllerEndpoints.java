package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.DocumentTemplateController;
import com.divudi.domain.core.data.clinical.CoveringLetterColumn;
import com.divudi.domain.core.data.clinical.DocumentTemplateType;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.clinical.DocumentTemplate;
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
public class RhDocumentTemplateControllerEndpoints {

    private final ObjectProvider<DocumentTemplateController> documentTemplateControllerProvider;

    public RhDocumentTemplateControllerEndpoints(ObjectProvider<DocumentTemplateController> documentTemplateControllerProvider) {
        this.documentTemplateControllerProvider = documentTemplateControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToAddDiagnosisCardTemplate")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetoadddiagnosiscardtemplate() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToAddDiagnosisCardTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/documentTemplateController/coveringLetterColumns")
    public ResponseEntity<List<CoveringLetterColumn>> apiDocumenttemplatecontrollerCoveringlettercolumns() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCoveringLetterColumns());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/removeUserDocumentTemplate")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerRemoveuserdocumenttemplate() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.removeUserDocumentTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToAddLetterTemplate")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetoaddlettertemplate() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToAddLetterTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToAddNewUserDocumentTemplate")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetoaddnewuserdocumenttemplate() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToAddNewUserDocumentTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/documentTemplateController/items")
    public ResponseEntity<List<DocumentTemplateControllerItemsView>> apiDocumenttemplatecontrollerItems() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        List<DocumentTemplate> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDocumentTemplateControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DocumentTemplateControllerItemsView(boolean autoGenerate, boolean defaultTemplate, String name, DocumentTemplateType type, DocumentTemplateControllerItemsWebUserView webUser) {}

    private static DocumentTemplateControllerItemsView toDocumentTemplateControllerItemsView(DocumentTemplate source) {
        return source == null ? null : new DocumentTemplateControllerItemsView(source.isAutoGenerate(), source.isDefaultTemplate(), source.getName(), source.getType(), source.getWebUser() == null ? null : toDocumentTemplateControllerItemsWebUserView(source.getWebUser()));
    }

    public record DocumentTemplateControllerItemsWebUserView(String name) {}

    private static DocumentTemplateControllerItemsWebUserView toDocumentTemplateControllerItemsWebUserView(WebUser source) {
        return source == null ? null : new DocumentTemplateControllerItemsWebUserView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToListCoveringLetterTemplates")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetolistcoveringlettertemplates() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToListCoveringLetterTemplates();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToListLetterTemplates")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetolistlettertemplates() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToListLetterTemplates();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToListUserDocumentTemplate")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetolistuserdocumenttemplate() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToListUserDocumentTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToEditUserDocumentTemplates")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetoedituserdocumenttemplates() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToEditUserDocumentTemplates();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToAddCoveringLetterTemplate")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetoaddcoveringlettertemplate() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToAddCoveringLetterTemplate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.DocumentTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/documentTemplateController/navigateToListDiagnosisCardTemplates")
    public ResponseEntity<Void> apiDocumenttemplatecontrollerNavigatetolistdiagnosiscardtemplates() {
        DocumentTemplateController bean = documentTemplateControllerProvider.getObject();
        bean.navigateToListDiagnosisCardTemplates();
        return ResponseEntity.noContent().build();
    }
}
