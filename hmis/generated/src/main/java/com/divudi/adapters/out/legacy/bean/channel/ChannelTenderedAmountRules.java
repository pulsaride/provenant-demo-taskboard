package com.divudi.adapters.out.legacy.bean.channel;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.regex.Pattern;

public final class ChannelTenderedAmountRules {

    private ChannelTenderedAmountRules() {
    }

    private static final Pattern PLAIN_AMOUNT = Pattern.compile("\\d{1,12}(\\.\\d{0,6})?|\\.\\d{1,6}");

    public static String tenderedAmountError(String tendered, double payable, boolean required) {
        String value = tendered == null ? "" : tendered.trim();
        if (value.isEmpty()) {
            return required ? "Please Enter Tenderd Amount" : null;
        }
        if (!PLAIN_AMOUNT.matcher(value).matches()) {
            return "Please enter a valid tendered amount.";
        }
        // Tendered is compared unrounded, so 1999.995 does not pass for 2000.00.
        BigDecimal tenderedAmount = new BigDecimal(value);
        BigDecimal payableAmount = BigDecimal.valueOf(payable).setScale(2, RoundingMode.HALF_UP);
        if (tenderedAmount.compareTo(payableAmount) < 0) {
            return "Please enter the correct tendered amount. The payable amount is " + payableAmount.toPlainString() + ".";
        }
        return null;
    }
}
