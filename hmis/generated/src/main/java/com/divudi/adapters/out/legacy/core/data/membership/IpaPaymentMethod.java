package com.divudi.adapters.out.legacy.core.data.membership;

import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.PriceMatrix;
import java.util.ArrayList;
import java.util.List;

public class IpaPaymentMethod {

    PaymentMethod paymentMethod;

    List<PriceMatrix> priceMatrixs;

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public List<PriceMatrix> getPriceMatrixs() {
        if (priceMatrixs == null) {
            priceMatrixs = new ArrayList<>();
        }
        return priceMatrixs;
    }

    public void setPriceMatrixs(List<PriceMatrix> priceMatrixs) {
        this.priceMatrixs = priceMatrixs;
    }
}
