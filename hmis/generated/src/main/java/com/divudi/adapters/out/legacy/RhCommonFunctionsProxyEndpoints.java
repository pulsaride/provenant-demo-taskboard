package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.core.util.CommonFunctionsProxy;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCommonFunctionsProxyEndpoints {

    private final ObjectProvider<CommonFunctionsProxy> commonFunctionsProxyProvider;

    public RhCommonFunctionsProxyEndpoints(ObjectProvider<CommonFunctionsProxy> commonFunctionsProxyProvider) {
        this.commonFunctionsProxyProvider = commonFunctionsProxyProvider;
    }

    // delegates to the retained backing bean com.divudi.core.util.CommonFunctionsProxy (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @GetMapping("/api/commonFunctionsProxy/currentDateTime")
    public ResponseEntity<Date> apiCommonfunctionsproxyCurrentdatetime() {
        CommonFunctionsProxy bean = commonFunctionsProxyProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentDateTime());
    }
}
