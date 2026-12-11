package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.OptionValueType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.ConfigOption;
import com.divudi.core.entity.Department;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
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
public class RhConfigOptionControllerEndpoints {

    private final ObjectProvider<ConfigOptionController> configOptionControllerProvider;
    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ApplicationGates gates;

    public RhConfigOptionControllerEndpoints(ObjectProvider<ConfigOptionController> configOptionControllerProvider, ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ApplicationGates gates) {
        this.configOptionControllerProvider = configOptionControllerProvider;
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/configOptionController/optionValueType")
    public ResponseEntity<OptionValueType> apiConfigoptioncontrollerOptionvaluetype() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOptionValueType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/configOptionController/newOptionValueTypes")
    public ResponseEntity<List<Map<String, String>>> apiConfigoptioncontrollerNewoptionvaluetypes() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        var optionSource = bean.getNewOptionValueTypes();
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

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/detectDuplicateOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerDetectduplicateoptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.detectDuplicateOptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/configOptionController/option")
    public ResponseEntity<ConfigOptionControllerOptionView> apiConfigoptioncontrollerOption() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        return ResponseEntity.ok(toConfigOptionControllerOptionView(bean.getOption(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ConfigOptionControllerOptionView(@JsonInclude(JsonInclude.Include.NON_NULL) ConfigOptionControllerOptionDepartmentView department, @JsonInclude(JsonInclude.Include.NON_NULL) String optionKey, @JsonInclude(JsonInclude.Include.NON_NULL) String optionValue) {}

    private static ConfigOptionControllerOptionView toConfigOptionControllerOptionView(ConfigOption source, ApplicationGates gates) {
        return source == null ? null : new ConfigOptionControllerOptionView(gates.g603() ? (source.getDepartment() == null ? null : toConfigOptionControllerOptionDepartmentView(source.getDepartment())) : null, gates.g184() ? (source.getOptionKey()) : null, null);
    }

    public record ConfigOptionControllerOptionDepartmentView(String name) {}

    private static ConfigOptionControllerOptionDepartmentView toConfigOptionControllerOptionDepartmentView(Department source) {
        return source == null ? null : new ConfigOptionControllerOptionDepartmentView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/configOptionController/value")
    public ResponseEntity<String> apiConfigoptioncontrollerValue() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/listDepartmentOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerListdepartmentoptions(@RequestBody ConfigOptionControllerListDepartmentOptionsRequest body) {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = sessionControllerBean.getLoggableDepartments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.listDepartmentOptions();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ConfigOptionControllerListDepartmentOptionsRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/navigateToInstitutionOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerNavigatetoinstitutionoptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.navigateToInstitutionOptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/importMissingOnlyOptionsFromCsv")
    public ResponseEntity<Void> apiConfigoptioncontrollerImportmissingonlyoptionsfromcsv() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.importMissingOnlyOptionsFromCsv();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/listApplicationOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerListapplicationoptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.listApplicationOptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/configOptionController/paymentMethodsForOpdBilling~1")
    public ResponseEntity<List<Map<String, String>>> apiConfigoptioncontrollerPaymentmethodsforopdbilling1() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        var optionSource = bean.getPaymentMethodsForOpdBilling();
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

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/configOptionController/paymentMethodsForOpdBilling~2")
    public ResponseEntity<List<Map<String, String>>> apiConfigoptioncontrollerPaymentmethodsforopdbilling2() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        var optionSource = bean.getPaymentMethodsForOpdBilling();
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

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/prepareNewOption")
    public ResponseEntity<Void> apiConfigoptioncontrollerPreparenewoption() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.prepareNewOption();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/bulkDeleteSelectedOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerBulkdeleteselectedoptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.bulkDeleteSelectedOptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/navigateToDuplicateOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerNavigatetoduplicateoptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.navigateToDuplicateOptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/navigateToDepartmentOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerNavigatetodepartmentoptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.navigateToDepartmentOptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/configOptionController/newOptionKeySuffix")
    public ResponseEntity<String> apiConfigoptioncontrollerNewoptionkeysuffix() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewOptionKeySuffix());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/navigateToApplicationOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerNavigatetoapplicationoptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.navigateToApplicationOptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/configOptionController/options")
    public ResponseEntity<List<ConfigOptionControllerOptionsView>> apiConfigoptioncontrollerOptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        List<ConfigOption> legacyItems = bean.getOptions();
        boolean g929 = gates.g929();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toConfigOptionControllerOptionsView(legacyItem, g929)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ConfigOptionControllerOptionsView(Long id, String optionKey, String optionValue, @JsonInclude(JsonInclude.Include.NON_NULL) OptionValueType valueType) {}

    private static ConfigOptionControllerOptionsView toConfigOptionControllerOptionsView(ConfigOption source, boolean g929) {
        return source == null ? null : new ConfigOptionControllerOptionsView(source.getId(), source.getOptionKey(), source.getOptionValue(), g929 ? (source.getValueType()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/navigateToUserOptions")
    public ResponseEntity<Void> apiConfigoptioncontrollerNavigatetouseroptions() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.navigateToUserOptions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ConfigOptionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/configOptionController/importAndReplaceOptionsFromCsv")
    public ResponseEntity<Void> apiConfigoptioncontrollerImportandreplaceoptionsfromcsv() {
        ConfigOptionController bean = configOptionControllerProvider.getObject();
        bean.importAndReplaceOptionsFromCsv();
        return ResponseEntity.noContent().build();
    }
}
