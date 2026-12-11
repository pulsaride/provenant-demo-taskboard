package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.SurgeryCostReportController;
import com.divudi.domain.core.data.inward.TheatreOccupancyStatus;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSurgeryCostReportControllerEndpoints {

    private final ObjectProvider<SurgeryCostReportController> surgeryCostReportControllerProvider;

    public RhSurgeryCostReportControllerEndpoints(ObjectProvider<SurgeryCostReportController> surgeryCostReportControllerProvider) {
        this.surgeryCostReportControllerProvider = surgeryCostReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCostReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCostReportController/theatreOccupancyStatusValues")
    public ResponseEntity<TheatreOccupancyStatus[]> apiSurgerycostreportcontrollerTheatreoccupancystatusvalues() {
        SurgeryCostReportController bean = surgeryCostReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTheatreOccupancyStatusValues());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCostReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCostReportController/toDate")
    public ResponseEntity<Date> apiSurgerycostreportcontrollerTodate() {
        SurgeryCostReportController bean = surgeryCostReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCostReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCostReportController/surgeryCostBarChartModel")
    public ResponseEntity<String> apiSurgerycostreportcontrollerSurgerycostbarchartmodel() {
        SurgeryCostReportController bean = surgeryCostReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryCostBarChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCostReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCostReportController/fromDate")
    public ResponseEntity<Date> apiSurgerycostreportcontrollerFromdate() {
        SurgeryCostReportController bean = surgeryCostReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCostReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCostReportController/surgeryCostEstimationReportType")
    public ResponseEntity<String> apiSurgerycostreportcontrollerSurgerycostestimationreporttype() {
        SurgeryCostReportController bean = surgeryCostReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryCostEstimationReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCostReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCostReportController/selectedSurgeryStatus")
    public ResponseEntity<TheatreOccupancyStatus> apiSurgerycostreportcontrollerSelectedsurgerystatus() {
        SurgeryCostReportController bean = surgeryCostReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedSurgeryStatus());
    }
}
