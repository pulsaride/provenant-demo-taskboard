package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.hr.PhDateController;
import com.divudi.domain.core.data.hr.DayType;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPhDateControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<PhDateController> phDateControllerProvider;

    public RhPhDateControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<PhDateController> phDateControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.phDateControllerProvider = phDateControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.PhDateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/phDateController/saveSelected")
    public ResponseEntity<Void> apiPhdatecontrollerSaveselected(@RequestBody PhDateControllerSaveSelectedRequest body) {
        PhDateController bean = phDateControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        java.util.Date dateValueCurrentPhDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateFormat();
        dateValueCurrentPhDate = LegacyCalendarDates.parsePattern(body.currentPhDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueCurrentPhDate, null, null);
        {
            var allowedOptions = enumControllerBean.getDayTypesForPh();
            if (body.currentPhType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPhType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhDate(dateValueCurrentPhDate);
        bean.getCurrent().setPhType(body.currentPhType());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PhDateControllerSaveSelectedRequest(String currentName, String currentPhDate, DayType currentPhType) {}

    // delegates to the retained backing bean com.divudi.bean.hr.PhDateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/phDateController/frDate")
    public ResponseEntity<Date> apiPhdatecontrollerFrdate() {
        PhDateController bean = phDateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFrDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.PhDateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/phDateController/toDate")
    public ResponseEntity<Date> apiPhdatecontrollerTodate() {
        PhDateController bean = phDateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.PhDateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/phDateController/delete")
    public ResponseEntity<Void> apiPhdatecontrollerDelete(@RequestBody PhDateControllerDeleteRequest body) {
        PhDateController bean = phDateControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        java.util.Date dateValueCurrentPhDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateFormat();
        dateValueCurrentPhDate = LegacyCalendarDates.parsePattern(body.currentPhDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueCurrentPhDate, null, null);
        {
            var allowedOptions = enumControllerBean.getDayTypesForPh();
            if (body.currentPhType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPhType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhDate(dateValueCurrentPhDate);
        bean.getCurrent().setPhType(body.currentPhType());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PhDateControllerDeleteRequest(String currentName, String currentPhDate, DayType currentPhType) {}

    // delegates to the retained backing bean com.divudi.bean.hr.PhDateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/phDateController/prepareAdd")
    public ResponseEntity<Void> apiPhdatecontrollerPrepareadd(@RequestBody PhDateControllerPrepareAddRequest body) {
        PhDateController bean = phDateControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        java.util.Date dateValueCurrentPhDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateFormat();
        dateValueCurrentPhDate = LegacyCalendarDates.parsePattern(body.currentPhDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueCurrentPhDate, null, null);
        {
            var allowedOptions = enumControllerBean.getDayTypesForPh();
            if (body.currentPhType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPhType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPhDate(dateValueCurrentPhDate);
        bean.getCurrent().setPhType(body.currentPhType());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PhDateControllerPrepareAddRequest(String currentName, String currentPhDate, DayType currentPhType) {}
}
