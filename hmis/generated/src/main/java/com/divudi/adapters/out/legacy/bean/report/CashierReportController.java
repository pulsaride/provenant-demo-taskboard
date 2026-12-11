package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.RequestScope;

import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.adapters.out.legacy.bean.common.AuditEventApplicationController;
import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.common.ReportTimerController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.PaymentMethodValue;
import com.divudi.adapters.out.legacy.core.data.dataStructure.BillsTotals;
import com.divudi.adapters.out.legacy.core.data.dataStructure.CashierSummeryData;
import com.divudi.adapters.out.legacy.core.data.dataStructure.WebUserBillsTotal;
import com.divudi.core.data.reports.PharmacyReports;
import com.divudi.domain.core.data.table.String1Value1;
import com.divudi.adapters.out.legacy.core.data.table.String1Value5;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.TimeZone;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@RequestScope
public class CashierReportController implements Serializable {

    public CashierReportController() {
    }

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private WebUserFacade webUserFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    private WebUser currentCashier;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date fromDate;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date toDate;

    String fromReciptNo;

    String toReciptNo;

    private List<WebUser> cashiers;

    private List<CashierSummeryData> cashierDatas;

    private double finalCashTot;

    private double finalCreditTot;

    private double finalCardTot;

    private int reportCashierIndex;

    private CashierSummeryData current;

    double finalChequeTot;

    private List<String1Value1> dataTableDatas;

    @Inject
    private EnumController enumController;

    @Inject
    CommonReport commonReport;

    @Inject
    AuditEventApplicationController auditEventApplicationController;

    @Autowired
    @Lazy
    private ReportTimerController reportTimerController;

    String header = "";

    private List<WebUserBillsTotal> webUserBillsTotals;

    private double finalSlipTot = 0.0;

    private static final List<BillType> INWARD_PAYMENT_BILL_TYPES = Arrays.asList(BillType.InwardPaymentBill, BillType.PostFinalBillInwardPayment);

    public String navigateToOpdAnalytics() {
        String fileUrl = "/opd/analytics/index?faces-redirect=true";
        return fileUrl;
    }

    public void recreteModal() {
        finalCashTot = 0.0;
        finalChequeTot = 0.0;
        finalCardTot = 0.0;
        finalCreditTot = 0.0;
        current = null;
        cashierDatas = null;
        cashiers = null;
        currentCashier = null;
        dataTableDatas = null;
    }

    public void recreteModal2() {
        fromReciptNo = null;
        toReciptNo = null;
        recreteModal();
    }

    public void init() {
        currentCashier = sessionController.getLoggedUser();
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToDepartmentAllCashierReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDepartmentAllCashierReport — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToCashierReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCashierReport — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToDayEndSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToDayEndSummary — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToShiftEndSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToShiftEndSummary — see lower::lir's module docs");
    }

    public String navigateToAllCashierReportUsingReciptNo() {
        return "/reportCashier/report_cashier_summery_by_user_by_reciptno.xhtml";
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToAllCashierSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAllCashierSummary — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToAllCashierSummaryOnlyByReciptNo() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAllCashierSummaryOnlyByReciptNo — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportCashierSummeryAllTotalOnlyWithoutPro() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportCashierSummeryAllTotalOnlyWithoutPro — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportIncomeWithoutCreditByInstitution() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportIncomeWithoutCreditByInstitution — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToOpdSearchUserBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToOpdSearchUserBills — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToBillTypeSummery() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToBillTypeSummery — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportCashierDetailedUserByBillType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportCashierDetailedUserByBillType — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToOpdBillReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToOpdBillReport — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportOpdBillsForVat() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportOpdBillsForVat — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportOpdBillPaymentSheame() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportOpdBillPaymentSheame — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportCashierDetailedByUser() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportCashierDetailedByUser — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportCashierItemCountByUser() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportCashierItemCountByUser — see lower::lir's module docs");
    }

    public List<CashierSummeryData> getCashierDatasOwn() {
        cashierDatas = new ArrayList<>();
        for (WebUser w : getCashiers()) {
            CashierSummeryData temp = new CashierSummeryData();
            temp.setCasheir(w);
            findSummeryOwn(temp, w);
            setDataTable(temp);
            cashierDatas.add(temp);

        }

        return cashierDatas;
    }

    private BillsTotals calculateBillTotalsByPaymentMethod(BillType billType, String suffix, Bill bill, WebUser webUser) {
        BillsTotals newB = new BillsTotals();
        newB.setName(billType.getLabel() + " " + suffix);
        for (Object o : userBillTotalsWithPaymentMethods(webUser, bill, billType)) {
            PaymentMethodValue pmv = (PaymentMethodValue) o;
            switch (pmv.getPaymentMethod()) {
                case Card:
                    newB.setCard(pmv.getAmount());
                    finalCardTot += pmv.getAmount();
                    break;
                case Cash:
                    newB.setCash(pmv.getAmount());
                    finalCashTot += pmv.getAmount();
                    break;

                case Cheque:
                    newB.setCheque(pmv.getAmount());
                    finalChequeTot += pmv.getAmount();
                    break;
                case Credit:
                    newB.setCredit(pmv.getAmount());
                    finalCreditTot += pmv.getAmount();
                    break;
                case Slip:
                    newB.setSlip(pmv.getAmount());
                    finalSlipTot += pmv.getAmount();
                    break;
            }
        }
        return newB;
    }

