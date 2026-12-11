package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.InstitutionController;
import com.divudi.core.data.InstitutionType;
import com.divudi.core.entity.AuditEvent;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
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
public class RhInstitutionControllerEndpoints {

    private final ObjectProvider<InstitutionController> institutionControllerProvider;
    private final ApplicationGates gates;

    public RhInstitutionControllerEndpoints(ObjectProvider<InstitutionController> institutionControllerProvider, ApplicationGates gates) {
        this.institutionControllerProvider = institutionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/updateAgentCreditLimit")
    public ResponseEntity<Void> apiInstitutioncontrollerUpdateagentcreditlimit(@RequestBody InstitutionControllerUpdateAgentCreditLimitRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.getCurrent().setAllowedCredit(body.currentAllowedCredit());
        bean.getCurrent().setDescreption(body.currentDescreption());
        bean.getCurrent().setMaxCreditLimit(body.currentMaxCreditLimit());
        bean.getCurrent().setStandardCreditLimit(body.currentStandardCreditLimit());
        bean.setSelectText(body.selectText());
        bean.updateAgentCreditLimit();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerUpdateAgentCreditLimitRequest(double currentAllowedCredit, String currentDescreption, double currentMaxCreditLimit, double currentStandardCreditLimit, String selectText) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionController/institutionType")
    public ResponseEntity<InstitutionType> apiInstitutioncontrollerInstitutiontype() {
        InstitutionController bean = institutionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInstitutionType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/formatAgentSerial")
    public ResponseEntity<Void> apiInstitutioncontrollerFormatagentserial(@RequestBody InstitutionControllerFormatAgentSerialRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setAddress(body.agencyAddress()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setChequePrintingName(body.agencyChequePrintingName()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().getContactPerson().setEmail(body.agencyContactPersonEmail()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().getContactPerson().setMobile(body.agencyContactPersonMobile()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().getContactPerson().setName(body.agencyContactPersonName()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().getContactPerson().setPhone(body.agencyContactPersonPhone()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setDescreption(body.agencyDescreption()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setEmail(body.agencyEmail()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setFax(body.agencyFax()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setInactive(body.agencyInactive()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setInstitutionCode(body.agencyInstitutionCode()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setMobile(body.agencyMobile()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setName(body.agencyName()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setPhone(body.agencyPhone()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.getAgency().setWeb(body.agencyWeb()); }
        if (gates.g12() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4) { bean.setSelectText(body.selectText()); }
        bean.formatAgentSerial();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerFormatAgentSerialRequest(String agencyAddress, String agencyChequePrintingName, String agencyContactPersonEmail, String agencyContactPersonMobile, String agencyContactPersonName, String agencyContactPersonPhone, String agencyDescreption, String agencyEmail, String agencyFax, boolean agencyInactive, String agencyInstitutionCode, String agencyMobile, String agencyName, String agencyPhone, String agencyWeb, String selectText) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/setFilterToAll")
    public ResponseEntity<Void> apiInstitutioncontrollerSetfiltertoall() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/deleteSite")
    public ResponseEntity<Void> apiInstitutioncontrollerDeletesite(@RequestBody InstitutionControllerDeleteSiteRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.isEditable(); controlDisabled0 = !Boolean.TRUE.equals(leaf); }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1510();
        if (!controlDisabled0 && gates.g47() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.getCurrent().setCode(body.currentCode()); }
        if (!controlDisabled0 && gates.g47() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.getCurrent().setName(body.currentName()); }
        bean.deleteSite();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerDeleteSiteRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/saveSelectedSite")
    public ResponseEntity<Void> apiInstitutioncontrollerSaveselectedsite(@RequestBody InstitutionControllerSaveSelectedSiteRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.isEditable(); controlDisabled0 = !Boolean.TRUE.equals(leaf); }
        if (!controlDisabled0) { bean.getCurrent().setCode(body.currentCode()); }
        if (!controlDisabled0) { bean.getCurrent().setName(body.currentName()); }
        bean.saveSelectedSite();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerSaveSelectedSiteRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/toggleInstitutionStatus")
    public ResponseEntity<Void> apiInstitutioncontrollerToggleinstitutionstatus() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.toggleInstitutionStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionController/institutionTypes~1")
    public ResponseEntity<List<Map<String, String>>> apiInstitutioncontrollerInstitutiontypes1() {
        InstitutionController bean = institutionControllerProvider.getObject();
        var optionSource = bean.getInstitutionTypes();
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

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/deleteInstitution")
    public ResponseEntity<Void> apiInstitutioncontrollerDeleteinstitution() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.deleteInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/makeNull")
    public ResponseEntity<Void> apiInstitutioncontrollerMakenull() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionController/selectText")
    public ResponseEntity<String> apiInstitutioncontrollerSelecttext() {
        InstitutionController bean = institutionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/updateCollectingCentreCreditLimit")
    public ResponseEntity<Void> apiInstitutioncontrollerUpdatecollectingcentrecreditlimit(@RequestBody InstitutionControllerUpdateCollectingCentreCreditLimitRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.getCurrent().setAllowedCredit(body.currentAllowedCredit());
        bean.getCurrent().setMaxCreditLimit(body.currentMaxCreditLimit());
        bean.getCurrent().setStandardCreditLimit(body.currentStandardCreditLimit());
        bean.updateCollectingCentreCreditLimit();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerUpdateCollectingCentreCreditLimitRequest(double currentAllowedCredit, double currentMaxCreditLimit, double currentStandardCreditLimit) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/toggleSiteStatus")
    public ResponseEntity<Void> apiInstitutioncontrollerTogglesitestatus() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.toggleSiteStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/saveSelectedAgency")
    public ResponseEntity<Void> apiInstitutioncontrollerSaveselectedagency(@RequestBody InstitutionControllerSaveSelectedAgencyRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.getAgency().setAddress(body.agencyAddress());
        bean.getAgency().setChequePrintingName(body.agencyChequePrintingName());
        bean.getAgency().getContactPerson().setEmail(body.agencyContactPersonEmail());
        bean.getAgency().getContactPerson().setMobile(body.agencyContactPersonMobile());
        bean.getAgency().getContactPerson().setName(body.agencyContactPersonName());
        bean.getAgency().getContactPerson().setPhone(body.agencyContactPersonPhone());
        bean.getAgency().setDescreption(body.agencyDescreption());
        bean.getAgency().setEmail(body.agencyEmail());
        bean.getAgency().setFax(body.agencyFax());
        bean.getAgency().setInactive(body.agencyInactive());
        bean.getAgency().setInstitutionCode(body.agencyInstitutionCode());
        bean.getAgency().setMobile(body.agencyMobile());
        bean.getAgency().setName(body.agencyName());
        bean.getAgency().setPhone(body.agencyPhone());
        bean.getAgency().setWeb(body.agencyWeb());
        bean.setSelectText(body.selectText());
        bean.saveSelectedAgency();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerSaveSelectedAgencyRequest(String agencyAddress, String agencyChequePrintingName, String agencyContactPersonEmail, String agencyContactPersonMobile, String agencyContactPersonName, String agencyContactPersonPhone, String agencyDescreption, String agencyEmail, String agencyFax, boolean agencyInactive, String agencyInstitutionCode, String agencyMobile, String agencyName, String agencyPhone, String agencyWeb, String selectText) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/fetchSelectedAgencys")
    public ResponseEntity<Void> apiInstitutioncontrollerFetchselectedagencys(@RequestBody String body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.setSelectText(body);
        bean.fetchSelectedAgencys();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/toEditInstitution")
    public ResponseEntity<Void> apiInstitutioncontrollerToeditinstitution() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.toEditInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/detectDuplicateInstitutions")
    public ResponseEntity<Void> apiInstitutioncontrollerDetectduplicateinstitutions() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.detectDuplicateInstitutions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/deleteAgency")
    public ResponseEntity<Void> apiInstitutioncontrollerDeleteagency(@RequestBody InstitutionControllerDeleteAgencyRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.getAgency().setAddress(body.agencyAddress());
        bean.getAgency().setChequePrintingName(body.agencyChequePrintingName());
        bean.getAgency().getContactPerson().setEmail(body.agencyContactPersonEmail());
        bean.getAgency().getContactPerson().setMobile(body.agencyContactPersonMobile());
        bean.getAgency().getContactPerson().setName(body.agencyContactPersonName());
        bean.getAgency().getContactPerson().setPhone(body.agencyContactPersonPhone());
        bean.getAgency().setDescreption(body.agencyDescreption());
        bean.getAgency().setEmail(body.agencyEmail());
        bean.getAgency().setFax(body.agencyFax());
        bean.getAgency().setInactive(body.agencyInactive());
        bean.getAgency().setInstitutionCode(body.agencyInstitutionCode());
        bean.getAgency().setMobile(body.agencyMobile());
        bean.getAgency().setName(body.agencyName());
        bean.getAgency().setPhone(body.agencyPhone());
        bean.getAgency().setWeb(body.agencyWeb());
        bean.setSelectText(body.selectText());
        bean.deleteAgency();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerDeleteAgencyRequest(String agencyAddress, String agencyChequePrintingName, String agencyContactPersonEmail, String agencyContactPersonMobile, String agencyContactPersonName, String agencyContactPersonPhone, String agencyDescreption, String agencyEmail, String agencyFax, boolean agencyInactive, String agencyInstitutionCode, String agencyMobile, String agencyName, String agencyPhone, String agencyWeb, String selectText) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/toAddNewInstitution")
    public ResponseEntity<Void> apiInstitutioncontrollerToaddnewinstitution() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.toAddNewInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/navigatetoActivateInstitutions")
    public ResponseEntity<Void> apiInstitutioncontrollerNavigatetoactivateinstitutions() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.navigatetoActivateInstitutions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionController/institutionTypes~2")
    public ResponseEntity<List<Map<String, String>>> apiInstitutioncontrollerInstitutiontypes2() {
        InstitutionController bean = institutionControllerProvider.getObject();
        var optionSource = bean.getInstitutionTypes();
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

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/removeSelectedItems")
    public ResponseEntity<Void> apiInstitutioncontrollerRemoveselecteditems() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.removeSelectedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/fillInstitutionAuditEvents")
    public ResponseEntity<Void> apiInstitutioncontrollerFillinstitutionauditevents() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.fillInstitutionAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/navigateToDuplicateInstitutions")
    public ResponseEntity<Void> apiInstitutioncontrollerNavigatetoduplicateinstitutions() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.navigateToDuplicateInstitutions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/toListInstitutions")
    public ResponseEntity<Void> apiInstitutioncontrollerTolistinstitutions() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.toListInstitutions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/institutionController/filterStatusDisplay")
    public ResponseEntity<String> apiInstitutioncontrollerFilterstatusdisplay() {
        InstitutionController bean = institutionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFilterStatusDisplay());
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/fillRetiredInstitution")
    public ResponseEntity<Void> apiInstitutioncontrollerFillretiredinstitution(@RequestBody InstitutionType body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        {
            var allowedOptions = bean.getInstitutionTypes();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setInstitutionType(body);
        bean.fillRetiredInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/setFilterToInactive")
    public ResponseEntity<Void> apiInstitutioncontrollerSetfiltertoinactive() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/institutionController/setFilterToActive")
    public ResponseEntity<Void> apiInstitutioncontrollerSetfiltertoactive() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/prepareAddAgency")
    public ResponseEntity<Void> apiInstitutioncontrollerPrepareaddagency(@RequestBody InstitutionControllerPrepareAddAgencyRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.getAgency().setAddress(body.agencyAddress());
        bean.getAgency().setChequePrintingName(body.agencyChequePrintingName());
        bean.getAgency().getContactPerson().setEmail(body.agencyContactPersonEmail());
        bean.getAgency().getContactPerson().setMobile(body.agencyContactPersonMobile());
        bean.getAgency().getContactPerson().setName(body.agencyContactPersonName());
        bean.getAgency().getContactPerson().setPhone(body.agencyContactPersonPhone());
        bean.getAgency().setDescreption(body.agencyDescreption());
        bean.getAgency().setEmail(body.agencyEmail());
        bean.getAgency().setFax(body.agencyFax());
        bean.getAgency().setInactive(body.agencyInactive());
        bean.getAgency().setInstitutionCode(body.agencyInstitutionCode());
        bean.getAgency().setMobile(body.agencyMobile());
        bean.getAgency().setName(body.agencyName());
        bean.getAgency().setPhone(body.agencyPhone());
        bean.getAgency().setWeb(body.agencyWeb());
        bean.setSelectText(body.selectText());
        bean.prepareAddAgency();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerPrepareAddAgencyRequest(String agencyAddress, String agencyChequePrintingName, String agencyContactPersonEmail, String agencyContactPersonMobile, String agencyContactPersonName, String agencyContactPersonPhone, String agencyDescreption, String agencyEmail, String agencyFax, boolean agencyInactive, String agencyInstitutionCode, String agencyMobile, String agencyName, String agencyPhone, String agencyWeb, String selectText) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/toAdminManageInstitutions")
    public ResponseEntity<Void> apiInstitutioncontrollerToadminmanageinstitutions() {
        InstitutionController bean = institutionControllerProvider.getObject();
        bean.toAdminManageInstitutions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/institutionController/prepareAddSite")
    public ResponseEntity<Void> apiInstitutioncontrollerPrepareaddsite(@RequestBody InstitutionControllerPrepareAddSiteRequest body) {
        InstitutionController bean = institutionControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.isEditable(); controlDisabled0 = !Boolean.TRUE.equals(leaf); }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1510();
        if (!controlDisabled0 && gates.g47() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.getCurrent().setCode(body.currentCode()); }
        if (!controlDisabled0 && gates.g47() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.getCurrent().setName(body.currentName()); }
        bean.prepareAddSite();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InstitutionControllerPrepareAddSiteRequest(String currentCode, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.InstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/institutionController/institutionAuditEvents")
    public ResponseEntity<List<InstitutionControllerInstitutionAuditEventsView>> apiInstitutioncontrollerInstitutionauditevents() {
        InstitutionController bean = institutionControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getInstitutionAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInstitutionControllerInstitutionAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InstitutionControllerInstitutionAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static InstitutionControllerInstitutionAuditEventsView toInstitutionControllerInstitutionAuditEventsView(AuditEvent source) {
        return source == null ? null : new InstitutionControllerInstitutionAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }
}
