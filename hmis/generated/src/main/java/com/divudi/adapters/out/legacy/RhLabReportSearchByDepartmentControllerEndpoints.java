package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.LabReportSearchByDepartmentController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhLabReportSearchByDepartmentControllerEndpoints {

    private final ObjectProvider<LabReportSearchByDepartmentController> labReportSearchByDepartmentControllerProvider;

    public RhLabReportSearchByDepartmentControllerEndpoints(ObjectProvider<LabReportSearchByDepartmentController> labReportSearchByDepartmentControllerProvider) {
        this.labReportSearchByDepartmentControllerProvider = labReportSearchByDepartmentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/hosTotC")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerHostotc() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHosTotC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/netTotR")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerNettotr() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotR());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/profTotB")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerProftotb() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getProfTotB());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/labReportSearchByDepartmentController/fromDate")
    public ResponseEntity<Date> apiLabreportsearchbydepartmentcontrollerFromdate() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/netTotC")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerNettotc() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/labReportSearchByDepartmentController/toDate")
    public ResponseEntity<Date> apiLabreportsearchbydepartmentcontrollerTodate() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/labReportSearchByDepartmentController/disTot")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerDistot() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDisTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/labReportSearchByDepartmentController/netTot")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerNettot() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/disTotC")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerDistotc() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDisTotC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/labReportSearchByDepartmentController/profTot")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerProftot() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getProfTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/disTotB")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerDistotb() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDisTotB());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/netTotB")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerNettotb() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotB());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/labReportSearchByDepartmentController/labHandover")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerLabhandover() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLabHandover());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/profTotC")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerProftotc() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getProfTotC());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/hosTotR")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerHostotr() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHosTotR());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/profTotR")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerProftotr() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getProfTotR());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/disTotR")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerDistotr() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDisTotR());
    }

    // delegates to the retained backing bean com.divudi.bean.report.LabReportSearchByDepartmentController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labReportSearchByDepartmentController/hosTotB")
    public ResponseEntity<Double> apiLabreportsearchbydepartmentcontrollerHostotb() {
        LabReportSearchByDepartmentController bean = labReportSearchByDepartmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHosTotB());
    }
}
