package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.ItemController;
import com.divudi.adapters.out.legacy.bean.lab.InvestigationCategoryController;
import com.divudi.core.data.DepartmentItemCount;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.InstitutionItemCount;
import com.divudi.core.data.ItemLight;
import com.divudi.domain.core.data.dataStructure.ItemFeeRow;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.ItemFee;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.io.IOException;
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
public class RhItemControllerEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;
    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<ItemController> itemControllerProvider;
    private final ObjectProvider<InvestigationCategoryController> investigationCategoryControllerProvider;
    private final ApplicationGates gates;

    public RhItemControllerEndpoints(ObjectProvider<CategoryController> categoryControllerProvider, ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<ItemController> itemControllerProvider, ObjectProvider<InvestigationCategoryController> investigationCategoryControllerProvider, ApplicationGates gates) {
        this.categoryControllerProvider = categoryControllerProvider;
        this.departmentControllerProvider = departmentControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.itemControllerProvider = itemControllerProvider;
        this.investigationCategoryControllerProvider = investigationCategoryControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unMarkSelectedItemsToAllowPriorityMarkingWhenBilling")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemstoallowprioritymarkingwhenbilling(@RequestBody ItemControllerUnMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unMarkSelectedItemsToAllowPriorityMarkingWhenBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/fillItemsWithInvestigationsAndServices")
    public ResponseEntity<Void> apiItemcontrollerFillitemswithinvestigationsandservices() {
        ItemController bean = itemControllerProvider.getObject();
        bean.fillItemsWithInvestigationsAndServices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unMarkSelectedItemsToAllowSnedSMS")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemstoallowsnedsms(@RequestBody ItemControllerUnMarkSelectedItemsToAllowSnedSMSRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unMarkSelectedItemsToAllowSnedSMS();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnMarkSelectedItemsToAllowSnedSMSRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/toManageItemIndex")
    public ResponseEntity<Void> apiItemcontrollerTomanageitemindex() {
        ItemController bean = itemControllerProvider.getObject();
        bean.toManageItemIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsToAllowCalculatedRequerd")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemstoallowcalculatedrequerd(@RequestBody ItemControllerMarkSelectedItemsToAllowCalculatedRequerdRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsToAllowCalculatedRequerd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsToAllowCalculatedRequerdRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/updateItemsAndFees")
    public ResponseEntity<Void> apiItemcontrollerUpdateitemsandfees(@RequestBody ItemControllerUpdateItemsAndFeesRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = bean.getDepartments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getFeeTypes();
            if (body.feeType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.feeType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.setFeeType(body.feeType());
        bean.updateItemsAndFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUpdateItemsAndFeesRequest(String department, FeeType feeType) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unmarkSelectedItemsFeesChangableAtBilling")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemsfeeschangableatbilling(@RequestBody ItemControllerUnmarkSelectedItemsFeesChangableAtBillingRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unmarkSelectedItemsFeesChangableAtBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnmarkSelectedItemsFeesChangableAtBillingRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemController/reloadItemsFromDatabase")
    public ResponseEntity<Void> apiItemcontrollerReloaditemsfromdatabase() {
        ItemController bean = itemControllerProvider.getObject();
        bean.reloadItemsFromDatabase();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/removeTest")
    public ResponseEntity<Void> apiItemcontrollerRemovetest() {
        ItemController bean = itemControllerProvider.getObject();
        bean.removeTest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemController/createItemFessForItemsWithoutFee")
    public ResponseEntity<Void> apiItemcontrollerCreateitemfessforitemswithoutfee() {
        ItemController bean = itemControllerProvider.getObject();
        bean.createItemFessForItemsWithoutFee();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/investigationSampleComponents")
    public ResponseEntity<List<ItemControllerInvestigationSampleComponentsView>> apiItemcontrollerInvestigationsamplecomponents() {
        ItemController bean = itemControllerProvider.getObject();
        List<Item> legacyItems = bean.getInvestigationSampleComponents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemControllerInvestigationSampleComponentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemControllerInvestigationSampleComponentsView(Long id, String name) {}

    private static ItemControllerInvestigationSampleComponentsView toItemControllerInvestigationSampleComponentsView(Item source) {
        return source == null ? null : new ItemControllerInvestigationSampleComponentsView(source.getId(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemController/completeInvestigation")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompleteinvestigation(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeInvestigation(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/createOpdSeviceInvestgationList")
    public ResponseEntity<Void> apiItemcontrollerCreateopdseviceinvestgationlist() {
        ItemController bean = itemControllerProvider.getObject();
        bean.createOpdSeviceInvestgationList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unMarkSelectedItemsForRatesvisibleduringInwardBilling")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemsforratesvisibleduringinwardbilling(@RequestBody ItemControllerUnMarkSelectedItemsForRatesvisibleduringInwardBillingRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unMarkSelectedItemsForRatesvisibleduringInwardBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnMarkSelectedItemsForRatesvisibleduringInwardBillingRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/navigateToEditFeaturesOfMultipleItems")
    public ResponseEntity<Void> apiItemcontrollerNavigatetoeditfeaturesofmultipleitems() {
        ItemController bean = itemControllerProvider.getObject();
        bean.navigateToEditFeaturesOfMultipleItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/navigateToListItemsOfSelectedInstitution")
    public ResponseEntity<Void> apiItemcontrollerNavigatetolistitemsofselectedinstitution() {
        ItemController bean = itemControllerProvider.getObject();
        bean.navigateToListItemsOfSelectedInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/sampleComponent")
    public ResponseEntity<ItemControllerSampleComponentView> apiItemcontrollerSamplecomponent() {
        ItemController bean = itemControllerProvider.getObject();
        return ResponseEntity.ok(toItemControllerSampleComponentView(bean.getSampleComponent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemControllerSampleComponentView(String name, ItemControllerSampleComponentParentItemView parentItem) {}

    private static ItemControllerSampleComponentView toItemControllerSampleComponentView(Item source) {
        return source == null ? null : new ItemControllerSampleComponentView(source.getName(), source.getParentItem() == null ? null : toItemControllerSampleComponentParentItemView(source.getParentItem()));
    }

    public record ItemControllerSampleComponentParentItemView(String name) {}

    private static ItemControllerSampleComponentParentItemView toItemControllerSampleComponentParentItemView(Item source) {
        return source == null ? null : new ItemControllerSampleComponentParentItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/fillInvestigations")
    public ResponseEntity<Void> apiItemcontrollerFillinvestigations() {
        ItemController bean = itemControllerProvider.getObject();
        bean.fillInvestigations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsAsPrintSessionNumber")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemsasprintsessionnumber(@RequestBody ItemControllerMarkSelectedItemsAsPrintSessionNumberRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsAsPrintSessionNumber();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsAsPrintSessionNumberRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/dealorItem")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerDealoritem() {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.getDealorItem();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsToAllowSnedSMS")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemstoallowsnedsms(@RequestBody ItemControllerMarkSelectedItemsToAllowSnedSMSRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsToAllowSnedSMS();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsToAllowSnedSMSRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/institutionItemCounts")
    public ResponseEntity<List<ItemControllerInstitutionItemCountsView>> apiItemcontrollerInstitutionitemcounts() {
        ItemController bean = itemControllerProvider.getObject();
        List<InstitutionItemCount> legacyItems = bean.getInstitutionItemCounts();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemControllerInstitutionItemCountsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemControllerInstitutionItemCountsView(String institutionCode, String institutionName, Long itemCount) {}

    private static ItemControllerInstitutionItemCountsView toItemControllerInstitutionItemCountsView(InstitutionItemCount source) {
        return source == null ? null : new ItemControllerInstitutionItemCountsView(source.getInstitutionCode(), source.getInstitutionName(), source.getItemCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call)
    @GetMapping("/api/itemController/itemFeeRows")
    public ResponseEntity<List<ItemControllerItemFeeRowsView>> apiItemcontrollerItemfeerows() {
        ItemController bean = itemControllerProvider.getObject();
        List<ItemFeeRow> legacyItems = bean.getItemFeeRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemControllerItemFeeRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemControllerItemFeeRowsView(Double collectingCentreFee, Double collectingCentreFeeForForeigners, Long collectingCentreFeeId, String feeInstitution, Double hospitalFee, Double hospitalFeeForForeigners, Long hospitalFeeId, Long itemId, String itemInstitution, String itemName) {}

    private static ItemControllerItemFeeRowsView toItemControllerItemFeeRowsView(ItemFeeRow source) {
        return source == null ? null : new ItemControllerItemFeeRowsView(source.getCollectingCentreFee(), source.getCollectingCentreFeeForForeigners(), source.getCollectingCentreFeeId(), source.getFeeInstitution(), source.getHospitalFee(), source.getHospitalFeeForForeigners(), source.getHospitalFeeId(), source.getItemId(), source.getItemInstitution(), source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemController/updateSelectedFeesForDiscountAllow")
    public ResponseEntity<Void> apiItemcontrollerUpdateselectedfeesfordiscountallow() {
        ItemController bean = itemControllerProvider.getObject();
        bean.updateSelectedFeesForDiscountAllow();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/downloadItems")
    public ResponseEntity<Void> apiItemcontrollerDownloaditems() throws IOException {
        ItemController bean = itemControllerProvider.getObject();
        bean.downloadItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemController/makeAllItemsToAllowDiscounts")
    public ResponseEntity<Void> apiItemcontrollerMakeallitemstoallowdiscounts() {
        ItemController bean = itemControllerProvider.getObject();
        bean.makeAllItemsToAllowDiscounts();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/machineTests")
    public ResponseEntity<List<ItemControllerMachineTestsView>> apiItemcontrollerMachinetests() {
        ItemController bean = itemControllerProvider.getObject();
        List<Item> legacyItems = bean.getMachineTests();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemControllerMachineTestsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemControllerMachineTestsView(String code, String descreption, Long id, String name) {}

    private static ItemControllerMachineTestsView toItemControllerMachineTestsView(Item source) {
        return source == null ? null : new ItemControllerMachineTestsView(source.getCode(), source.getDescreption(), source.getId(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemController/completeServicesPlusInvestigationsAll")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompleteservicesplusinvestigationsall(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeServicesPlusInvestigationsAll(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemController/completeStoreItem")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompletestoreitem(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeStoreItem(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unmarkSelectedItemsAsDiscountableAtBilling")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemsasdiscountableatbilling(@RequestBody ItemControllerUnmarkSelectedItemsAsDiscountableAtBillingRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unmarkSelectedItemsAsDiscountableAtBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnmarkSelectedItemsAsDiscountableAtBillingRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unmarkSelectedItemsAsNotToPrintSessionNumber")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemsasnottoprintsessionnumber(@RequestBody ItemControllerUnmarkSelectedItemsAsNotToPrintSessionNumberRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unmarkSelectedItemsAsNotToPrintSessionNumber();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnmarkSelectedItemsAsNotToPrintSessionNumberRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/filteredItems")
    public ResponseEntity<List<ItemControllerFilteredItemsView>> apiItemcontrollerFiltereditems() {
        ItemController bean = itemControllerProvider.getObject();
        List<ItemLight> legacyItems = bean.getFilteredItems();
        boolean g552 = gates.g552();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemControllerFilteredItemsView(legacyItem, g552)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemControllerFilteredItemsView(String code, @JsonInclude(JsonInclude.Include.NON_NULL) String feeName, @JsonInclude(JsonInclude.Include.NON_NULL) Double feeValue, @JsonInclude(JsonInclude.Include.NON_NULL) Double feeValueForeign, String name, Double total) {}

    private static ItemControllerFilteredItemsView toItemControllerFilteredItemsView(ItemLight source, boolean g552) {
        return source == null ? null : new ItemControllerFilteredItemsView(source.getCode(), g552 ? (source.getFeeName()) : null, g552 ? (source.getFeeValue()) : null, g552 ? (source.getFeeValueForeign()) : null, source.getName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemController/completeTheatreItems")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompletetheatreitems(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeTheatreItems(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/completeMasterItems")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompletemasteritems(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeMasterItems(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemController/refreshInvestigationsAndServices")
    public ResponseEntity<Void> apiItemcontrollerRefreshinvestigationsandservices() {
        ItemController bean = itemControllerProvider.getObject();
        bean.refreshInvestigationsAndServices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/createAllItemsFeeList")
    public ResponseEntity<Void> apiItemcontrollerCreateallitemsfeelist(@RequestBody ItemControllerCreateAllItemsFeeListRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = bean.getDepartments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getFeeTypes();
            if (body.feeType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.feeType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.setFeeType(body.feeType());
        bean.createAllItemsFeeList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerCreateAllItemsFeeListRequest(String department, FeeType feeType) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/uploadAddReplaceItemsFromId")
    public ResponseEntity<Void> apiItemcontrollerUploadaddreplaceitemsfromid() {
        ItemController bean = itemControllerProvider.getObject();
        bean.uploadAddReplaceItemsFromId();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/processInstitutionItemCount")
    public ResponseEntity<Void> apiItemcontrollerProcessinstitutionitemcount() {
        ItemController bean = itemControllerProvider.getObject();
        bean.processInstitutionItemCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsForRatesvisibleduringInwardBilling")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemsforratesvisibleduringinwardbilling(@RequestBody ItemControllerMarkSelectedItemsForRatesvisibleduringInwardBillingRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsForRatesvisibleduringInwardBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsForRatesvisibleduringInwardBillingRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemController/completeAllServicesAndInvestigations")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompleteallservicesandinvestigations(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeAllServicesAndInvestigations(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemController/navigateToListAllItems")
    public ResponseEntity<Void> apiItemcontrollerNavigatetolistallitems() {
        ItemController bean = itemControllerProvider.getObject();
        bean.navigateToListAllItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemController/updateSelectedItemFees")
    public ResponseEntity<Void> apiItemcontrollerUpdateselecteditemfees() {
        ItemController bean = itemControllerProvider.getObject();
        bean.updateSelectedItemFees();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/feeType")
    public ResponseEntity<FeeType> apiItemcontrollerFeetype() {
        ItemController bean = itemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFeeType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemController/completeAmpAndAmppNames")
    public ResponseEntity<List<String>> apiItemcontrollerCompleteampandamppnames(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        return ResponseEntity.ok(bean.completeAmpAndAmppNames(query));
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unMarkSelectedItemsForRequestForQuentity")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemsforrequestforquentity(@RequestBody ItemControllerUnMarkSelectedItemsForRequestForQuentityRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unMarkSelectedItemsForRequestForQuentity();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnMarkSelectedItemsForRequestForQuentityRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/createInwardList")
    public ResponseEntity<Void> apiItemcontrollerCreateinwardlist() {
        ItemController bean = itemControllerProvider.getObject();
        bean.createInwardList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/allItemFees")
    public ResponseEntity<List<ItemControllerAllItemFeesView>> apiItemcontrollerAllitemfees() {
        ItemController bean = itemControllerProvider.getObject();
        List<ItemFee> legacyItems = bean.getAllItemFees();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemControllerAllItemFeesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemControllerAllItemFeesView(ItemControllerAllItemFeesDepartmentView department, double fee, FeeType feeType, double ffee, Long id, ItemControllerAllItemFeesInstitutionView institution, ItemControllerAllItemFeesItemView item) {}

    private static ItemControllerAllItemFeesView toItemControllerAllItemFeesView(ItemFee source) {
        return source == null ? null : new ItemControllerAllItemFeesView(source.getDepartment() == null ? null : toItemControllerAllItemFeesDepartmentView(source.getDepartment()), source.getFee(), source.getFeeType(), source.getFfee(), source.getId(), source.getInstitution() == null ? null : toItemControllerAllItemFeesInstitutionView(source.getInstitution()), source.getItem() == null ? null : toItemControllerAllItemFeesItemView(source.getItem()));
    }

    public record ItemControllerAllItemFeesDepartmentView(String name) {}

    private static ItemControllerAllItemFeesDepartmentView toItemControllerAllItemFeesDepartmentView(Department source) {
        return source == null ? null : new ItemControllerAllItemFeesDepartmentView(source.getName());
    }

    public record ItemControllerAllItemFeesInstitutionView(String name) {}

    private static ItemControllerAllItemFeesInstitutionView toItemControllerAllItemFeesInstitutionView(Institution source) {
        return source == null ? null : new ItemControllerAllItemFeesInstitutionView(source.getName());
    }

    public record ItemControllerAllItemFeesItemView(String name) {}

    private static ItemControllerAllItemFeesItemView toItemControllerAllItemFeesItemView(Item source) {
        return source == null ? null : new ItemControllerAllItemFeesItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsToAllowPriorityMarkingWhenBilling")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemstoallowprioritymarkingwhenbilling(@RequestBody ItemControllerMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsToAllowPriorityMarkingWhenBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsToAllowPriorityMarkingWhenBillingRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/completeMedicineByTypePriority")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompletemedicinebytypepriority(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeMedicineByTypePriority(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/navigateToListItemsOfSelectedDepartment")
    public ResponseEntity<Void> apiItemcontrollerNavigatetolistitemsofselecteddepartment() {
        ItemController bean = itemControllerProvider.getObject();
        bean.navigateToListItemsOfSelectedDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unMarkSelectedItemsToAllowCalculatedRequerd")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemstoallowcalculatedrequerd(@RequestBody ItemControllerUnMarkSelectedItemsToAllowCalculatedRequerdRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unMarkSelectedItemsToAllowCalculatedRequerd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnMarkSelectedItemsToAllowCalculatedRequerdRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/unMarkSelectedItemsForPrintSeparateFees")
    public ResponseEntity<Void> apiItemcontrollerUnmarkselecteditemsforprintseparatefees(@RequestBody ItemControllerUnMarkSelectedItemsForPrintSeparateFeesRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.unMarkSelectedItemsForPrintSeparateFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUnMarkSelectedItemsForPrintSeparateFeesRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsForRequestForQuentity")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemsforrequestforquentity(@RequestBody ItemControllerMarkSelectedItemsForRequestForQuentityRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsForRequestForQuentity();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsForRequestForQuentityRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/itemController/removeSampleComponent")
    public ResponseEntity<Void> apiItemcontrollerRemovesamplecomponent() {
        ItemController bean = itemControllerProvider.getObject();
        bean.removeSampleComponent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/departments")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerDepartments() {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.getDepartments();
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

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsAsDiscountableAtBilling")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemsasdiscountableatbilling(@RequestBody ItemControllerMarkSelectedItemsAsDiscountableAtBillingRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsAsDiscountableAtBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsAsDiscountableAtBillingRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/navigateToListAllItemsForAdmin")
    public ResponseEntity<Void> apiItemcontrollerNavigatetolistallitemsforadmin() {
        ItemController bean = itemControllerProvider.getObject();
        bean.navigateToListAllItemsForAdmin();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/addSessionNumberType")
    public ResponseEntity<Void> apiItemcontrollerAddsessionnumbertype(@RequestBody ItemControllerAddSessionNumberTypeRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.addSessionNumberType();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerAddSessionNumberTypeRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/fillServices")
    public ResponseEntity<Void> apiItemcontrollerFillservices() {
        ItemController bean = itemControllerProvider.getObject();
        bean.fillServices();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/completeService")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompleteservice(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeService(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/completeOpdItemsByNamesAndCode")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompleteopditemsbynamesandcode(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeOpdItemsByNamesAndCode(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsFeesChangableAtBilling")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemsfeeschangableatbilling(@RequestBody ItemControllerMarkSelectedItemsFeesChangableAtBillingRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsFeesChangableAtBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsFeesChangableAtBillingRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/completeMedicine")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompletemedicine(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeMedicine(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/processDepartmentItemCount")
    public ResponseEntity<Void> apiItemcontrollerProcessdepartmentitemcount() {
        ItemController bean = itemControllerProvider.getObject();
        bean.processDepartmentItemCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemController/completeStoreInventryItem")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompletestoreinventryitem(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeStoreInventryItem(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/toCreateNewTest")
    public ResponseEntity<Void> apiItemcontrollerTocreatenewtest() {
        ItemController bean = itemControllerProvider.getObject();
        bean.toCreateNewTest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/output")
    public ResponseEntity<String> apiItemcontrollerOutput() {
        ItemController bean = itemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOutput());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/markSelectedItemsForPrintSeparateFees")
    public ResponseEntity<Void> apiItemcontrollerMarkselecteditemsforprintseparatefees(@RequestBody ItemControllerMarkSelectedItemsForPrintSeparateFeesRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.markSelectedItemsForPrintSeparateFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerMarkSelectedItemsForPrintSeparateFeesRequest(String selectedCategory) {}

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/itemController/completeItem")
    public ResponseEntity<List<Map<String, String>>> apiItemcontrollerCompleteitem(@RequestParam(name = "query", required = false) String query) {
        ItemController bean = itemControllerProvider.getObject();
        var optionSource = bean.completeItem(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemController/departmentItemCounts")
    public ResponseEntity<List<ItemControllerDepartmentItemCountsView>> apiItemcontrollerDepartmentitemcounts() {
        ItemController bean = itemControllerProvider.getObject();
        List<DepartmentItemCount> legacyItems = bean.getDepartmentItemCounts();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemControllerDepartmentItemCountsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemControllerDepartmentItemCountsView(String departmentName, Long itemCount) {}

    private static ItemControllerDepartmentItemCountsView toItemControllerDepartmentItemCountsView(DepartmentItemCount source) {
        return source == null ? null : new ItemControllerDepartmentItemCountsView(source.getDepartmentName(), source.getItemCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemController/updateSelectedItemCategory")
    public ResponseEntity<Void> apiItemcontrollerUpdateselecteditemcategory(@RequestBody ItemControllerUpdateSelectedItemCategoryRequest body) {
        ItemController bean = itemControllerProvider.getObject();
        InvestigationCategoryController investigationCategoryControllerBean = investigationCategoryControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedSelectedCategory = CategoryEntityConverter.asObject(body.selectedCategory(), categoryControllerBean);
        {
            var allowedOptions = investigationCategoryControllerBean.getItems();
            if (convertedSelectedCategory != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCategory))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCategory(convertedSelectedCategory);
        bean.updateSelectedItemCategory();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ItemControllerUpdateSelectedItemCategoryRequest(String selectedCategory) {}
}
