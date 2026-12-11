package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.RosterController;
import com.divudi.adapters.out.legacy.bean.hr.RosterStaffController;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Staff;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRosterStaffControllerEndpoints {

    private final ObjectProvider<RosterController> rosterControllerProvider;
    private final ObjectProvider<RosterStaffController> rosterStaffControllerProvider;

    public RhRosterStaffControllerEndpoints(ObjectProvider<RosterController> rosterControllerProvider, ObjectProvider<RosterStaffController> rosterStaffControllerProvider) {
        this.rosterControllerProvider = rosterControllerProvider;
        this.rosterStaffControllerProvider = rosterStaffControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.RosterStaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/rosterStaffController/createStaff")
    public ResponseEntity<Void> apiRosterstaffcontrollerCreatestaff(@RequestBody RosterStaffControllerCreateStaffRequest body) {
        RosterStaffController bean = rosterStaffControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedCurrentRoster = RosterEntityConverter.asObject(body.currentRoster(), rosterControllerBean);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedCurrentRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrentRoster(convertedCurrentRoster);
        bean.createStaff();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RosterStaffControllerCreateStaffRequest(String currentRoster) {}

    // delegates to the retained backing bean com.divudi.bean.hr.RosterStaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/rosterStaffController/remove")
    public ResponseEntity<Void> apiRosterstaffcontrollerRemove(@RequestBody RosterStaffControllerRemoveRequest body) {
        RosterStaffController bean = rosterStaffControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedCurrentRoster = RosterEntityConverter.asObject(body.currentRoster(), rosterControllerBean);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedCurrentRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrentRoster(convertedCurrentRoster);
        bean.remove();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RosterStaffControllerRemoveRequest(String currentRoster) {}

    // delegates to the retained backing bean com.divudi.bean.hr.RosterStaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/rosterStaffController/add")
    public ResponseEntity<Void> apiRosterstaffcontrollerAdd(@RequestBody RosterStaffControllerAddRequest body) {
        RosterStaffController bean = rosterStaffControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedCurrentRoster = RosterEntityConverter.asObject(body.currentRoster(), rosterControllerBean);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedCurrentRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrentRoster(convertedCurrentRoster);
        bean.add();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RosterStaffControllerAddRequest(String currentRoster) {}

    // delegates to the retained backing bean com.divudi.bean.hr.RosterStaffController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/rosterStaffController/staffList")
    public ResponseEntity<List<RosterStaffControllerStaffListView>> apiRosterstaffcontrollerStafflist() {
        RosterStaffController bean = rosterStaffControllerProvider.getObject();
        List<Staff> legacyItems = bean.getStaffList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRosterStaffControllerStaffListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RosterStaffControllerStaffListView(String code, RosterStaffControllerStaffListPersonView person) {}

    private static RosterStaffControllerStaffListView toRosterStaffControllerStaffListView(Staff source) {
        return source == null ? null : new RosterStaffControllerStaffListView(source.getCode(), source.getPerson() == null ? null : toRosterStaffControllerStaffListPersonView(source.getPerson()));
    }

    public record RosterStaffControllerStaffListPersonView(String nameWithTitle) {}

    private static RosterStaffControllerStaffListPersonView toRosterStaffControllerStaffListPersonView(Person source) {
        return source == null ? null : new RosterStaffControllerStaffListPersonView(source.getNameWithTitle());
    }
}
