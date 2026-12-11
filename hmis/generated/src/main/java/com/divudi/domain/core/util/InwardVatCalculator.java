package com.divudi.domain.core.util;

import java.math.BigDecimal;
import java.math.RoundingMode;

public final class InwardVatCalculator {

    private InwardVatCalculator() {
    }

    public static BigDecimal billDiscountShare(BigDecimal billDiscount, BigDecimal rowNet, BigDecimal sumOfNets) {
        if ((((((billDiscount == null) || (rowNet == null)) || (sumOfNets == null)) || (billDiscount.signum() <= 0)) || (rowNet.signum() <= 0)) || (sumOfNets.signum() <= 0)) {
            return BigDecimal.ZERO;
        }
        return billDiscount.multiply(rowNet).divide(sumOfNets, 10, RoundingMode.HALF_UP);
    }

    public static BigDecimal taxableBase(BigDecimal rowNet, BigDecimal ownVatItemsAmount, BigDecimal billDiscountShare) {
        BigDecimal taxable = ownVatItemsAmount == null ? rowNet : rowNet.subtract(ownVatItemsAmount);
        if (taxable.signum() <= 0) {
            return BigDecimal.ZERO;
        }
        BigDecimal base = taxable;
        if (billDiscountShare != null && billDiscountShare.signum() > 0 && rowNet.signum() > 0) {
            base = taxable.subtract(billDiscountShare.multiply(taxable).divide(rowNet, 10, RoundingMode.HALF_UP));
        }
        return base.signum() < 0 ? BigDecimal.ZERO : base;
    }

    public static BigDecimal vatOnBase(BigDecimal base, double ratePercent) {
        return base.multiply(BigDecimal.valueOf(ratePercent)).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
    }
}
