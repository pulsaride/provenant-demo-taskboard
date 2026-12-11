package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.HistoryType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.CollectingCentrePaymentBillDTO;
import com.divudi.core.entity.AgentHistory;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Payment;
import com.divudi.adapters.out.legacy.core.facade.AgentHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.core.light.common.BillLight;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.AgentAndCcApplicationController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class CollectingCentrePaymentController implements Serializable {

    public CollectingCentrePaymentController() {
    }

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    AgentHistoryFacade agentHistoryFacade;

    @Inject
    SessionController sessionController;

    @Inject
    AgentAndCcApplicationController agentAndCcApplicationController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    private boolean ccPaymentSettlingStarted = false;

    private Date fromDate;

    private Date toDate;

    private Institution currentCollectingCentre;

    private List<BillLight> pandingCCpaymentBills;

    private List<BillLight> selectedCCpaymentBills;

    private double totalCCAmount;

    private double periodCCBillCCFeeTotal;

    private double periodCCBillHospitalTotal;

    private double totalCCReceiveAmount = 0.0;

    private double payingTotalCCAmount = 0.0;

    private double periodPaidAmount = 0.0;

    private PaymentMethod paymentMethod;

    private boolean printPriview;

    private double startingBalanseInCC = 0.0;

    private double finalEndingBalanseInCC = 0.0;

    private double payingBalanceAcodingToCCBalabce = 0.0;

    private double duePaymentAmount;

    private Bill currentPaymentBill;

    private List<CollectingCentrePaymentBillDTO> paymentBills;

    private String billNumber;

    private String comment;

    private List<AgentHistory> allHistorys;

    public String navigateToSearchCCPaymentBills() {
        makeNull();
        return "/collecting_centre/collecting_centre_repayment_bill_search?faces-redirect=true";
    }

    public String navigateToViewCCPaymentBill(Long billId) {
        if (billId == null) {
            JsfUtil.addErrorMessage("Payment Bill is Missing");
            return "";
        }
        setCurrentPaymentBill(billFacade.find(billId));
        return "/collecting_centre/cc_repayment_bill_reprint?faces-redirect=true";
    }

    public String navigateToCancelCCPaymentBill() {
        if (currentPaymentBill == null) {
            JsfUtil.addErrorMessage("Payment Bill is Missing");
            return "";
        }
        allHistorys = getAllHistoryFromPaymentBill(currentPaymentBill);
        return "/collecting_centre/cc_payment_cancel?faces-redirect=true";
    }

    public String navigateToCCPayment() {
        makeNull();
        return "/collecting_centre/sent_payment_to_collecting_centre?faces-redirect=true";
    }

    public void makeNull() {
        periodCCBillHospitalTotal = 0.0;
        periodCCBillCCFeeTotal = 0.0;
        totalCCAmount = 0.0;
        fromDate = null;
        toDate = null;
        selectedCCpaymentBills = null;
        pandingCCpaymentBills = null;
        ccPaymentSettlingStarted = false;
        currentCollectingCentre = null;
        totalCCReceiveAmount = 0.0;
        payingTotalCCAmount = 0.0;
        periodPaidAmount = 0.0;
        paymentMethod = null;
        printPriview = false;
        startingBalanseInCC = 0.0;
        finalEndingBalanseInCC = 0.0;
        payingBalanceAcodingToCCBalabce = 0.0;
        duePaymentAmount = 0.0;
        currentPaymentBill = null;
        billNumber = null;
        paymentBills = null;
        allHistorys = null;
    }

    public void processCollectingCentrePayment() {
        if (currentCollectingCentre == null) {
            JsfUtil.addErrorMessage("Select Collecting Centre");
            return;
        }

        findPendingCCBills();

        if (selectedCCpaymentBills == null || selectedCCpaymentBills.isEmpty()) {
            JsfUtil.addErrorMessage("There are no unpaid bills for this Collecting Centre within this range.");
            setCurrentCollectingCentre(null);
            return;
        }

        long unpaidBillsBeforeRange = countUnpaidCCBillsBefore(currentCollectingCentre, fromDate);
        if (unpaidBillsBeforeRange > 0) {
            JsfUtil.addErrorMessage("There are " + unpaidBillsBeforeRange + " unpaid bill(s) for this Collecting Centre dated before the selected From Date. "
                    + "Extend the range to include them before settling, otherwise they will be left unpaid.");
            setCurrentCollectingCentre(null);
            return;
        }

        allHistorys = getAllAgentHistory(currentCollectingCentre);

        AgentHistory startingHistory = findFirstAgentHistory(currentCollectingCentre);
        AgentHistory endingHistory = findLastAgentHistory(currentCollectingCentre);

        if (startingHistory != null) {
            startingBalanseInCC = startingHistory.getBalanceBeforeTransaction();
        }
        if (endingHistory != null) {
            finalEndingBalanseInCC = endingHistory.getBalanceAfterTransaction();
        }

        periodPaidAmount = getPaidAgentPaymentsDuringThisPeriod(currentCollectingCentre);

        // Ledger balance-delta is retained only for display/reconciliation (startingBalanseInCC /
        // finalEndingBalanseInCC) - it must not drive the amount actually charged, since it can
        // silently include activity that was already settled outside the selected date range.
        calculaPayingBalanceAcodingToCCBalabce(startingHistory, endingHistory, periodPaidAmount);

        calculateTotalOfPaymentReceive();
        
        totalCCAmount = totalCCReceiveAmount - periodCCBillHospitalTotal;
        
        if(totalCCAmount >= 0.0){
            duePaymentAmount = totalCCAmount;
        }else{
            duePaymentAmount = 0.0;
        }
    }

    public long countUnpaidCCBillsBefore(Institution collectingCentre, Date beforeDate) {
        String jpql = ((((("select count(bill.id) " + " from Bill bill ") + " where bill.collectingCentre=:cc ") + " and bill.createdAt < :beforeDate ") + " and bill.paid =:paid") + " and bill.retired=false ") + " and bill.billTypeAtomic not in :excludedAtomics ";
        Map<String, Object> m = new HashMap<>();
        m.put("cc", collectingCentre);
        m.put("beforeDate", beforeDate);
        m.put("paid", false);
        m.put("excludedAtomics", ccSettlementVoucherAtomicTypes());
        return billFacade.findLongByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    private List<BillTypeAtomic> ccSettlementVoucherAtomicTypes() {
        List<BillTypeAtomic> types = new ArrayList<>();
        types.add(BillTypeAtomic.CC_AGENT_PAYMENT);
        types.add(BillTypeAtomic.CC_AGENT_PAYMENT_CANCELLATION);
        return types;
    }

    public List<AgentHistory> getAllHistoryFromPaymentBill(Bill ccPaymentBill) {
        List<HistoryType> types = new ArrayList<>();
        types.add(HistoryType.CollectingCentreBilling);
        types.add(HistoryType.CollectingCentreBillingCancel);
        types.add(HistoryType.CollectingCentreBalanceUpdateBill);
        types.add(HistoryType.CollectingCentreDeposit);
        types.add(HistoryType.CollectingCentreDepositCancel);
        types.add(HistoryType.CollectingCentreCreditNote);
        types.add(HistoryType.RepaymentToCollectingCentre);
        types.add(HistoryType.RepaymentToCollectingCentreCancel);

        Map<String, Object> m = new HashMap<>();

        String jpql = "select ah "
                + " from AgentHistory ah "
                + " where ah.retired=:ret"
                + " and ah.agency =:cc "
                + " and ah.historyType in :types "
                + " and ah.bill.createdAt between :fromDate and :toDate "
                + " and COALESCE(ah.paymentDone,false) = :payDone"
                + " and ah.bill.retired = false ";

        m.put("payDone", true);
        m.put("ret", false);
        m.put("cc", ccPaymentBill.getCollectingCentre());
        m.put("types", types);

        Date rangeFromDate = ccPaymentBill.getFromDate();
        Date rangeToDate = ccPaymentBill.getToDate();

        if (rangeFromDate == null || rangeToDate == null) {
            // Legacy payment bills created before fromDate/toDate were persisted on the Bill itself.
            // Fall back to the date span of the bills it actually settled so a BETWEEN NULL AND NULL
            // does not silently match zero rows and skip clearing paymentDone on cancellation.
            Date[] derivedRange = deriveDateRangeFromBillItems(ccPaymentBill);
            rangeFromDate = derivedRange[0];
            rangeToDate = derivedRange[1];
        }

        m.put("fromDate", rangeFromDate);
        m.put("toDate", rangeToDate);

        if (rangeFromDate == null || rangeToDate == null) {
            return new ArrayList<>();
        }

        List<AgentHistory> listCount = agentHistoryFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);

        return listCount;
    }

    private Date[] deriveDateRangeFromBillItems(Bill ccPaymentBill) {
        Date min = null;
        Date max = null;
        if (ccPaymentBill.getBillItems() != null) {
            for (BillItem bi : ccPaymentBill.getBillItems()) {
                Bill referenced = bi.getReferenceBill();
                if (referenced == null || referenced.getCreatedAt() == null) {
                    continue;
                }
                Date createdAt = referenced.getCreatedAt();
                if (min == null || createdAt.before(min)) {
                    min = createdAt;
                }
                if (max == null || createdAt.after(max)) {
                    max = createdAt;
                }
            }
        }
        return new Date[]{min, max};
    }

    public double calculaPayingBalanceAcodingToCCBalabce(AgentHistory startingHistory, AgentHistory endingHistory, double paidCCAmount) {
        double payingBalance = 0.0;
        if ((startingHistory != null) && (endingHistory != null)) {
            payingBalance = endingHistory.getBalanceAfterTransaction() - (startingHistory.getBalanceBeforeTransaction() - paidCCAmount);
        }
        if (payingBalance > 0.0) {
            payingBalanceAcodingToCCBalabce = payingBalance;
        } else {
            payingBalanceAcodingToCCBalabce = 0.0;
        }
        return payingBalanceAcodingToCCBalabce;
    }

    public AgentHistory findFirstAgentHistory(Institution collectingCentre) {
        List<HistoryType> types = new ArrayList<>();
        types.add(HistoryType.CollectingCentreBilling);
        types.add(HistoryType.CollectingCentreBillingCancel);
        types.add(HistoryType.CollectingCentreBalanceUpdateBill);
        types.add(HistoryType.CollectingCentreDeposit);
        types.add(HistoryType.CollectingCentreDepositCancel);
        types.add(HistoryType.CollectingCentreCreditNote);
        types.add(HistoryType.RepaymentToCollectingCentre);
        types.add(HistoryType.RepaymentToCollectingCentreCancel);
        String jpql = (((((("select ah " + " from AgentHistory ah ") + " where ah.retired=:ret") + " and ah.agency =:cc ") + " and ah.historyType in :types ") + " and ah.bill.createdAt between :fromDate and :toDate ") + " and ah.bill.retired = false ") + " order by ah.bill.createdAt asc ";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("cc", collectingCentre);
        m.put("types", types);
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        AgentHistory h = agentHistoryFacade.findFirstByJpql(jpql, m, TemporalType.TIMESTAMP);
        return h;
    }

    public double getPaidAgentPaymentsDuringThisPeriod(Institution collectingCentre) {
        double totalRepayments = sumPaidAmountToAgency(collectingCentre, HistoryType.RepaymentToCollectingCentre);
        double totalRepaymentCancellations = sumPaidAmountToAgency(collectingCentre, HistoryType.RepaymentToCollectingCentreCancel);
        return totalRepayments - totalRepaymentCancellations;
    }

    private double sumPaidAmountToAgency(Institution collectingCentre, HistoryType historyType) {
        String jpql = ((((("select sum(abs(ah.paidAmountToAgency)) " + " from AgentHistory ah ") + " where ah.retired=:ret") + " and ah.agency =:cc ") + " and ah.historyType =:type ") + " and ah.bill.createdAt between :fromDate and :toDate ") + " and ah.bill.retired = false ";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("cc", collectingCentre);
        m.put("type", historyType);
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        return agentHistoryFacade.findDoubleByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    public List<AgentHistory> getAllAgentHistory(Institution collectingCentre) {
        List<HistoryType> types = new ArrayList<>();
        types.add(HistoryType.CollectingCentreBilling);
        types.add(HistoryType.CollectingCentreBillingCancel);
        types.add(HistoryType.CollectingCentreBalanceUpdateBill);
        types.add(HistoryType.CollectingCentreDeposit);
        types.add(HistoryType.CollectingCentreDepositCancel);
        types.add(HistoryType.CollectingCentreCreditNote);
        types.add(HistoryType.RepaymentToCollectingCentre);
        types.add(HistoryType.RepaymentToCollectingCentreCancel);
        String jpql = (((((("select ah " + " from AgentHistory ah ") + " where ah.retired=:ret") + " and ah.agency =:cc ") + " and ah.historyType in :types ") + " and ah.bill.createdAt between :fromDate and :toDate ") + " and ah.bill.retired = false ") + " order by ah.bill.createdAt asc ";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("cc", collectingCentre);
        m.put("types", types);
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        List<AgentHistory> h = agentHistoryFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        return h;
    }

    public double getAllAgentHistory(Institution collectingCentre, boolean paymentDone) {
        List<HistoryType> types = new ArrayList<>();
        types.add(HistoryType.CollectingCentreBilling);
        types.add(HistoryType.CollectingCentreBillingCancel);
        types.add(HistoryType.CollectingCentreBalanceUpdateBill);
        types.add(HistoryType.CollectingCentreDeposit);
        types.add(HistoryType.CollectingCentreDepositCancel);
        types.add(HistoryType.CollectingCentreCreditNote);
        types.add(HistoryType.RepaymentToCollectingCentre);
        types.add(HistoryType.RepaymentToCollectingCentreCancel);
        Map<String, Object> m = new HashMap<>();
        String jpql = (((((("select count(ah.id) " + " from AgentHistory ah ") + " where ah.retired=:ret") + " and ah.agency =:cc ") + " and ah.historyType in :types ") + " and ah.bill.createdAt between :fromDate and :toDate ") + " and COALESCE(ah.paymentDone, false) =:payDone") + " and ah.bill.retired = false ";
        m.put("payDone", paymentDone);
        m.put("ret", false);
        m.put("cc", collectingCentre);
        m.put("types", types);
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        double listCount = agentHistoryFacade.findAggregateLong(jpql, m, TemporalType.TIMESTAMP);
        return listCount;
    }

    public AgentHistory findLastAgentHistory(Institution collectingCentre) {
        List<HistoryType> types = new ArrayList<>();
        types.add(HistoryType.CollectingCentreBilling);
        types.add(HistoryType.CollectingCentreBillingCancel);
        types.add(HistoryType.CollectingCentreBalanceUpdateBill);
        types.add(HistoryType.CollectingCentreDeposit);
        types.add(HistoryType.CollectingCentreDepositCancel);
        types.add(HistoryType.CollectingCentreCreditNote);
        types.add(HistoryType.RepaymentToCollectingCentre);
        types.add(HistoryType.RepaymentToCollectingCentreCancel);
        String jpql = (((((("select ah " + " from AgentHistory ah ") + " where ah.retired=:ret") + " and ah.agency =:cc ") + " and ah.historyType in :types ") + " and ah.bill.createdAt between :fromDate and :toDate ") + " and ah.bill.retired = false ") + " order by ah.bill.createdAt desc ";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("cc", collectingCentre);
        m.put("types", types);
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        AgentHistory h = agentHistoryFacade.findFirstByJpql(jpql, m, TemporalType.TIMESTAMP);
        return h;
    }

    public void findPendingCCBills() {
        pandingCCpaymentBills = new ArrayList<>();
        String jpql;
        Map temMap = new HashMap();

        jpql = "select new com.divudi.core.light.common.BillLight(bill.id, bill.deptId, bill.referenceNumber, bill.createdAt, bill.patient.person.title, bill.patient.person.name,  bill.totalCenterFee, bill.totalHospitalFee ) "
                + " from Bill bill "
                + " where bill.collectingCentre=:cc "
                + " and bill.createdAt between :fromDate and :toDate "
                + " and bill.paid =:paid"
                + " and bill.retired=false "
                + " and bill.billTypeAtomic not in :excludedAtomics ";

        jpql += " order by bill.createdAt asc ";
        temMap.put("cc", currentCollectingCentre);
        temMap.put("fromDate", fromDate);
        temMap.put("paid", false);
        temMap.put("toDate", toDate);
        temMap.put("excludedAtomics", ccSettlementVoucherAtomicTypes());

        selectedCCpaymentBills = billFacade.findLightsByJpql(jpql, temMap, TemporalType.TIMESTAMP);

        periodCCBillHospitalTotal = 0.0;
        periodCCBillCCFeeTotal = 0.0;

        for (BillLight bl : selectedCCpaymentBills) {
            if (bl.getReferenceNumber() == null || bl.getReferenceNumber().isEmpty()) {

                Map map = new HashMap();
                String newJpql = "select new com.divudi.core.light.common.BillLight(bill.id, bill.deptId, bill.referenceNumber, bill.createdAt, bill.patient.person.title, bill.patient.person.name,  bill.totalCenterFee, bill.totalHospitalFee ) "
                        + " from Bill bill "
                        + " where bill.collectingCentre=:cc "
                        + " and bill.cancelledBill.id=:canBillId"
                        + " and bill.retired=false ";

                jpql += " order by bill.createdAt asc ";
                map.put("cc", currentCollectingCentre);
                map.put("canBillId", bl.getId());

                List<BillLight> bills = billFacade.findLightsByJpql(newJpql, map, TemporalType.TIMESTAMP);

                if (bills.isEmpty()) {
                    Bill bill = billFacade.find(bl.getId());
                    Bill originalBill = bill.getBilledBill();

                    if (originalBill != null) {

                        bl.setReferenceNumber(originalBill.getReferenceNumber());
                        bl.setCcTotal(-originalBill.getTotalCenterFee());
                        bl.setHospitalTotal(-originalBill.getTotalHospitalFee());
                    }
                } else {
                    BillLight bill = bills.get(0);
                    bl.setReferenceNumber(bill.getReferenceNumber());
                    bl.setCcTotal(-bill.getCcTotal());
                    bl.setHospitalTotal(-bill.getHospitalTotal());
                }
            }
            periodCCBillHospitalTotal += bl.getHospitalTotal();
            periodCCBillCCFeeTotal += bl.getCcTotal();
        }
    }

    public void calculateTotalOfPaymentReceive() {
        double totalDeposits = sumAgentHistoryTransactionValue(HistoryType.CollectingCentreDeposit);
        double totalDepositCancellations = sumAgentHistoryTransactionValue(HistoryType.CollectingCentreDepositCancel);
        totalCCReceiveAmount = totalDeposits - totalDepositCancellations;
    }

    private double sumAgentHistoryTransactionValue(HistoryType historyType) {
        String jpql = ((((("select sum(abs(ah.transactionValue)) " + " from AgentHistory ah ") + " where ah.retired=:ret") + " and ah.agency =:cc ") + " and ah.historyType =:type ") + " and ah.bill.createdAt between :fromDate and :toDate ") + " and ah.bill.retired = false ";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("cc", currentCollectingCentre);
        m.put("type", historyType);
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        return agentHistoryFacade.findDoubleByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    public void performCalculations() {
        if (selectedCCpaymentBills == null) {
            payingTotalCCAmount = 0.0;
        } else {
            double totalCClAmount = 0.0;

            for (BillLight bl : selectedCCpaymentBills) {
                totalCClAmount += bl.getCcTotal();
            }
            payingTotalCCAmount = totalCClAmount;
        }
    }

    public void settlePaymentBill() {
        if (ccPaymentSettlingStarted) {
            JsfUtil.addErrorMessage("Already Started Process");
            return;
        }

        ccPaymentSettlingStarted = true;

        if (paymentMethod == null) {
            ccPaymentSettlingStarted = false;
            JsfUtil.addErrorMessage("Select PaymentMethod");
            return;
        }

        if (selectedCCpaymentBills == null || selectedCCpaymentBills.isEmpty()) {
            ccPaymentSettlingStarted = false;
            JsfUtil.addErrorMessage("No Selected Bills");
            return;
        }

        currentPaymentBill = saveBill();
        createPayment(currentPaymentBill, paymentMethod);

        //Update Bill History
        for (BillLight b : selectedCCpaymentBills) {
            Bill bill = billFacade.find(b.getId());
            saveBillItemForPaymentBill(bill, currentPaymentBill);
        }

        //Update Agent History
        for (AgentHistory ah : allHistorys) {
            AgentHistory originalHistry = agentHistoryFacade.find(ah.getId());
            updateDonePaymentHistry(originalHistry);
        }

        // Update CC Balance
        agentAndCcApplicationController.updateCcBalance(
                currentCollectingCentre,
                0.0,
                currentPaymentBill.getNetTotal(),
                0.0,
                currentPaymentBill.getNetTotal(),
                HistoryType.RepaymentToCollectingCentre,
                currentPaymentBill);

        // Update Drower
        ccPaymentSettlingStarted = false;
        printPriview = true;
    }

    public void updateDonePaymentHistry(AgentHistory agentHistory) {
        agentHistory.setPaymentDone(true);
        agentHistory.setPaymentDoneAt(new Date());
        agentHistory.setPaymentDoneUser(sessionController.getLoggedUser());
        agentHistoryFacade.edit(agentHistory);
    }

    public void clearPaymentDoneHistory(AgentHistory agentHistory) {
        agentHistory.setPaymentDone(false);
        agentHistory.setPaymentDoneAt(null);
        agentHistory.setPaymentDoneUser(null);
        agentHistoryFacade.edit(agentHistory);
    }

    public Bill saveBill() {
        Bill ccAgentPaymentBill = new Bill();
        ccAgentPaymentBill.setCreater(sessionController.getLoggedUser());
        ccAgentPaymentBill.setCreatedAt(new Date());
        ccAgentPaymentBill.setInstitution(sessionController.getInstitution());
        ccAgentPaymentBill.setDepartment(sessionController.getDepartment());
        ccAgentPaymentBill.setToInstitution(currentCollectingCentre);
        ccAgentPaymentBill.setBillType(BillType.CollectingCentreAgentPayment);
        ccAgentPaymentBill.setBillDate(new Date());
        ccAgentPaymentBill.setBillTime(new Date());
        ccAgentPaymentBill.setCollectingCentre(currentCollectingCentre);
        ccAgentPaymentBill.setBillTypeAtomic(BillTypeAtomic.CC_AGENT_PAYMENT);
        ccAgentPaymentBill.setNetTotal(duePaymentAmount);
        ccAgentPaymentBill.setTotal(duePaymentAmount);
        ccAgentPaymentBill.setPaidAmount(duePaymentAmount);
        ccAgentPaymentBill.setCcBalanceBeforeTransaction(startingBalanseInCC);
        ccAgentPaymentBill.setCcBalanceAfterTransaction(finalEndingBalanseInCC);
        ccAgentPaymentBill.setCcTotalReceived(totalCCReceiveAmount);
        ccAgentPaymentBill.setCcTransactionAmount(periodCCBillHospitalTotal);
        ccAgentPaymentBill.setCcTotalCenterValue(periodCCBillCCFeeTotal);
        ccAgentPaymentBill.setCcExcessAmount(payingBalanceAcodingToCCBalabce);
        ccAgentPaymentBill.setFromDate(fromDate);
        ccAgentPaymentBill.setToDate(toDate);
        ccAgentPaymentBill.setPaymentMethod(paymentMethod);
        String billNumber = billNumberGenerator.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.CC_AGENT_PAYMENT);
        ccAgentPaymentBill.setDeptId(billNumber);
        ccAgentPaymentBill.setInsId(billNumber);
        if (ccAgentPaymentBill.getId() == null) {
            billFacade.create(ccAgentPaymentBill);
        } else {
            billFacade.edit(ccAgentPaymentBill);
        }
        return ccAgentPaymentBill;
    }

    public Payment createPayment(Bill bill, PaymentMethod pm) {
        if (configOptionApplicationController.getBooleanValueByKey("Collecting Centre Agent Payment - Skip Payment Record", true)) {
            return null;
        }
        Payment p = new Payment();
        p.setBill(bill);
        setPaymentMethodData(p, pm);
        return p;
    }

    public void setPaymentMethodData(Payment p, PaymentMethod pm) {
        p.setInstitution(sessionController.getInstitution());
        p.setDepartment(sessionController.getDepartment());
        p.setCreatedAt(new Date());
        p.setCreater(sessionController.getLoggedUser());
        p.setPaymentMethod(pm);
        p.setPaidValue(p.getBill().getNetTotal());
        if (p.getId() == null) {
            paymentFacade.create(p);
        }
    }

    private void saveBillItemForPaymentBill(Bill ccBill, Bill originalBill) {
        BillItem paymentBillItem = new BillItem();
        paymentBillItem.setReferenceBill(ccBill);
        paymentBillItem.setBill(originalBill);
        paymentBillItem.setCreatedAt(new Date());
        paymentBillItem.setCreater(sessionController.getLoggedUser());
        paymentBillItem.setDiscount(0.0);
        paymentBillItem.setGrossValue(ccBill.getTotalCenterFee());
        paymentBillItem.setNetValue(ccBill.getTotalCenterFee());
        billItemFacade.create(paymentBillItem);

        ccBill.setPaid(true);
        ccBill.setPaidAmount(ccBill.getTotalCenterFee());
        ccBill.setPaidAt(new Date());
        ccBill.setPaidBill(originalBill);
        billFacade.edit(ccBill);

        originalBill.getBillItems().add(paymentBillItem);
    }

    public void findCollectingCentrePaymentBills() {
        paymentBills = new ArrayList<>();

        String jpql;
        Map temMap = new HashMap();

        jpql = "select new com.divudi.core.data.dto.CollectingCentrePaymentBillDTO("
                + " b.id, b.deptId, b.fromDate, b.toDate, b.createdAt, b.cancelled, cb.createdAt,"
                + " cwup.name, ccrwup.name, ti.institutionCode, ti.name, b.netTotal) "
                + " from Bill b "
                + " left join b.cancelledBill cb "
                + " left join b.creater c "
                + " left join c.webUserPerson cwup "
                + " left join cb.creater ccr "
                + " left join ccr.webUserPerson ccrwup "
                + " left join b.toInstitution ti "
                + " where b.billTypeAtomic =:atomic "
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.retired=false ";

        if (getBillNumber() != null && !getBillNumber().trim().equals("")) {
            jpql += " and b.deptId like :billNo ";
            temMap.put("billNo", "%" + getBillNumber().trim().toUpperCase() + "%");
        }

        if (getCurrentCollectingCentre() != null) {
            jpql += " and  ((b.toInstitution) =:toIns )";
            temMap.put("toIns", getCurrentCollectingCentre());
        }

        jpql += " order by b.createdAt desc  ";

        temMap.put("atomic", BillTypeAtomic.CC_AGENT_PAYMENT);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());

        paymentBills = (List<CollectingCentrePaymentBillDTO>) billFacade.findLightsByJpqlWithoutCache(jpql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportSelectedBillsToExcel() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportSelectedBillsToExcel — see lower::lir's module docs");
    }

    private String defaultIfNullOrEmpty(String value, String defaultValue) {
        return (value == null || value.trim().isEmpty()) ? defaultValue : value;
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportPaymentBillsToExcel() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPaymentBillsToExcel — see lower::lir's module docs");
    }

    public void cancelPaymentBill() {
        if (ccPaymentSettlingStarted) {
            JsfUtil.addErrorMessage("Already Started Process");
            return;
        }

        ccPaymentSettlingStarted = true;

        if (currentPaymentBill == null) {
            ccPaymentSettlingStarted = false;
            JsfUtil.addErrorMessage("Payment Bill is Missing");
            return;
        }

        if (currentPaymentBill.isCancelled()) {
            ccPaymentSettlingStarted = false;
            JsfUtil.addErrorMessage("Bill already cancelled.");
            return;
        }

        if (comment == null || comment.trim().isEmpty()) {
            ccPaymentSettlingStarted = false;
            JsfUtil.addErrorMessage("Comment is Missing");
            return;
        }

        Bill cancelBill = saveCancelBill();

        createPayment(cancelBill, cancelBill.getPaymentMethod());

        for (BillItem bi : currentPaymentBill.getBillItems()) {

            BillItem reversal = new BillItem();
            reversal.setReferenceBill(bi.getReferenceBill());
            reversal.setBill(cancelBill);
            reversal.setCreatedAt(new Date());
            reversal.setCreater(sessionController.getLoggedUser());
            reversal.setDiscount(0.0);
            reversal.setGrossValue(0 - bi.getGrossValue());
            reversal.setNetValue(0 - bi.getNetValue());
            billItemFacade.create(reversal);

            Bill ref = bi.getReferenceBill();
            ref.setPaid(false);
            ref.setPaidAmount(0.0);
            ref.setPaidAt(null);
            ref.setPaidBill(null);
            billFacade.edit(ref);

        }

        //Update Agent History
        if (allHistorys != null) {
            for (AgentHistory ah : allHistorys) {
                AgentHistory originalHistry = agentHistoryFacade.find(ah.getId());
                clearPaymentDoneHistory(originalHistry);
            }
        }

        // Update CC Balance
        agentAndCcApplicationController.updateCcBalance(
                cancelBill.getToInstitution(),
                0.0,
                cancelBill.getNetTotal(),
                0.0,
                cancelBill.getNetTotal(),
                HistoryType.RepaymentToCollectingCentreCancel,
                cancelBill);

        ccPaymentSettlingStarted = false;
        setCurrentPaymentBill(cancelBill);
        printPriview = true;
    }

    public Bill saveCancelBill() {
        Bill ccAgentPaymentCancelBill = new Bill();
        ccAgentPaymentCancelBill.copy(currentPaymentBill);
        ccAgentPaymentCancelBill.copyValue(currentPaymentBill);
        ccAgentPaymentCancelBill.setCreater(sessionController.getLoggedUser());
        ccAgentPaymentCancelBill.setCreatedAt(new Date());
        ccAgentPaymentCancelBill.setBillType(BillType.CollectingCentreAgentPaymentCancel);
        ccAgentPaymentCancelBill.setFromInstitution(currentPaymentBill.getToInstitution());
        ccAgentPaymentCancelBill.setBillDate(new Date());
        ccAgentPaymentCancelBill.setBillTime(new Date());
        ccAgentPaymentCancelBill.setComments(comment);
        ccAgentPaymentCancelBill.setBillTypeAtomic(BillTypeAtomic.CC_AGENT_PAYMENT_CANCELLATION);
        String billNumber = billNumberGenerator.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.CC_AGENT_PAYMENT_CANCELLATION);
        ccAgentPaymentCancelBill.setDeptId(billNumber);
        ccAgentPaymentCancelBill.setInsId(billNumber);
        ccAgentPaymentCancelBill.invertValueOfThisBill();
        if (ccAgentPaymentCancelBill.getId() == null) {
            billFacade.create(ccAgentPaymentCancelBill);
        } else {
            billFacade.edit(ccAgentPaymentCancelBill);
        }
        currentPaymentBill.setCancelled(true);
        currentPaymentBill.setCancelledBill(ccAgentPaymentCancelBill);
        billFacade.edit(currentPaymentBill);
        return ccAgentPaymentCancelBill;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfMonth();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfMonth();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public boolean isCcPaymentSettlingStarted() {
        return ccPaymentSettlingStarted;
    }

    public void setCcPaymentSettlingStarted(boolean ccPaymentSettlingStarted) {
        this.ccPaymentSettlingStarted = ccPaymentSettlingStarted;
    }

    public Institution getCurrentCollectingCentre() {
        return currentCollectingCentre;
    }

    public void setCurrentCollectingCentre(Institution currentCollectingCentre) {
        this.currentCollectingCentre = currentCollectingCentre;
    }

    public List<BillLight> getPandingCCpaymentBills() {
        return pandingCCpaymentBills;
    }

    public void setPandingCCpaymentBills(List<BillLight> pandingCCpaymentBills) {
        this.pandingCCpaymentBills = pandingCCpaymentBills;
    }

    public List<BillLight> getSelectedCCpaymentBills() {
        return selectedCCpaymentBills;
    }

    public void setSelectedCCpaymentBills(List<BillLight> selectedCCpaymentBills) {
        this.selectedCCpaymentBills = selectedCCpaymentBills;
    }

    public double getTotalCCAmount() {
        return totalCCAmount;
    }

    public void setTotalCCAmount(double totalCCAmount) {
        this.totalCCAmount = totalCCAmount;
    }

    public double getPeriodCCBillHospitalTotal() {
        return periodCCBillHospitalTotal;
    }

    public void setPeriodCCBillHospitalTotal(double periodCCBillHospitalTotal) {
        this.periodCCBillHospitalTotal = periodCCBillHospitalTotal;
    }

    public double getPayingTotalCCAmount() {
        return payingTotalCCAmount;
    }

    public void setPayingTotalCCAmount(double payingTotalCCAmount) {
        this.payingTotalCCAmount = payingTotalCCAmount;
    }

    public double getTotalCCReceiveAmount() {
        return totalCCReceiveAmount;
    }

    public void setTotalCCReceiveAmount(double totalCCReceiveAmount) {
        this.totalCCReceiveAmount = totalCCReceiveAmount;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public boolean isPrintPriview() {
        return printPriview;
    }

    public void setPrintPriview(boolean printPriview) {
        this.printPriview = printPriview;
    }

    public double getStartingBalanseInCC() {
        return startingBalanseInCC;
    }

    public void setStartingBalanseInCC(double startingBalanseInCC) {
        this.startingBalanseInCC = startingBalanseInCC;
    }

    public double getFinalEndingBalanseInCC() {
        return finalEndingBalanseInCC;
    }

    public void setFinalEndingBalanseInCC(double finalEndingBalanseInCC) {
        this.finalEndingBalanseInCC = finalEndingBalanseInCC;
    }

    public double getPayingBalanceAcodingToCCBalabce() {
        return payingBalanceAcodingToCCBalabce;
    }

    public void setPayingBalanceAcodingToCCBalabce(double payingBalanceAcodingToCCBalabce) {
        this.payingBalanceAcodingToCCBalabce = payingBalanceAcodingToCCBalabce;
    }

    public Bill getCurrentPaymentBill() {
        return currentPaymentBill;
    }

    public void setCurrentPaymentBill(Bill currentPaymentBill) {
        this.currentPaymentBill = currentPaymentBill;
    }

    public List<CollectingCentrePaymentBillDTO> getPaymentBills() {
        return paymentBills;
    }

    public void setPaymentBills(List<CollectingCentrePaymentBillDTO> paymentBills) {
        this.paymentBills = paymentBills;
    }

    public String getBillNumber() {
        return billNumber;
    }

    public void setBillNumber(String billNumber) {
        this.billNumber = billNumber;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public List<AgentHistory> getAllHistorys() {
        return allHistorys;
    }

    public void setAllHistorys(List<AgentHistory> allHistorys) {
        this.allHistorys = allHistorys;
    }

    public double getPeriodPaidAmount() {
        return periodPaidAmount;
    }

    public void setPeriodPaidAmount(double periodPaidAmount) {
        this.periodPaidAmount = periodPaidAmount;
    }

    public double getDuePaymentAmount() {
        return duePaymentAmount;
    }

    public void setDuePaymentAmount(double duePaymentAmount) {
        this.duePaymentAmount = duePaymentAmount;
    }

    public double getPeriodCCBillCCFeeTotal() {
        return periodCCBillCCFeeTotal;
    }

    public void setPeriodCCBillCCFeeTotal(double periodCCBillCCFeeTotal) {
        this.periodCCBillCCFeeTotal = periodCCBillCCFeeTotal;
    }
}
