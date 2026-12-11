package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.inward.AdmissionTypeController;
import com.divudi.adapters.out.legacy.bean.inward.RoomFacilityChargeController;
import com.divudi.domain.core.data.inward.AdmissionTypeEnum;
import com.divudi.core.entity.CategoryItem;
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
public class RhAdmissionTypeControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<AdmissionTypeController> admissionTypeControllerProvider;
    private final ObjectProvider<RoomFacilityChargeController> roomFacilityChargeControllerProvider;

    public RhAdmissionTypeControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<AdmissionTypeController> admissionTypeControllerProvider, ObjectProvider<RoomFacilityChargeController> roomFacilityChargeControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.admissionTypeControllerProvider = admissionTypeControllerProvider;
        this.roomFacilityChargeControllerProvider = roomFacilityChargeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionTypeController/saveSelected")
    public ResponseEntity<Void> apiAdmissiontypecontrollerSaveselected(@RequestBody AdmissionTypeControllerSaveSelectedRequest body) {
        AdmissionTypeController bean = admissionTypeControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        RoomFacilityChargeController roomFacilityChargeControllerBean = roomFacilityChargeControllerProvider.getObject();
        var convertedCurrentRoomFacilityCharge = RoomFacilityChargeEntityConverter.asObject(body.currentRoomFacilityCharge(), roomFacilityChargeControllerBean);
        {
            var allowedOptions = enumControllerBean.getAdmissionTypeEnum();
            if (body.currentAdmissionTypeEnum() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentAdmissionTypeEnum()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setAdditionToCount(body.currentAdditionToCount());
        bean.getCurrent().setAdmissionFee(body.currentAdmissionFee());
        bean.getCurrent().setAdmissionTypeEnum(body.currentAdmissionTypeEnum());
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setGenerateSeparateAdmissionNumber(body.currentGenerateSeparateAdmissionNumber());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setRoomChargesAllowed(body.currentRoomChargesAllowed());
        bean.getCurrent().setRoomFacilityCharge(convertedCurrentRoomFacilityCharge);
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AdmissionTypeControllerSaveSelectedRequest(int currentAdditionToCount, double currentAdmissionFee, AdmissionTypeEnum currentAdmissionTypeEnum, String currentCode, boolean currentGenerateSeparateAdmissionNumber, String currentName, boolean currentRoomChargesAllowed, String currentRoomFacilityCharge) {}

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionTypeController/delete")
    public ResponseEntity<Void> apiAdmissiontypecontrollerDelete(@RequestBody AdmissionTypeControllerDeleteRequest body) {
        AdmissionTypeController bean = admissionTypeControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        RoomFacilityChargeController roomFacilityChargeControllerBean = roomFacilityChargeControllerProvider.getObject();
        var convertedCurrentRoomFacilityCharge = RoomFacilityChargeEntityConverter.asObject(body.currentRoomFacilityCharge(), roomFacilityChargeControllerBean);
        {
            var allowedOptions = enumControllerBean.getAdmissionTypeEnum();
            if (body.currentAdmissionTypeEnum() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentAdmissionTypeEnum()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setAdditionToCount(body.currentAdditionToCount());
        bean.getCurrent().setAdmissionFee(body.currentAdmissionFee());
        bean.getCurrent().setAdmissionTypeEnum(body.currentAdmissionTypeEnum());
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setGenerateSeparateAdmissionNumber(body.currentGenerateSeparateAdmissionNumber());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setRoomChargesAllowed(body.currentRoomChargesAllowed());
        bean.getCurrent().setRoomFacilityCharge(convertedCurrentRoomFacilityCharge);
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AdmissionTypeControllerDeleteRequest(int currentAdditionToCount, double currentAdmissionFee, AdmissionTypeEnum currentAdmissionTypeEnum, String currentCode, boolean currentGenerateSeparateAdmissionNumber, String currentName, boolean currentRoomChargesAllowed, String currentRoomFacilityCharge) {}

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionTypeController/prepareAdd")
    public ResponseEntity<Void> apiAdmissiontypecontrollerPrepareadd(@RequestBody AdmissionTypeControllerPrepareAddRequest body) {
        AdmissionTypeController bean = admissionTypeControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        RoomFacilityChargeController roomFacilityChargeControllerBean = roomFacilityChargeControllerProvider.getObject();
        var convertedCurrentRoomFacilityCharge = RoomFacilityChargeEntityConverter.asObject(body.currentRoomFacilityCharge(), roomFacilityChargeControllerBean);
        {
            var allowedOptions = enumControllerBean.getAdmissionTypeEnum();
            if (body.currentAdmissionTypeEnum() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentAdmissionTypeEnum()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setAdditionToCount(body.currentAdditionToCount());
        bean.getCurrent().setAdmissionFee(body.currentAdmissionFee());
        bean.getCurrent().setAdmissionTypeEnum(body.currentAdmissionTypeEnum());
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setGenerateSeparateAdmissionNumber(body.currentGenerateSeparateAdmissionNumber());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setRoomChargesAllowed(body.currentRoomChargesAllowed());
        bean.getCurrent().setRoomFacilityCharge(convertedCurrentRoomFacilityCharge);
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record AdmissionTypeControllerPrepareAddRequest(int currentAdditionToCount, double currentAdmissionFee, AdmissionTypeEnum currentAdmissionTypeEnum, String currentCode, boolean currentGenerateSeparateAdmissionNumber, String currentName, boolean currentRoomChargesAllowed, String currentRoomFacilityCharge) {}

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionTypeController/categoryItemList")
    public ResponseEntity<List<AdmissionTypeControllerCategoryItemListView>> apiAdmissiontypecontrollerCategoryitemlist() {
        AdmissionTypeController bean = admissionTypeControllerProvider.getObject();
        List<CategoryItem> legacyItems = bean.getCategoryItemList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAdmissionTypeControllerCategoryItemListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AdmissionTypeControllerCategoryItemListView(Long id, AdmissionTypeControllerCategoryItemListItemView item) {}

    private static AdmissionTypeControllerCategoryItemListView toAdmissionTypeControllerCategoryItemListView(CategoryItem source) {
        return source == null ? null : new AdmissionTypeControllerCategoryItemListView(source.getId(), source.getItem() == null ? null : toAdmissionTypeControllerCategoryItemListItemView(source.getItem()));
    }

    public record AdmissionTypeControllerCategoryItemListItemView(String name) {}

    private static AdmissionTypeControllerCategoryItemListItemView toAdmissionTypeControllerCategoryItemListItemView(Item source) {
        return source == null ? null : new AdmissionTypeControllerCategoryItemListItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionTypeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionTypeController/navigateToManageAdmissionTypes")
    public ResponseEntity<Void> apiAdmissiontypecontrollerNavigatetomanageadmissiontypes() {
        AdmissionTypeController bean = admissionTypeControllerProvider.getObject();
        bean.navigateToManageAdmissionTypes();
        return ResponseEntity.noContent().build();
    }
}
