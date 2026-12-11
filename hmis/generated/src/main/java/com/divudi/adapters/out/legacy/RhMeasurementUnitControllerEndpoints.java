package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.MeasurementUnitController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMeasurementUnitControllerEndpoints {

    private final ObjectProvider<MeasurementUnitController> measurementUnitControllerProvider;

    public RhMeasurementUnitControllerEndpoints(ObjectProvider<MeasurementUnitController> measurementUnitControllerProvider) {
        this.measurementUnitControllerProvider = measurementUnitControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MeasurementUnitController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/measurementUnitController/navigateToAddMeasurementUnit")
    public ResponseEntity<Void> apiMeasurementunitcontrollerNavigatetoaddmeasurementunit() {
        MeasurementUnitController bean = measurementUnitControllerProvider.getObject();
        bean.navigateToAddMeasurementUnit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MeasurementUnitController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/measurementUnitController/navigateToManageMeasurementUnit")
    public ResponseEntity<Void> apiMeasurementunitcontrollerNavigatetomanagemeasurementunit() {
        MeasurementUnitController bean = measurementUnitControllerProvider.getObject();
        bean.navigateToManageMeasurementUnit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MeasurementUnitController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/measurementUnitController/prepareAdd")
    public ResponseEntity<Void> apiMeasurementunitcontrollerPrepareadd(@RequestBody MeasurementUnitControllerPrepareAddRequest body) {
        MeasurementUnitController bean = measurementUnitControllerProvider.getObject();
        bean.getCurrent().setDurationUnit(body.currentDurationUnit());
        bean.getCurrent().setFrequencyUnit(body.currentFrequencyUnit());
        bean.getCurrent().setIssueUnit(body.currentIssueUnit());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPackUnit(body.currentPackUnit());
        bean.getCurrent().setStrengthUnit(body.currentStrengthUnit());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record MeasurementUnitControllerPrepareAddRequest(boolean currentDurationUnit, boolean currentFrequencyUnit, boolean currentIssueUnit, String currentName, boolean currentPackUnit, boolean currentStrengthUnit) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MeasurementUnitController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/measurementUnitController/delete")
    public ResponseEntity<Void> apiMeasurementunitcontrollerDelete(@RequestBody MeasurementUnitControllerDeleteRequest body) {
        MeasurementUnitController bean = measurementUnitControllerProvider.getObject();
        bean.getCurrent().setDurationUnit(body.currentDurationUnit());
        bean.getCurrent().setFrequencyUnit(body.currentFrequencyUnit());
        bean.getCurrent().setIssueUnit(body.currentIssueUnit());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPackUnit(body.currentPackUnit());
        bean.getCurrent().setStrengthUnit(body.currentStrengthUnit());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record MeasurementUnitControllerDeleteRequest(boolean currentDurationUnit, boolean currentFrequencyUnit, boolean currentIssueUnit, String currentName, boolean currentPackUnit, boolean currentStrengthUnit) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MeasurementUnitController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/measurementUnitController/saveSelected")
    public ResponseEntity<Void> apiMeasurementunitcontrollerSaveselected(@RequestBody MeasurementUnitControllerSaveSelectedRequest body) {
        MeasurementUnitController bean = measurementUnitControllerProvider.getObject();
        bean.getCurrent().setDurationUnit(body.currentDurationUnit());
        bean.getCurrent().setFrequencyUnit(body.currentFrequencyUnit());
        bean.getCurrent().setIssueUnit(body.currentIssueUnit());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPackUnit(body.currentPackUnit());
        bean.getCurrent().setStrengthUnit(body.currentStrengthUnit());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record MeasurementUnitControllerSaveSelectedRequest(boolean currentDurationUnit, boolean currentFrequencyUnit, boolean currentIssueUnit, String currentName, boolean currentPackUnit, boolean currentStrengthUnit) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MeasurementUnitController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/measurementUnitController/fillAllUnits")
    public ResponseEntity<Void> apiMeasurementunitcontrollerFillallunits() {
        MeasurementUnitController bean = measurementUnitControllerProvider.getObject();
        bean.fillAllUnits();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MeasurementUnitController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/measurementUnitController/navigateToEditMeasurementUnit")
    public ResponseEntity<Void> apiMeasurementunitcontrollerNavigatetoeditmeasurementunit() {
        MeasurementUnitController bean = measurementUnitControllerProvider.getObject();
        bean.navigateToEditMeasurementUnit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.MeasurementUnitController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/measurementUnitController/navigateToListAllMeasurementUnit")
    public ResponseEntity<Void> apiMeasurementunitcontrollerNavigatetolistallmeasurementunit() {
        MeasurementUnitController bean = measurementUnitControllerProvider.getObject();
        bean.navigateToListAllMeasurementUnit();
        return ResponseEntity.noContent().build();
    }
}