    @Deprecated
    private BillsTotals createRow(BillType billType, String suffix, Bill bill, WebUser webUser) {
        BillsTotals newB = new BillsTotals();
        newB.setName((billType.getLabel() + " ") + suffix);
        newB.setCard(calTotalValueForLoggedDepartment(webUser, bill, PaymentMethod.Card, billType));
        finalCardTot += newB.getCard();
        newB.setCash(calTotalValueForLoggedDepartment(webUser, bill, PaymentMethod.Cash, billType));
        finalCashTot += newB.getCash();
        newB.setCheque(calTotalValueForLoggedDepartment(webUser, bill, PaymentMethod.Cheque, billType));
        finalChequeTot += newB.getCheque();
        newB.setCredit(calTotalValueForLoggedDepartment(webUser, bill, PaymentMethod.Credit, billType));
        finalCreditTot += newB.getCredit();
        newB.setSlip(calTotalValueForLoggedDepartment(webUser, bill, PaymentMethod.Slip, billType));
        finalSlipTot += newB.getSlip();
        return newB;
    }

    private BillsTotals createRowAgent(BillType billType, String suffix, Bill bill, WebUser webUser) {
        BillsTotals newB = new BillsTotals();
        newB.setName((billType.getLabel() + " ") + suffix);
        newB.setCash(calTotalValueOwn(webUser, bill, PaymentMethod.Cash, billType));
        finalCashTot += newB.getCash();
        return newB;
    }

    private BillsTotals createRowWithoutPro(BillType billType, String suffix, Bill bill, WebUser webUser) {
        BillsTotals newB = new BillsTotals();
        newB.setName((billType.getLabel() + " ") + suffix);
        newB.setCard(calTotalValueOwnWithoutPro(webUser, bill, PaymentMethod.Card, billType));
        finalCardTot += newB.getCard();
        newB.setCash(calTotalValueOwnWithoutPro(webUser, bill, PaymentMethod.Cash, billType));
        finalCashTot += newB.getCash();
        newB.setCheque(calTotalValueOwnWithoutPro(webUser, bill, PaymentMethod.Cheque, billType));
        finalChequeTot += newB.getCheque();
        newB.setCredit(calTotalValueOwnWithoutPro(webUser, bill, PaymentMethod.Credit, billType));
        finalCreditTot += newB.getCredit();
        newB.setSlip(calTotalValueOwnWithoutPro(webUser, bill, PaymentMethod.Slip, billType));
        finalSlipTot += newB.getSlip();
        return newB;
    }

