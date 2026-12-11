package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.ItemsDistributorsController;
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
public class RhItemsDistributorsControllerEndpoints {

    private final ObjectProvider<ItemsDistributorsController> itemsDistributorsControllerProvider;

    public RhItemsDistributorsControllerEndpoints(ObjectProvider<ItemsDistributorsController> itemsDistributorsControllerProvider) {
        this.itemsDistributorsControllerProvider = itemsDistributorsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemsDistributorsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemsDistributorsController/items")
    public ResponseEntity<List<ItemsDistributorsControllerItemsView>> apiItemsdistributorscontrollerItems() {
        ItemsDistributorsController bean = itemsDistributorsControllerProvider.getObject();
        List<ItemsDistributors> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemsDistributorsControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemsDistributorsControllerItemsView(ItemsDistributorsControllerItemsItemView item) {}

    private static ItemsDistributorsControllerItemsView toItemsDistributorsControllerItemsView(ItemsDistributors source) {
        return source == null ? null : new ItemsDistributorsControllerItemsView(source.getItem() == null ? null : toItemsDistributorsControllerItemsItemView(source.getItem()));
    }

    public record ItemsDistributorsControllerItemsItemView(String barcode, String code, String name) {}

    private static ItemsDistributorsControllerItemsItemView toItemsDistributorsControllerItemsItemView(Item source) {
        return source == null ? null : new ItemsDistributorsControllerItemsItemView(source.getBarcode(), source.getCode(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ItemsDistributorsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemsDistributorsController/searchKeyword")
    public ResponseEntity<ItemsDistributorsControllerSearchKeywordView> apiItemsdistributorscontrollerSearchkeyword() {
        ItemsDistributorsController bean = itemsDistributorsControllerProvider.getObject();
        return ResponseEntity.ok(toItemsDistributorsControllerSearchKeywordView(bean.getSearchKeyword()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemsDistributorsControllerSearchKeywordView(String category, String code, String institution, String itemName) {}

    private static ItemsDistributorsControllerSearchKeywordView toItemsDistributorsControllerSearchKeywordView(SearchKeyword source) {
        return source == null ? null : new ItemsDistributorsControllerSearchKeywordView(source.getCategory(), source.getCode(), source.getInstitution(), source.getItemName());
    }
}
