package com.divudi.adapters.out.legacy.service.inward;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import jakarta.inject.Inject;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InwardProfessionalFeeClassificationService implements Serializable {

    private static final long serialVersionUID = 1L;

    @Inject
    @Lazy // injection_cycle_lazy: InwardProfessionalFeeClassificationService.configOptionApplicationController
    private ConfigOptionApplicationController configOptionApplicationController;

    public boolean isMerged() {
        return configOptionApplicationController.isProfessionalAndAssistingFeesMerged();
    }

    public InwardChargeType chargeTypeOf(BillFee fee) {
        InwardChargeType category = fee.getProfessionalFeeCategory();
        return category != null ? category : InwardChargeType.ProfessionalCharge;
    }

    public InwardChargeType defaultCategoryFor(Staff staff) {
        return defaultCategoryFor(staff, null);
    }

    public InwardChargeType defaultCategoryFor(Staff staff, Speciality selectedSpeciality) {
        InwardChargeType fromSpeciality = configuredCategory(selectedSpeciality);
        if (fromSpeciality == null && staff != null) {
            fromSpeciality = configuredCategory(staff.getSpeciality());
        }
        if (fromSpeciality != null) {
            return fromSpeciality;
        }
        if (staff == null || staff instanceof Consultant) {
            return InwardChargeType.ProfessionalCharge;
        }
        if (staff instanceof Doctor) {
            return InwardChargeType.DoctorAndNurses;
        }
        return InwardChargeType.TechnicianAndParamedicalCharge;
    }

    private InwardChargeType configuredCategory(Speciality speciality) {
        if (speciality == null) {
            return null;
        }
        InwardChargeType category = speciality.getDefaultProfessionalFeeCategory();
        if (((category == InwardChargeType.ProfessionalCharge) || (category == InwardChargeType.DoctorAndNurses)) || (category == InwardChargeType.TechnicianAndParamedicalCharge)) {
            return category;
        }
        return null;
    }

    public boolean isSuppressed(InwardChargeType type) {
        return (type == InwardChargeType.DoctorAndNurses) && isMerged();
    }

    public InwardChargeType rowTypeFor(InwardChargeType type) {
        return isSuppressed(type) ? InwardChargeType.ProfessionalCharge : type;
    }

    public String staffCondition(String feeAlias, InwardChargeType target, Map<String, Object> params) {
        return categoryCondition(feeAlias, target) + excludeCollectedByDoctor(feeAlias);
    }

    public String excludeCollectedByDoctor(String feeAlias) {
        return (((" and (" + feeAlias) + ".collectedByDoctorAtBilling = false or ") + feeAlias) + ".collectedByDoctorAtBilling is null) ";
    }

    private String categoryCondition(String feeAlias, InwardChargeType target) {
        if (target != InwardChargeType.ProfessionalCharge
                && target != InwardChargeType.DoctorAndNurses
                && target != InwardChargeType.TechnicianAndParamedicalCharge) {
            throw new IllegalArgumentException(
                    "Not a professional fee charge type: " + target);
        }
        if (isSuppressed(target)) {
            throw new IllegalArgumentException(
                    target + " does not exist for this hospital - check isSuppressed() and skip the query");
        }

        String staffNotNull = " and " + feeAlias + ".staff is not null ";
        String categoryField = feeAlias + ".professionalFeeCategory";
        String technician = "com.divudi.core.data.inward.InwardChargeType.TechnicianAndParamedicalCharge";

        if (target == InwardChargeType.TechnicianAndParamedicalCharge) {
            // Never affected by the merge toggle — always its own bucket. A null
            // category defaults to ProfessionalCharge, never Technician, so no
            // null-check is needed here.
            return staffNotNull + " and " + categoryField + " = " + technician + " ";
        }
        if (isMerged()) {
            // Consultant + Assistant collapse into one bucket (reachable only via
            // ProfessionalCharge — DoctorAndNurses is suppressed above when merged).
            // A null category defaults to ProfessionalCharge, i.e. not Technician,
            // so it must match here too — spelled out explicitly rather than via
            // coalesce(), which this EclipseLink version does not evaluate
            // correctly combined with a fully-qualified enum literal comparison
            // (confirmed by hand: the equivalent raw SQL filters correctly, the
            // JPQL coalesce(...) != <literal> form does not).
            return staffNotNull + " and (" + categoryField + " is null or " + categoryField + " != " + technician + ") ";
        }
        if (target == InwardChargeType.ProfessionalCharge) {
            // A null category defaults to ProfessionalCharge.
            return staffNotNull + " and (" + categoryField + " is null or " + categoryField
                    + " = com.divudi.core.data.inward.InwardChargeType.ProfessionalCharge) ";
        }
        // DoctorAndNurses: null never defaults here, so no null-check needed.
        return staffNotNull + " and " + categoryField + " = com.divudi.core.data.inward.InwardChargeType." + target.name() + " ";
    }

    public String notProfessionalChargeCategory(String feeAlias) {
        String categoryField = feeAlias + ".professionalFeeCategory";
        if (isMerged()) {
            return (" " + categoryField) + " = com.divudi.core.data.inward.InwardChargeType.TechnicianAndParamedicalCharge ";
        }
        return (((" (" + categoryField) + " is not null and ") + categoryField) + " != com.divudi.core.data.inward.InwardChargeType.ProfessionalCharge) ";
    }

    public List<InwardChargeType> visible(Collection<InwardChargeType> types) {
        List<InwardChargeType> visible = new ArrayList<>();
        if (types == null) {
            return visible;
        }
        for (InwardChargeType type : types) {
            if (!isSuppressed(type)) {
                visible.add(type);
            }
        }
        return visible;
    }

    public InwardChargeType[] visible(InwardChargeType[] types) {
        if (types == null) {
            return new InwardChargeType[0];
        }
        List<InwardChargeType> visible = visible(Arrays.asList(types));
        return visible.toArray(new InwardChargeType[0]);
    }
}