    private BillsTotals createRowInOut(BillType billType, String suffix, Bill bill, WebUser webUser) {
        BillsTotals newB = new BillsTotals();
        newB.setName((billType.getLabel() + " ") + suffix);
        newB.setCard(calTotalValueOwnInOutCreditCard(webUser, bill, billType));
        finalCardTot += newB.getCard();
        newB.setCash(calTotalValueOwnInOutCash(webUser, bill, billType));
        finalCashTot += newB.getCash();
        newB.setCheque(calTotalValueOwnInOutCheque(webUser, bill, billType));
        finalChequeTot += newB.getCheque();
        newB.setSlip(calTotalValueOwnInOutSlip(webUser, bill, billType));
        finalSlipTot += newB.getSlip();
        return newB;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void calCashierData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calCashierData — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void calCashierDataChannel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calCashierDataChannel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void calCashierDataCashier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calCashierDataCashier — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calCashierData)
    public void calCashierDataUsingReciptNo() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calCashierDataUsingReciptNo — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void calculateCashierSummeryTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateCashierSummeryTotals — see lower::lir's module docs");
    }

    public void calCashierDataTotalOnly() {
        Date startTime = new Date();
        finalCashTot = finalChequeTot = finalCardTot = finalCreditTot = finalSlipTot = 0;
        webUserBillsTotals = new ArrayList<>();
        for (WebUser webUser : getCashiers()) {
            WebUserBillsTotal tmp = new WebUserBillsTotal();
            tmp.setWebUser(webUser);
            List<BillsTotals> billls = new ArrayList<>();

            double uCard = 0;
            double uCash = 0;
            double uCheque = 0;
            double uCredit = 0;
            double uSlip = 0;
            for (BillType btp : getEnumController().getCashFlowBillTypes()) {
                BillsTotals newB = calculateBillTotalsByPaymentMethod(btp, "Billed", new BilledBill(), webUser);
                BillsTotals newC = calculateBillTotalsByPaymentMethod(btp, "Cancelled", new CancelledBill(), webUser);
                BillsTotals newR = calculateBillTotalsByPaymentMethod(btp, "Refunded", new RefundBill(), webUser);

                uCard += (newB.getCard() + newC.getCard() + newR.getCard());
                uCash += (newB.getCash() + newC.getCash() + newR.getCash());
                uCheque += (newB.getCheque() + newC.getCheque() + newR.getCheque());
                uCredit += (newB.getCredit() + newC.getCredit() + newR.getCredit());
                uSlip += (newB.getSlip() + newC.getSlip() + newR.getSlip());

            }

            //Cash IN
            BillsTotals newIn = createRowInOut(BillType.CashIn, "Billed", new BilledBill(), webUser);
            uCard += (newIn.getCard());
            uCash += (newIn.getCash());
            uCheque += (newIn.getCheque());
            uCredit += (newIn.getCredit());
            uSlip += (newIn.getSlip());

            BillsTotals newInCan = createRowInOut(BillType.CashIn, "Cancelled", new CancelledBill(), webUser);
            uCard += (newInCan.getCard());
            uCash += (newInCan.getCash());
            uCheque += (newInCan.getCheque());
            uCredit += (newInCan.getCredit());
            uSlip += (newInCan.getSlip());

            //Cahs Out
            BillsTotals newOut = createRowInOut(BillType.CashOut, "Billed", new BilledBill(), webUser);
            uCard += (newOut.getCard());
            uCash += (newOut.getCash());
            uCheque += (newOut.getCheque());
            uCredit += (newOut.getCredit());
            uSlip += (newOut.getSlip());

            BillsTotals newOutCan = createRowInOut(BillType.CashOut, "Cancelled", new CancelledBill(), webUser);
            uCard += (newOutCan.getCard());
            uCash += (newOutCan.getCash());
            uCheque += (newOutCan.getCheque());
            uCredit += (newOutCan.getCredit());
            uSlip += (newOutCan.getSlip());

            //Drawer Adjustment
            BillsTotals adj = createRowInOut(BillType.DrawerAdjustment, "Adjusment", new BilledBill(), webUser);
            uCard += (adj.getCard());
            uCash += (adj.getCash());
            uCheque += (adj.getCheque());
            uCredit += (adj.getCredit());
            uSlip += (adj.getSlip());

            BillsTotals newSum = new BillsTotals();
            newSum.setName("Total ");
            newSum.setBold(true);
            newSum.setCard(uCard);
            newSum.setCash(uCash);
            newSum.setCheque(uCheque);
            newSum.setCredit(uCredit);
            newSum.setSlip(uSlip);

            if (newSum.getCard() != 0 || newSum.getCash() != 0 || newSum.getCheque() != 0 || newSum.getCredit() != 0 || newSum.getSlip() != 0) {
                billls.add(newSum);
            }

            tmp.setBillsTotals(billls);
            webUserBillsTotals.add(tmp);

        }
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void calCashierDataTotalOnlyChannel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calCashierDataTotalOnlyChannel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void calCashierDataTotalOnlyCashier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calCashierDataTotalOnlyCashier — see lower::lir's module docs");
    }

    public void calCashierDataTotalOnlyUsingReciptNo() {
        fromDate = null;
        toDate = null;
        if (fromReciptNo == null) {
            JsfUtil.addErrorMessage("Please Enter Check Bill No");
            return;
        }
        fromDate = commonReport.fetchDate(fromReciptNo);
        if (fromDate == null) {
            JsfUtil.addErrorMessage("Please Enter Correct From Bill No");
            return;
        }
        if (toReciptNo == null) {
            JsfUtil.addErrorMessage("Please Enter Check Bill No");
            return;
        }
        toDate = commonReport.fetchDate(toReciptNo);
        if (toDate == null) {
            JsfUtil.addErrorMessage("Please Enter Correct To Bill No");
            return;
        }
        calCashierDataTotalOnly();
    }

    public void calCashierDataTotalOnlyWithoutPro() {
        Date startTime = new Date();
        finalCashTot = finalChequeTot = finalCardTot = finalCreditTot = finalSlipTot = 0;
        webUserBillsTotals = new ArrayList<>();
        for (WebUser webUser : getCashiersWithoutPro()) {
            WebUserBillsTotal tmp = new WebUserBillsTotal();
            tmp.setWebUser(webUser);
            List<BillsTotals> billls = new ArrayList<>();

            double uCard = 0;
            double uCash = 0;
            double uCheque = 0;
            double uCredit = 0;
            double uSlip = 0;
            for (BillType btp : getEnumController().getCashFlowBillTypes()) {
                BillsTotals newB = createRowWithoutPro(btp, "Billed", new BilledBill(), webUser);
                BillsTotals newC = createRowWithoutPro(btp, "Cancelled", new CancelledBill(), webUser);
                BillsTotals newR = createRowWithoutPro(btp, "Refunded", new RefundBill(), webUser);

                uCard += (newB.getCard() + newC.getCard() + newR.getCard());
                uCash += (newB.getCash() + newC.getCash() + newR.getCash());
                uCheque += (newB.getCheque() + newC.getCheque() + newR.getCheque());
                uCredit += (newB.getCredit() + newC.getCredit() + newR.getCredit());
                uSlip += (newB.getSlip() + newC.getSlip() + newR.getSlip());

            }

            BillsTotals newSum = new BillsTotals();
            newSum.setName("Total ");
            newSum.setBold(true);
            newSum.setCard(uCard);
            newSum.setCash(uCash);
            newSum.setCheque(uCheque);
            newSum.setCredit(uCredit);
            newSum.setSlip(uSlip);

            if (newSum.getCard() != 0 || newSum.getCash() != 0 || newSum.getCheque() != 0 || newSum.getCredit() != 0 || newSum.getSlip() != 0) {
                billls.add(newSum);
            }
            tmp.setBillsTotals(billls);
            webUserBillsTotals.add(tmp);

        }
    }

    private List<Object> userBillTotalsWithPaymentMethods(WebUser w, Bill billClass, BillType billType) {
        String sql;
        Map temMap = new HashMap();
        sql = (((((("select new com.divudi.core.data.PaymentMethodValue(b.paymentMethod, sum(b.netTotal+b.vat))" + " from Bill b ") + " where type(b)=:bill ") + " and b.creater=:cret ") + " and b.institution=:ins") + " and b.retired=false ") + " and b.billType= :billTp and b.createdAt between :fromDate and :toDate ") + " group by b.paymentMethod";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());
        return getBillFacade().findObjectByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    @Deprecated
    private double calTotalValueOwn(WebUser w, Bill billClass, PaymentMethod pM, BillType billType) {
        String sql;
        Map temMap = new HashMap();
        sql = (("select sum(b.netTotal+b.vat) from Bill b where type(b)=:bill and b.creater=:cret and " + " b.paymentMethod= :payMethod  and b.institution=:ins") + " and b.retired=false ") + " and b.billType= :billTp and b.createdAt between :fromDate and :toDate ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("payMethod", pM);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calTotalValueForLoggedDepartment(WebUser w, Bill billClass, PaymentMethod pM, BillType billType) {
        String sql;
        Map temMap = new HashMap();
        sql = (("select sum(b.netTotal+b.vat) from Bill b where type(b)=:bill and b.creater=:cret and " + " b.paymentMethod= :payMethod  and b.department=:dep") + " and b.retired=false ") + " and b.billType= :billTp and b.createdAt between :fromDate and :toDate ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("payMethod", pM);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("dep", getSessionController().getDepartment());
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calTotalValueOwnWithoutPro(WebUser w, Bill billClass, PaymentMethod pM, BillType billType) {
        String sql;
        Map temMap = new HashMap();
        sql = ("select sum(b.netTotal-b.staffFee) from Bill b where type(b)=:bill and b.creater=:cret and " + " b.paymentMethod= :payMethod  and b.institution=:ins") + " and b.billType= :billTp and b.createdAt between :fromDate and :toDate ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("payMethod", pM);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calTotalValueOwnInOutCash(WebUser w, Bill billClass, BillType billType) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select sum(b.cashTransaction.cashValue) from Bill b" + "  where type(b)=:bill ") + " and b.creater=:cret ") + " and b.institution=:ins") + " and b.billType= :billTp ") + "and b.createdAt between :fromDate and :toDate ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());
        double dbl = getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
        return dbl;
    }

    private double calTotalValueOwnInOutCreditCard(WebUser w, Bill billClass, BillType billType) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select sum(b.cashTransaction.creditCardValue) from Bill b" + "  where type(b)=:bill ") + " and b.creater=:cret ") + " and b.institution=:ins") + " and b.billType= :billTp ") + "and b.createdAt between :fromDate and :toDate ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calTotalValueOwnInOutCheque(WebUser w, Bill billClass, BillType billType) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select sum(b.cashTransaction.chequeValue) from Bill b" + "  where type(b)=:bill ") + " and b.creater=:cret ") + " and b.institution=:ins") + " and b.billType= :billTp ") + "and b.createdAt between :fromDate and :toDate ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calTotalValueOwnInOutSlip(WebUser w, Bill billClass, BillType billType) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select sum(b.cashTransaction.slipValue) from Bill b" + "  where type(b)=:bill ") + " and b.creater=:cret ") + " and b.institution=:ins") + " and b.billType= :billTp ") + "and b.createdAt between :fromDate and :toDate ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private void setDataTable(CashierSummeryData c) {
        List<String1Value5> dataTable5Values = new ArrayList<>();
        if (((((c.getBilledCash() != 0) || (c.getBilledCheque() != 0)) || (c.getBilledCredit() != 0)) || (c.getBilledCreditCard() != 0)) || (c.getBilledSlip() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Billed");
            tmp.setValue1(c.getBilledCash());
            tmp.setValue2(c.getBilledCredit());
            tmp.setValue3(c.getBilledCreditCard());
            tmp.setValue4(c.getBilledCheque());
            tmp.setValue5(c.getBilledSlip());
            dataTable5Values.add(tmp);
        }
        if (((((c.getCancelledCash() != 0) || (c.getCancelledCheque() != 0)) || (c.getCancelledCredit() != 0)) || (c.getCancelledCreditCard() != 0)) || (c.getCancelledSlip() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Cancelled");
            tmp.setValue1(c.getCancelledCash());
            tmp.setValue2(c.getCancelledCredit());
            tmp.setValue3(c.getCancelledCreditCard());
            tmp.setValue4(c.getCancelledCheque());
            tmp.setValue5(c.getCancelledSlip());
            dataTable5Values.add(tmp);
        }
        if (((((c.getRefundCheque() != 0) || (c.getRefundSlip() != 0)) || (c.getRefundedCash() != 0)) || (c.getRefundedCredit() != 0)) || (c.getRefundedCreditCard() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Refunded");
            tmp.setValue1(c.getRefundedCash());
            tmp.setValue2(c.getRefundedCredit());
            tmp.setValue3(c.getRefundedCreditCard());
            tmp.setValue4(c.getRefundCheque());
            tmp.setValue5(c.getRefundSlip());
            dataTable5Values.add(tmp);
        }
        if (c.getPaymentCash() != 0) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Payment");
            tmp.setValue1(c.getPaymentCash());
            dataTable5Values.add(tmp);
        }
        if (c.getPaymentCashCancel() != 0) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Payment Cancel");
            tmp.setValue1(c.getPaymentCashCancel());
            dataTable5Values.add(tmp);
        }
        if ((c.getPettyCash() != 0) || (c.getPettyCheque() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Petty Cash");
            tmp.setValue1(c.getPettyCash());
            tmp.setValue4(c.getPettyCheque());
            dataTable5Values.add(tmp);
        }
        if ((c.getPettyCancelCash() != 0) || (c.getPettyCancelCheque() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Petty Cash Cancel");
            tmp.setValue1(c.getPettyCancelCash());
            tmp.setValue4(c.getPettyCancelCheque());
            dataTable5Values.add(tmp);
        }
        if (((c.getCompanyCash() != 0) || (c.getCompanyCheque() != 0)) || (c.getCompanySlip() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Credit Company Payment");
            tmp.setValue1(c.getCompanyCash());
            tmp.setValue4(c.getCompanyCheque());
            tmp.setValue5(c.getCompanySlip());
            dataTable5Values.add(tmp);
        }
        if (((c.getCompanyCancelCash() != 0) || (c.getCompanyCancelCheque() != 0)) || (c.getCompanyCancelSlip() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Credit Company Payment Cancel");
            tmp.setValue1(c.getCompanyCancelCash());
            tmp.setValue4(c.getCompanyCancelCheque());
            tmp.setValue5(c.getCompanyCancelSlip());
            dataTable5Values.add(tmp);
        }
        if (((c.getAgentCash() != 0) || (c.getAgentCheque() != 0)) || (c.getAgentSlip() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Agent Payment");
            tmp.setValue1(c.getAgentCash());
            tmp.setValue4(c.getAgentCheque());
            tmp.setValue5(c.getAgentSlip());
            dataTable5Values.add(tmp);
        }
        if (((c.getAgentCancelCash() != 0) || (c.getAgentCancelCheque() != 0)) || (c.getAgentCancelSlip() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Agent Payment Cancel");
            tmp.setValue1(c.getAgentCancelCash());
            tmp.setValue4(c.getAgentCancelCheque());
            tmp.setValue5(c.getAgentCancelSlip());
            dataTable5Values.add(tmp);
        }
        if (((c.getInwardPaymentCash() != 0) || (c.getInwardPaymentCheque() != 0)) || (c.getInwardPaymentSlip() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Inward Payment");
            tmp.setValue1(c.getInwardPaymentCash());
            tmp.setValue4(c.getInwardPaymentCheque());
            tmp.setValue5(c.getInwardPaymentSlip());
            dataTable5Values.add(tmp);
        }
        if (((c.getInwardCancelCash() != 0) || (c.getInwardCancelCheque() != 0)) || (c.getInwardCancelSlip() != 0)) {
            String1Value5 tmp = new String1Value5();
            tmp.setString("Inward Payment Cancel");
            tmp.setValue1(c.getInwardCancelCash());
            tmp.setValue4(c.getInwardCancelCheque());
            tmp.setValue5(c.getInwardCancelSlip());
            dataTable5Values.add(tmp);
        }
        String1Value5 tmp = new String1Value5();
        tmp.setString("Net Total");
        tmp.setValue1(c.getNetCash());
        tmp.setValue2(c.getNetCredit());
        tmp.setValue3(c.getNetCreditCard());
        tmp.setValue4(c.getNetCheque());
        tmp.setValue5(c.getNetSlip());
        dataTable5Values.add(tmp);
        c.setDataTable5Value(dataTable5Values);
    }

    public double getFinalChequeTot() {
        return finalChequeTot;
    }

    public double getFinalChequeTotOwn() {
        finalChequeTot = 0.0;
        for (CashierSummeryData s : getCashierDatasOwn()) {
            finalChequeTot += s.getNetCheque();
        }
        return finalChequeTot;
    }

    void findSummeryOwn(CashierSummeryData c, WebUser w) {
        c.setBilledCash(calTotOwn(w, new BilledBill(), PaymentMethod.Cash, BillType.OpdBill));
        c.setBilledCredit(calTotOwn(w, new BilledBill(), PaymentMethod.Credit, BillType.OpdBill));
        c.setBilledCreditCard(calTotOwn(w, new BilledBill(), PaymentMethod.Card, BillType.OpdBill));
        c.setBilledCheque(calTotOwn(w, new BilledBill(), PaymentMethod.Cheque, BillType.OpdBill));
        c.setBilledSlip(calTotOwn(w, new BilledBill(), PaymentMethod.Slip, BillType.OpdBill));

        c.setCancelledCash(calTotOwn(w, new CancelledBill(), PaymentMethod.Cash, BillType.OpdBill));
        c.setCancelledCredit(calTotOwn(w, new CancelledBill(), PaymentMethod.Credit, BillType.OpdBill));
        c.setCancelledCreditCard(calTotOwn(w, new CancelledBill(), PaymentMethod.Card, BillType.OpdBill));
        c.setCancelledCheque(calTotOwn(w, new CancelledBill(), PaymentMethod.Cheque, BillType.OpdBill));
        c.setCancelledSlip(calTotOwn(w, new CancelledBill(), PaymentMethod.Slip, BillType.OpdBill));

        c.setRefundedCash(calTotOwn(w, new RefundBill(), PaymentMethod.Cash, BillType.OpdBill));
        c.setRefundedCredit(calTotOwn(w, new RefundBill(), PaymentMethod.Credit, BillType.OpdBill));
        c.setRefundedCreditCard(calTotOwn(w, new RefundBill(), PaymentMethod.Card, BillType.OpdBill));
        c.setRefundCheque(calTotOwn(w, new RefundBill(), PaymentMethod.Cheque, BillType.OpdBill));
        c.setRefundSlip(calTotOwn(w, new RefundBill(), PaymentMethod.Slip, BillType.OpdBill));

        c.setPaymentCash(calTotOwn(w, new BilledBill(), PaymentMethod.Cash, BillType.PaymentBill));
        c.setPaymentCashCancel(calTotOwn(w, new CancelledBill(), PaymentMethod.Cash, BillType.PaymentBill));

        c.setPettyCash(calTotOwn(w, new BilledBill(), PaymentMethod.Cash, BillType.PettyCash));
        c.setPettyCheque(calTotOwn(w, new CancelledBill(), PaymentMethod.Cheque, BillType.PettyCash));

        c.setPettyCancelCash(calTotOwn(w, new CancelledBill(), PaymentMethod.Cash, BillType.PettyCash));
        c.setPettyCancelCheque(calTotOwn(w, new CancelledBill(), PaymentMethod.Cheque, BillType.PettyCash));

        c.setCompanyCash(calTotOwn(w, new BilledBill(), PaymentMethod.Cash, BillType.CashRecieveBill));
        c.setCompanyCheque(calTotOwn(w, new BilledBill(), PaymentMethod.Cheque, BillType.CashRecieveBill));
        c.setCompanySlip(calTotOwn(w, new BilledBill(), PaymentMethod.Slip, BillType.CashRecieveBill));

        c.setCompanyCancelCash(calTotOwn(w, new CancelledBill(), PaymentMethod.Cash, BillType.CashRecieveBill));
        c.setCompanyCancelCheque(calTotOwn(w, new CancelledBill(), PaymentMethod.Cheque, BillType.CashRecieveBill));
        c.setCompanyCancelSlip(calTotOwn(w, new CancelledBill(), PaymentMethod.Slip, BillType.CashRecieveBill));

        c.setAgentCash(calTotOwn(w, new BilledBill(), PaymentMethod.Cash, BillType.AgentPaymentReceiveBill));
        c.setAgentCheque(calTotOwn(w, new BilledBill(), PaymentMethod.Cheque, BillType.AgentPaymentReceiveBill));
        c.setAgentSlip(calTotOwn(w, new BilledBill(), PaymentMethod.Slip, BillType.AgentPaymentReceiveBill));

        c.setAgentCancelCash(calTotOwn(w, new CancelledBill(), PaymentMethod.Cash, BillType.AgentPaymentReceiveBill));
        c.setAgentCancelCheque(calTotOwn(w, new CancelledBill(), PaymentMethod.Cheque, BillType.AgentPaymentReceiveBill));
        c.setAgentCancelSlip(calTotOwn(w, new CancelledBill(), PaymentMethod.Slip, BillType.AgentPaymentReceiveBill));

        setInwardPaymentFields(c, w, true);
    }

    private void setInwardPaymentFields(CashierSummeryData c, WebUser w, boolean own) {
        c.setInwardPaymentCash(sumInwardPayment(w, new BilledBill(), PaymentMethod.Cash, own));
        c.setInwardPaymentCheque(sumInwardPayment(w, new BilledBill(), PaymentMethod.Cheque, own));
        c.setInwardPaymentSlip(sumInwardPayment(w, new BilledBill(), PaymentMethod.Slip, own));
        c.setInwardCancelCash(sumInwardPayment(w, new CancelledBill(), PaymentMethod.Cash, own) + sumInwardPayment(w, new RefundBill(), PaymentMethod.Cash, own));
        c.setInwardCancelCheque(sumInwardPayment(w, new CancelledBill(), PaymentMethod.Cheque, own) + sumInwardPayment(w, new RefundBill(), PaymentMethod.Cheque, own));
        c.setInwardCancelSlip(sumInwardPayment(w, new CancelledBill(), PaymentMethod.Slip, own) + sumInwardPayment(w, new RefundBill(), PaymentMethod.Slip, own));
    }

    private double sumInwardPayment(WebUser w, Bill billClass, PaymentMethod pm, boolean own) {
        return own
                ? calTotOwn(w, billClass, pm, INWARD_PAYMENT_BILL_TYPES)
                : calTot(w, billClass, pm, INWARD_PAYMENT_BILL_TYPES);
    }

    double calTotOwn(WebUser w, Bill billClass, PaymentMethod pM, BillType billType) {
        String sql;
        Map temMap = new HashMap();

        if (getSessionController().getInstitution() == null) {
            return 0.0;
        }

        if (billType == BillType.InwardPaymentBill) {
            sql = "select b from Bill b where type(b)=:bill and b.creater=:cret and "
                    + " b.paymentMethod=:payMethod  and b.institution=:ins"
                    + " and b.billType= :billTp and b.createdAt between :fromDate and :toDate ";
        } else {
            sql = "select b from Bill b where type(b)=:bill and b.creater=:cret and "
                    + " b.paymentMethod= :payMethod  and b.institution=:ins"
                    + " and b.billType= :billTp and b.createdAt between :fromDate and :toDate ";
        }

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("payMethod", pM);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());

        List<Bill> bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        double tot = 0;
        for (Bill b : bills) {
            tot += b.getNetTotal();
        }
        return tot;
    }

    private double calTotOwn(WebUser w, Bill billClass, PaymentMethod pM, List<BillType> billTypes) {
        if (getSessionController().getInstitution() == null) {
            return 0.0;
        }

        String sql = "select b from Bill b where type(b)=:bill and b.creater=:cret and "
                + " b.paymentMethod=:payMethod  and b.institution=:ins"
                + " and b.billType in :billTps and b.createdAt between :fromDate and :toDate ";

        Map temMap = new HashMap();
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTps", billTypes);
        temMap.put("payMethod", pM);
        temMap.put("bill", billClass.getClass());
        temMap.put("cret", w);
        temMap.put("ins", getSessionController().getInstitution());

        List<Bill> bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        double tot = 0;
        for (Bill b : bills) {
            tot += b.getNetTotal();
        }
        return tot;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
        recreteModal();
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
        recreteModal();
    }

    public WebUserFacade getWebUserFacade() {
        return webUserFacade;
    }

    public void setWebUserFacade(WebUserFacade webUserFacade) {
        this.webUserFacade = webUserFacade;
    }

    public List<WebUser> getCashiers() {
        String sql;
        Map temMap = new HashMap();
        BillType[] btpArr = enumController.getCashFlowBillTypes();
        List<BillType> btpList = Arrays.asList(btpArr);
        sql = (((("select DISTINCT(b.creater) from " + " Bill b ") + " where b.retired=false ") + " and b.institution=:ins ") + " and b.billType in :btp ") + " and b.createdAt between :fromDate and :toDate";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", btpList);
        temMap.put("ins", sessionController.getInstitution());
        cashiers = getWebUserFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        if (cashiers == null) {
            cashiers = new ArrayList<>();
        }
        return cashiers;
    }

    public List<WebUser> getCashiersCashier() {
        String sql;
        Map temMap = new HashMap();
        BillType[] btpArr = enumController.getCashFlowBillTypesCashier();
        List<BillType> btpList = Arrays.asList(btpArr);
        sql = ((((((("select us from " + " Bill b ") + " join b.creater us ") + " where b.retired=false ") + " and b.institution=:ins ") + " and b.billType in :btp ") + " and b.createdAt between :fromDate and :toDate ") + " group by us ") + " having sum(b.netTotal)!=0 ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", btpList);
        temMap.put("ins", sessionController.getInstitution());
        cashiers = getWebUserFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        if (cashiers == null) {
            cashiers = new ArrayList<>();
        }
        return cashiers;
    }

    public List<WebUser> getCashiersChannel() {
        String sql;
        Map temMap = new HashMap();
        BillType[] btpArr = enumController.getCashFlowBillTypesChannel();
        List<BillType> btpListTmp = Arrays.asList(btpArr);
        List<BillType> btpList = new ArrayList<>();
        btpList.addAll(btpListTmp);
        btpList.add(BillType.ChannelAgent);
        sql = (((((((("select us from " + " Bill b ") + " join b.creater us ") + " where b.retired=false ") + " and b.institution=:ins ") + " and b.paymentMethod!=:pm ") + " and b.billType in :btp ") + " and b.createdAt between :fromDate and :toDate ") + " group by us ") + " having sum(b.netTotal+b.vat)!=0 ";
        temMap.put("pm", PaymentMethod.Agent);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", btpList);
        temMap.put("ins", sessionController.getInstitution());
        cashiers = getWebUserFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        if (cashiers == null) {
            cashiers = new ArrayList<>();
        }
        return cashiers;
    }

    public List<WebUser> getCashiersWithoutPro() {
        String sql;
        Map temMap = new HashMap();
        BillType[] btpArr = enumController.getCashFlowBillTypes();
        List<BillType> btpList = Arrays.asList(btpArr);
        sql = ((((((("select us from " + " Bill b ") + " join b.creater us ") + " where b.retired=false ") + " and b.institution=:ins ") + " and b.billType in :btp ") + " and b.createdAt between :fromDate and :toDate ") + " group by us ") + " having sum(b.netTotal)!=0 ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", btpList);
        temMap.put("ins", sessionController.getInstitution());
        cashiers = getWebUserFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        if (cashiers == null) {
            cashiers = new ArrayList<>();
        }
        return cashiers;
    }

    public void setCashiers(List<WebUser> cashiers) {
        this.cashiers = cashiers;
    }

    public List<CashierSummeryData> getCashierDatas() {
        cashierDatas = new ArrayList<>();
        for (WebUser w : getCashiers()) {
            CashierSummeryData temp = new CashierSummeryData();
            temp.setCasheir(w);
            findSummery(temp, w);
            setDataTable(temp);
            cashierDatas.add(temp);

        }

        return cashierDatas;
    }

    void findSummery(CashierSummeryData c, WebUser w) {
        c.setBilledCash(calTot(w, new BilledBill(), PaymentMethod.Cash, BillType.OpdBill));
        c.setBilledCredit(calTot(w, new BilledBill(), PaymentMethod.Credit, BillType.OpdBill));
        c.setBilledCreditCard(calTot(w, new BilledBill(), PaymentMethod.Card, BillType.OpdBill));
        c.setBilledCheque(calTot(w, new BilledBill(), PaymentMethod.Cheque, BillType.OpdBill));
        c.setBilledSlip(calTot(w, new BilledBill(), PaymentMethod.Slip, BillType.OpdBill));

        c.setCancelledCash(calTot(w, new CancelledBill(), PaymentMethod.Cash, BillType.OpdBill));
        c.setCancelledCredit(calTot(w, new CancelledBill(), PaymentMethod.Credit, BillType.OpdBill));
        c.setCancelledCreditCard(calTot(w, new CancelledBill(), PaymentMethod.Card, BillType.OpdBill));
        c.setCancelledCheque(calTot(w, new CancelledBill(), PaymentMethod.Cheque, BillType.OpdBill));
        c.setCancelledSlip(calTot(w, new CancelledBill(), PaymentMethod.Slip, BillType.OpdBill));

        c.setRefundedCash(calTot(w, new RefundBill(), PaymentMethod.Cash, BillType.OpdBill));
        c.setRefundedCredit(calTot(w, new RefundBill(), PaymentMethod.Credit, BillType.OpdBill));
        c.setRefundedCreditCard(calTot(w, new RefundBill(), PaymentMethod.Card, BillType.OpdBill));
        c.setRefundCheque(calTot(w, new RefundBill(), PaymentMethod.Cheque, BillType.OpdBill));
        c.setRefundSlip(calTot(w, new RefundBill(), PaymentMethod.Slip, BillType.OpdBill));

        c.setPaymentCash(calTot(w, new BilledBill(), PaymentMethod.Cash, BillType.PaymentBill));
        c.setPaymentCashCancel(calTot(w, new CancelledBill(), PaymentMethod.Cash, BillType.PaymentBill));

        c.setPettyCash(calTot(w, new BilledBill(), PaymentMethod.Cash, BillType.PettyCash));
        c.setPettyCheque(calTot(w, new BilledBill(), PaymentMethod.Cheque, BillType.PettyCash));

        c.setPettyCancelCash(calTot(w, new CancelledBill(), PaymentMethod.Cash, BillType.PettyCash));
        c.setPettyCancelCheque(calTot(w, new CancelledBill(), PaymentMethod.Cheque, BillType.PettyCash));

        c.setCompanyCash(calTot(w, new BilledBill(), PaymentMethod.Cash, BillType.CashRecieveBill));
        c.setCompanyCheque(calTot(w, new BilledBill(), PaymentMethod.Cheque, BillType.CashRecieveBill));
        c.setCompanySlip(calTot(w, new BilledBill(), PaymentMethod.Slip, BillType.CashRecieveBill));

        c.setCompanyCancelCash(calTot(w, new CancelledBill(), PaymentMethod.Cash, BillType.CashRecieveBill));
        c.setCompanyCancelCheque(calTot(w, new CancelledBill(), PaymentMethod.Cheque, BillType.CashRecieveBill));
        c.setCompanyCancelSlip(calTot(w, new CancelledBill(), PaymentMethod.Slip, BillType.CashRecieveBill));

        c.setAgentCash(calTot(w, new BilledBill(), PaymentMethod.Cash, BillType.AgentPaymentReceiveBill));
        c.setAgentCheque(calTot(w, new BilledBill(), PaymentMethod.Cheque, BillType.AgentPaymentReceiveBill));
        c.setAgentSlip(calTot(w, new BilledBill(), PaymentMethod.Slip, BillType.AgentPaymentReceiveBill));

        c.setAgentCancelCash(calTot(w, new CancelledBill(), PaymentMethod.Cash, BillType.AgentPaymentReceiveBill));
        c.setAgentCancelCheque(calTot(w, new CancelledBill(), PaymentMethod.Cheque, BillType.AgentPaymentReceiveBill));
        c.setAgentCancelSlip(calTot(w, new CancelledBill(), PaymentMethod.Slip, BillType.AgentPaymentReceiveBill));

        setInwardPaymentFields(c, w, false);
    }

    double calTot(WebUser w, Bill bill, PaymentMethod paymentMethod, BillType billType) {
        String sql;
        Map temMap = new HashMap();

        sql = "select b from Bill b  where b.retired=false and type(b)=:bill and b.creater=:web and "
                + "b.paymentMethod= :pm "
                + " and b.billType= :billTp and b.createdAt between :fromDate and :toDate";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTp", billType);
        temMap.put("pm", paymentMethod);
        temMap.put("bill", bill.getClass());
        temMap.put("web", w);
        List<Bill> bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        double tot = 0;
        for (Bill b : bills) {
            tot += b.getNetTotal();
        }
        return tot;
    }

    private double calTot(WebUser w, Bill bill, PaymentMethod paymentMethod, List<BillType> billTypes) {
        String sql = "select b from Bill b  where b.retired=false and type(b)=:bill and b.creater=:web and "
                + "b.paymentMethod= :pm "
                + " and b.billType in :billTps and b.createdAt between :fromDate and :toDate";
        Map temMap = new HashMap();
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTps", billTypes);
        temMap.put("pm", paymentMethod);
        temMap.put("bill", bill.getClass());
        temMap.put("web", w);
        List<Bill> bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        double tot = 0;
        for (Bill b : bills) {
            tot += b.getNetTotal();
        }
        return tot;
    }

    public void setCashierDatas(List<CashierSummeryData> cashierDatas) {
        this.cashierDatas = cashierDatas;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public double getFinalCashTot() {
        return finalCashTot;
    }

    public double getFinalCashTotOwn() {
        finalCashTot = 0.0;
        for (CashierSummeryData s : getCashierDatasOwn()) {
            finalCashTot += s.getNetCash();
        }
        return finalCashTot;
    }

    public void setFinalCashTot(double finalCashTot) {
        this.finalCashTot = finalCashTot;
    }

    public double getFinalCreditTot() {
        return finalCreditTot;
    }

    public double getFinalCreditTotOwn() {
        finalCreditTot = 0.0;
        for (CashierSummeryData s : getCashierDatasOwn()) {
            finalCreditTot += s.getNetCredit();
        }
        return finalCreditTot;
    }

    public void setFinalCreditTot(double finalCreditTot) {
        this.finalCreditTot = finalCreditTot;
    }

    public double getFinalCardTot() {
        return finalCardTot;
    }

    public double getFinalCreditCardTotOwn() {
        finalCardTot = 0.0;
        for (CashierSummeryData s : getCashierDatasOwn()) {
            finalCardTot += s.getNetCreditCard();
        }

        return finalCardTot;
    }

    public void setFinalCardTot(double finalCardTot) {
        this.finalCardTot = finalCardTot;
    }

    public CashierSummeryData getCurrent() {
        if (current == null) {
            current = new CashierSummeryData();
        }
        return current;
    }

    public void setCurrent(CashierSummeryData current) {
        this.current = current;
    }

    public WebUser getCurrentCashier() {
        if (currentCashier == null) {
            currentCashier = new WebUser();
        }
        return currentCashier;
    }

    private void setCashierData() {
        current = null;

        getCurrent().setCasheir(getCurrentCashier());
        findSummery(getCurrent(), getCurrentCashier());
    }

    public void setCurrentCashier(WebUser currentCashier) {
        this.currentCashier = currentCashier;
        setCashierData();
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public double getFinalSlipTot() {
        return finalSlipTot;
    }

    public double getFinalSlipTotOwn() {
        finalSlipTot = 0.0;
        for (CashierSummeryData s : getCashierDatasOwn()) {
            finalSlipTot += s.getNetSlip();
        }
        return finalSlipTot;
    }

    public void setFinalSlipTot(double finalSlipTot) {
        this.finalSlipTot = finalSlipTot;
    }

    public List<String1Value1> getDataTableDatas() {
        dataTableDatas = new ArrayList<>();
        String1Value1 tmp1 = new String1Value1();
        tmp1.setString("Final Credit Total");
        tmp1.setValue(getFinalCreditTotOwn());
        String1Value1 tmp2 = new String1Value1();
        tmp2.setString("Final Credit Card Total");
        tmp2.setValue(getFinalCreditCardTotOwn());
        String1Value1 tmp3 = new String1Value1();
        tmp3.setString("Final Cheque Total");
        tmp3.setValue(getFinalChequeTotOwn());
        String1Value1 tmp4 = new String1Value1();
        tmp4.setString("Final Slip Total");
        tmp4.setValue(getFinalSlipTotOwn());
        String1Value1 tmp5 = new String1Value1();
        tmp5.setString("Final Cash Total");
        tmp5.setValue(getFinalCashTotOwn());
        dataTableDatas.add(tmp1);
        dataTableDatas.add(tmp2);
        dataTableDatas.add(tmp3);
        dataTableDatas.add(tmp4);
        dataTableDatas.add(tmp5);
        return dataTableDatas;
    }

    // TODO(body: retention_calls_stubbed_member:calCashierData)
    public void excelLisner() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for excelLisner — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsCashierSummeryExcel() throws ParseException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsCashierSummeryExcel — see lower::lir's module docs");
    }

    public void setDataTableDatas(List<String1Value1> dataTableDatas) {
        this.dataTableDatas = dataTableDatas;
    }

    public List<WebUserBillsTotal> getWebUserBillsTotals() {
        return webUserBillsTotals;
    }

    public void setWebUserBillsTotals(List<WebUserBillsTotal> webUserBillsTotals) {
        this.webUserBillsTotals = webUserBillsTotals;
    }

    public EnumController getEnumController() {
        return enumController;
    }

    public void setEnumController(EnumController enumController) {
        this.enumController = enumController;
    }

    public String getFromReciptNo() {
        return fromReciptNo;
    }

    public void setFromReciptNo(String fromReciptNo) {
        this.fromReciptNo = fromReciptNo;
    }

    public String getToReciptNo() {
        return toReciptNo;
    }

    public void setToReciptNo(String toReciptNo) {
        this.toReciptNo = toReciptNo;
    }

    public String getHeader() {
        return header;
    }

    public void setHeader(String header) {
        this.header = header;
    }

    public int getReportCashierIndex() {
        return reportCashierIndex;
    }

    public void setReportCashierIndex(int reportCashierIndex) {
        this.reportCashierIndex = reportCashierIndex;
    }
}
