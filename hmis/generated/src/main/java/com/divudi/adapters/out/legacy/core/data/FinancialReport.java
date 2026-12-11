package com.divudi.adapters.out.legacy.core.data;

import java.util.ArrayList;
import java.util.List;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.BillCategory;
import com.divudi.domain.core.data.BillFinanceType;

public class FinancialReport {

    public FinancialReport(AtomicBillTypeTotals atomicBillTypeTotals) {
        this.atomicBillTypeTotals = atomicBillTypeTotals;
    }

    public FinancialReport() {
    }

    private AtomicBillTypeTotals atomicBillTypeTotals;

    private double collectedCash;

    private double refundedCash;

    private double netCashTotal;

    private double collectedCredit;

    private double refundedCredit;

    private double netCreditTotal;

    private double collectedCreditCard;

    private double refundedCreditCard;

    private double netCreditCardTotal;

    private double collectedOtherNonCredit;

    private double refundedOtherNonCredit;

    private double netOtherNonCreditTotal;

    private double collectedVoucher;

    private double refundedVoucher;

    private double netVoucherTotal;

    private double cashTotal;

    private double floatReceived;

    private double floatHandover;

    private double shiftStartFunds;

    private double shiftEndFunds;

    private double cashCollectedTransferIn;

    private double bankWithdrawals;

    private double receivedFromCollectionCenter;

    private double totalShiftCashIn;

    private double drPayments;

    private double otherPayments;

    private double cashGivenOutTransferOut;

    private double bankDeposits;

    private double shortExcess;

    private double total;

    private List<PaymentMethod> paymentMethodsForCollectedCash;

    private List<BillTypeAtomic> billTypesForCollectedCash;

    private List<PaymentMethod> paymentMethodsForRefundedCash;

    private List<BillTypeAtomic> billTypesForRefundedCash;

    private List<PaymentMethod> paymentMethodsForNetCashTotal;

    private List<BillTypeAtomic> billTypesForNetCashTotal;

    private List<PaymentMethod> paymentMethodsForCollectedCredit;

    private List<BillTypeAtomic> billTypesForCollectedCredit;

    private List<PaymentMethod> paymentMethodsForRefundedCredit;

    private List<BillTypeAtomic> billTypesForRefundedCredit;

    private List<PaymentMethod> paymentMethodsForNetCreditTotal;

    private List<BillTypeAtomic> billTypesForNetCreditTotal;

    private List<PaymentMethod> paymentMethodsForCollectedCreditCard;

    private List<BillTypeAtomic> billTypesForCollectedCreditCard;

    private List<PaymentMethod> paymentMethodsForRefundedCreditCard;

    private List<BillTypeAtomic> billTypesForRefundedCreditCard;

    private List<PaymentMethod> paymentMethodsForNetCreditCardTotal;

    private List<BillTypeAtomic> billTypesForNetCreditCardTotal;

    private List<PaymentMethod> paymentMethodsForCollectedDebitCard;

    private List<BillTypeAtomic> billTypesForCollectedDebitCard;

    private List<PaymentMethod> paymentMethodsForRefundedDebitCard;

    private List<BillTypeAtomic> billTypesForRefundedDebitCard;

    private List<PaymentMethod> paymentMethodsForNetDebitCardTotal;

    private List<BillTypeAtomic> billTypesForNetDebitCardTotal;

    private List<PaymentMethod> paymentMethodsForCollectedVoucher;

    private List<BillTypeAtomic> billTypesForCollectedVoucher;

    private List<PaymentMethod> paymentMethodsForRefundedVoucher;

    private List<BillTypeAtomic> billTypesForRefundedVoucher;

    private List<PaymentMethod> paymentMethodsForNetVoucherTotal;

    private List<BillTypeAtomic> billTypesForNetVoucherTotal;

    private List<PaymentMethod> paymentMethodsForFloatCollected;

    private List<BillTypeAtomic> billTypesForFloatCollected;

    private List<PaymentMethod> paymentMethodsForFloatHandover;

    private List<BillTypeAtomic> billTypesForFloatHandover;

    private List<PaymentMethod> paymentMethodsForFloatMySafe;

    private List<BillTypeAtomic> billTypesForFloatMySafe;

    private List<PaymentMethod> paymentMethodsForShiftEndHandovers;

    private List<BillTypeAtomic> billTypesOfShiftEndHandovers;

    private List<PaymentMethod> paymentMethodsForCashCollectedTransferIn;

