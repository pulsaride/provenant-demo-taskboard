package com.divudi.adapters.out.legacy.bean.common;

import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import java.util.List;

public interface ControllerWithMultiplePayments {

    double calculatRemainForMultiplePaymentTotal();

    void recieveRemainAmountAutomatically();

    void setPaymentMethodData(PaymentMethodData paymentMethodData);

    PaymentMethodData getPaymentMethodData();

    default boolean isLastPaymentEntry(ComponentDetail cd) {
        PaymentMethodData pmd = getPaymentMethodData();
        if (cd == null ||
            pmd == null ||
            pmd.getPaymentMethodMultiple() == null ||
            pmd.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null ||
            pmd.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty()) {
            return false;
        }

        List<ComponentDetail> details = pmd.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails();
        int lastIndex = details.size() - 1;
        int currentIndex = details.indexOf(cd);
        return currentIndex != -1 && currentIndex == lastIndex;
    }
}
