package com.divudi.domain.core.data;

@Deprecated
public class Denomination {

    public Denomination() {
    }

    public Denomination(int value, int count) {
        this.value = value;
        this.count = count;
    }

    private double value;

    private int count;

    public double getValue() {
        return value;
    }

    public void setValue(double value) {
        this.value = value;
    }

    public int getCount() {
        return count;
    }

    public void setCount(int count) {
        this.count = count;
    }
}