    private List<BillTypeAtomic> billTypesForCashCollectedTransferIn;

    private List<PaymentMethod> paymentMethodsForBankWithdrawals;

    private List<BillTypeAtomic> billTypesForBankWithdrawals;

    private List<PaymentMethod> paymentMethodsForReceivedFromCollectionCenter;

    private List<BillTypeAtomic> billTypesForReceivedFromCollectionCenter;

    private List<PaymentMethod> paymentMethodsForTotalShiftCashIn;

    private List<BillTypeAtomic> billTypesForTotalShiftCashIn;

    private List<PaymentMethod> paymentMethodsForDrPayments;

    private List<BillTypeAtomic> billTypesForDrPayments;

    private List<PaymentMethod> paymentMethodsForOtherPayments;

    private List<BillTypeAtomic> billTypesForOtherPayments;

    private List<PaymentMethod> paymentMethodsForCashGivenOutTransferOut;

    private List<BillTypeAtomic> billTypesForCashGivenOutTransferOut;

    private List<PaymentMethod> paymentMethodsForBankDeposits;

    private List<BillTypeAtomic> billTypesForBankDeposits;

    private List<PaymentMethod> paymentMethodsForShortExcess;

    private List<BillTypeAtomic> billTypesForShortExcess;

    public void calculateTotal() {
        netCashTotal = getNetCashTotal();
        netCreditTotal = getNetCreditTotal();
        netCreditCardTotal = getNetCreditCardTotal();
        netOtherNonCreditTotal = getNetOtherNonCreditTotal();
        netVoucherTotal = getNetVoucherTotal();
        shiftStartFunds = getShiftStartFunds();
        floatHandover = getFloatHandover();
        floatReceived = getFloatReceived();
        shiftEndFunds = getShiftEndFunds();
        bankWithdrawals = getBankWithdrawals();
        bankDeposits = getBankDeposits();
        total = shiftStartFunds;
        total += netCashTotal;
        total += netCreditTotal;
        total += netCreditCardTotal;
        total += netOtherNonCreditTotal;
        total += netVoucherTotal;
        total += floatReceived;
        total -= floatHandover;
        total -= shiftEndFunds;
        total += bankWithdrawals - bankDeposits;
    }

    public double getCollectedCash() {
        collectedCash = atomicBillTypeTotals.getTotal(getBillTypesForCollectedCash(), getPaymentMethodsForCollectedCash());
        return collectedCash;
    }

    public double getRefundedCash() {
        refundedCash = atomicBillTypeTotals.getTotal(getBillTypesForRefundedCash(), getPaymentMethodsForRefundedCash());
        return refundedCash;
    }

    public double getNetCashTotal() {
        netCashTotal = getCollectedCash() - Math.abs(getRefundedCash());
        return netCashTotal;
    }

    public double getCollectedCredit() {
        collectedCredit = atomicBillTypeTotals.getTotal(getBillTypesForCollectedCredit(), getPaymentMethodsForCollectedCredit());
        return collectedCredit;
    }

    public double getRefundedCredit() {
        refundedCredit = atomicBillTypeTotals.getTotal(getBillTypesForRefundedCredit(), getPaymentMethodsForRefundedCredit());
        return refundedCredit;
    }

    public double getNetCreditTotal() {
        netCreditTotal = getCollectedCredit() - getRefundedCredit();
        return netCreditTotal;
    }

    public double getCollectedCreditCard() {
        collectedCreditCard = atomicBillTypeTotals.getTotal(getBillTypesForCollectedCreditCard(), getPaymentMethodsForCollectedCreditCard());
        return collectedCreditCard;
    }

    public double getRefundedCreditCard() {
        refundedCreditCard = atomicBillTypeTotals.getTotal(getBillTypesForRefundedCreditCard(), getPaymentMethodsForRefundedCreditCard());
        return refundedCreditCard;
    }

    public double getNetCreditCardTotal() {
        netCreditCardTotal = getCollectedCreditCard() - Math.abs(getRefundedCreditCard());
        return netCreditCardTotal;
    }

    public double getCollectedOtherNonCredit() {
        collectedOtherNonCredit = atomicBillTypeTotals.getTotal(getBillTypesForCollectedDebitCard(), getPaymentMethodsForCollectedDebitCard());
        return collectedOtherNonCredit;
    }

    public double getRefundedOtherNonCredit() {
        refundedOtherNonCredit = atomicBillTypeTotals.getTotal(getBillTypesForRefundedDebitCard(), getPaymentMethodsForRefundedDebitCard());
        return refundedOtherNonCredit;
    }

