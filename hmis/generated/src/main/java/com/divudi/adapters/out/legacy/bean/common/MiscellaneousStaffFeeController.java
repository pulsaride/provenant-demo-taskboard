package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PaymentItem;
import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.PaymentItemController;
import com.divudi.bean.common.SessionController;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class MiscellaneousStaffFeeController implements Serializable {

    public MiscellaneousStaffFeeController() {
    }

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Inject
    private SessionController sessionController;

    @Inject
    private ItemController itemController;

    @Inject
    private PaymentItemController paymentItemController;

    private Staff selectedStaff;

    private PaymentItem selectedPaymentCategory;

    private double feeAmount;

    private String feeDescription;

    private List<TempPaymentItem> tempPaymentItems;

    private double totalAmount;

    private List<BillFee> filteredMiscellaneousFees;

    private List<Bill> filteredMiscellaneousBills;

    private Date fromDate;

    private Date toDate;

    private Staff filterStaff;

    private boolean printPreview;

    private Bill currentBill;

    private static final String MISCELLANEOUS_FEE_ITEM_NAME = "Miscellaneous Staff Fee";

    private static final String MISCELLANEOUS_FEE_ITEM_CODE = "MISC_STAFF_FEE";

    public void addPaymentItem() {
        // Validation - Staff must be selected
        if (selectedStaff == null) {
            JsfUtil.addErrorMessage("Please select a staff member first");
            return;
        }

        if (selectedPaymentCategory == null) {
            JsfUtil.addErrorMessage("Please select a payment category");
            return;
        }
        if (feeAmount <= 0) {
            JsfUtil.addErrorMessage("Please enter a valid amount");
            return;
        }
        if (feeDescription == null || feeDescription.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a description for this payment");
            return;
        }

        // Add to temporary list
        TempPaymentItem tempItem = new TempPaymentItem(selectedPaymentCategory, feeAmount, feeDescription);
        getTempPaymentItems().add(tempItem);

        // Update total
        calculateTotal();

        // Clear current entry fields (but keep staff selected)
        selectedPaymentCategory = null;
        feeAmount = 0.0;
        feeDescription = null;

        JsfUtil.addSuccessMessage("Payment item added. Total: " + String.format("%.2f", totalAmount));
    }

    public void removePaymentItem(TempPaymentItem item) {
        if (tempPaymentItems != null) {
            tempPaymentItems.remove(item);
            calculateTotal();
            JsfUtil.addSuccessMessage("Payment item removed");
        }
    }

    private void calculateTotal() {
        totalAmount = 0.0;
        if (tempPaymentItems != null) {
            for (TempPaymentItem item : tempPaymentItems) {
                totalAmount += item.getAmount();
            }
        }
    }

    public void finalizeBill() {
        // Validation
        if (selectedStaff == null) {
            JsfUtil.addErrorMessage("Please select a staff member");
            return;
        }
        if (tempPaymentItems == null || tempPaymentItems.isEmpty()) {
            JsfUtil.addErrorMessage("Please add at least one payment item");
            return;
        }

        try {
            // Step 1: Create the Bill
            BilledBill miscBill = createMiscellaneousBill();
            billFacade.create(miscBill);

            // Step 2: Create BillItems and BillFees for each temporary payment item
            for (TempPaymentItem tempItem : tempPaymentItems) {
                // Determine which item to use
                Item feeItem;
                if (tempItem.getPaymentCategory() != null) {
                    feeItem = tempItem.getPaymentCategory();
                } else {
                    feeItem = findOrCreateMiscellaneousFeeItem();
                }

                // Create the BillItem
                BillItem billItem = createBillItem(miscBill, feeItem, tempItem.getAmount(), tempItem.getDescription());
                billItemFacade.create(billItem);

                // Create the BillFee
                BillFee billFee = createBillFee(miscBill, billItem, tempItem.getAmount());
                billFeeFacade.create(billFee);
            }

            // Success - Set up print preview
            currentBill = miscBill;
            printPreview = true;
            JsfUtil.addSuccessMessage("Bill finalized successfully. Bill No: " + miscBill.getDeptId());

            // Clear temporary items but keep the bill for printing
            tempPaymentItems = null;
            totalAmount = 0.0;

        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error finalizing bill: " + e.getMessage());
            e.printStackTrace();
        }
    }

    private Item findOrCreateMiscellaneousFeeItem() {
        String jpql = "SELECT i FROM Item i WHERE i.retired = :ret AND i.code = :code";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("code", MISCELLANEOUS_FEE_ITEM_CODE);
        Item item = itemFacade.findFirstByJpql(jpql, params);
        if (item == null) {
            item = new Item();
            item.setName(MISCELLANEOUS_FEE_ITEM_NAME);
            item.setCode(MISCELLANEOUS_FEE_ITEM_CODE);
            item.setCreatedAt(new Date());
            item.setCreater(sessionController.getLoggedUser());
            item.setDepartment(sessionController.getDepartment());
            item.setInstitution(sessionController.getInstitution());
            item.setRetired(false);
            itemFacade.create(item);
        }
        return item;
    }

    private BilledBill createMiscellaneousBill() {
        BilledBill bill = new BilledBill();
        bill.setBillType(BillType.PaymentBill);
        bill.setBillTypeAtomic(BillTypeAtomic.MISCELLANEOUS_STAFF_FEE_BILL);
        bill.setBillClassType(BillClassType.BilledBill);
        bill.setBillDate(Calendar.getInstance().getTime());
        bill.setCreatedAt(Calendar.getInstance().getTime());
        bill.setCreater(sessionController.getLoggedUser());
        bill.setDepartment(sessionController.getDepartment());
        bill.setInstitution(sessionController.getInstitution());
        String billNumber = billNumberBean.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.MISCELLANEOUS_STAFF_FEE_BILL);
        bill.setDeptId(billNumber);
        bill.setInsId(billNumber);
        bill.setStaff(selectedStaff);
        bill.setToStaff(selectedStaff);
        bill.setTotal(totalAmount);
        bill.setNetTotal(totalAmount);
        bill.setGrantTotal(totalAmount);
        bill.setComments(("Miscellaneous fee with " + tempPaymentItems.size()) + " item(s)");
        bill.setCancelled(false);
        bill.setRefunded(false);
        bill.setRetired(false);
        return bill;
    }

    private BillItem createBillItem(Bill bill, Item item, double amount, String description) {
        BillItem billItem = new BillItem();
        billItem.setBill(bill);
        billItem.setItem(item);
        billItem.setGrossValue(amount);
        billItem.setNetValue(amount);
        billItem.setRate(amount);
        billItem.setQty(1.0);
        billItem.setDiscount(0.0);
        billItem.setStaffFee(amount);
        billItem.setCreatedAt(Calendar.getInstance().getTime());
        billItem.setCreater(sessionController.getLoggedUser());
        billItem.setDescreption(description);
        return billItem;
    }

    private BillFee createBillFee(Bill bill, BillItem billItem, double amount) {
        BillFee billFee = new BillFee();
        billFee.setBill(bill);
        billFee.setBillItem(billItem);
        billFee.setStaff(selectedStaff);
        billFee.setFeeValue(amount);
        billFee.setFeeGrossValue(amount);
        billFee.setPaidValue(0.0);
        billFee.setSettleValue(0.0);
        billFee.setInstitution(sessionController.getInstitution());
        billFee.setDepartment(sessionController.getDepartment());
        if (selectedStaff.getSpeciality() != null) {
            billFee.setSpeciality(selectedStaff.getSpeciality());
        }
        billFee.setCreatedAt(new Date());
        billFee.setCreater(sessionController.getLoggedUser());
        billFee.setRetired(false);
        return billFee;
    }

    public void filterMiscellaneousFees() {
        if ((fromDate == null) || (toDate == null)) {
            JsfUtil.addErrorMessage("Please select both From Date and To Date");
            return;
        }
        if (fromDate.after(toDate)) {
            JsfUtil.addErrorMessage("From Date cannot be after To Date");
            return;
        }
        StringBuilder jpql = new StringBuilder("SELECT bf FROM BillFee bf ").append("WHERE bf.retired = :ret ").append("AND bf.bill.billTypeAtomic = :bta ").append("AND bf.bill.department = :dept ").append("AND bf.createdAt BETWEEN :fromDate AND :toDate ");
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("bta", BillTypeAtomic.MISCELLANEOUS_STAFF_FEE_BILL);
        params.put("dept", sessionController.getDepartment());
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        if (filterStaff != null) {
            jpql.append("AND bf.staff = :staff ");
            params.put("staff", filterStaff);
        }
        jpql.append("ORDER BY bf.createdAt DESC");
        filteredMiscellaneousFees = billFeeFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        JsfUtil.addSuccessMessage(("Found " + filteredMiscellaneousFees.size()) + " fee record(s)");
    }

    public void filterMiscellaneousBills() {
        if ((fromDate == null) || (toDate == null)) {
            JsfUtil.addErrorMessage("Please select both From Date and To Date");
            return;
        }
        if (fromDate.after(toDate)) {
            JsfUtil.addErrorMessage("From Date cannot be after To Date");
            return;
        }
        StringBuilder jpql = new StringBuilder("SELECT b FROM Bill b ").append("WHERE b.retired = :ret ").append("AND b.billTypeAtomic = :bta ").append("AND b.department = :dept ").append("AND b.createdAt BETWEEN :fromDate AND :toDate ");
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("bta", BillTypeAtomic.MISCELLANEOUS_STAFF_FEE_BILL);
        params.put("dept", sessionController.getDepartment());
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        if (filterStaff != null) {
            jpql.append("AND b.staff = :staff ");
            params.put("staff", filterStaff);
        }
        jpql.append("ORDER BY b.createdAt DESC");
        filteredMiscellaneousBills = billFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        JsfUtil.addSuccessMessage(("Found " + filteredMiscellaneousBills.size()) + " bill(s)");
    }

    public String navigateToMiscellaneousFeeReport() {
        initializeReportDates();
        return "/opd/professional_payments/miscellaneous_fee_report?faces-redirect=true";
    }

    public String navigateToMiscellaneousBillReport() {
        initializeReportDates();
        return "/opd/professional_payments/miscellaneous_bill_report?faces-redirect=true";
    }

    private void initializeReportDates() {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        fromDate = cal.getTime();
        cal.set(Calendar.HOUR_OF_DAY, 23);
        cal.set(Calendar.MINUTE, 59);
        cal.set(Calendar.SECOND, 59);
        cal.set(Calendar.MILLISECOND, 999);
        toDate = cal.getTime();
        filterStaff = null;
        filteredMiscellaneousFees = null;
        filteredMiscellaneousBills = null;
    }

    public void clearReportFilters() {
        initializeReportDates();
    }

    public List<Staff> completeStaff(String query) {
        List<Staff> suggestions = new ArrayList<>();
        if ((query == null) || query.trim().isEmpty()) {
            return suggestions;
        }
        String jpql = ((("SELECT s FROM Staff s " + "WHERE s.retired = :ret ") + "AND (LOWER(s.person.name) LIKE :q ") + "OR LOWER(s.code) LIKE :q) ") + "ORDER BY s.person.name";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("q", ("%" + query.toLowerCase()) + "%");
        suggestions = staffFacade.findByJpql(jpql, params, 20);
        return suggestions;
    }

    public void clearForm() {
        selectedStaff = null;
        selectedPaymentCategory = null;
        feeAmount = 0.0;
        feeDescription = null;
        tempPaymentItems = null;
        totalAmount = 0.0;
    }

    public void backToForm() {
        printPreview = false;
        currentBill = null;
        clearForm();
    }

    public void createNew() {
        printPreview = false;
        currentBill = null;
        clearForm();
    }

    public void clearCurrentEntry() {
        selectedPaymentCategory = null;
        feeAmount = 0.0;
        feeDescription = null;
    }

    public List<TempPaymentItem> getTempPaymentItems() {
        if (tempPaymentItems == null) {
            tempPaymentItems = new ArrayList<>();
        }
        return tempPaymentItems;
    }

    public void setTempPaymentItems(List<TempPaymentItem> tempPaymentItems) {
        this.tempPaymentItems = tempPaymentItems;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public Staff getSelectedStaff() {
        return selectedStaff;
    }

    public void setSelectedStaff(Staff selectedStaff) {
        this.selectedStaff = selectedStaff;
    }

    public PaymentItem getSelectedPaymentCategory() {
        return selectedPaymentCategory;
    }

    public void setSelectedPaymentCategory(PaymentItem selectedPaymentCategory) {
        this.selectedPaymentCategory = selectedPaymentCategory;
    }

    public double getFeeAmount() {
        return feeAmount;
    }

    public void setFeeAmount(double feeAmount) {
        this.feeAmount = feeAmount;
    }

    public String getFeeDescription() {
        return feeDescription;
    }

    public void setFeeDescription(String feeDescription) {
        this.feeDescription = feeDescription;
    }

    public List<BillFee> getFilteredMiscellaneousFees() {
        return filteredMiscellaneousFees;
    }

    public void setFilteredMiscellaneousFees(List<BillFee> filteredMiscellaneousFees) {
        this.filteredMiscellaneousFees = filteredMiscellaneousFees;
    }

    public List<Bill> getFilteredMiscellaneousBills() {
        return filteredMiscellaneousBills;
    }

    public void setFilteredMiscellaneousBills(List<Bill> filteredMiscellaneousBills) {
        this.filteredMiscellaneousBills = filteredMiscellaneousBills;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Staff getFilterStaff() {
        return filterStaff;
    }

    public void setFilterStaff(Staff filterStaff) {
        this.filterStaff = filterStaff;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public Bill getCurrentBill() {
        return currentBill;
    }

    public void setCurrentBill(Bill currentBill) {
        this.currentBill = currentBill;
    }

    public double getFilteredBillsGrandTotal() {
        if (filteredMiscellaneousBills == null || filteredMiscellaneousBills.isEmpty()) {
            return 0.0;
        }
        double grandTotal = 0.0;
        for (Bill bill : filteredMiscellaneousBills) {
            grandTotal += bill.getNetTotal();
        }
        return grandTotal;
    }

    public static class TempPaymentItem implements Serializable {

        public TempPaymentItem() {
        }

        public TempPaymentItem(PaymentItem paymentCategory, double amount, String description) {
            this.paymentCategory = paymentCategory;
            this.amount = amount;
            this.description = description;
        }
        private PaymentItem paymentCategory;
        private double amount;
        private String description;

        public PaymentItem getPaymentCategory() {
            return paymentCategory;
        }

        public void setPaymentCategory(PaymentItem paymentCategory) {
            this.paymentCategory = paymentCategory;
        }

        public double getAmount() {
            return amount;
        }

        public void setAmount(double amount) {
            this.amount = amount;
        }

        public String getDescription() {
            return description;
        }

        public void setDescription(String description) {
            this.description = description;
        }
    }
}
