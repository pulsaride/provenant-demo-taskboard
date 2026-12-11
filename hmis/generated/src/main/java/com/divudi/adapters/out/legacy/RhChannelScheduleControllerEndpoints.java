package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.ChannelScheduleController;
import com.divudi.core.data.dto.ChannelHospitalFeeDTO;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhChannelScheduleControllerEndpoints {

    private final ObjectProvider<ChannelScheduleController> channelScheduleControllerProvider;

    public RhChannelScheduleControllerEndpoints(ObjectProvider<ChannelScheduleController> channelScheduleControllerProvider) {
        this.channelScheduleControllerProvider = channelScheduleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelScheduleController/navigateToChannelSchedule")
    public ResponseEntity<Void> apiChannelschedulecontrollerNavigatetochannelschedule() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        bean.navigateToChannelSchedule();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelScheduleController/effectiveDate")
    public ResponseEntity<Date> apiChannelschedulecontrollerEffectivedate() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEffectiveDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelScheduleController/navigateToChannelScheduleManagement")
    public ResponseEntity<Void> apiChannelschedulecontrollerNavigatetochannelschedulemanagement() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        bean.navigateToChannelScheduleManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelScheduleController/navigateToListRetiredChannelSchedules")
    public ResponseEntity<Void> apiChannelschedulecontrollerNavigatetolistretiredchannelschedules() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        bean.navigateToListRetiredChannelSchedules();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelScheduleController/newHospitalFee")
    public ResponseEntity<Double> apiChannelschedulecontrollerNewhospitalfee() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewHospitalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelScheduleController/resetSessionNumbers")
    public ResponseEntity<Void> apiChannelschedulecontrollerResetsessionnumbers() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        bean.resetSessionNumbers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelScheduleController/feeChangeStaff")
    public ResponseEntity<Boolean> apiChannelschedulecontrollerFeechangestaff() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        return ResponseEntity.ok(bean.isFeeChangeStaff());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/channelScheduleController/departments")
    public ResponseEntity<List<Map<String, String>>> apiChannelschedulecontrollerDepartments() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        var optionSource = bean.getDepartments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelScheduleController/updateSelectedHospitalFees")
    public ResponseEntity<Void> apiChannelschedulecontrollerUpdateselectedhospitalfees(@RequestBody ChannelScheduleControllerUpdateSelectedHospitalFeesRequest body) {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        bean.setNewHospitalFee(body.newHospitalFee());
        bean.setNewHospitalForeignerFee(body.newHospitalForeignerFee());
        bean.updateSelectedHospitalFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelScheduleControllerUpdateSelectedHospitalFeesRequest(Double newHospitalFee, Double newHospitalForeignerFee) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelScheduleController/hospitalFeeDTOs")
    public ResponseEntity<List<ChannelScheduleControllerHospitalFeeDTOsView>> apiChannelschedulecontrollerHospitalfeedtos() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        List<ChannelHospitalFeeDTO> legacyItems = bean.getHospitalFeeDTOs();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toChannelScheduleControllerHospitalFeeDTOsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ChannelScheduleControllerHospitalFeeDTOsView(String consultantName, String departmentName, Double hospitalFee, Double hospitalForeignerFee, Long itemFeeId, String sessionName, String specialityName, String weekdayName) {}

    private static ChannelScheduleControllerHospitalFeeDTOsView toChannelScheduleControllerHospitalFeeDTOsView(ChannelHospitalFeeDTO source) {
        return source == null ? null : new ChannelScheduleControllerHospitalFeeDTOsView(source.getConsultantName(), source.getDepartmentName(), source.getHospitalFee(), source.getHospitalForeignerFee(), source.getItemFeeId(), source.getSessionName(), source.getSpecialityName(), source.getWeekdayName());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelScheduleController/navigateToBulkHospitalFeeEdit")
    public ResponseEntity<Void> apiChannelschedulecontrollerNavigatetobulkhospitalfeeedit() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        bean.navigateToBulkHospitalFeeEdit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelScheduleController/loadHospitalFeeDTOs")
    public ResponseEntity<Void> apiChannelschedulecontrollerLoadhospitalfeedtos() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        bean.loadHospitalFeeDTOs();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelScheduleController/makeNull")
    public ResponseEntity<Void> apiChannelschedulecontrollerMakenull() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelScheduleController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiChannelschedulecontrollerInstitutiondepatrments() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        var optionSource = bean.getInstitutionDepatrments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelScheduleController/newHospitalForeignerFee")
    public ResponseEntity<Double> apiChannelschedulecontrollerNewhospitalforeignerfee() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewHospitalForeignerFee());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelScheduleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelScheduleController/sessionStartingDate")
    public ResponseEntity<Date> apiChannelschedulecontrollerSessionstartingdate() {
        ChannelScheduleController bean = channelScheduleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSessionStartingDate());
    }
}
