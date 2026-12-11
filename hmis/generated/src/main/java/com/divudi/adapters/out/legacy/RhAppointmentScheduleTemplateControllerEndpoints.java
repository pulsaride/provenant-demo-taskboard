package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.AppointmentScheduleTemplateController;
import com.divudi.domain.core.data.AppointmentScheduleDateOverrideType;
import com.divudi.domain.core.data.AppointmentScheduleType;
import com.divudi.core.entity.AppointmentScheduleDateOverride;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAppointmentScheduleTemplateControllerEndpoints {

    private final ObjectProvider<AppointmentScheduleTemplateController> appointmentScheduleTemplateControllerProvider;

    public RhAppointmentScheduleTemplateControllerEndpoints(ObjectProvider<AppointmentScheduleTemplateController> appointmentScheduleTemplateControllerProvider) {
        this.appointmentScheduleTemplateControllerProvider = appointmentScheduleTemplateControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentScheduleTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentScheduleTemplateController/dateOverrides")
    public ResponseEntity<List<AppointmentScheduleTemplateControllerDateOverridesView>> apiAppointmentscheduletemplatecontrollerDateoverrides() {
        AppointmentScheduleTemplateController bean = appointmentScheduleTemplateControllerProvider.getObject();
        List<AppointmentScheduleDateOverride> legacyItems = bean.getDateOverrides();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAppointmentScheduleTemplateControllerDateOverridesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AppointmentScheduleTemplateControllerDateOverridesView(@JsonInclude(JsonInclude.Include.NON_NULL) Integer overriddenMaxCount, String overrideDate, @JsonInclude(JsonInclude.Include.NON_NULL) AppointmentScheduleDateOverrideType overrideType, String reason) {}

    private static AppointmentScheduleTemplateControllerDateOverridesView toAppointmentScheduleTemplateControllerDateOverridesView(AppointmentScheduleDateOverride source) {
        return source == null ? null : new AppointmentScheduleTemplateControllerDateOverridesView(null, source.getOverrideDate() == null ? "" : String.valueOf(source.getOverrideDate()), null, source.getReason());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentScheduleTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentScheduleTemplateController/scheduleTypes")
    public ResponseEntity<List<Map<String, String>>> apiAppointmentscheduletemplatecontrollerScheduletypes() {
        AppointmentScheduleTemplateController bean = appointmentScheduleTemplateControllerProvider.getObject();
        var optionSource = bean.getScheduleTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getDisplayName());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentScheduleTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/appointmentScheduleTemplateController/navigateToManageDateOverrides")
    public ResponseEntity<Void> apiAppointmentscheduletemplatecontrollerNavigatetomanagedateoverrides() {
        AppointmentScheduleTemplateController bean = appointmentScheduleTemplateControllerProvider.getObject();
        bean.navigateToManageDateOverrides();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentScheduleTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentScheduleTemplateController/currentOverride")
    public ResponseEntity<AppointmentScheduleTemplateControllerCurrentOverrideView> apiAppointmentscheduletemplatecontrollerCurrentoverride() {
        AppointmentScheduleTemplateController bean = appointmentScheduleTemplateControllerProvider.getObject();
        return ResponseEntity.ok(toAppointmentScheduleTemplateControllerCurrentOverrideView(bean.getCurrentOverride()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AppointmentScheduleTemplateControllerCurrentOverrideView(@JsonInclude(JsonInclude.Include.NON_NULL) String overriddenEndTime, @JsonInclude(JsonInclude.Include.NON_NULL) Integer overriddenMaxCount, @JsonInclude(JsonInclude.Include.NON_NULL) String overriddenStartTime, String overrideDate, AppointmentScheduleDateOverrideType overrideType, String reason) {}

    private static AppointmentScheduleTemplateControllerCurrentOverrideView toAppointmentScheduleTemplateControllerCurrentOverrideView(AppointmentScheduleDateOverride source) {
        return source == null ? null : new AppointmentScheduleTemplateControllerCurrentOverrideView(null, null, null, source.getOverrideDate() == null ? "" : String.valueOf(source.getOverrideDate()), source.getOverrideType(), source.getReason());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentScheduleTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentScheduleTemplateController/overrideTypes")
    public ResponseEntity<List<Map<String, String>>> apiAppointmentscheduletemplatecontrollerOverridetypes() {
        AppointmentScheduleTemplateController bean = appointmentScheduleTemplateControllerProvider.getObject();
        var optionSource = bean.getOverrideTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getDisplayName());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentScheduleTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/appointmentScheduleTemplateController/navigateToManageTemplates")
    public ResponseEntity<Void> apiAppointmentscheduletemplatecontrollerNavigatetomanagetemplates() {
        AppointmentScheduleTemplateController bean = appointmentScheduleTemplateControllerProvider.getObject();
        bean.navigateToManageTemplates();
        return ResponseEntity.noContent().build();
    }
}
