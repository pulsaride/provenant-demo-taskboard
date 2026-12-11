package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.MakeController;
import com.divudi.core.entity.pharmacy.Make;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMakeControllerEndpoints {

    private final ObjectProvider<MakeController> makeControllerProvider;
    private final ApplicationGates gates;

    public RhMakeControllerEndpoints(ObjectProvider<MakeController> makeControllerProvider, ApplicationGates gates) {
        this.makeControllerProvider = makeControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/makeController/selected")
    public ResponseEntity<MakeControllerSelectedView> apiMakecontrollerSelected() {
        MakeController bean = makeControllerProvider.getObject();
        return ResponseEntity.ok(toMakeControllerSelectedView(bean.getSelected()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record MakeControllerSelectedView(String name) {}

    private static MakeControllerSelectedView toMakeControllerSelectedView(Make source) {
        return source == null ? null : new MakeControllerSelectedView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/makeController/create")
    public ResponseEntity<Void> apiMakecontrollerCreate(@RequestBody MakeControllerCreateRequest body) {
        MakeController bean = makeControllerProvider.getObject();
        boolean gateAgain0 = gates.g1512();
        if (gates.g1512() && gateAgain0) { bean.getSelected().setName(body.selectedName()); }
        bean.create();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record MakeControllerCreateRequest(String selectedName) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MakeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/makeController/destroy")
    public ResponseEntity<Void> apiMakecontrollerDestroy() {
        MakeController bean = makeControllerProvider.getObject();
        bean.destroy();
        return ResponseEntity.noContent().build();
    }
}
