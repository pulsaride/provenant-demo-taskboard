package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.InvestigationController;
import com.divudi.core.data.dto.InvestigationDTO;
import com.divudi.core.entity.lab.Investigation;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhInvestigationControllerEndpoints {

    private final ObjectProvider<InvestigationController> investigationControllerProvider;

    public RhInvestigationControllerEndpoints(ObjectProvider<InvestigationController> investigationControllerProvider) {
        this.investigationControllerProvider = investigationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/navigateToAddInvestigationForAdmin")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetoaddinvestigationforadmin() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToAddInvestigationForAdmin();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationController/listMasterItemsOnly")
    public ResponseEntity<Boolean> apiInvestigationcontrollerListmasteritemsonly() {
        InvestigationController bean = investigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getListMasterItemsOnly());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/downloadAsExcelForEmr")
    public ResponseEntity<Void> apiInvestigationcontrollerDownloadasexcelforemr(@RequestBody InvestigationControllerDownloadAsExcelForEmrRequest body) {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcelForEmr();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationControllerDownloadAsExcelForEmrRequest(String currentCode, String currentDescreption, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/markSelectedActive")
    public ResponseEntity<Void> apiInvestigationcontrollerMarkselectedactive() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.markSelectedActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationController/ixWithoutSamples")
    public ResponseEntity<List<InvestigationControllerIxWithoutSamplesView>> apiInvestigationcontrollerIxwithoutsamples() {
        InvestigationController bean = investigationControllerProvider.getObject();
        List<Investigation> legacyItems = bean.getIxWithoutSamples();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInvestigationControllerIxWithoutSamplesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InvestigationControllerIxWithoutSamplesView(String name) {}

    private static InvestigationControllerIxWithoutSamplesView toInvestigationControllerIxWithoutSamplesView(Investigation source) {
        return source == null ? null : new InvestigationControllerIxWithoutSamplesView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/navigateToListInvestigationsForAdmin")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetolistinvestigationsforadmin() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToListInvestigationsForAdmin();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/deleteInvestigationById")
    public ResponseEntity<Void> apiInvestigationcontrollerDeleteinvestigationbyid(@RequestParam(name = "id", required = true) Long id) {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.deleteInvestigationById(id);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/changeIxInstitutionAccordingToDept")
    public ResponseEntity<Void> apiInvestigationcontrollerChangeixinstitutionaccordingtodept() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.changeIxInstitutionAccordingToDept();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/listDeletedIxs")
    public ResponseEntity<Void> apiInvestigationcontrollerListdeletedixs() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.listDeletedIxs();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/createInvestigationWithFees")
    public ResponseEntity<Void> apiInvestigationcontrollerCreateinvestigationwithfees() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.createInvestigationWithFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/navigateToManageInvestigationForEmr")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetomanageinvestigationforemr() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToManageInvestigationForEmr();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToAddInvestigation")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetoaddinvestigation() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToAddInvestigation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationController/reportedAs")
    public ResponseEntity<Boolean> apiInvestigationcontrollerReportedas() {
        InvestigationController bean = investigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isReportedAs());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/markSelectedInactive")
    public ResponseEntity<Void> apiInvestigationcontrollerMarkselectedinactive() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.markSelectedInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/prepareAdd")
    public ResponseEntity<Void> apiInvestigationcontrollerPrepareadd() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/removeSelectedItems")
    public ResponseEntity<Void> apiInvestigationcontrollerRemoveselecteditems() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.removeSelectedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/uploadExcelToCreateAnInvestigations")
    public ResponseEntity<Void> apiInvestigationcontrollerUploadexceltocreateaninvestigations() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.uploadExcelToCreateAnInvestigations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/navigateToLimsAdminIndex")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetolimsadminindex() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToLimsAdminIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToAddInvestigationForLabForExport")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetoaddinvestigationforlabforexport() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToAddInvestigationForLabForExport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToEditPathologyFormat")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetoeditpathologyformat() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToEditPathologyFormat();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationController/investigationListDtos")
    public ResponseEntity<List<InvestigationControllerInvestigationListDtosView>> apiInvestigationcontrollerInvestigationlistdtos() {
        InvestigationController bean = investigationControllerProvider.getObject();
        List<InvestigationDTO> legacyItems = bean.getInvestigationListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInvestigationControllerInvestigationListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InvestigationControllerInvestigationListDtosView(String categoryName, String code, String departmentName, Long id, String institutionName, String legacyCategoryName, String name) {}

    private static InvestigationControllerInvestigationListDtosView toInvestigationControllerInvestigationListDtosView(InvestigationDTO source) {
        return source == null ? null : new InvestigationControllerInvestigationListDtosView(source.getCategoryName(), source.getCode(), source.getDepartmentName(), source.getId(), source.getInstitutionName(), source.getLegacyCategoryName(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToListReportFormats")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetolistreportformats() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToListReportFormats();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/prepareSelectedReportSamples")
    public ResponseEntity<Void> apiInvestigationcontrollerPrepareselectedreportsamples() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.prepareSelectedReportSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/catToIxCat")
    public ResponseEntity<Void> apiInvestigationcontrollerCattoixcat() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.catToIxCat();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToAddInvestigationForLab")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetoaddinvestigationforlab() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToAddInvestigationForLab();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToManageInvestigationsForDevelopers")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetomanageinvestigationsfordevelopers() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToManageInvestigationsForDevelopers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/changeIxReportedAsToMasterItem")
    public ResponseEntity<Void> apiInvestigationcontrollerChangeixreportedastomasteritem() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.changeIxReportedAsToMasterItem();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/unDeleteSelectedItems")
    public ResponseEntity<Void> apiInvestigationcontrollerUndeleteselecteditems() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.unDeleteSelectedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiInvestigationcontrollerInstitutiondepatrments() {
        InvestigationController bean = investigationControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationController/selectText")
    public ResponseEntity<String> apiInvestigationcontrollerSelecttext() {
        InvestigationController bean = investigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectText());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/toManageInvestigationDetails")
    public ResponseEntity<Void> apiInvestigationcontrollerTomanageinvestigationdetails() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.toManageInvestigationDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/deleteSelectedItems")
    public ResponseEntity<Void> apiInvestigationcontrollerDeleteselecteditems() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.deleteSelectedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToMultipleInvestigationUpdate")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetomultipleinvestigationupdate() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToMultipleInvestigationUpdate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToManageInvestigation")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetomanageinvestigation() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToManageInvestigation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/makeSymanticTypeForAllIx")
    public ResponseEntity<?> apiInvestigationcontrollerMakesymantictypeforallix(@RequestBody InvestigationControllerMakeSymanticTypeForAllIxRequest body) {
        InvestigationController bean = investigationControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: form:txtName)
        if (body.currentName() == null || body.currentName().isEmpty()) { UiEffects.current().invalid("form:txtName", new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setFullName(body.currentFullName());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPrintName(body.currentPrintName());
        bean.setSelectText(body.selectText());
        bean.makeSymanticTypeForAllIx();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationControllerMakeSymanticTypeForAllIxRequest(String currentCode, String currentFullName, String currentName, String currentPrintName, String selectText) {}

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

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationController/billedAs")
    public ResponseEntity<Boolean> apiInvestigationcontrollerBilledas() {
        InvestigationController bean = investigationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBilledAs());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/listAllIxs")
    public ResponseEntity<Void> apiInvestigationcontrollerListallixs() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.listAllIxs();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/toAddManyIx")
    public ResponseEntity<Void> apiInvestigationcontrollerToaddmanyix() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.toAddManyIx();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/convertSelectedInvestigationsToServices")
    public ResponseEntity<Void> apiInvestigationcontrollerConvertselectedinvestigationstoservices() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.convertSelectedInvestigationsToServices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationController/investigationDtos")
    public ResponseEntity<List<InvestigationControllerInvestigationDtosView>> apiInvestigationcontrollerInvestigationdtos() {
        InvestigationController bean = investigationControllerProvider.getObject();
        List<InvestigationDTO> legacyItems = bean.getInvestigationDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInvestigationControllerInvestigationDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InvestigationControllerInvestigationDtosView(String categoryName, String departmentName, Long id, String institutionName, String machineName, String name, Boolean retired) {}

    private static InvestigationControllerInvestigationDtosView toInvestigationControllerInvestigationDtosView(InvestigationDTO source) {
        return source == null ? null : new InvestigationControllerInvestigationDtosView(source.getCategoryName(), source.getDepartmentName(), source.getId(), source.getInstitutionName(), source.getMachineName(), source.getName(), source.getRetired());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/investigationController/navigateToListInvestigation")
    public ResponseEntity<Void> apiInvestigationcontrollerNavigatetolistinvestigation() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.navigateToListInvestigation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/uploadJsonToCreateAnInvestigations")
    public ResponseEntity<Void> apiInvestigationcontrollerUploadjsontocreateaninvestigations() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.uploadJsonToCreateAnInvestigations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/investigationController/reportItemsToWorksheetItems")
    public ResponseEntity<Void> apiInvestigationcontrollerReportitemstoworksheetitems() {
        InvestigationController bean = investigationControllerProvider.getObject();
        bean.reportItemsToWorksheetItems();
        return ResponseEntity.noContent().build();
    }
}
