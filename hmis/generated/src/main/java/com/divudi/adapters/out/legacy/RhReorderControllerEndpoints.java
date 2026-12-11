package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.adapters.out.legacy.bean.pharmacy.ReorderController;
import com.divudi.domain.core.data.BillType;
import com.divudi.domain.core.data.DepartmentListMethod;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Reorder;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhReorderControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<ReorderController> reorderControllerProvider;

    public RhReorderControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<ReorderController> reorderControllerProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.reorderControllerProvider = reorderControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reorderController/listAllItems")
    public ResponseEntity<Void> apiReordercontrollerListallitems(@RequestBody ReorderControllerListAllItemsRequest body) {
        ReorderController bean = reorderControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = departmentControllerBean.getInstitutionDepatrments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.listAllItems();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReorderControllerListAllItemsRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/readOnly")
    public ResponseEntity<Boolean> apiReordercontrollerReadonly() {
        ReorderController bean = reorderControllerProvider.getObject();
        return ResponseEntity.ok(bean.isReadOnly());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reorderController/userSelectedItems")
    public ResponseEntity<List<ReorderControllerUserSelectedItemsView>> apiReordercontrollerUserselecteditems() {
        ReorderController bean = reorderControllerProvider.getObject();
        List<Item> legacyItems = bean.getUserSelectedItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReorderControllerUserSelectedItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReorderControllerUserSelectedItemsView(String name) {}

    private static ReorderControllerUserSelectedItemsView toReorderControllerUserSelectedItemsView(Item source) {
        return source == null ? null : new ReorderControllerUserSelectedItemsView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/orderingDate")
    public ResponseEntity<Date> apiReordercontrollerOrderingdate() {
        ReorderController bean = reorderControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOrderingDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/expectedDeliveryDate")
    public ResponseEntity<Date> apiReordercontrollerExpecteddeliverydate() {
        ReorderController bean = reorderControllerProvider.getObject();
        return ResponseEntity.ok(bean.getExpectedDeliveryDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/fromDate")
    public ResponseEntity<Date> apiReordercontrollerFromdate() {
        ReorderController bean = reorderControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/reorderController/autoOrderByDistributor")
    public ResponseEntity<Void> apiReordercontrollerAutoorderbydistributor() {
        ReorderController bean = reorderControllerProvider.getObject();
        bean.autoOrderByDistributor();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/nextDeliveryDate")
    public ResponseEntity<Date> apiReordercontrollerNextdeliverydate() {
        ReorderController bean = reorderControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNextDeliveryDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/items")
    public ResponseEntity<List<ReorderControllerItemsView>> apiReordercontrollerItems() {
        ReorderController bean = reorderControllerProvider.getObject();
        List<Reorder> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReorderControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReorderControllerItemsView(double bufferStocks, double demandInUnitsPerDay, ReorderControllerItemsItemView item, int leadTimeInDays, int monthsConsideredForShortTermAnalysis, int purchaseCycleDurationInDays, double rol, double roq, int yearsConsideredForLognTermAnalysis) {}

    private static ReorderControllerItemsView toReorderControllerItemsView(Reorder source) {
        return source == null ? null : new ReorderControllerItemsView(source.getBufferStocks(), source.getDemandInUnitsPerDay(), source.getItem() == null ? null : toReorderControllerItemsItemView(source.getItem()), source.getLeadTimeInDays(), source.getMonthsConsideredForShortTermAnalysis(), source.getPurchaseCycleDurationInDays(), source.getRol(), source.getRoq(), source.getYearsConsideredForLognTermAnalysis());
    }

    public record ReorderControllerItemsItemView(String name) {}

    private static ReorderControllerItemsItemView toReorderControllerItemsItemView(Item source) {
        return source == null ? null : new ReorderControllerItemsItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reorderController/listItemsBelowRol")
    public ResponseEntity<Void> apiReordercontrollerListitemsbelowrol(@RequestBody ReorderControllerListItemsBelowRolRequest body) {
        ReorderController bean = reorderControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = departmentControllerBean.getInstitutionDepatrments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.listItemsBelowRol();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReorderControllerListItemsBelowRolRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/reorderController/generateUserSelectedItemsFromUserSelectedReorders")
    public ResponseEntity<Void> apiReordercontrollerGenerateuserselecteditemsfromuserselectedreorders(@RequestBody ReorderControllerGenerateUserSelectedItemsFromUserSelectedReordersRequest body) {
        ReorderController bean = reorderControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = departmentControllerBean.getInstitutionDepatrments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setDepartment(convertedDepartment);
        bean.generateUserSelectedItemsFromUserSelectedReorders();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ReorderControllerGenerateUserSelectedItemsFromUserSelectedReordersRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/billTypes")
    public ResponseEntity<BillType[]> apiReordercontrollerBilltypes() {
        ReorderController bean = reorderControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/reorderController/userSelectedReorders")
    public ResponseEntity<List<ReorderControllerUserSelectedReordersView>> apiReordercontrollerUserselectedreorders() {
        ReorderController bean = reorderControllerProvider.getObject();
        List<Reorder> legacyItems = bean.getUserSelectedReorders();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toReorderControllerUserSelectedReordersView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ReorderControllerUserSelectedReordersView(ReorderControllerUserSelectedReordersItemView item) {}

    private static ReorderControllerUserSelectedReordersView toReorderControllerUserSelectedReordersView(Reorder source) {
        return source == null ? null : new ReorderControllerUserSelectedReordersView(source.getItem() == null ? null : toReorderControllerUserSelectedReordersItemView(source.getItem()));
    }

    public record ReorderControllerUserSelectedReordersItemView(String name) {}

    private static ReorderControllerUserSelectedReordersItemView toReorderControllerUserSelectedReordersItemView(Item source) {
        return source == null ? null : new ReorderControllerUserSelectedReordersItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/toDate")
    public ResponseEntity<Date> apiReordercontrollerTodate() {
        ReorderController bean = reorderControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.ReorderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reorderController/departmentListMethod")
    public ResponseEntity<DepartmentListMethod> apiReordercontrollerDepartmentlistmethod() {
        ReorderController bean = reorderControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDepartmentListMethod());
    }
}
