package com.divudi.adapters.out.legacy.core.data.dto.pharmacy;

import com.divudi.core.data.PaymentMethod;
import java.math.BigDecimal;
import java.util.List;
import com.divudi.domain.core.data.dto.pharmacy.GrnApproveLineData;

public class GrnApproveRequest {

    private long billId;

    private Long poBillId;

    private String deptId;

    private String insId;

    private long editorId;

    private long approveUserId;

    private long departmentId;

    private long institutionId;

    private List<GrnApproveLineData> lines;

    private PaymentMethod paymentMethod;

    private boolean generatePayment;

    private double prePositiveNetTotalForPayment;

    private double postNegationNetTotal;

    private double postNegationTotal;

    private BigDecimal totalBillValue;

    private double expenseTotal;

    private double expensesTotalConsideredForCosting;

    private double expensesTotalNotConsideredForCosting;

    private double balanceValue;

    private boolean poFullyReceived;

    public long getBillId() {
        return billId;
    }

    public void setBillId(long billId) {
        this.billId = billId;
    }

    public Long getPoBillId() {
        return poBillId;
    }

    public void setPoBillId(Long poBillId) {
        this.poBillId = poBillId;
    }

    public String getDeptId() {
        return deptId;
    }

    public void setDeptId(String deptId) {
        this.deptId = deptId;
    }

    public String getInsId() {
        return insId;
    }

    public void setInsId(String insId) {
        this.insId = insId;
    }

    public long getEditorId() {
        return editorId;
    }

    public void setEditorId(long editorId) {
        this.editorId = editorId;
    }

    public long getApproveUserId() {
        return approveUserId;
    }

    public void setApproveUserId(long approveUserId) {
        this.approveUserId = approveUserId;
    }

    public long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(long departmentId) {
        this.departmentId = departmentId;
    }

    public long getInstitutionId() {
        return institutionId;
    }

    public void setInstitutionId(long institutionId) {
        this.institutionId = institutionId;
    }

    public List<GrnApproveLineData> getLines() {
        return lines;
    }

    public void setLines(List<GrnApproveLineData> lines) {
        this.lines = lines;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public boolean isGeneratePayment() {
        return generatePayment;
    }

    public void setGeneratePayment(boolean generatePayment) {
        this.generatePayment = generatePayment;
    }

    public double getPrePositiveNetTotalForPayment() {
        return prePositiveNetTotalForPayment;
    }

    public void setPrePositiveNetTotalForPayment(double prePositiveNetTotalForPayment) {
        this.prePositiveNetTotalForPayment = prePositiveNetTotalForPayment;
    }

    public double getPostNegationNetTotal() {
        return postNegationNetTotal;
    }

    public void setPostNegationNetTotal(double postNegationNetTotal) {
        this.postNegationNetTotal = postNegationNetTotal;
    }

    public double getPostNegationTotal() {
        return postNegationTotal;
    }

    public void setPostNegationTotal(double postNegationTotal) {
        this.postNegationTotal = postNegationTotal;
    }

    public double getBalanceValue() {
        return balanceValue;
    }

    public void setBalanceValue(double balanceValue) {
        this.balanceValue = balanceValue;
    }

    public boolean isPoFullyReceived() {
        return poFullyReceived;
    }

    public void setPoFullyReceived(boolean poFullyReceived) {
        this.poFullyReceived = poFullyReceived;
    }

    public BigDecimal getTotalBillValue() {
        return totalBillValue;
    }

    public void setTotalBillValue(BigDecimal totalBillValue) {
        this.totalBillValue = totalBillValue;
    }

    public double getExpenseTotal() {
        return expenseTotal;
    }

    public void setExpenseTotal(double expenseTotal) {
        this.expenseTotal = expenseTotal;
    }

    public double getExpensesTotalConsideredForCosting() {
        return expensesTotalConsideredForCosting;
    }

    public void setExpensesTotalConsideredForCosting(double expensesTotalConsideredForCosting) {
        this.expensesTotalConsideredForCosting = expensesTotalConsideredForCosting;
    }

    public double getExpensesTotalNotConsideredForCosting() {
        return expensesTotalNotConsideredForCosting;
    }

    public void setExpensesTotalNotConsideredForCosting(double expensesTotalNotConsideredForCosting) {
        this.expensesTotalNotConsideredForCosting = expensesTotalNotConsideredForCosting;
    }
}
