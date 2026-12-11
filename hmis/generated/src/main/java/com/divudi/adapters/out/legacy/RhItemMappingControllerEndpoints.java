package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ItemMappingController;
import com.divudi.core.data.dto.ItemMappingCandidateDTO;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhItemMappingControllerEndpoints {

    private final ObjectProvider<ItemMappingController> itemMappingControllerProvider;

    public RhItemMappingControllerEndpoints(ObjectProvider<ItemMappingController> itemMappingControllerProvider) {
        this.itemMappingControllerProvider = itemMappingControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemMappingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemMappingController/navigateToManageInstitutionItemMappings")
    public ResponseEntity<Void> apiItemmappingcontrollerNavigatetomanageinstitutionitemmappings() {
        ItemMappingController bean = itemMappingControllerProvider.getObject();
        bean.navigateToManageInstitutionItemMappings();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemMappingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemMappingController/navigateToManageDepartmentItemMappings")
    public ResponseEntity<Void> apiItemmappingcontrollerNavigatetomanagedepartmentitemmappings() {
        ItemMappingController bean = itemMappingControllerProvider.getObject();
        bean.navigateToManageDepartmentItemMappings();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemMappingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemMappingController/availableItems")
    public ResponseEntity<List<ItemMappingControllerAvailableItemsView>> apiItemmappingcontrollerAvailableitems() {
        ItemMappingController bean = itemMappingControllerProvider.getObject();
        List<ItemMappingCandidateDTO> legacyItems = bean.getAvailableItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toItemMappingControllerAvailableItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ItemMappingControllerAvailableItemsView(String createdAt, String departmentName, Long id, String institutionName, String itemType, String name, Double total) {}

    private static ItemMappingControllerAvailableItemsView toItemMappingControllerAvailableItemsView(ItemMappingCandidateDTO source) {
        return source == null ? null : new ItemMappingControllerAvailableItemsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDepartmentName(), source.getId(), source.getInstitutionName(), source.getItemType(), source.getName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ItemMappingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemMappingController/navigateToManageOutsideChargeItemMappings")
    public ResponseEntity<Void> apiItemmappingcontrollerNavigatetomanageoutsidechargeitemmappings() {
        ItemMappingController bean = itemMappingControllerProvider.getObject();
        bean.navigateToManageOutsideChargeItemMappings();
        return ResponseEntity.noContent().build();
    }
}
