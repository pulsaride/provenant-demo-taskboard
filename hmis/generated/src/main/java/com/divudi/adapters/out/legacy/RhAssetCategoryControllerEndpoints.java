package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.AssetCategoryController;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.pharmacy.AssetCategory;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAssetCategoryControllerEndpoints {

    private final ObjectProvider<AssetCategoryController> assetCategoryControllerProvider;

    public RhAssetCategoryControllerEndpoints(ObjectProvider<AssetCategoryController> assetCategoryControllerProvider) {
        this.assetCategoryControllerProvider = assetCategoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AssetCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/assetCategoryController/destroy")
    public ResponseEntity<Void> apiAssetcategorycontrollerDestroy() {
        AssetCategoryController bean = assetCategoryControllerProvider.getObject();
        bean.destroy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AssetCategoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/assetCategoryController/items")
    public ResponseEntity<List<AssetCategoryControllerItemsView>> apiAssetcategorycontrollerItems() {
        AssetCategoryController bean = assetCategoryControllerProvider.getObject();
        List<AssetCategory> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAssetCategoryControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AssetCategoryControllerItemsView(String code, Long id, String name, AssetCategoryControllerItemsParentCategoryView parentCategory) {}

    private static AssetCategoryControllerItemsView toAssetCategoryControllerItemsView(AssetCategory source) {
        return source == null ? null : new AssetCategoryControllerItemsView(source.getCode(), source.getId(), source.getName(), source.getParentCategory() == null ? null : toAssetCategoryControllerItemsParentCategoryView(source.getParentCategory()));
    }

    public record AssetCategoryControllerItemsParentCategoryView(String name) {}

    private static AssetCategoryControllerItemsParentCategoryView toAssetCategoryControllerItemsParentCategoryView(Category source) {
        return source == null ? null : new AssetCategoryControllerItemsParentCategoryView(source.getName());
    }
}
