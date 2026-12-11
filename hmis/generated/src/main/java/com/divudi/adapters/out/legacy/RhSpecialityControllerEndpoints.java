package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SpecialityController;
import com.divudi.core.data.inward.InwardChargeType;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSpecialityControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SpecialityController> specialityControllerProvider;

    public RhSpecialityControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SpecialityController> specialityControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.specialityControllerProvider = specialityControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.SpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/specialityController/prepareAdd")
    public ResponseEntity<Void> apiSpecialitycontrollerPrepareadd(@RequestBody SpecialityControllerPrepareAddRequest body) {
        SpecialityController bean = specialityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getProfessionalFeeCategories();
            if (body.currentDefaultProfessionalFeeCategory() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentDefaultProfessionalFeeCategory()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setDefaultProfessionalFeeCategory(body.currentDefaultProfessionalFeeCategory());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setId(body.currentId());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SpecialityControllerPrepareAddRequest(InwardChargeType currentDefaultProfessionalFeeCategory, String currentDescription, Long currentId, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.SpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/specialityController/delete")
    public ResponseEntity<Void> apiSpecialitycontrollerDelete(@RequestBody SpecialityControllerDeleteRequest body) {
        SpecialityController bean = specialityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getProfessionalFeeCategories();
            if (body.currentDefaultProfessionalFeeCategory() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentDefaultProfessionalFeeCategory()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setDefaultProfessionalFeeCategory(body.currentDefaultProfessionalFeeCategory());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setId(body.currentId());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SpecialityControllerDeleteRequest(InwardChargeType currentDefaultProfessionalFeeCategory, String currentDescription, Long currentId, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.SpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/specialityController/completeSpecialityNames")
    public ResponseEntity<List<String>> apiSpecialitycontrollerCompletespecialitynames(@RequestParam(name = "query", required = false) String query) {
        SpecialityController bean = specialityControllerProvider.getObject();
        return ResponseEntity.ok(bean.completeSpecialityNames(query));
    }

    // delegates to the retained backing bean com.divudi.bean.common.SpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/specialityController/downloadAsExcel")
    public ResponseEntity<Void> apiSpecialitycontrollerDownloadasexcel(@RequestBody SpecialityControllerDownloadAsExcelRequest body) {
        SpecialityController bean = specialityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getProfessionalFeeCategories();
            if (body.currentDefaultProfessionalFeeCategory() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentDefaultProfessionalFeeCategory()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setDefaultProfessionalFeeCategory(body.currentDefaultProfessionalFeeCategory());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setId(body.currentId());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SpecialityControllerDownloadAsExcelRequest(InwardChargeType currentDefaultProfessionalFeeCategory, String currentDescription, Long currentId, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.SpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/specialityController/convertSpecialities")
    public ResponseEntity<Void> apiSpecialitycontrollerConvertspecialities() {
        SpecialityController bean = specialityControllerProvider.getObject();
        bean.convertSpecialities();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/specialityController/saveSelected")
    public ResponseEntity<Void> apiSpecialitycontrollerSaveselected(@RequestBody SpecialityControllerSaveSelectedRequest body) {
        SpecialityController bean = specialityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getProfessionalFeeCategories();
            if (body.currentDefaultProfessionalFeeCategory() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentDefaultProfessionalFeeCategory()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setDefaultProfessionalFeeCategory(body.currentDefaultProfessionalFeeCategory());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setId(body.currentId());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SpecialityControllerSaveSelectedRequest(InwardChargeType currentDefaultProfessionalFeeCategory, String currentDescription, Long currentId, String currentName) {}
}
