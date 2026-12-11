package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreItemsDistributorsController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.ItemsDistributors;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreItemsDistributorsControllerEndpoints {

    private final ObjectProvider<StoreItemsDistributorsController> storeItemsDistributorsControllerProvider;

    public RhStoreItemsDistributorsControllerEndpoints(ObjectProvider<StoreItemsDistributorsController> storeItemsDistributorsControllerProvider) {
        this.storeItemsDistributorsControllerProvider = storeItemsDistributorsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreItemsDistributorsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeItemsDistributorsController/searchKeyword")
    public ResponseEntity<StoreItemsDistributorsControllerSearchKeywordView> apiStoreitemsdistributorscontrollerSearchkeyword() {
        StoreItemsDistributorsController bean = storeItemsDistributorsControllerProvider.getObject();
        return ResponseEntity.ok(toStoreItemsDistributorsControllerSearchKeywordView(bean.getSearchKeyword()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreItemsDistributorsControllerSearchKeywordView(String category, String code, String institution, String itemName) {}

    private static StoreItemsDistributorsControllerSearchKeywordView toStoreItemsDistributorsControllerSearchKeywordView(SearchKeyword source) {
        return source == null ? null : new StoreItemsDistributorsControllerSearchKeywordView(source.getCategory(), source.getCode(), source.getInstitution(), source.getItemName());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreItemsDistributorsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeItemsDistributorsController/items")
    public ResponseEntity<List<StoreItemsDistributorsControllerItemsView>> apiStoreitemsdistributorscontrollerItems() {
        StoreItemsDistributorsController bean = storeItemsDistributorsControllerProvider.getObject();
        List<ItemsDistributors> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreItemsDistributorsControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreItemsDistributorsControllerItemsView(StoreItemsDistributorsControllerItemsItemView item) {}

    private static StoreItemsDistributorsControllerItemsView toStoreItemsDistributorsControllerItemsView(ItemsDistributors source) {
        return source == null ? null : new StoreItemsDistributorsControllerItemsView(source.getItem() == null ? null : toStoreItemsDistributorsControllerItemsItemView(source.getItem()));
    }

    public record StoreItemsDistributorsControllerItemsItemView(String barcode, String code, String name) {}

    private static StoreItemsDistributorsControllerItemsItemView toStoreItemsDistributorsControllerItemsItemView(Item source) {
        return source == null ? null : new StoreItemsDistributorsControllerItemsItemView(source.getBarcode(), source.getCode(), source.getName());
    }
}
