package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardChargeTypeDetailController;
import com.divudi.domain.core.data.dto.InwardChargeTypeDetailRowDto;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.data.inward.InwardChargeType;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardChargeTypeDetailControllerEndpoints {

    private final ObjectProvider<InwardChargeTypeDetailController> inwardChargeTypeDetailControllerProvider;

    public RhInwardChargeTypeDetailControllerEndpoints(ObjectProvider<InwardChargeTypeDetailController> inwardChargeTypeDetailControllerProvider) {
        this.inwardChargeTypeDetailControllerProvider = inwardChargeTypeDetailControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiInwardchargetypedetailcontrollerAdmissionstatus() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/reportRows")
    public ResponseEntity<List<InwardChargeTypeDetailControllerReportRowsView>> apiInwardchargetypedetailcontrollerReportrows() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        List<InwardChargeTypeDetailRowDto> legacyItems = bean.getReportRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardChargeTypeDetailControllerReportRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardChargeTypeDetailControllerReportRowsView(String bhtNo, String dateOfAdmission, String dateOfDischarge, double discount, @JsonInclude(JsonInclude.Include.NON_NULL) String fromTime, double grossValue, String itemName, double netValue, String patientName, @JsonInclude(JsonInclude.Include.NON_NULL) String toTime) {}

    private static InwardChargeTypeDetailControllerReportRowsView toInwardChargeTypeDetailControllerReportRowsView(InwardChargeTypeDetailRowDto source) {
        return source == null ? null : new InwardChargeTypeDetailControllerReportRowsView(source.getBhtNo(), source.getDateOfAdmission() == null ? "" : String.valueOf(source.getDateOfAdmission()), source.getDateOfDischarge() == null ? "" : String.valueOf(source.getDateOfDischarge()), source.getDiscount(), null, source.getGrossValue(), source.getItemName(), source.getNetValue(), source.getPatientName(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/dateBasis")
    public ResponseEntity<String> apiInwardchargetypedetailcontrollerDatebasis() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/totalGross")
    public ResponseEntity<Double> apiInwardchargetypedetailcontrollerTotalgross() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalGross());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/toDate")
    public ResponseEntity<Date> apiInwardchargetypedetailcontrollerTodate() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/totalNet")
    public ResponseEntity<Double> apiInwardchargetypedetailcontrollerTotalnet() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNet());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/selectedChargeType")
    public ResponseEntity<InwardChargeType> apiInwardchargetypedetailcontrollerSelectedchargetype() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedChargeType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/fromDate")
    public ResponseEntity<Date> apiInwardchargetypedetailcontrollerFromdate() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/errorMessage")
    public ResponseEntity<String> apiInwardchargetypedetailcontrollerErrormessage() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getErrorMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardChargeTypeDetailController/makeNull")
    public ResponseEntity<Void> apiInwardchargetypedetailcontrollerMakenull() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/totalDiscount")
    public ResponseEntity<Double> apiInwardchargetypedetailcontrollerTotaldiscount() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardChargeTypeDetailController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardChargeTypeDetailController/allChargeTypes")
    public ResponseEntity<List<InwardChargeType>> apiInwardchargetypedetailcontrollerAllchargetypes() {
        InwardChargeTypeDetailController bean = inwardChargeTypeDetailControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAllChargeTypes());
    }
}
