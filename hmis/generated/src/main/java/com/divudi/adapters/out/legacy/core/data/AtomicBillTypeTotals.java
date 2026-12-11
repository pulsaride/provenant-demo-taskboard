package com.divudi.adapters.out.legacy.core.data;

import java.util.ArrayList;
import java.util.List;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;

public class AtomicBillTypeTotals {

    public AtomicBillTypeTotals() {
        this.atomicBillRecords = new ArrayList<>();
    }

    private final List<AtomicBillRecord> atomicBillRecords;

    private AtomicBillRecord findRecord(BillTypeAtomic billType, PaymentMethod paymentMethod) {
        if (atomicBillRecords == null || billType == null || paymentMethod == null) {
            return null;
        }

        return atomicBillRecords.stream()
                .filter(record -> billType.equals(record.getBillType()) && paymentMethod.equals(record.getPaymentMethod()))
                .findFirst()
                .orElse(null);
    }

    public double getTotalByBillTypes(List<BillTypeAtomic> billTypes) {
        return atomicBillRecords.stream()
                .filter(record -> billTypes.contains(record.getBillType()))
                .mapToDouble(AtomicBillRecord::getPaidValue)
                .sum();
    }

    public double getTotalByPaymentMethods(List<PaymentMethod> paymentMethods) {
        return atomicBillRecords.stream()
                .filter(record -> paymentMethods.contains(record.getPaymentMethod()))
                .mapToDouble(AtomicBillRecord::getPaidValue)
                .sum();
    }

    public void addOrUpdateAtomicRecord(BillTypeAtomic billType, PaymentMethod paymentMethod, double paidValue) {
        AtomicBillRecord existingRecord = findRecord(billType, paymentMethod);
        if (existingRecord == null) {
            atomicBillRecords.add(new AtomicBillRecord(billType, paymentMethod, paidValue));
        } else {
            existingRecord.addPaidValue(paidValue);
        }
    }

    public double getTotalByBillTypes(BillTypeAtomic billType) {
        return atomicBillRecords.stream()
                .filter(record -> record.getBillType().equals(billType))
                .mapToDouble(AtomicBillRecord::getPaidValue)
                .sum();
    }

    public double getTotalByPaymentMethods(PaymentMethod paymentMethod) {
        return atomicBillRecords.stream()
                .filter(record -> record.getPaymentMethod().equals(paymentMethod))
                .mapToDouble(AtomicBillRecord::getPaidValue)
                .sum();
    }

    public double getTotal(List<BillTypeAtomic> billTypes, List<PaymentMethod> paymentMethods) {
        return atomicBillRecords.stream()
                .filter(record -> billTypes.contains(record.getBillType()) && paymentMethods.contains(record.getPaymentMethod()))
                .mapToDouble(AtomicBillRecord::getPaidValue)
                .sum();
    }

    public double getTotal(List<BillTypeAtomic> billTypes) {
//        System.out.println("getTotal");
//        System.out.println("atomicBillRecords = " + atomicBillRecords);
//        System.out.println("billTypes = " + billTypes);
        double total = 0.0;
        for (AtomicBillRecord record : atomicBillRecords) {
//            System.out.println("Checking record: " + record);
            if (billTypes.contains(record.getBillType())) {
//                System.out.println("Record is of a valid bill type.");
                double paidValue = record.getPaidValue();
//                System.out.println("Paid value of record: " + paidValue);
                total += paidValue;
//                System.out.println("Updated total: " + total);
            } else {
//                System.out.println("Record skipped, not of valid bill type.");
            }
        }
//        System.out.println("Final total: " + total);
        return total;
    }

    public double getTotal(BillTypeAtomic billType, PaymentMethod paymentMethod) {
        return atomicBillRecords.stream()
                .filter(record -> record.getBillType().equals(billType) && record.getPaymentMethod().equals(paymentMethod))
                .mapToDouble(AtomicBillRecord::getPaidValue)
                .sum();
    }

    public static class AtomicBillRecord {

        public AtomicBillRecord(BillTypeAtomic billType, PaymentMethod paymentMethod, double paidValue) {
            this.billType = billType;
            this.paymentMethod = paymentMethod;
            this.paidValue = paidValue;
        }
        private final BillTypeAtomic billType;
        private final PaymentMethod paymentMethod;
        private double paidValue;

        public BillTypeAtomic getBillType() {
            return billType;
        }

        public PaymentMethod getPaymentMethod() {
            return paymentMethod;
        }

        public double getPaidValue() {
            return paidValue;
        }

        public void addPaidValue(double valueToAdd) {
            this.paidValue += valueToAdd;
        }
    }
}
