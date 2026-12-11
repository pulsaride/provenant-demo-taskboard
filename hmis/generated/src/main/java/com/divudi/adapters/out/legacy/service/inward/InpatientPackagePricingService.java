package com.divudi.adapters.out.legacy.service.inward;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.inward.InpatientPackageComponentType;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.inward.InpatientPackage;
import com.divudi.core.entity.inward.InpatientPackageItem;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.InpatientPackageItemFacade;
import com.divudi.adapters.out.legacy.core.util.InpatientPackagePricing;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InpatientPackagePricingService {

    @Autowired
    @Lazy
    private InpatientPackageItemFacade inpatientPackageItemFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private InwardProfessionalFeeClassificationService professionalFeeClassificationService;

    public Map<InwardChargeType, Double> allocationsFor(InpatientPackage inpatientPackage) {
        return allocationsFor(inpatientPackage, null);
    }

    public Map<InwardChargeType, Double> allocationsFor(InpatientPackage inpatientPackage, PatientEncounter admission) {
        if (inpatientPackage == null) {
            return new HashMap<>();
        }
        return InpatientPackagePricing.calculateChargeTypeAllocations(inpatientPackage.getChargeTypeAmounts(), componentAllocations(inpatientPackage, admission));
    }

    private Map<InwardChargeType, Double> componentAllocations(InpatientPackage inpatientPackage, PatientEncounter admission) {
        Map<String, Object> params = new HashMap<>();
        params.put("pkg", inpatientPackage);
        List<InpatientPackageItem> components = inpatientPackageItemFacade.findByJpql("SELECT i FROM InpatientPackageItem i WHERE i.retired = false AND i.inpatientPackage = :pkg", params);
        if (components == null) {
            return new HashMap<>();
        }
        return allocate(components, packageFeesOf(admission, components));
    }

    private List<BillFee> packageFeesOf(PatientEncounter admission, List<InpatientPackageItem> components) {
        if (admission == null || admission.getId() == null) {
            return new ArrayList<>();
        }
        List<Long> componentIds = new ArrayList<>();
        for (InpatientPackageItem c : components) {
            if (c.getComponentType() == InpatientPackageComponentType.PROFESSIONAL_FEE_ROLE && c.getId() != null) {
                componentIds.add(c.getId());
            }
        }
        if (componentIds.isEmpty()) {
            return new ArrayList<>();
        }
        Map<String, Object> params = new HashMap<>();
        params.put("eid", admission.getId());
        params.put("ids", componentIds);
        List<BillFee> fees = billFeeFacade.findByJpql(
                "SELECT f FROM BillFee f WHERE f.retired = false AND f.bill.cancelled = false"
                + " AND f.patienEncounter.id = :eid AND f.sourcePackageItem.id IN :ids",
                params);
        return fees != null ? fees : new ArrayList<>();
    }

    Map<InwardChargeType, Double> allocate(List<InpatientPackageItem> components, List<BillFee> fees) {
        Map<InwardChargeType, Double> result = new HashMap<>();
        for (InpatientPackageItem component : components) {
            if (component.getComponentType() == InpatientPackageComponentType.PROFESSIONAL_FEE_ROLE) {
                InwardChargeType unassigned = professionalFeeClassificationService.rowTypeFor(
                        professionalFeeClassificationService.defaultCategoryFor(null, component.getSpeciality()));
                boolean hasFee = false;
                for (BillFee fee : fees) {
                    InpatientPackageItem source = fee.getSourcePackageItem();
                    if (source == null
                            || (source != component && (component.getId() == null
                            || !Objects.equals(source.getId(), component.getId())))) {
                        continue;
                    }
                    hasFee = true;
                    InwardChargeType type = professionalFeeClassificationService
                            .rowTypeFor(professionalFeeClassificationService.chargeTypeOf(fee));
                    result.merge(type, fee.getFeeValue(), Double::sum);
                }
                if (!hasFee && component.getFixedPrice() != null) {
                    result.merge(unassigned, component.getFixedPrice(), Double::sum);
                }
                continue;
            }
            InwardChargeType type = component.getItem() != null ? component.getItem().getInwardChargeType() : null;
            if (type == null || component.getFixedPrice() == null) {
                continue;
            }
            result.merge(type, component.getFixedPrice(), Double::sum);
        }
        return result;
    }

    void setProfessionalFeeClassificationService(InwardProfessionalFeeClassificationService service) {
        this.professionalFeeClassificationService = service;
    }
}
