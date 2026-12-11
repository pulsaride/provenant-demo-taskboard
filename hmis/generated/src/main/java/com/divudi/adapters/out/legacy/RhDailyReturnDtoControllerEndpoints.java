package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DailyReturnDtoController;
import com.divudi.core.data.ReportTemplateRowBundle;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDailyReturnDtoControllerEndpoints {

    private final ObjectProvider<DailyReturnDtoController> dailyReturnDtoControllerProvider;

    public RhDailyReturnDtoControllerEndpoints(ObjectProvider<DailyReturnDtoController> dailyReturnDtoControllerProvider) {
        this.dailyReturnDtoControllerProvider = dailyReturnDtoControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.DailyReturnDtoController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dailyReturnDtoController/fromDate")
    public ResponseEntity<Date> apiDailyreturndtocontrollerFromdate() {
        DailyReturnDtoController bean = dailyReturnDtoControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DailyReturnDtoController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dailyReturnDtoController/withProfessionalFee")
    public ResponseEntity<Boolean> apiDailyreturndtocontrollerWithprofessionalfee() {
        DailyReturnDtoController bean = dailyReturnDtoControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithProfessionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DailyReturnDtoController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dailyReturnDtoController/toDate")
    public ResponseEntity<Date> apiDailyreturndtocontrollerTodate() {
        DailyReturnDtoController bean = dailyReturnDtoControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.DailyReturnDtoController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dailyReturnDtoController/bundle")
    public ResponseEntity<DailyReturnDtoControllerBundleView> apiDailyreturndtocontrollerBundle() {
        DailyReturnDtoController bean = dailyReturnDtoControllerProvider.getObject();
        return ResponseEntity.ok(toDailyReturnDtoControllerBundleView(bean.getBundle()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DailyReturnDtoControllerBundleView(List<DailyReturnDtoControllerBundleBundlesView> bundles) {}

    private static DailyReturnDtoControllerBundleView toDailyReturnDtoControllerBundleView(ReportTemplateRowBundle source) {
        return source == null ? null : new DailyReturnDtoControllerBundleView(source.getBundles() == null ? null : source.getBundles().stream().map(item -> toDailyReturnDtoControllerBundleBundlesView(item)).toList());
    }

    public record DailyReturnDtoControllerBundleBundlesView(String bundleType, String name) {}

    private static DailyReturnDtoControllerBundleBundlesView toDailyReturnDtoControllerBundleBundlesView(ReportTemplateRowBundle source) {
        return source == null ? null : new DailyReturnDtoControllerBundleBundlesView(source.getBundleType(), source.getName());
    }
}
