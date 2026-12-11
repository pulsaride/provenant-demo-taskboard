package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.ConsumableCategoryController;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.pharmacy.ConsumableCategory;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhConsumableCategoryControllerEndpoints {

    private final ObjectProvider<ConsumableCategoryController> consumableCategoryControllerProvider;

    public RhConsumableCategoryControllerEndpoints(ObjectProvider<ConsumableCategoryController> consumableCategoryControllerProvider) {
        this.consumableCategoryControllerProvider = consumableCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ConsumableCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consumableCategoryController/items")
    public ResponseEntity<List<ConsumableCategoryControllerItemsView>> apiConsumablecategorycontrollerItems() {
        ConsumableCategoryController bean = consumableCategoryControllerProvider.getObject();
        List<ConsumableCategory> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toConsumableCategoryControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ConsumableCategoryControllerItemsView(String code, Long id, String name, ConsumableCategoryControllerItemsParentCategoryView parentCategory) {}

    private static ConsumableCategoryControllerItemsView toConsumableCategoryControllerItemsView(ConsumableCategory source) {
        return source == null ? null : new ConsumableCategoryControllerItemsView(source.getCode(), source.getId(), source.getName(), source.getParentCategory() == null ? null : toConsumableCategoryControllerItemsParentCategoryView(source.getParentCategory()));
    }

    public record ConsumableCategoryControllerItemsParentCategoryView(String name) {}

    private static ConsumableCategoryControllerItemsParentCategoryView toConsumableCategoryControllerItemsParentCategoryView(Category source) {
        return source == null ? null : new ConsumableCategoryControllerItemsParentCategoryView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ConsumableCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/consumableCategoryController/destroy")
    public ResponseEntity<Void> apiConsumablecategorycontrollerDestroy() {
        ConsumableCategoryController bean = consumableCategoryControllerProvider.getObject();
        bean.destroy();
        return ResponseEntity.noContent().build();
    }
}
