package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.TheatreServiceController;
import com.divudi.domain.core.data.SessionNumberType;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTheatreServiceControllerEndpoints {

    private final ObjectProvider<TheatreServiceController> theatreServiceControllerProvider;

    public RhTheatreServiceControllerEndpoints(ObjectProvider<TheatreServiceController> theatreServiceControllerProvider) {
        this.theatreServiceControllerProvider = theatreServiceControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TheatreServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/theatreServiceController/sessionNumberType")
    public ResponseEntity<List<Map<String, String>>> apiTheatreservicecontrollerSessionnumbertype() {
        TheatreServiceController bean = theatreServiceControllerProvider.getObject();
        var optionSource = bean.getSessionNumberType();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TheatreServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/theatreServiceController/billedAs")
    public ResponseEntity<Boolean> apiTheatreservicecontrollerBilledas() {
        TheatreServiceController bean = theatreServiceControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBilledAs());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TheatreServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/theatreServiceController/reportedAs")
    public ResponseEntity<Boolean> apiTheatreservicecontrollerReportedas() {
        TheatreServiceController bean = theatreServiceControllerProvider.getObject();
        return ResponseEntity.ok(bean.isReportedAs());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.TheatreServiceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/theatreServiceController/institutionDepatrments")
    public ResponseEntity<List<Map<String, String>>> apiTheatreservicecontrollerInstitutiondepatrments() {
        TheatreServiceController bean = theatreServiceControllerProvider.getObject();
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
}
