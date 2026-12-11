package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
import com.divudi.adapters.out.legacy.bean.emr.DataUploadController;
import com.divudi.core.data.ItemLight;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.clinical.ClinicalEntity;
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
public class RhDataUploadControllerEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;
    private final ObjectProvider<DataUploadController> dataUploadControllerProvider;

    public RhDataUploadControllerEndpoints(ObjectProvider<CategoryController> categoryControllerProvider, ObjectProvider<DataUploadController> dataUploadControllerProvider) {
        this.categoryControllerProvider = categoryControllerProvider;
        this.dataUploadControllerProvider = dataUploadControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/checkStockUploadErrors")
    public ResponseEntity<Void> apiDatauploadcontrollerCheckstockuploaderrors() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.checkStockUploadErrors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadAddProfessionalFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadaddprofessionalfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadAddProfessionalFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadAtms")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadatms() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadAtms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadVisits")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadvisits() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadVisits();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadDiagnoses")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploaddiagnoses() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadDiagnoses();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadConsultants")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadconsultants() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadConsultants();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/dataUploadController/outputString")
    public ResponseEntity<String> apiDatauploadcontrollerOutputstring() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOutputString());
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/toUploadAtms")
    public ResponseEntity<Void> apiDatauploadcontrollerTouploadatms() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.toUploadAtms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/toUploadAmpsMin")
    public ResponseEntity<Void> apiDatauploadcontrollerTouploadampsmin() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.toUploadAmpsMin();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadStaff")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadstaff() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadSurgeries")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadsurgeries() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadSurgeries();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadCollectingCentreFees")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadcollectingcentrefees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadCollectingCentreFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/saveDoctors")
    public ResponseEntity<Void> apiDatauploadcontrollerSavedoctors() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.saveDoctors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/clearUploadErrors")
    public ResponseEntity<?> apiDatauploadcontrollerClearuploaderrors(@RequestBody DataUploadControllerClearUploadErrorsRequest body) {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedFeeList = CategoryEntityConverter.asObject(body.selectedFeeList(), categoryControllerBean);
        {
            var allowedOptions = categoryControllerBean.getFeeListTypes();
            if (convertedSelectedFeeList != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedFeeList))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.selectedFeeList() == null || body.selectedFeeList().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setSelectedFeeList(convertedSelectedFeeList);
        bean.clearUploadErrors();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataUploadControllerClearUploadErrorsRequest(String selectedFeeList) {}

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

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/uploadCollectingCentres")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadcollectingcentres() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadCollectingCentres();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadAddReplaceFeesFromId")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadaddreplacefeesfromid() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadAddReplaceFeesFromId();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/importToExcelWithStock")
    public ResponseEntity<Void> apiDatauploadcontrollerImporttoexcelwithstock() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.importToExcelWithStock();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/uploadRoutes")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadroutes() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadRoutes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/navigateToRouteUpload")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetorouteupload() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToRouteUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadVisits")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadvisits() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadVisits();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/navigateToCollectingCenterUpload")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetocollectingcenterupload() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToCollectingCenterUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/saveConsultants")
    public ResponseEntity<Void> apiDatauploadcontrollerSaveconsultants() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.saveConsultants();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadCreditCOmpanies")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadcreditcompanies() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadCreditCOmpanies();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadVtms")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadvtms() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadVtms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadOutSourceDepartmentItemsAndFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadoutsourcedepartmentitemsandfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadOutSourceDepartmentItemsAndFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadInstitutionItemFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadinstitutionitemfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadInstitutionItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/uploadSuppliers")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadsuppliers() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadSuppliers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToDepartmentUpload")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetodepartmentupload() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToDepartmentUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/saveStaff")
    public ResponseEntity<Void> apiDatauploadcontrollerSavestaff() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.saveStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadItemAndFeesWithForeginerFee")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploaditemandfeeswithforeginerfee() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadItemAndFeesWithForeginerFee();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadItemsAndHospitalFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploaditemsandhospitalfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadItemsAndHospitalFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToSupplierUpload")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetosupplierupload() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToSupplierUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/toUploadVtms")
    public ResponseEntity<Void> apiDatauploadcontrollerTouploadvtms() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.toUploadVtms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/uploadFeeListItemFees")
    public ResponseEntity<?> apiDatauploadcontrollerUploadfeelistitemfees(@RequestBody DataUploadControllerUploadFeeListItemFeesRequest body) {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedFeeList = CategoryEntityConverter.asObject(body.selectedFeeList(), categoryControllerBean);
        {
            var allowedOptions = categoryControllerBean.getFeeListTypes();
            if (convertedSelectedFeeList != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedFeeList))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.selectedFeeList() == null || body.selectedFeeList().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setSelectedFeeList(convertedSelectedFeeList);
        bean.uploadFeeListItemFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DataUploadControllerUploadFeeListItemFeesRequest(String selectedFeeList) {}

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadItemsAndFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploaditemsandfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadItemsAndFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadMembers")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadmembers() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadMembers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/importFromExcelWithoutStockStore")
    public ResponseEntity<Void> apiDatauploadcontrollerImportfromexcelwithoutstockstore() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.importFromExcelWithoutStockStore();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/uploadAgencies")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadagencies() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadAgencies();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadDoctors")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploaddoctors() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadDoctors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadToCorrectCode")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadtocorrectcode() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadToCorrectCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/navigateToSupplierUploadExtended")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetosupplieruploadextended() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToSupplierUploadExtended();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadDiagnoses")
    public ResponseEntity<Void> apiDatauploadcontrollerUploaddiagnoses() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadDiagnoses();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadVmps")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadvmps() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadVmps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadAndAddProfessionalFees")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadandaddprofessionalfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadAndAddProfessionalFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/toUploadAmps")
    public ResponseEntity<Void> apiDatauploadcontrollerTouploadamps() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.toUploadAmps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/dataUploadController/uploadErrorDetails")
    public ResponseEntity<String> apiDatauploadcontrollerUploaderrordetails() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUploadErrorDetails());
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadCollectingCentreSpecialFeeUpload")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadcollectingcentrespecialfeeupload() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadCollectingCentreSpecialFeeUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/dataUploadController/surgeriesToSkiped")
    public ResponseEntity<List<DataUploadControllerSurgeriesToSkipedView>> apiDatauploadcontrollerSurgeriestoskiped() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        List<ClinicalEntity> legacyItems = bean.getSurgeriesToSkiped();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDataUploadControllerSurgeriesToSkipedView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DataUploadControllerSurgeriesToSkipedView(String name, Double total) {}

    private static DataUploadControllerSurgeriesToSkipedView toDataUploadControllerSurgeriesToSkipedView(ClinicalEntity source) {
        return source == null ? null : new DataUploadControllerSurgeriesToSkipedView(source.getName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToCollectingCentreSpecialFeeUpload")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetocollectingcentrespecialfeeupload() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToCollectingCentreSpecialFeeUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/toUploadPatients")
    public ResponseEntity<Void> apiDatauploadcontrollerTouploadpatients() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.toUploadPatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadItemFeesToUpdateFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploaditemfeestoupdatefees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadItemFeesToUpdateFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadOutSourceInvestigationFees")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadoutsourceinvestigationfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadOutSourceInvestigationFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadStaff")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadstaff() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToAgencyUpload")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetoagencyupload() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToAgencyUpload();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadConsultants")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadconsultants() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadConsultants();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadStockSkipErrors")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadstockskiperrors() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadStockSkipErrors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/importToExcelWithStockNewDirectPurchase")
    public ResponseEntity<Void> apiDatauploadcontrollerImporttoexcelwithstocknewdirectpurchase() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.importToExcelWithStockNewDirectPurchase();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/uploadDepartments")
    public ResponseEntity<Void> apiDatauploadcontrollerUploaddepartments() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadDepartments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadMembers")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadmembers() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadMembers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadAmps")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadamps() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadAmps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadCollectingCentrePriceList")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadcollectingcentrepricelist() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadCollectingCentrePriceList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadDoctors")
    public ResponseEntity<Void> apiDatauploadcontrollerUploaddoctors() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadDoctors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/toUploadVmps")
    public ResponseEntity<Void> apiDatauploadcontrollerTouploadvmps() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.toUploadVmps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/importFromExcelWithoutStockLab")
    public ResponseEntity<Void> apiDatauploadcontrollerImportfromexcelwithoutstocklab() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.importFromExcelWithoutStockLab();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadOpdItemsAndHospitalFees")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadopditemsandhospitalfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadOpdItemsAndHospitalFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadItemAndFees")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploaditemandfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadItemAndFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadCorrectItemCodes")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadcorrectitemcodes() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadCorrectItemCodes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/saveDepartments")
    public ResponseEntity<Void> apiDatauploadcontrollerSavedepartments() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.saveDepartments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadItemsAndFeesWithForeignerFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploaditemsandfeeswithforeignerfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadItemsAndFeesWithForeignerFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/dataUploadController/surgeries")
    public ResponseEntity<List<DataUploadControllerSurgeriesView>> apiDatauploadcontrollerSurgeries() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        List<ClinicalEntity> legacyItems = bean.getSurgeries();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDataUploadControllerSurgeriesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DataUploadControllerSurgeriesView(DataUploadControllerSurgeriesDepartmentView department, DataUploadControllerSurgeriesInstitutionView institution, String name, Double total) {}

    private static DataUploadControllerSurgeriesView toDataUploadControllerSurgeriesView(ClinicalEntity source) {
        return source == null ? null : new DataUploadControllerSurgeriesView(source.getDepartment() == null ? null : toDataUploadControllerSurgeriesDepartmentView(source.getDepartment()), source.getInstitution() == null ? null : toDataUploadControllerSurgeriesInstitutionView(source.getInstitution()), source.getName(), source.getTotal());
    }

    public record DataUploadControllerSurgeriesDepartmentView(String name) {}

    private static DataUploadControllerSurgeriesDepartmentView toDataUploadControllerSurgeriesDepartmentView(Department source) {
        return source == null ? null : new DataUploadControllerSurgeriesDepartmentView(source.getName());
    }

    public record DataUploadControllerSurgeriesInstitutionView(String name) {}

    private static DataUploadControllerSurgeriesInstitutionView toDataUploadControllerSurgeriesInstitutionView(Institution source) {
        return source == null ? null : new DataUploadControllerSurgeriesInstitutionView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadPatients")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadpatients() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadPatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadPatientAreas")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadpatientareas() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadPatientAreas();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadItemsAndDoctorFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploaditemsanddoctorfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadItemsAndDoctorFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadCollectingCentreItemsAndFees")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadcollectingcentreitemsandfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadCollectingCentreItemsAndFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/navigateToUploadOpdItemsAndDoctorFees")
    public ResponseEntity<Void> apiDatauploadcontrollerNavigatetouploadopditemsanddoctorfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.navigateToUploadOpdItemsAndDoctorFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadInvestigations")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadinvestigations() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadInvestigations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/uploadToFixItemCategoriesByCode")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadtofixitemcategoriesbycode() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadToFixItemCategoriesByCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/dataUploadController/importFromExcelWithoutStock")
    public ResponseEntity<Void> apiDatauploadcontrollerImportfromexcelwithoutstock() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.importFromExcelWithoutStock();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/dataUploadController/rejecteditemFees")
    public ResponseEntity<List<DataUploadControllerRejecteditemFeesView>> apiDatauploadcontrollerRejecteditemfees() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        List<ItemLight> legacyItems = bean.getRejecteditemFees();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toDataUploadControllerRejecteditemFeesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DataUploadControllerRejecteditemFeesView(String code, String name) {}

    private static DataUploadControllerRejecteditemFeesView toDataUploadControllerRejecteditemFeesView(ItemLight source) {
        return source == null ? null : new DataUploadControllerRejecteditemFeesView(source.getCode(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.emr.DataUploadController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dataUploadController/uploadSuppliersExtended")
    public ResponseEntity<Void> apiDatauploadcontrollerUploadsuppliersextended() {
        ConversationRuntime.ensureViewConversation();
        DataUploadController bean = dataUploadControllerProvider.getObject();
        bean.uploadSuppliersExtended();
        return ResponseEntity.noContent().build();
    }
}
