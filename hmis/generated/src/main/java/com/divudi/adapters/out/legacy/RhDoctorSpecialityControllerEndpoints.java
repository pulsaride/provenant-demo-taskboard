package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DoctorSpecialityController;
import com.divudi.bean.common.EnumController;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.DoctorSpeciality;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhDoctorSpecialityControllerEndpoints {

    private final ObjectProvider<DoctorSpecialityController> doctorSpecialityControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;

    public RhDoctorSpecialityControllerEndpoints(ObjectProvider<DoctorSpecialityController> doctorSpecialityControllerProvider, ObjectProvider<EnumController> enumControllerProvider) {
        this.doctorSpecialityControllerProvider = doctorSpecialityControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorSpecialityController/prepareCreate")
    public ResponseEntity<Void> apiDoctorspecialitycontrollerPreparecreate() {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        bean.prepareCreate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorSpecialityController/downloadAsExcel")
    public ResponseEntity<?> apiDoctorspecialitycontrollerDownloadasexcel(@RequestBody DoctorSpecialityControllerDownloadAsExcelRequest body) {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getProfessionalFeeCategories();
            if (body.currentDefaultProfessionalFeeCategory() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentDefaultProfessionalFeeCategory()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentName() == null || body.currentName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrent().setDefaultProfessionalFeeCategory(body.currentDefaultProfessionalFeeCategory());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.downloadAsExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DoctorSpecialityControllerDownloadAsExcelRequest(InwardChargeType currentDefaultProfessionalFeeCategory, String currentDescription, String currentName) {}

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {}
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/doctorSpecialityController/updateSelected")
    public ResponseEntity<Void> apiDoctorspecialitycontrollerUpdateselected(@RequestBody DoctorSpecialityControllerUpdateSelectedRequest body) {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        bean.getSelected().setCode(body.selectedCode());
        bean.getSelected().setDescription(body.selectedDescription());
        bean.getSelected().setName(body.selectedName());
        bean.updateSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DoctorSpecialityControllerUpdateSelectedRequest(String selectedCode, String selectedDescription, String selectedName) {}

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/doctorSpecialityController/selectText")
    public ResponseEntity<String> apiDoctorspecialitycontrollerSelecttext() {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/doctorSpecialityController/selected")
    public ResponseEntity<DoctorSpecialityControllerSelectedView> apiDoctorspecialitycontrollerSelected() {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        return ResponseEntity.ok(toDoctorSpecialityControllerSelectedView(bean.getSelected()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DoctorSpecialityControllerSelectedView(String code, String description, String name) {}

    private static DoctorSpecialityControllerSelectedView toDoctorSpecialityControllerSelectedView(DoctorSpeciality source) {
        return source == null ? null : new DoctorSpecialityControllerSelectedView(source.getCode(), source.getDescription(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorSpecialityController/deleteSelected")
    public ResponseEntity<Void> apiDoctorspecialitycontrollerDeleteselected() {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        bean.deleteSelected();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorSpecialityController/delete")
    public ResponseEntity<Void> apiDoctorspecialitycontrollerDelete(@RequestBody DoctorSpecialityControllerDeleteRequest body) {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getProfessionalFeeCategories();
            if (body.currentDefaultProfessionalFeeCategory() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentDefaultProfessionalFeeCategory()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setDefaultProfessionalFeeCategory(body.currentDefaultProfessionalFeeCategory());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DoctorSpecialityControllerDeleteRequest(InwardChargeType currentDefaultProfessionalFeeCategory, String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorSpecialityController/saveSelected")
    public ResponseEntity<?> apiDoctorspecialitycontrollerSaveselected(@RequestBody DoctorSpecialityControllerSaveSelectedRequest body) {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getProfessionalFeeCategories();
            if (body.currentDefaultProfessionalFeeCategory() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentDefaultProfessionalFeeCategory()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentName() == null || body.currentName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.getCurrent().setDefaultProfessionalFeeCategory(body.currentDefaultProfessionalFeeCategory());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DoctorSpecialityControllerSaveSelectedRequest(InwardChargeType currentDefaultProfessionalFeeCategory, String currentDescription, String currentName) {}

    // delegates to the retained backing bean com.divudi.bean.common.DoctorSpecialityController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/doctorSpecialityController/prepareAdd")
    public ResponseEntity<Void> apiDoctorspecialitycontrollerPrepareadd(@RequestBody DoctorSpecialityControllerPrepareAddRequest body) {
        DoctorSpecialityController bean = doctorSpecialityControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getProfessionalFeeCategories();
            if (body.currentDefaultProfessionalFeeCategory() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentDefaultProfessionalFeeCategory()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setDefaultProfessionalFeeCategory(body.currentDefaultProfessionalFeeCategory());
        bean.getCurrent().setDescription(body.currentDescription());
        bean.getCurrent().setName(body.currentName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DoctorSpecialityControllerPrepareAddRequest(InwardChargeType currentDefaultProfessionalFeeCategory, String currentDescription, String currentName) {}
}
