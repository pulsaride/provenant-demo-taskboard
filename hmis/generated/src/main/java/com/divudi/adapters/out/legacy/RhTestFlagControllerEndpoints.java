package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.TestFlagController;
import com.divudi.domain.core.data.Sex;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTestFlagControllerEndpoints {

    private final ObjectProvider<TestFlagController> testFlagControllerProvider;

    public RhTestFlagControllerEndpoints(ObjectProvider<TestFlagController> testFlagControllerProvider) {
        this.testFlagControllerProvider = testFlagControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TestFlagController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/testFlagController/toAge")
    public ResponseEntity<Long> apiTestflagcontrollerToage() {
        TestFlagController bean = testFlagControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToAge());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TestFlagController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/testFlagController/fromValue")
    public ResponseEntity<Double> apiTestflagcontrollerFromvalue() {
        TestFlagController bean = testFlagControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TestFlagController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/testFlagController/toValue")
    public ResponseEntity<Double> apiTestflagcontrollerTovalue() {
        TestFlagController bean = testFlagControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToValue());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TestFlagController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/testFlagController/fromAgeUnit")
    public ResponseEntity<String> apiTestflagcontrollerFromageunit() {
        TestFlagController bean = testFlagControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromAgeUnit());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TestFlagController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/testFlagController/sex")
    public ResponseEntity<Sex> apiTestflagcontrollerSex() {
        TestFlagController bean = testFlagControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSex());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TestFlagController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/testFlagController/fromAge")
    public ResponseEntity<Long> apiTestflagcontrollerFromage() {
        TestFlagController bean = testFlagControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromAge());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TestFlagController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/testFlagController/toAgeUnit")
    public ResponseEntity<String> apiTestflagcontrollerToageunit() {
        TestFlagController bean = testFlagControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToAgeUnit());
    }
}
