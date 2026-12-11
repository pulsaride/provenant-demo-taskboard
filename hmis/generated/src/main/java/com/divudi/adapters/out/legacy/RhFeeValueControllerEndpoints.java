package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.FeeValueController;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.FeeValue;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhFeeValueControllerEndpoints {

    private final ObjectProvider<FeeValueController> feeValueControllerProvider;

    public RhFeeValueControllerEndpoints(ObjectProvider<FeeValueController> feeValueControllerProvider) {
        this.feeValueControllerProvider = feeValueControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.FeeValueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/feeValueController/fillItems")
    public ResponseEntity<Void> apiFeevaluecontrollerFillitems() {
        FeeValueController bean = feeValueControllerProvider.getObject();
        bean.fillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.FeeValueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/feeValueController/items")
    public ResponseEntity<List<FeeValueControllerItemsView>> apiFeevaluecontrollerItems() {
        FeeValueController bean = feeValueControllerProvider.getObject();
        List<FeeValue> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toFeeValueControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record FeeValueControllerItemsView(FeeValueControllerItemsCategoryView category, Long id, FeeValueControllerItemsInstitutionView institution, FeeValueControllerItemsItemView item, Double totalValueForForeigners, Double totalValueForLocals) {}

    private static FeeValueControllerItemsView toFeeValueControllerItemsView(FeeValue source) {
        return source == null ? null : new FeeValueControllerItemsView(source.getCategory() == null ? null : toFeeValueControllerItemsCategoryView(source.getCategory()), source.getId(), source.getInstitution() == null ? null : toFeeValueControllerItemsInstitutionView(source.getInstitution()), source.getItem() == null ? null : toFeeValueControllerItemsItemView(source.getItem()), source.getTotalValueForForeigners(), source.getTotalValueForLocals());
    }

    public record FeeValueControllerItemsCategoryView(String name) {}

    private static FeeValueControllerItemsCategoryView toFeeValueControllerItemsCategoryView(Category source) {
        return source == null ? null : new FeeValueControllerItemsCategoryView(source.getName());
    }

    public record FeeValueControllerItemsInstitutionView(String name) {}

    private static FeeValueControllerItemsInstitutionView toFeeValueControllerItemsInstitutionView(Institution source) {
        return source == null ? null : new FeeValueControllerItemsInstitutionView(source.getName());
    }

    public record FeeValueControllerItemsItemView(String code, String name) {}

    private static FeeValueControllerItemsItemView toFeeValueControllerItemsItemView(Item source) {
        return source == null ? null : new FeeValueControllerItemsItemView(source.getCode(), source.getName());
    }
}
