package com.divudi.adapters.out.legacy.core.data.membership;

import com.divudi.core.entity.Institution;
import java.util.ArrayList;
import java.util.List;

public class IpaCreditInstitution {

    Institution institution;

    List<IpaPaymentMethod> ipaPaymentMethods;

    public List<IpaPaymentMethod> getIpaPaymentMethods() {
        if (ipaPaymentMethods == null) {
            ipaPaymentMethods = new ArrayList<>();
        }
        return ipaPaymentMethods;
    }

    public void setIpaPaymentMethods(List<IpaPaymentMethod> ipaPaymentMethods) {
        this.ipaPaymentMethods = ipaPaymentMethods;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }
}
