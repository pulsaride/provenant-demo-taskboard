package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import java.util.Date;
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
public class RhPaymentSchemeControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider;
    private final ApplicationGates gates;

    public RhPaymentSchemeControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider, ApplicationGates gates) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.paymentSchemeControllerProvider = paymentSchemeControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/paymentSchemeController/createPaymentSchemes")
    public ResponseEntity<Void> apiPaymentschemecontrollerCreatepaymentschemes() {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        bean.createPaymentSchemes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/resetAllowedPaymentMethodForm")
    public ResponseEntity<Void> apiPaymentschemecontrollerResetallowedpaymentmethodform(@RequestBody PaymentSchemeControllerResetAllowedPaymentMethodFormRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var convertedCurrent = PaymentSchemeEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getAvailablePaymentMethodsForAllowed();
            if (body.currentAllowedPaymentMethodPaymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.currentAllowedPaymentMethodPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrentAllowedPaymentMethod().setPaymentMethod(body.currentAllowedPaymentMethodPaymentMethod());
        bean.resetAllowedPaymentMethodForm();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerResetAllowedPaymentMethodFormRequest(String current, PaymentMethod currentAllowedPaymentMethodPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/navigateToPaymentScheme")
    public ResponseEntity<Void> apiPaymentschemecontrollerNavigatetopaymentscheme() {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        bean.navigateToPaymentScheme();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentSchemeController/completePaymentSchemeChannel")
    public ResponseEntity<List<Map<String, String>>> apiPaymentschemecontrollerCompletepaymentschemechannel(@RequestParam(name = "query", required = false) String query) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var optionSource = bean.completePaymentSchemeChannel(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", PaymentSchemeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/prepareAddRestrictedPaymentMethod")
    public ResponseEntity<Void> apiPaymentschemecontrollerPrepareaddrestrictedpaymentmethod(@RequestBody PaymentSchemeControllerPrepareAddRestrictedPaymentMethodRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        var convertedCurrent = PaymentSchemeEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.currentRestrictedPaymentMethodPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentRestrictedPaymentMethodPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrentRestrictedPaymentMethod().setPaymentMethod(body.currentRestrictedPaymentMethodPaymentMethod());
        bean.prepareAddRestrictedPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerPrepareAddRestrictedPaymentMethodRequest(String current, PaymentMethod currentRestrictedPaymentMethodPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/saveSelected")
    public ResponseEntity<Void> apiPaymentschemecontrollerSaveselected(@RequestBody PaymentSchemeControllerSaveSelectedRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCurrentDepartment = DepartmentEntityConverter.asObject(body.currentDepartment(), departmentControllerBean);
        java.util.Date dateValueCurrentExpiryDate = null;
        if (gates.g16()) {
            var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
            dateValueCurrentExpiryDate = LegacyCalendarDates.parsePattern(body.currentExpiryDate(), datePattern1);
            LegacyCalendarDates.checkRange(dateValueCurrentExpiryDate, null, null);
        }
        bean.getCurrent().setDepartment(convertedCurrentDepartment);
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g3();
        if (gates.g16() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.getCurrent().setExpiryDate(dateValueCurrentExpiryDate); }
        bean.getCurrent().setMemberOrFamilyRequired(body.currentMemberOrFamilyRequired());
        bean.getCurrent().setMemberRequired(body.currentMemberRequired());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setOrderNo(body.currentOrderNo());
        bean.getCurrent().setPregnantMotherRequired(body.currentPregnantMotherRequired());
        bean.getCurrent().setPrintingName(body.currentPrintingName());
        bean.getCurrent().setSeniorCitizenRequired(body.currentSeniorCitizenRequired());
        bean.getCurrent().setStaffOrFamilyRequired(body.currentStaffOrFamilyRequired());
        bean.getCurrent().setStaffRequired(body.currentStaffRequired());
        bean.getCurrent().setValidForBilledBills(body.currentValidForBilledBills());
        bean.getCurrent().setValidForChanneling(body.currentValidForChanneling());
        bean.getCurrent().setValidForInpatientBills(body.currentValidForInpatientBills());
        bean.getCurrent().setValidForPharmacy(body.currentValidForPharmacy());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerSaveSelectedRequest(String currentDepartment, String currentExpiryDate, boolean currentMemberOrFamilyRequired, boolean currentMemberRequired, String currentName, int currentOrderNo, boolean currentPregnantMotherRequired, String currentPrintingName, boolean currentSeniorCitizenRequired, boolean currentStaffOrFamilyRequired, boolean currentStaffRequired, boolean currentValidForBilledBills, boolean currentValidForChanneling, boolean currentValidForInpatientBills, boolean currentValidForPharmacy) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/deleteRestrictedPaymentMethod")
    public ResponseEntity<Void> apiPaymentschemecontrollerDeleterestrictedpaymentmethod(@RequestBody PaymentSchemeControllerDeleteRestrictedPaymentMethodRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        var convertedCurrent = PaymentSchemeEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.currentRestrictedPaymentMethodPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentRestrictedPaymentMethodPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrentRestrictedPaymentMethod().setPaymentMethod(body.currentRestrictedPaymentMethodPaymentMethod());
        bean.deleteRestrictedPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerDeleteRestrictedPaymentMethodRequest(String current, PaymentMethod currentRestrictedPaymentMethodPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/createRestrictedPaymentMethods")
    public ResponseEntity<Void> apiPaymentschemecontrollerCreaterestrictedpaymentmethods(@RequestBody PaymentSchemeControllerCreateRestrictedPaymentMethodsRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var convertedCurrent = PaymentSchemeEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.createRestrictedPaymentMethods();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerCreateRestrictedPaymentMethodsRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/duplicateSelected")
    public ResponseEntity<Void> apiPaymentschemecontrollerDuplicateselected(@RequestBody PaymentSchemeControllerDuplicateSelectedRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCurrentDepartment = DepartmentEntityConverter.asObject(body.currentDepartment(), departmentControllerBean);
        java.util.Date dateValueCurrentExpiryDate = null;
        if (gates.g16()) {
            var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
            dateValueCurrentExpiryDate = LegacyCalendarDates.parsePattern(body.currentExpiryDate(), datePattern1);
            LegacyCalendarDates.checkRange(dateValueCurrentExpiryDate, null, null);
        }
        bean.getCurrent().setDepartment(convertedCurrentDepartment);
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g3();
        if (gates.g16() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.getCurrent().setExpiryDate(dateValueCurrentExpiryDate); }
        bean.getCurrent().setMemberOrFamilyRequired(body.currentMemberOrFamilyRequired());
        bean.getCurrent().setMemberRequired(body.currentMemberRequired());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setOrderNo(body.currentOrderNo());
        bean.getCurrent().setPregnantMotherRequired(body.currentPregnantMotherRequired());
        bean.getCurrent().setPrintingName(body.currentPrintingName());
        bean.getCurrent().setSeniorCitizenRequired(body.currentSeniorCitizenRequired());
        bean.getCurrent().setStaffOrFamilyRequired(body.currentStaffOrFamilyRequired());
        bean.getCurrent().setStaffRequired(body.currentStaffRequired());
        bean.getCurrent().setValidForBilledBills(body.currentValidForBilledBills());
        bean.getCurrent().setValidForChanneling(body.currentValidForChanneling());
        bean.getCurrent().setValidForInpatientBills(body.currentValidForInpatientBills());
        bean.getCurrent().setValidForPharmacy(body.currentValidForPharmacy());
        bean.duplicateSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerDuplicateSelectedRequest(String currentDepartment, String currentExpiryDate, boolean currentMemberOrFamilyRequired, boolean currentMemberRequired, String currentName, int currentOrderNo, boolean currentPregnantMotherRequired, String currentPrintingName, boolean currentSeniorCitizenRequired, boolean currentStaffOrFamilyRequired, boolean currentStaffRequired, boolean currentValidForBilledBills, boolean currentValidForChanneling, boolean currentValidForInpatientBills, boolean currentValidForPharmacy) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/saveSelectedRestrictedPaymentMethod")
    public ResponseEntity<Void> apiPaymentschemecontrollerSaveselectedrestrictedpaymentmethod(@RequestBody PaymentSchemeControllerSaveSelectedRestrictedPaymentMethodRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        var convertedCurrent = PaymentSchemeEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.currentRestrictedPaymentMethodPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentRestrictedPaymentMethodPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrentRestrictedPaymentMethod().setPaymentMethod(body.currentRestrictedPaymentMethodPaymentMethod());
        bean.saveSelectedRestrictedPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerSaveSelectedRestrictedPaymentMethodRequest(String current, PaymentMethod currentRestrictedPaymentMethodPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentSchemeController/paymentSchemesForOPD")
    public ResponseEntity<List<Map<String, String>>> apiPaymentschemecontrollerPaymentschemesforopd() {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var optionSource = bean.getPaymentSchemesForOPD();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", PaymentSchemeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentSchemeController/paymentSchemesForChannel")
    public ResponseEntity<List<Map<String, String>>> apiPaymentschemecontrollerPaymentschemesforchannel() {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var optionSource = bean.getPaymentSchemesForChannel();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", PaymentSchemeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/paymentSchemeController/paymentSchemesForPharmacy")
    public ResponseEntity<List<Map<String, String>>> apiPaymentschemecontrollerPaymentschemesforpharmacy() {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var optionSource = bean.getPaymentSchemesForPharmacy();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", PaymentSchemeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/navigateToManageRestrictedPaymentMethod")
    public ResponseEntity<Void> apiPaymentschemecontrollerNavigatetomanagerestrictedpaymentmethod() {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        bean.navigateToManageRestrictedPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/prepareAddAllowedPaymentMethod")
    public ResponseEntity<Void> apiPaymentschemecontrollerPrepareaddallowedpaymentmethod(@RequestBody PaymentSchemeControllerPrepareAddAllowedPaymentMethodRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var convertedCurrent = PaymentSchemeEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getAvailablePaymentMethodsForAllowed();
            if (body.currentAllowedPaymentMethodPaymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.currentAllowedPaymentMethodPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrentAllowedPaymentMethod().setPaymentMethod(body.currentAllowedPaymentMethodPaymentMethod());
        bean.prepareAddAllowedPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerPrepareAddAllowedPaymentMethodRequest(String current, PaymentMethod currentAllowedPaymentMethodPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentSchemeController/items")
    public ResponseEntity<List<Map<String, String>>> apiPaymentschemecontrollerItems() {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var optionSource = bean.getItems();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", PaymentSchemeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/deleteAllowedPaymentMethod")
    public ResponseEntity<Void> apiPaymentschemecontrollerDeleteallowedpaymentmethod(@RequestBody PaymentSchemeControllerDeleteAllowedPaymentMethodRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var convertedCurrent = PaymentSchemeEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getAvailablePaymentMethodsForAllowed();
            if (body.currentAllowedPaymentMethodPaymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.currentAllowedPaymentMethodPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrentAllowedPaymentMethod().setPaymentMethod(body.currentAllowedPaymentMethodPaymentMethod());
        bean.deleteAllowedPaymentMethod();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerDeleteAllowedPaymentMethodRequest(String current, PaymentMethod currentAllowedPaymentMethodPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/paymentSchemeController/completePaymentScheme")
    public ResponseEntity<List<Map<String, String>>> apiPaymentschemecontrollerCompletepaymentscheme(@RequestParam(name = "query", required = false) String query) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var optionSource = bean.completePaymentScheme(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", PaymentSchemeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentSchemeController/resetRestrictedPaymentMethodForm")
    public ResponseEntity<Void> apiPaymentschemecontrollerResetrestrictedpaymentmethodform(@RequestBody PaymentSchemeControllerResetRestrictedPaymentMethodFormRequest body) {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        var convertedCurrent = PaymentSchemeEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getItems();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.currentRestrictedPaymentMethodPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentRestrictedPaymentMethodPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.getCurrentRestrictedPaymentMethod().setPaymentMethod(body.currentRestrictedPaymentMethodPaymentMethod());
        bean.resetRestrictedPaymentMethodForm();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSchemeControllerResetRestrictedPaymentMethodFormRequest(String current, PaymentMethod currentRestrictedPaymentMethodPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.membership.PaymentSchemeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentSchemeController/allPaymentSchemes")
    public ResponseEntity<List<Map<String, String>>> apiPaymentschemecontrollerAllpaymentschemes() {
        PaymentSchemeController bean = paymentSchemeControllerProvider.getObject();
        var optionSource = bean.getAllPaymentSchemes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", PaymentSchemeEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
