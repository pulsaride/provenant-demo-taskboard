package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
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
public class RhCategoryControllerEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;

    public RhCategoryControllerEndpoints(ObjectProvider<CategoryController> categoryControllerProvider) {
        this.categoryControllerProvider = categoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/categoryController/completeCategoryInvestigation")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerCompletecategoryinvestigation(@RequestParam(name = "query", required = false) String query) {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.completeCategoryInvestigation(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/categoryController/prepareAddFeeListType")
    public ResponseEntity<Void> apiCategorycontrollerPrepareaddfeelisttype(@RequestBody CategoryControllerPrepareAddFeeListTypeRequest body) {
        CategoryController bean = categoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAddFeeListType();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CategoryControllerPrepareAddFeeListTypeRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/categoryController/completeCategoryServiceInvestigation")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerCompletecategoryserviceinvestigation(@RequestParam(name = "query", required = false) String query) {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.completeCategoryServiceInvestigation(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/categoryController/feeListTypes")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerFeelisttypes() {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.getFeeListTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/categoryController/saveFeeListType")
    public ResponseEntity<Void> apiCategorycontrollerSavefeelisttype(@RequestBody CategoryControllerSaveFeeListTypeRequest body) {
        CategoryController bean = categoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveFeeListType();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CategoryControllerSaveFeeListTypeRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/categoryController/selectText")
    public ResponseEntity<String> apiCategorycontrollerSelecttext() {
        CategoryController bean = categoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/categoryController/completeServiceCategory")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerCompleteservicecategory(@RequestParam(name = "query", required = false) String query) {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.completeServiceCategory(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/categoryController/navigateToManageFeeListTypes")
    public ResponseEntity<Void> apiCategorycontrollerNavigatetomanagefeelisttypes() {
        CategoryController bean = categoryControllerProvider.getObject();
        bean.navigateToManageFeeListTypes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/categoryController/completeConsumableAndAssetCategory")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerCompleteconsumableandassetcategory(@RequestParam(name = "query", required = false) String query) {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.completeConsumableAndAssetCategory(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/categoryController/completeInvestigationCategory")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerCompleteinvestigationcategory(@RequestParam(name = "query", required = false) String query) {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.completeInvestigationCategory(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/categoryController/pharmaceuticalAndConsumableItemCategories")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerPharmaceuticalandconsumableitemcategories() {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.getPharmaceuticalAndConsumableItemCategories();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/categoryController/completeCategoryPharmacy")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerCompletecategorypharmacy(@RequestParam(name = "query", required = false) String query) {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.completeCategoryPharmacy(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/categoryController/navigateToManageCategories")
    public ResponseEntity<Void> apiCategorycontrollerNavigatetomanagecategories() {
        CategoryController bean = categoryControllerProvider.getObject();
        bean.navigateToManageCategories();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/categoryController/deleteFeeListType")
    public ResponseEntity<Void> apiCategorycontrollerDeletefeelisttype(@RequestBody CategoryControllerDeleteFeeListTypeRequest body) {
        CategoryController bean = categoryControllerProvider.getObject();
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.deleteFeeListType();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CategoryControllerDeleteFeeListTypeRequest(String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/categoryController/completeCategory")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerCompletecategory(@RequestParam(name = "query", required = false) String query) {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.completeCategory(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.CategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/categoryController/completeCategoryService")
    public ResponseEntity<List<Map<String, String>>> apiCategorycontrollerCompletecategoryservice(@RequestParam(name = "query", required = false) String query) {
        CategoryController bean = categoryControllerProvider.getObject();
        var optionSource = bean.completeCategoryService(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", CategoryEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
