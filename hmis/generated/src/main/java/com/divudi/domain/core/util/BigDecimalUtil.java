package com.divudi.domain.core.util;

import java.math.BigDecimal;

public class BigDecimalUtil {

    public static BigDecimal valueOrZero(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }

    public static BigDecimal valueOrOne(BigDecimal value) {
        return value == null ? BigDecimal.ONE : value;
    }

    public static BigDecimal valueOrNull(BigDecimal value) {
        return (value != null && value.compareTo(BigDecimal.ZERO) == 0) ? null : value;
    }

    public static boolean isNullOrZero(BigDecimal value) {
        return (value == null) || (value.compareTo(BigDecimal.ZERO) == 0);
    }

    public static BigDecimal add(BigDecimal a, BigDecimal b) {
        BigDecimal nonNullA = a == null ? BigDecimal.ZERO : a;
        BigDecimal nonNullB = b == null ? BigDecimal.ZERO : b;
        return nonNullA.add(nonNullB);
    }

    public static BigDecimal subtract(BigDecimal a, BigDecimal b) {
        BigDecimal nonNullA = a == null ? BigDecimal.ZERO : a;
        BigDecimal nonNullB = b == null ? BigDecimal.ZERO : b;
        return nonNullA.subtract(nonNullB);
    }

    public static BigDecimal multiply(BigDecimal a, BigDecimal b) {
        BigDecimal nonNullA = a == null ? BigDecimal.ZERO : a;
        BigDecimal nonNullB = b == null ? BigDecimal.ZERO : b;
        return nonNullA.multiply(nonNullB);
    }

    public static boolean isPositive(BigDecimal value) {
        return (value != null) && (value.compareTo(BigDecimal.ZERO) > 0);
    }

    public static boolean isNegative(BigDecimal value) {
        return (value != null) && (value.compareTo(BigDecimal.ZERO) < 0);
    }

    public static boolean isZeroOrNegative(BigDecimal value) {
        return (value == null) || (value.compareTo(BigDecimal.ZERO) <= 0);
    }
}
