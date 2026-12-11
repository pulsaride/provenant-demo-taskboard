package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
import com.divudi.adapters.out.legacy.bean.common.FormFormatController;
import com.divudi.adapters.out.legacy.bean.hr.StaffController;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.hr.EmployeeStatus;
import com.divudi.domain.core.data.hr.SalaryPaymentFrequency;
import com.divudi.domain.core.data.hr.SalaryPaymentMethod;
import com.divudi.core.entity.lab.CommonReportItem;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhStaffControllerEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;
    private final ObjectProvider<FormFormatController> formFormatControllerProvider;
    private final ObjectProvider<StaffController> staffControllerProvider;

    public RhStaffControllerEndpoints(ObjectProvider<CategoryController> categoryControllerProvider, ObjectProvider<FormFormatController> formFormatControllerProvider, ObjectProvider<StaffController> staffControllerProvider) {
        this.categoryControllerProvider = categoryControllerProvider;
        this.formFormatControllerProvider = formFormatControllerProvider;
        this.staffControllerProvider = staffControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiStaffcontrollerInstitutiondepatrments() {
        StaffController bean = staffControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/admin_edit_staff_balance")
    public ResponseEntity<Void> apiStaffcontrollerAdminEditStaffBalance() {
        StaffController bean = staffControllerProvider.getObject();
        bean.admin_edit_staff_balance();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/payingMethod")
    public ResponseEntity<List<Map<String, String>>> apiStaffcontrollerPayingmethod() {
        StaffController bean = staffControllerProvider.getObject();
        var optionSource = bean.getPayingMethod();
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

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/createDoctorsOnly")
    public ResponseEntity<Void> apiStaffcontrollerCreatedoctorsonly() {
        StaffController bean = staffControllerProvider.getObject();
        bean.createDoctorsOnly();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/navigateToListStaff")
    public ResponseEntity<Void> apiStaffcontrollerNavigatetoliststaff() {
        StaffController bean = staffControllerProvider.getObject();
        bean.navigateToListStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/tempRetireDate")
    public ResponseEntity<Date> apiStaffcontrollerTempretiredate() {
        StaffController bean = staffControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTempRetireDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/createStaffOnly")
    public ResponseEntity<Void> apiStaffcontrollerCreatestaffonly() {
        StaffController bean = staffControllerProvider.getObject();
        bean.createStaffOnly();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/signatureUrl")
    public ResponseEntity<String> apiStaffcontrollerSignatureurl() {
        StaffController bean = staffControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSignatureUrl());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/formItems")
    public ResponseEntity<List<StaffControllerFormItemsView>> apiStaffcontrollerFormitems() {
        StaffController bean = staffControllerProvider.getObject();
        List<CommonReportItem> legacyItems = bean.getFormItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStaffControllerFormItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StaffControllerFormItemsView(@JsonInclude(JsonInclude.Include.NON_NULL) String cssColor, String cssStyle, @JsonInclude(JsonInclude.Include.NON_NULL) InvestigationItemType ixItemType, @JsonInclude(JsonInclude.Include.NON_NULL) String name, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean retired) {}

    private static StaffControllerFormItemsView toStaffControllerFormItemsView(CommonReportItem source) {
        return source == null ? null : new StaffControllerFormItemsView(null, source.getCssStyle(), null, null, null);
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/navigateToStaffWelfareEligibilityAdjustmentList")
    public ResponseEntity<Void> apiStaffcontrollerNavigatetostaffwelfareeligibilityadjustmentlist() {
        StaffController bean = staffControllerProvider.getObject();
        bean.navigateToStaffWelfareEligibilityAdjustmentList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/createStaffList")
    public ResponseEntity<Void> apiStaffcontrollerCreatestafflist() {
        StaffController bean = staffControllerProvider.getObject();
        bean.createStaffList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/navigateToManageStaffWithoutDoctors")
    public ResponseEntity<Void> apiStaffcontrollerNavigatetomanagestaffwithoutdoctors() {
        StaffController bean = staffControllerProvider.getObject();
        bean.navigateToManageStaffWithoutDoctors();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/salaryPaymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiStaffcontrollerSalarypaymentmethods() {
        StaffController bean = staffControllerProvider.getObject();
        var optionSource = bean.getSalaryPaymentMethods();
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

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/staffController/listFormItems")
    public ResponseEntity<Void> apiStaffcontrollerListformitems(@RequestBody StaffControllerListFormItemsRequest body) {
        StaffController bean = staffControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        FormFormatController formFormatControllerBean = formFormatControllerProvider.getObject();
        var convertedFormCategory = CategoryEntityConverter.asObject(body.formCategory(), categoryControllerBean);
        {
            var allowedOptions = formFormatControllerBean.getItems();
            if (convertedFormCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedFormCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFormCategory(convertedFormCategory);
        bean.listFormItems();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffControllerListFormItemsRequest(String formCategory) {}

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/navigateToManageStaffIndex")
    public ResponseEntity<Void> apiStaffcontrollerNavigatetomanagestaffindex() {
        StaffController bean = staffControllerProvider.getObject();
        bean.navigateToManageStaffIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/employeeStatuses")
    public ResponseEntity<List<Map<String, String>>> apiStaffcontrollerEmployeestatuses() {
        StaffController bean = staffControllerProvider.getObject();
        var optionSource = bean.getEmployeeStatuses();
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

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/eligibleWelfareLimit")
    public ResponseEntity<Double> apiStaffcontrollerEligiblewelfarelimit() {
        StaffController bean = staffControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEligibleWelfareLimit());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/navigateToAddNewStaff")
    public ResponseEntity<Void> apiStaffcontrollerNavigatetoaddnewstaff() {
        StaffController bean = staffControllerProvider.getObject();
        bean.navigateToAddNewStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/removeResign")
    public ResponseEntity<Boolean> apiStaffcontrollerRemoveresign() {
        StaffController bean = staffControllerProvider.getObject();
        return ResponseEntity.ok(bean.isRemoveResign());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/updateCodeToIntege")
    public ResponseEntity<Void> apiStaffcontrollerUpdatecodetointege() {
        StaffController bean = staffControllerProvider.getObject();
        bean.updateCodeToIntege();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/staffController/listenerWithNotice")
    public ResponseEntity<Void> apiStaffcontrollerListenerwithnotice() {
        StaffController bean = staffControllerProvider.getObject();
        bean.listenerWithNotice();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffController/resetStaffBalance")
    public ResponseEntity<Double> apiStaffcontrollerResetstaffbalance() {
        StaffController bean = staffControllerProvider.getObject();
        return ResponseEntity.ok(bean.getResetStaffBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/navigateToAdminStaffViewSignature")
    public ResponseEntity<Void> apiStaffcontrollerNavigatetoadminstaffviewsignature() {
        StaffController bean = staffControllerProvider.getObject();
        bean.navigateToAdminStaffViewSignature();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/createStaffListWithOutSpecility")
    public ResponseEntity<Void> apiStaffcontrollerCreatestafflistwithoutspecility() {
        StaffController bean = staffControllerProvider.getObject();
        bean.createStaffListWithOutSpecility();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/removeSelectedItems")
    public ResponseEntity<Void> apiStaffcontrollerRemoveselecteditems() {
        StaffController bean = staffControllerProvider.getObject();
        bean.removeSelectedItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/saveSignatureUrl")
    public ResponseEntity<Void> apiStaffcontrollerSavesignatureurl() {
        StaffController bean = staffControllerProvider.getObject();
        bean.saveSignatureUrl();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/navigateToManageStaff")
    public ResponseEntity<Void> apiStaffcontrollerNavigatetomanagestaff() {
        StaffController bean = staffControllerProvider.getObject();
        bean.navigateToManageStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/removeSignatureUrl")
    public ResponseEntity<Void> apiStaffcontrollerRemovesignatureurl() {
        StaffController bean = staffControllerProvider.getObject();
        bean.removeSignatureUrl();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffController/assignEligibleWelfareLimitToSelectedStaff")
    public ResponseEntity<?> apiStaffcontrollerAssigneligiblewelfarelimittoselectedstaff(@RequestBody Double body) {
        StaffController bean = staffControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setEligibleWelfareLimit(body);
        bean.assignEligibleWelfareLimitToSelectedStaff();
        return ResponseEntity.noContent().build();
    }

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
}