    public double getNetOtherNonCreditTotal() {
        netOtherNonCreditTotal = getCollectedOtherNonCredit() - Math.abs(getRefundedOtherNonCredit());
        return netOtherNonCreditTotal;
    }

    public double getCollectedVoucher() {
        collectedVoucher = atomicBillTypeTotals.getTotal(getBillTypesForCollectedVoucher(), getPaymentMethodsForCollectedVoucher());
        return collectedVoucher;
    }

    public double getRefundedVoucher() {
        refundedVoucher = atomicBillTypeTotals.getTotal(getBillTypesForRefundedVoucher(), getPaymentMethodsForRefundedVoucher());
        return refundedVoucher;
    }

    public double getNetVoucherTotal() {
        netVoucherTotal = getCollectedVoucher() - Math.abs(getRefundedVoucher());
        return netVoucherTotal;
    }

    public double getCashTotal() {
        cashTotal = getNetCashTotal();
        return cashTotal;
    }

    public double getFloatReceived() {
        floatReceived = atomicBillTypeTotals.getTotal(getBillTypesForFloatCollected());
        return floatReceived;
    }

    public double getFloatHandover() {
        floatHandover = atomicBillTypeTotals.getTotal(getBillTypesForFloatHandover());
        return floatHandover;
    }

    public double getShiftStartFunds() {
        shiftStartFunds = atomicBillTypeTotals.getTotal(getBillTypesForFloatMySafe());
        return shiftStartFunds;
    }

    public double getShiftEndFunds() {
        shiftEndFunds = atomicBillTypeTotals.getTotal(getBillTypesOfShiftEndHandovers());
        return shiftEndFunds;
    }

    public double getCashCollectedTransferIn() {
        cashCollectedTransferIn = atomicBillTypeTotals.getTotal(getBillTypesForCashCollectedTransferIn());
        return cashCollectedTransferIn;
    }

    public double getBankWithdrawals() {
        bankWithdrawals = atomicBillTypeTotals.getTotal(getBillTypesForBankWithdrawals());
        return bankWithdrawals;
    }

    public double getReceivedFromCollectionCenter() {
        receivedFromCollectionCenter = atomicBillTypeTotals.getTotal(getBillTypesForReceivedFromCollectionCenter(), getPaymentMethodsForReceivedFromCollectionCenter());
        return receivedFromCollectionCenter;
    }

    public double getTotalShiftCashIn() {
        totalShiftCashIn = ((getFloatReceived() + getCashCollectedTransferIn()) + getBankWithdrawals()) + getReceivedFromCollectionCenter();
        return totalShiftCashIn;
    }

    public double getDrPayments() {
        drPayments = atomicBillTypeTotals.getTotal(getBillTypesForDrPayments(), getPaymentMethodsForDrPayments());
        return drPayments;
    }

    public double getOtherPayments() {
        otherPayments = atomicBillTypeTotals.getTotal(getBillTypesForOtherPayments(), getPaymentMethodsForOtherPayments());
        return otherPayments;
    }

    public double getCashGivenOutTransferOut() {
        cashGivenOutTransferOut = atomicBillTypeTotals.getTotal(getBillTypesForCashGivenOutTransferOut());
        return cashGivenOutTransferOut;
    }

    public double getBankDeposits() {
        bankDeposits = atomicBillTypeTotals.getTotal(getBillTypesForBankDeposits());
        return bankDeposits;
    }

    public double getShortExcess() {
        shortExcess = atomicBillTypeTotals.getTotal(getBillTypesForShortExcess());
        return shortExcess;
    }

    public double getTotal() {
        calculateTotal();
//        total = getTotalShiftCashIn() - getFloatHandover() - getFloatMySafe() - getCollectionHandover() - getDrPayments() - getOtherPayments() + getCashGivenOutTransferOut() + getBankDeposits() + getShortExcess();
        return total;
    }

    public List<PaymentMethod> getPaymentMethodsForCollectedCash() {
        if (paymentMethodsForCollectedCash == null) {
            paymentMethodsForCollectedCash = new ArrayList<>();
            paymentMethodsForCollectedCash.add(PaymentMethod.Cash);
        }
        return paymentMethodsForCollectedCash;
    }

