package com.divudi.domain.bean.pharmacy;

import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;

public final class PurchaseValueRate {

    private PurchaseValueRate() {
    }

    public static BigDecimal derive(BigDecimal value, BigDecimal quantity) {
        return value.divide(quantity, MathContext.DECIMAL64);
    }

    public static boolean isRateUntouched(BigDecimal enteredValue, BigDecimal quantity, BigDecimal submittedRate) {
        if ((((enteredValue == null) || (submittedRate == null)) || (quantity == null)) || (quantity.signum() <= 0)) {
            return false;
        }
        BigDecimal derived = derive(enteredValue, quantity);
        return (submittedRate.compareTo(derived) == 0) || (submittedRate.compareTo(derived.setScale(2, RoundingMode.HALF_UP)) == 0);
    }

    public static boolean isValueDerivedLine(BigDecimal storedGross, BigDecimal quantity, BigDecimal storedRate) {
        if (storedGross == null || storedRate == null || quantity == null || quantity.signum() <= 0) {
            return false;
        }
        boolean rateReproducesGross = storedRate.multiply(quantity).compareTo(storedGross) == 0;
        boolean grossGivesRate = storedGross.divide(quantity, 4, RoundingMode.HALF_UP)
                .compareTo(storedRate.setScale(4, RoundingMode.HALF_UP)) == 0;
        return !rateReproducesGross && grossGivesRate;
    }
}
