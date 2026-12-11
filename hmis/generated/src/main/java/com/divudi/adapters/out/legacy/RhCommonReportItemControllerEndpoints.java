package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.CommonReportItemController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCommonReportItemControllerEndpoints {

    private final ObjectProvider<CommonReportItemController> commonReportItemControllerProvider;

    public RhCommonReportItemControllerEndpoints(ObjectProvider<CommonReportItemController> commonReportItemControllerProvider) {
        this.commonReportItemControllerProvider = commonReportItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.CommonReportItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReportItemController/bulkPageNo")
    public ResponseEntity<Integer> apiCommonreportitemcontrollerBulkpageno() {
        CommonReportItemController bean = commonReportItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBulkPageNo());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.CommonReportItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReportItemController/showBorders")
    public ResponseEntity<Boolean> apiCommonreportitemcontrollerShowborders() {
        CommonReportItemController bean = commonReportItemControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowBorders());
    }
}