    public List<BillTypeAtomic> getBillTypesForCollectedCash() {
        if (billTypesForCollectedCash == null) {
            billTypesForCollectedCash = new ArrayList<>();
            billTypesForCollectedCash = BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN);
        }
        return billTypesForCollectedCash;
    }

    public List<BillTypeAtomic> getBillTypesForChannelCollected() {
        List<BillTypeAtomic> cc = new ArrayList<>();
        BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN);
        if (billTypesForCollectedCash == null) {
            billTypesForCollectedCash = new ArrayList<>();
            billTypesForCollectedCash = BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN);
        }
        return billTypesForCollectedCash;
    }

    public List<PaymentMethod> getPaymentMethodsForRefundedCash() {
        if (paymentMethodsForRefundedCash == null) {
            paymentMethodsForRefundedCash = new ArrayList<>();
            paymentMethodsForRefundedCash.add(PaymentMethod.Cash);
        }
        return paymentMethodsForRefundedCash;
    }

    public List<BillTypeAtomic> getBillTypesForRefundedCash() {
        if (billTypesForRefundedCash == null) {
            billTypesForRefundedCash = new ArrayList<>();
            billTypesForRefundedCash.addAll(BillTypeAtomic.findByCategory(BillCategory.REFUND));
            billTypesForRefundedCash.addAll(BillTypeAtomic.findByCategory(BillCategory.CANCELLATION));
            billTypesForRefundedCash.addAll(BillTypeAtomic.findByCategory(BillCategory.PAYMENTS));
        }
        return billTypesForRefundedCash;
    }

    public List<PaymentMethod> getPaymentMethodsForNetCashTotal() {
        if (paymentMethodsForNetCashTotal == null) {
            paymentMethodsForNetCashTotal = new ArrayList<>();
            paymentMethodsForNetCashTotal.addAll(getPaymentMethodsForCollectedCash());
            paymentMethodsForNetCashTotal.addAll(getPaymentMethodsForRefundedCash());
        }
        return paymentMethodsForNetCashTotal;
    }

    public List<BillTypeAtomic> getBillTypesForNetCashTotal() {
        if (billTypesForNetCashTotal == null) {
            billTypesForNetCashTotal = new ArrayList<>();
            billTypesForNetCashTotal.addAll(getBillTypesForCollectedCash());
            billTypesForNetCashTotal.addAll(getBillTypesForRefundedCash());
        }
        return billTypesForNetCashTotal;
    }

    public List<PaymentMethod> getPaymentMethodsForCollectedCredit() {
        if (paymentMethodsForCollectedCredit == null) {
            paymentMethodsForCollectedCredit = new ArrayList<>();
            paymentMethodsForCollectedCredit.add(PaymentMethod.Credit);
        }
        return paymentMethodsForCollectedCredit;
    }

    public List<BillTypeAtomic> getBillTypesForCollectedCredit() {
        if (billTypesForCollectedCredit == null) {
            billTypesForCollectedCredit = new ArrayList<>();
            billTypesForCollectedCredit.add(BillTypeAtomic.CHANNEL_BOOKING_WITH_PAYMENT);
        }
        return billTypesForCollectedCredit;
    }

    public List<PaymentMethod> getPaymentMethodsForRefundedCredit() {
        if (paymentMethodsForRefundedCredit == null) {
            paymentMethodsForRefundedCredit = new ArrayList<>();
            paymentMethodsForRefundedCredit.add(PaymentMethod.Credit);
        }
        return paymentMethodsForRefundedCredit;
    }

    public List<BillTypeAtomic> getBillTypesForRefundedCredit() {
        if (billTypesForRefundedCredit == null) {
            billTypesForRefundedCredit = new ArrayList<>();
            billTypesForRefundedCredit.add(BillTypeAtomic.CHANNEL_REFUND);
        }
        return billTypesForRefundedCredit;
    }

    public List<PaymentMethod> getPaymentMethodsForNetCreditTotal() {
        if (paymentMethodsForNetCreditTotal == null) {
            paymentMethodsForNetCreditTotal = new ArrayList<>();
            paymentMethodsForNetCreditTotal.addAll(getPaymentMethodsForCollectedCredit());
            paymentMethodsForNetCreditTotal.addAll(getPaymentMethodsForRefundedCredit());
        }
        return paymentMethodsForNetCreditTotal;
    }

    public List<BillTypeAtomic> getBillTypesForNetCreditTotal() {
        if (billTypesForNetCreditTotal == null) {
            billTypesForNetCreditTotal = new ArrayList<>();
            billTypesForNetCreditTotal.addAll(getBillTypesForCollectedCredit());
            billTypesForNetCreditTotal.addAll(getBillTypesForRefundedCredit());
        }
        return billTypesForNetCreditTotal;
    }

    public List<PaymentMethod> getPaymentMethodsForCollectedCreditCard() {
        if (paymentMethodsForCollectedCreditCard == null) {
            paymentMethodsForCollectedCreditCard = new ArrayList<>();
            paymentMethodsForCollectedCreditCard.add(PaymentMethod.Card);
        }
        return paymentMethodsForCollectedCreditCard;
    }

    public List<BillTypeAtomic> getBillTypesForCollectedCreditCard() {
        if (billTypesForCollectedCreditCard == null) {
            billTypesForCollectedCreditCard = new ArrayList<>();
            billTypesForCollectedCreditCard.add(BillTypeAtomic.CHANNEL_BOOKING_WITH_PAYMENT);
            billTypesForCollectedCreditCard.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
            billTypesForCollectedCreditCard.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        }
        return billTypesForCollectedCreditCard;
    }

    public List<PaymentMethod> getPaymentMethodsForRefundedCreditCard() {
        if (paymentMethodsForRefundedCreditCard == null) {
            paymentMethodsForRefundedCreditCard = new ArrayList<>();
            paymentMethodsForRefundedCreditCard.add(PaymentMethod.Card);
        }
        return paymentMethodsForRefundedCreditCard;
    }

    public List<BillTypeAtomic> getBillTypesForRefundedCreditCard() {
        if (billTypesForRefundedCreditCard == null) {
            billTypesForRefundedCreditCard = new ArrayList<>();
            billTypesForRefundedCreditCard.addAll(BillTypeAtomic.findByCategory(BillCategory.REFUND));
            billTypesForRefundedCreditCard.addAll(BillTypeAtomic.findByCategory(BillCategory.CANCELLATION));
        }
        return billTypesForRefundedCreditCard;
    }

    public List<PaymentMethod> getPaymentMethodsForNetCreditCardTotal() {
        if (paymentMethodsForNetCreditCardTotal == null) {
            paymentMethodsForNetCreditCardTotal = new ArrayList<>();
            paymentMethodsForNetCreditCardTotal.addAll(getPaymentMethodsForCollectedCreditCard());
            paymentMethodsForNetCreditCardTotal.addAll(getPaymentMethodsForRefundedCreditCard());
        }
        return paymentMethodsForNetCreditCardTotal;
    }

    public List<BillTypeAtomic> getBillTypesForNetCreditCardTotal() {
        if (billTypesForNetCreditCardTotal == null) {
            billTypesForNetCreditCardTotal = new ArrayList<>();
            billTypesForNetCreditCardTotal.addAll(getBillTypesForCollectedCreditCard());
            billTypesForNetCreditCardTotal.addAll(getBillTypesForRefundedCreditCard());
        }
        return billTypesForNetCreditCardTotal;
    }

    public List<PaymentMethod> getPaymentMethodsForCollectedDebitCard() {
        if (paymentMethodsForCollectedDebitCard == null) {
            paymentMethodsForCollectedDebitCard = new ArrayList<>();
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.Credit);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.Agent);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.Cheque);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.MultiplePaymentMethods);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.OnlineSettlement);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.PatientDeposit);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.Slip);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.Staff);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.IOU);
            paymentMethodsForCollectedDebitCard.add(PaymentMethod.ewallet);
        }
        return paymentMethodsForCollectedDebitCard;
    }

    public List<BillTypeAtomic> getBillTypesForCollectedDebitCard() {
        if (billTypesForCollectedDebitCard == null) {
            billTypesForCollectedDebitCard = new ArrayList<>();
            billTypesForCollectedDebitCard.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
            billTypesForCollectedDebitCard.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_IN));
        }
        return billTypesForCollectedDebitCard;
    }

    public List<PaymentMethod> getPaymentMethodsForRefundedDebitCard() {
        if (paymentMethodsForRefundedDebitCard == null) {
            paymentMethodsForRefundedDebitCard = new ArrayList<>();
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.Credit);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.Agent);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.Cheque);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.MultiplePaymentMethods);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.OnlineSettlement);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.PatientDeposit);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.Slip);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.Staff);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.IOU);
            paymentMethodsForRefundedDebitCard.add(PaymentMethod.ewallet);
        }
        return paymentMethodsForRefundedDebitCard;
    }

    public List<BillTypeAtomic> getBillTypesForRefundedDebitCard() {
        if (billTypesForRefundedDebitCard == null) {
            billTypesForRefundedDebitCard = new ArrayList<>();
            billTypesForRefundedDebitCard.add(BillTypeAtomic.CHANNEL_REFUND);
            billTypesForRefundedDebitCard.addAll(BillTypeAtomic.findByCategory(BillCategory.REFUND));
            billTypesForRefundedDebitCard.addAll(BillTypeAtomic.findByCategory(BillCategory.CANCELLATION));
            billTypesForRefundedDebitCard.addAll(BillTypeAtomic.findByCategory(BillCategory.PAYMENTS));
        }
        return billTypesForRefundedDebitCard;
    }

    public List<PaymentMethod> getPaymentMethodsForNetDebitCardTotal() {
        if (paymentMethodsForNetDebitCardTotal == null) {
            paymentMethodsForNetDebitCardTotal = new ArrayList<>();
            paymentMethodsForNetDebitCardTotal.addAll(getPaymentMethodsForCollectedDebitCard());
            paymentMethodsForNetDebitCardTotal.addAll(getPaymentMethodsForRefundedDebitCard());
        }
        return paymentMethodsForNetDebitCardTotal;
    }

    public List<BillTypeAtomic> getBillTypesForNetDebitCardTotal() {
        if (billTypesForNetDebitCardTotal == null) {
            billTypesForNetDebitCardTotal = new ArrayList<>();
            billTypesForNetDebitCardTotal.addAll(getBillTypesForCollectedDebitCard());
            billTypesForNetDebitCardTotal.addAll(getBillTypesForRefundedDebitCard());
        }
        return billTypesForNetDebitCardTotal;
    }

    public List<PaymentMethod> getPaymentMethodsForCollectedVoucher() {
        if (paymentMethodsForCollectedVoucher == null) {
            paymentMethodsForCollectedVoucher = new ArrayList<>();
            paymentMethodsForCollectedVoucher.add(PaymentMethod.Voucher);
        }
        return paymentMethodsForCollectedVoucher;
    }

    public List<BillTypeAtomic> getBillTypesForCollectedVoucher() {
        if (billTypesForCollectedVoucher == null) {
            billTypesForCollectedVoucher = new ArrayList<>();
        }
        return billTypesForCollectedVoucher;
    }

    public List<PaymentMethod> getPaymentMethodsForRefundedVoucher() {
        if (paymentMethodsForRefundedVoucher == null) {
            paymentMethodsForRefundedVoucher = new ArrayList<>();
            paymentMethodsForRefundedVoucher.add(PaymentMethod.Voucher);
        }
        return paymentMethodsForRefundedVoucher;
    }

    public List<BillTypeAtomic> getBillTypesForRefundedVoucher() {
        if (billTypesForRefundedVoucher == null) {
            billTypesForRefundedVoucher = new ArrayList<>();
        }
        return billTypesForRefundedVoucher;
    }

    public List<PaymentMethod> getPaymentMethodsForNetVoucherTotal() {
        if (paymentMethodsForNetVoucherTotal == null) {
            paymentMethodsForNetVoucherTotal = new ArrayList<>();
            paymentMethodsForNetVoucherTotal.addAll(getPaymentMethodsForCollectedVoucher());
            paymentMethodsForNetVoucherTotal.addAll(getPaymentMethodsForRefundedVoucher());
        }
        return paymentMethodsForNetVoucherTotal;
    }

    public List<BillTypeAtomic> getBillTypesForNetVoucherTotal() {
        if (billTypesForNetVoucherTotal == null) {
            billTypesForNetVoucherTotal = new ArrayList<>();
            billTypesForNetVoucherTotal.addAll(getBillTypesForCollectedVoucher());
            billTypesForNetVoucherTotal.addAll(getBillTypesForRefundedVoucher());
        }
        return billTypesForNetVoucherTotal;
    }

    public List<PaymentMethod> getPaymentMethodsForFloatCollected() {
        if (paymentMethodsForFloatCollected == null) {
            paymentMethodsForFloatCollected = new ArrayList<>();
            paymentMethodsForFloatCollected.add(PaymentMethod.Cash);
        }
        return paymentMethodsForFloatCollected;
    }

    public List<BillTypeAtomic> getBillTypesForFloatCollected() {
        if (billTypesForFloatCollected == null) {
            billTypesForFloatCollected = new ArrayList<>();
            billTypesForFloatCollected.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.FLOAT_INCREASE));
        }
        return billTypesForFloatCollected;
    }

    public List<PaymentMethod> getPaymentMethodsForFloatHandover() {
        if (paymentMethodsForFloatHandover == null) {
            paymentMethodsForFloatHandover = new ArrayList<>();
        }
        return paymentMethodsForFloatHandover;
    }

    public List<BillTypeAtomic> getBillTypesForFloatHandover() {
        if (billTypesForFloatHandover == null) {
            billTypesForFloatHandover = new ArrayList<>();
            billTypesForFloatHandover.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.FLOAT_DECREASE));
        }
        return billTypesForFloatHandover;
    }

    public List<PaymentMethod> getPaymentMethodsForFloatMySafe() {
        if (paymentMethodsForFloatMySafe == null) {
            paymentMethodsForFloatMySafe = new ArrayList<>();
            paymentMethodsForFloatMySafe.addAll(PaymentMethod.getActivePaymentMethods());
        }
        return paymentMethodsForFloatMySafe;
    }

    public List<BillTypeAtomic> getBillTypesForFloatMySafe() {
        if (billTypesForFloatMySafe == null) {
            billTypesForFloatMySafe = new ArrayList<>();
            billTypesForFloatMySafe.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.FLOAT_STARTING_BALANCE));
        }
        return billTypesForFloatMySafe;
    }

    public List<PaymentMethod> getPaymentMethodsForShiftEndHandovers() {
        if (paymentMethodsForShiftEndHandovers == null) {
            paymentMethodsForShiftEndHandovers = new ArrayList<>();
            paymentMethodsForShiftEndHandovers.add(PaymentMethod.Cash);
        }
        return paymentMethodsForShiftEndHandovers;
    }

    public List<BillTypeAtomic> getBillTypesOfShiftEndHandovers() {
        if (billTypesOfShiftEndHandovers == null) {
            billTypesOfShiftEndHandovers = new ArrayList<>();
            billTypesOfShiftEndHandovers.add(BillTypeAtomic.FUND_SHIFT_END_BILL);
        }
        return billTypesOfShiftEndHandovers;
    }

    public List<PaymentMethod> getPaymentMethodsForCashCollectedTransferIn() {
        if (paymentMethodsForCashCollectedTransferIn == null) {
            paymentMethodsForCashCollectedTransferIn = new ArrayList<>();
            paymentMethodsForCashCollectedTransferIn.add(PaymentMethod.Cash);
        }
        return paymentMethodsForCashCollectedTransferIn;
    }

    public List<BillTypeAtomic> getBillTypesForCashCollectedTransferIn() {
        if (billTypesForCashCollectedTransferIn == null) {
            billTypesForCashCollectedTransferIn = new ArrayList<>();
            billTypesForCashCollectedTransferIn.add(BillTypeAtomic.FUND_TRANSFER_RECEIVED_BILL);
        }
        return billTypesForCashCollectedTransferIn;
    }

    public List<PaymentMethod> getPaymentMethodsForBankWithdrawals() {
        if (paymentMethodsForBankWithdrawals == null) {
            paymentMethodsForBankWithdrawals = new ArrayList<>();
            paymentMethodsForBankWithdrawals.add(PaymentMethod.Cash);
        }
        return paymentMethodsForBankWithdrawals;
    }

    public List<BillTypeAtomic> getBillTypesForBankWithdrawals() {
        if (billTypesForBankWithdrawals == null) {
            billTypesForBankWithdrawals = new ArrayList<>();
            billTypesForBankWithdrawals.add(BillTypeAtomic.FUND_WITHDRAWAL_BILL);
        }
        return billTypesForBankWithdrawals;
    }

    public List<PaymentMethod> getPaymentMethodsForReceivedFromCollectionCenter() {
        if (paymentMethodsForReceivedFromCollectionCenter == null) {
            paymentMethodsForReceivedFromCollectionCenter = new ArrayList<>();
            paymentMethodsForReceivedFromCollectionCenter.add(PaymentMethod.Cash);
            paymentMethodsForReceivedFromCollectionCenter.add(PaymentMethod.Cheque);
        }
        return paymentMethodsForReceivedFromCollectionCenter;
    }

    public List<BillTypeAtomic> getBillTypesForReceivedFromCollectionCenter() {
        if (billTypesForReceivedFromCollectionCenter == null) {
            billTypesForReceivedFromCollectionCenter = new ArrayList<>();
        }
        return billTypesForReceivedFromCollectionCenter;
    }

    public List<PaymentMethod> getPaymentMethodsForTotalShiftCashIn() {
        if (paymentMethodsForTotalShiftCashIn == null) {
            paymentMethodsForTotalShiftCashIn = new ArrayList<>();
            paymentMethodsForTotalShiftCashIn.add(PaymentMethod.Cash);
            paymentMethodsForTotalShiftCashIn.add(PaymentMethod.Cheque);
            paymentMethodsForTotalShiftCashIn.add(PaymentMethod.Card);
        }
        return paymentMethodsForTotalShiftCashIn;
    }

    public List<BillTypeAtomic> getBillTypesForTotalShiftCashIn() {
        if (billTypesForTotalShiftCashIn == null) {
            billTypesForTotalShiftCashIn = new ArrayList<>();
        }
        return billTypesForTotalShiftCashIn;
    }

    public List<PaymentMethod> getPaymentMethodsForDrPayments() {
        if (paymentMethodsForDrPayments == null) {
            paymentMethodsForDrPayments = new ArrayList<>();
            paymentMethodsForDrPayments.add(PaymentMethod.Cheque);
            paymentMethodsForDrPayments.add(PaymentMethod.OnlineSettlement);
        }
        return paymentMethodsForDrPayments;
    }

    public List<BillTypeAtomic> getBillTypesForDrPayments() {
        if (billTypesForDrPayments == null) {
            billTypesForDrPayments = new ArrayList<>();
            billTypesForDrPayments.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
        }
        return billTypesForDrPayments;
    }

    public List<PaymentMethod> getPaymentMethodsForOtherPayments() {
        if (paymentMethodsForOtherPayments == null) {
            paymentMethodsForOtherPayments = new ArrayList<>();
            paymentMethodsForOtherPayments.add(PaymentMethod.Cash);
            paymentMethodsForOtherPayments.add(PaymentMethod.Cheque);
        }
        return paymentMethodsForOtherPayments;
    }

    public List<BillTypeAtomic> getBillTypesForOtherPayments() {
        if (billTypesForOtherPayments == null) {
            billTypesForOtherPayments = new ArrayList<>();
        }
        return billTypesForOtherPayments;
    }

    public List<PaymentMethod> getPaymentMethodsForCashGivenOutTransferOut() {
        if (paymentMethodsForCashGivenOutTransferOut == null) {
            paymentMethodsForCashGivenOutTransferOut = new ArrayList<>();
            paymentMethodsForCashGivenOutTransferOut.add(PaymentMethod.Cash);
        }
        return paymentMethodsForCashGivenOutTransferOut;
    }

    public List<BillTypeAtomic> getBillTypesForCashGivenOutTransferOut() {
        if (billTypesForCashGivenOutTransferOut == null) {
            billTypesForCashGivenOutTransferOut = new ArrayList<>();
            billTypesForCashGivenOutTransferOut.add(BillTypeAtomic.FUND_TRANSFER_BILL);
        }
        return billTypesForCashGivenOutTransferOut;
    }

    public List<PaymentMethod> getPaymentMethodsForBankDeposits() {
        if (paymentMethodsForBankDeposits == null) {
            paymentMethodsForBankDeposits = new ArrayList<>();
            paymentMethodsForBankDeposits.add(PaymentMethod.OnlineSettlement);
        }
        return paymentMethodsForBankDeposits;
    }

    public List<BillTypeAtomic> getBillTypesForBankDeposits() {
        if (billTypesForBankDeposits == null) {
            billTypesForBankDeposits = new ArrayList<>();
            billTypesForBankDeposits.add(BillTypeAtomic.FUND_DEPOSIT_BILL);
        }
        return billTypesForBankDeposits;
    }

    public List<PaymentMethod> getPaymentMethodsForShortExcess() {
        if (paymentMethodsForShortExcess == null) {
            paymentMethodsForShortExcess = new ArrayList<>();
            paymentMethodsForShortExcess.add(PaymentMethod.Cash);
        }
        return paymentMethodsForShortExcess;
    }

    public List<BillTypeAtomic> getBillTypesForShortExcess() {
        if (billTypesForShortExcess == null) {
            billTypesForShortExcess = new ArrayList<>();
            billTypesForShortExcess.add(BillTypeAtomic.PHARMACY_ADJUSTMENT);
        }
        return billTypesForShortExcess;
    }
}
