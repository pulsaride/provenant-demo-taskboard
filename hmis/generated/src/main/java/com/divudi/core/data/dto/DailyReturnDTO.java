package com.divudi.core.data.dto;

import com.divudi.core.data.PaymentMethod;
import java.io.Serializable;

public class DailyReturnDTO implements Serializable {

    public DailyReturnDTO() {
    }

    public DailyReturnDTO(PaymentMethod paymentMethod, Double total) {
        this.paymentMethod = paymentMethod;
        this.total = total;
    }

    private PaymentMethod paymentMethod;

    private Double total;

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }
}
