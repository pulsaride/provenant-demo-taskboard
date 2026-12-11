package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.CategoryController;
import com.divudi.bean.common.DefaultServiceDepartmentController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.ItemController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDefaultServiceDepartmentControllerEndpoints {

    private final ObjectProvider<CategoryController> categoryControllerProvider;
    private final ObjectProvider<DefaultServiceDepartmentController> defaultServiceDepartmentControllerProvider;
    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<ItemController> itemControllerProvider;

    public RhDefaultServiceDepartmentControllerEndpoints(ObjectProvider<CategoryController> categoryControllerProvider, ObjectProvider<DefaultServiceDepartmentController> defaultServiceDepartmentControllerProvider, ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<ItemController> itemControllerProvider) {
        this.categoryControllerProvider = categoryControllerProvider;
        this.defaultServiceDepartmentControllerProvider = defaultServiceDepartmentControllerProvider;
        this.departmentControllerProvider = departmentControllerProvider;
        this.itemControllerProvider = itemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.DefaultServiceDepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/defaultServiceDepartmentController/listDefaultServiceDepartments")
    public ResponseEntity<Void> apiDefaultservicedepartmentcontrollerListdefaultservicedepartments(@RequestBody DefaultServiceDepartmentControllerListDefaultServiceDepartmentsRequest body) {
        DefaultServiceDepartmentController bean = defaultServiceDepartmentControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedCategory = CategoryEntityConverter.asObject(body.category(), categoryControllerBean);
        var convertedItem = ItemEntityConverter.asObject(body.item(), itemControllerBean);
        var convertedOrderingDepartment = DepartmentEntityConverter.asObject(body.orderingDepartment(), departmentControllerBean);
        var convertedServiceDepartment = DepartmentEntityConverter.asObject(body.serviceDepartment(), departmentControllerBean);
        bean.setCategory(convertedCategory);
        bean.setItem(convertedItem);
        bean.setOrderingDepartment(convertedOrderingDepartment);
        bean.setServiceDepartment(convertedServiceDepartment);
        bean.listDefaultServiceDepartments();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DefaultServiceDepartmentControllerListDefaultServiceDepartmentsRequest(String category, String item, String orderingDepartment, String serviceDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.common.DefaultServiceDepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/defaultServiceDepartmentController/saveNewDefaultServiceDepartment")
    public ResponseEntity<Void> apiDefaultservicedepartmentcontrollerSavenewdefaultservicedepartment(@RequestBody DefaultServiceDepartmentControllerSaveNewDefaultServiceDepartmentRequest body) {
        DefaultServiceDepartmentController bean = defaultServiceDepartmentControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedCategory = CategoryEntityConverter.asObject(body.category(), categoryControllerBean);
        var convertedItem = ItemEntityConverter.asObject(body.item(), itemControllerBean);
        var convertedOrderingDepartment = DepartmentEntityConverter.asObject(body.orderingDepartment(), departmentControllerBean);
        var convertedServiceDepartment = DepartmentEntityConverter.asObject(body.serviceDepartment(), departmentControllerBean);
        bean.setCategory(convertedCategory);
        bean.setItem(convertedItem);
        bean.setOrderingDepartment(convertedOrderingDepartment);
        bean.setServiceDepartment(convertedServiceDepartment);
        bean.saveNewDefaultServiceDepartment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DefaultServiceDepartmentControllerSaveNewDefaultServiceDepartmentRequest(String category, String item, String orderingDepartment, String serviceDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.common.DefaultServiceDepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/defaultServiceDepartmentController/navigateToListDefaultServiceDepartments")
    public ResponseEntity<Void> apiDefaultservicedepartmentcontrollerNavigatetolistdefaultservicedepartments() {
        DefaultServiceDepartmentController bean = defaultServiceDepartmentControllerProvider.getObject();
        bean.navigateToListDefaultServiceDepartments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DefaultServiceDepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/defaultServiceDepartmentController/saveExistingDefaultServiceDepartment")
    public ResponseEntity<Void> apiDefaultservicedepartmentcontrollerSaveexistingdefaultservicedepartment(@RequestBody DefaultServiceDepartmentControllerSaveExistingDefaultServiceDepartmentRequest body) {
        DefaultServiceDepartmentController bean = defaultServiceDepartmentControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedCurrentBillingDepartment = DepartmentEntityConverter.asObject(body.currentBillingDepartment(), departmentControllerBean);
        var convertedCurrentCategory = CategoryEntityConverter.asObject(body.currentCategory(), categoryControllerBean);
        var convertedCurrentItem = ItemEntityConverter.asObject(body.currentItem(), itemControllerBean);
        var convertedCurrentPerformingDepartment = DepartmentEntityConverter.asObject(body.currentPerformingDepartment(), departmentControllerBean);
        bean.getCurrent().setBillingDepartment(convertedCurrentBillingDepartment);
        bean.getCurrent().setCategory(convertedCurrentCategory);
        bean.getCurrent().setItem(convertedCurrentItem);
        bean.getCurrent().setPerformingDepartment(convertedCurrentPerformingDepartment);
        bean.saveExistingDefaultServiceDepartment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DefaultServiceDepartmentControllerSaveExistingDefaultServiceDepartmentRequest(String currentBillingDepartment, String currentCategory, String currentItem, String currentPerformingDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.common.DefaultServiceDepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/defaultServiceDepartmentController/navigateToAddNewDefaultServiceDepartment")
    public ResponseEntity<Void> apiDefaultservicedepartmentcontrollerNavigatetoaddnewdefaultservicedepartment() {
        DefaultServiceDepartmentController bean = defaultServiceDepartmentControllerProvider.getObject();
        bean.navigateToAddNewDefaultServiceDepartment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DefaultServiceDepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/defaultServiceDepartmentController/delete")
    public ResponseEntity<Void> apiDefaultservicedepartmentcontrollerDelete(@RequestBody DefaultServiceDepartmentControllerDeleteRequest body) {
        DefaultServiceDepartmentController bean = defaultServiceDepartmentControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedCategory = CategoryEntityConverter.asObject(body.category(), categoryControllerBean);
        var convertedItem = ItemEntityConverter.asObject(body.item(), itemControllerBean);
        var convertedOrderingDepartment = DepartmentEntityConverter.asObject(body.orderingDepartment(), departmentControllerBean);
        var convertedServiceDepartment = DepartmentEntityConverter.asObject(body.serviceDepartment(), departmentControllerBean);
        bean.setCategory(convertedCategory);
        bean.setItem(convertedItem);
        bean.setOrderingDepartment(convertedOrderingDepartment);
        bean.setServiceDepartment(convertedServiceDepartment);
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DefaultServiceDepartmentControllerDeleteRequest(String category, String item, String orderingDepartment, String serviceDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.common.DefaultServiceDepartmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/defaultServiceDepartmentController/navigateToEditDefaultServiceDepartment")
    public ResponseEntity<Void> apiDefaultservicedepartmentcontrollerNavigatetoeditdefaultservicedepartment(@RequestBody DefaultServiceDepartmentControllerNavigateToEditDefaultServiceDepartmentRequest body) {
        DefaultServiceDepartmentController bean = defaultServiceDepartmentControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        CategoryController categoryControllerBean = categoryControllerProvider.getObject();
        var convertedCategory = CategoryEntityConverter.asObject(body.category(), categoryControllerBean);
        var convertedItem = ItemEntityConverter.asObject(body.item(), itemControllerBean);
        var convertedOrderingDepartment = DepartmentEntityConverter.asObject(body.orderingDepartment(), departmentControllerBean);
        var convertedServiceDepartment = DepartmentEntityConverter.asObject(body.serviceDepartment(), departmentControllerBean);
        bean.setCategory(convertedCategory);
        bean.setItem(convertedItem);
        bean.setOrderingDepartment(convertedOrderingDepartment);
        bean.setServiceDepartment(convertedServiceDepartment);
        bean.navigateToEditDefaultServiceDepartment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DefaultServiceDepartmentControllerNavigateToEditDefaultServiceDepartmentRequest(String category, String item, String orderingDepartment, String serviceDepartment) {}
}
