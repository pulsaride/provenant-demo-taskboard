package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.PackageItemController;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PackageItem;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPackageItemControllerEndpoints {

    private final ObjectProvider<PackageItemController> packageItemControllerProvider;

    public RhPackageItemControllerEndpoints(ObjectProvider<PackageItemController> packageItemControllerProvider) {
        this.packageItemControllerProvider = packageItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PackageItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/packageItemController/prepareToAddNew")
    public ResponseEntity<Void> apiPackageitemcontrollerPreparetoaddnew() {
        PackageItemController bean = packageItemControllerProvider.getObject();
        bean.prepareToAddNew();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PackageItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/packageItemController/items")
    public ResponseEntity<List<PackageItemControllerItemsView>> apiPackageitemcontrollerItems() {
        PackageItemController bean = packageItemControllerProvider.getObject();
        List<PackageItem> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPackageItemControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PackageItemControllerItemsView(PackageItemControllerItemsDepartmentView department, Long id, PackageItemControllerItemsInstitutionView institution, PackageItemControllerItemsItemView item) {}

    private static PackageItemControllerItemsView toPackageItemControllerItemsView(PackageItem source) {
        return source == null ? null : new PackageItemControllerItemsView(source.getDepartment() == null ? null : toPackageItemControllerItemsDepartmentView(source.getDepartment()), source.getId(), source.getInstitution() == null ? null : toPackageItemControllerItemsInstitutionView(source.getInstitution()), source.getItem() == null ? null : toPackageItemControllerItemsItemView(source.getItem()));
    }

    public record PackageItemControllerItemsDepartmentView(String name) {}

    private static PackageItemControllerItemsDepartmentView toPackageItemControllerItemsDepartmentView(Department source) {
        return source == null ? null : new PackageItemControllerItemsDepartmentView(source.getName());
    }

    public record PackageItemControllerItemsInstitutionView(String name) {}

    private static PackageItemControllerItemsInstitutionView toPackageItemControllerItemsInstitutionView(Institution source) {
        return source == null ? null : new PackageItemControllerItemsInstitutionView(source.getName());
    }

    public record PackageItemControllerItemsItemView(boolean canRemoveItemfromPackage, String name) {}

    private static PackageItemControllerItemsItemView toPackageItemControllerItemsItemView(Item source) {
        return source == null ? null : new PackageItemControllerItemsItemView(source.isCanRemoveItemfromPackage(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PackageItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/packageItemController/navigateToPackageItemList")
    public ResponseEntity<Void> apiPackageitemcontrollerNavigatetopackageitemlist() {
        PackageItemController bean = packageItemControllerProvider.getObject();
        bean.navigateToPackageItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PackageItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/packageItemController/clearValus")
    public ResponseEntity<Void> apiPackageitemcontrollerClearvalus() {
        PackageItemController bean = packageItemControllerProvider.getObject();
        bean.clearValus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PackageItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/packageItemController/removeFromPackage")
    public ResponseEntity<Void> apiPackageitemcontrollerRemovefrompackage() {
        PackageItemController bean = packageItemControllerProvider.getObject();
        bean.removeFromPackage();
        return ResponseEntity.noContent().build();
    }
}
