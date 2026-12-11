package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.collectingCentre.CollectingCentreBillController;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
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
public class RhCollectingCentreBillControllerEndpoints {

    private final ObjectProvider<CollectingCentreBillController> collectingCentreBillControllerProvider;

    public RhCollectingCentreBillControllerEndpoints(ObjectProvider<CollectingCentreBillController> collectingCentreBillControllerProvider) {
        this.collectingCentreBillControllerProvider = collectingCentreBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/totalHosFee")
    public ResponseEntity<Double> apiCollectingcentrebillcontrollerTotalhosfee() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalHosFee());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/ccMaxCreditLimit")
    public ResponseEntity<Double> apiCollectingcentrebillcontrollerCcmaxcreditlimit() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcMaxCreditLimit());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/totalStaffFee")
    public ResponseEntity<Double> apiCollectingcentrebillcontrollerTotalstafffee() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalStaffFee());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/externalDoctor")
    public ResponseEntity<String> apiCollectingcentrebillcontrollerExternaldoctor() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getExternalDoctor());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/referralId")
    public ResponseEntity<String> apiCollectingcentrebillcontrollerReferralid() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReferralId());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreBillController/navigateToCollectingCentreSelfBilling")
    public ResponseEntity<Void> apiCollectingcentrebillcontrollerNavigatetocollectingcentreselfbilling() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        bean.navigateToCollectingCentreSelfBilling();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/lastBillItem")
    public ResponseEntity<CollectingCentreBillControllerLastBillItemView> apiCollectingcentrebillcontrollerLastbillitem() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(toCollectingCentreBillControllerLastBillItemView(bean.getLastBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CollectingCentreBillControllerLastBillItemView(CollectingCentreBillControllerLastBillItemItemView item) {}

    private static CollectingCentreBillControllerLastBillItemView toCollectingCentreBillControllerLastBillItemView(BillItem source) {
        return source == null ? null : new CollectingCentreBillControllerLastBillItemView(source.getItem() == null ? null : toCollectingCentreBillControllerLastBillItemItemView(source.getItem()));
    }

    public record CollectingCentreBillControllerLastBillItemItemView(String name) {}

    private static CollectingCentreBillControllerLastBillItemItemView toCollectingCentreBillControllerLastBillItemItemView(Item source) {
        return source == null ? null : new CollectingCentreBillControllerLastBillItemItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/ccAllowedCreditLImit")
    public ResponseEntity<Double> apiCollectingcentrebillcontrollerCcallowedcreditlimit() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcAllowedCreditLImit());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreBillController/prepareNewBillKeepingCollectingCenter")
    public ResponseEntity<Void> apiCollectingcentrebillcontrollerPreparenewbillkeepingcollectingcenter() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        bean.prepareNewBillKeepingCollectingCenter();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/ccBalance")
    public ResponseEntity<Double> apiCollectingcentrebillcontrollerCcbalance() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreBillController/cancellAll")
    public ResponseEntity<Void> apiCollectingcentrebillcontrollerCancellall() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        bean.cancellAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/sessionDate")
    public ResponseEntity<Date> apiCollectingcentrebillcontrollerSessiondate() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSessionDate());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/netTotal")
    public ResponseEntity<Double> apiCollectingcentrebillcontrollerNettotal() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/comment")
    public ResponseEntity<String> apiCollectingcentrebillcontrollerComment() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/ccAvailableBalance")
    public ResponseEntity<Double> apiCollectingcentrebillcontrollerCcavailablebalance() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCcAvailableBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/referralIds")
    public ResponseEntity<List<String>> apiCollectingcentrebillcontrollerReferralids() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReferralIds());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreBillController/totalCCFee")
    public ResponseEntity<Double> apiCollectingcentrebillcontrollerTotalccfee() {
        CollectingCentreBillController bean = collectingCentreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCCFee());
    }
}
