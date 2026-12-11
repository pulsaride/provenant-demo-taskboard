package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.CountedServiceType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.adapters.out.legacy.core.data.table.String1Value2;
import com.divudi.adapters.out.legacy.core.data.table.String2Value4;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.inward.InwardBhtChargeAggregationService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class InwardReportController1 implements Serializable {

    public InwardReportController1() {
    }

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date fromDate;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date toDate;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date fromDatePaid;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date toDatePaid;

    Category category;

    Item service;

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private Institution institution;

    private Institution site;

    private Institution admittingInstitution;

    private String dateBasis = "createdAt";

    private boolean outstandingOnly;

    private AdmissionStatus admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;

    private String debtorProcessedDateBasis;

    private AdmissionStatus debtorProcessedAdmissionStatus;

    private String commitmentProcessedDateBasis;

    private String reportType = "aggregate";

    private List<Bill> bills;

    private List<BillItem> debtorSettlementItems;

    private double debtorBillTotal;

    private double debtorPaidTotal;

    private double debtorOutstandingTotal;

    private List<Bill> commitmentBills;

    private double commitmentTotal;

    private double commitmentPaidTotal;

    private double commitmentBalanceTotal;

    private Date commitmentProcessedAt;

    private Map<Long, Double> commitmentPaidByBillId = new HashMap<>();

    PatientEncounter patientEncounter;

    private List<OpdService> opdServices;

    List<String1Value2> timedServices;

    List<RoomChargeInward> roomChargeInwards;

    List<String1Value2> professionals;

    List<String1Value2> professionalsPaid;

    List<String2Value4> inwardCharges;

    List<String1Value2> finalValues;

    List<BillFee> billFees;

    List<BillItem> billItems;

    List<BillItem> billItemMediciene;

    List<BillItem> billItemOutSide;

    List<BillItem> billItemAdimissionFee;

    List<BillItem> billItemGeneralIssuing;

    List<Bill> paidbyPatient;

    List<ItemRateRow> itemRateRows;

    List<Item> items;

    @Autowired
    @Lazy
    BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    BillItemFacade BillItemFacade;

    @Autowired
    @Lazy
    PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    InwardBhtChargeAggregationService chargeAggregationService;

    double billFreeGross;

    double billFeeMargin;

    double billFeeDiscount;

    double billFeeNet;

    double billfeePaidValue;

    double billItemNetValue;

    double paidbyPatientTotalValue;

    double creditPaymentTotalValue;

    double opdSrviceGross;

    double opdServiceMargin;

    double opdServiceDiscount;

    double opdServiceNetValue;

    double roomGross;

    double roomDiscount;

    double timedGross;

    double timedDiscount;

    double professionalGross;

    double professionalGrossPaid;

    double inwardGross;

    double inwardMargin;

    double inwardDiscount;

    double inwardNetValue;

    double inwardAdmissionFeeNetValue;

    double inwardMedicieneNetValue;

    double inwardGeneralIssuingNetValue;

    double inwardOutSideNetValue;

    @Inject
    PriceMatrixController priceMatrixController;

    @Inject
    SessionController sessionController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    Department department;

    @Autowired
    @Lazy
    PatientEncounterFacade patientEncounterFacade;

    @Inject
    InwardBeanController inwardBeanController;

    double admissionGross;

    double admissionDiscount;

    double admissionNetValue;

    List<String1Value2> roomTimes;

    List<CategoryTime> categoryTimes;

    List<PatientRoom> patientRooms;

    @Inject
    RoomCategoryController roomCategoryController;

    Speciality speciality;

    Staff staff;

    private static final Comparator<Bill> FINAL_BILL_ORDER = Comparator
            .comparing((Bill b) -> b.getReferenceBill() == null ? null : b.getReferenceBill().getCreatedAt(),
                    Comparator.nullsLast(Comparator.naturalOrder()))
            .thenComparing(b -> b.getReferenceBill() == null ? null : b.getReferenceBill().getId(),
                    Comparator.nullsLast(Comparator.naturalOrder()))
            .thenComparing(b -> b.getCreditCompany() == null ? null : b.getCreditCompany().getName(),
                    Comparator.nullsLast(Comparator.naturalOrder()))
            .thenComparing(Bill::getId, Comparator.nullsLast(Comparator.naturalOrder()));

    private static final Comparator<Bill> LATER_VERSION = Comparator
            .comparing(Bill::getFinalBillVersionSerial, Comparator.nullsFirst(Comparator.naturalOrder()))
            .thenComparing(Bill::getId, Comparator.nullsFirst(Comparator.naturalOrder()));

    static final String ACTIVE_ROW_LABEL = "(Active)";

    static final String BILL_PENDING_ROW_LABEL = "(Discharged - Bill Pending)";

    static final String ADMITTED_EXCLUDED_MESSAGE = "Currently admitted patients have no discharge date,"
            + " so they are not listed when the Date Basis is Discharge Date."
            + " Choose Admission Date or Payment/Bill Date to see them.";

    public void processForItemsWithInwardMatrix() {
        items = new ArrayList<>();
        itemRateRows = new ArrayList<>();
    }

    public double fetchItemForInwardMatrix(Item item) {
        if ((items == null) || (department == null)) {
            return 0;
        }
        PriceMatrix pm = priceMatrixController.fetchInwardMargin(item, item.getTotal(), department);
        if (pm == null) {
            return 0;
        }
        return (item.getTotal() * pm.getMargin()) / 100;
    }

    public void listItems() {
        items = new ArrayList<>();
        itemRateRows = new ArrayList<>();
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<ItemRateRow> getItemRateRows() {
        return itemRateRows;
    }

    public void setItemRateRows(List<ItemRateRow> itemRateRows) {
        this.itemRateRows = itemRateRows;
    }

    public List<Item> getItems() {
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }

    public Double[] fetchRoomValues() {
        HashMap hm = new HashMap();
        String sql = "SELECT"
                + " sum(pr.calculatedRoomCharge),"
                + " sum(pr.discountRoomCharge),"
                + " sum(pr.calculatedMaintainCharge), "
                + " sum(pr.discountMaintainCharge), "
                + " sum(pr.calculatedMoCharge), "
                + " sum(pr.discountMoCharge), "
                + " sum(pr.calculatedNursingCharge), "
                + " sum(pr.discountNursingCharge), "
                + " sum(pr.calculatedLinenCharge), "
                + " sum(pr.discountLinenCharge), "
                + " sum(pr.calculatedAdministrationCharge), "
                + " sum(pr.discountAdministrationCharge), "
                + " sum(pr.calculatedMedicalCareCharge), "
                + " sum(pr.discountMedicalCareCharge) "
                + " FROM PatientRoom pr "
                + " where pr.retired=false"
                //                + " and pr.patientEncounter.paymentFinalized=true "
                + " and pr.patientEncounter.dateOfDischarge between :fromDate and :toDate ";

        if (admissionType != null) {
            sql = sql + " and pr.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }

        if (paymentMethod != null) {
            sql = sql + " and pr.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and pr.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }

        hm.put("fromDate", fromDate);
        hm.put("toDate", toDate);

        Object obj[] = patientRoomFacade.findAggregateModified(sql, hm, TemporalType.TIMESTAMP);
        if (obj == null) {
            Double[] dbl = new Double[14];
            dbl[0] = 0.0;
            dbl[1] = 0.0;
            dbl[2] = 0.0;
            dbl[3] = 0.0;
            dbl[4] = 0.0;
            dbl[5] = 0.0;
            dbl[6] = 0.0;
            dbl[7] = 0.0;
            dbl[8] = 0.0;
            dbl[9] = 0.0;
            dbl[10] = 0.0;
            dbl[11] = 0.0;
            dbl[12] = 0.0;
            dbl[13] = 0.0;

            return dbl;
        } else {
            return Arrays.copyOf(obj, obj.length, Double[].class);
        }
    }

    public List<PatientRoom> fetchPatientRoomTime(Category roomCategory) {
        HashMap hm = new HashMap();
        String sql = ((((("SELECT pr " + " FROM PatientRoom pr ") + " where pr.retired=false ") + " and pr.admittedAt is not null ") + " and pr.dischargedAt is not null ") + " and pr.roomFacilityCharge.roomCategory=:cat ") + " and pr.patientEncounter.dateOfDischarge between :fromDate and :toDate ";
        if (admissionType != null) {
            sql = sql + " and pr.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and pr.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and pr.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        hm.put("cat", roomCategory);
        hm.put("fromDate", fromDate);
        hm.put("toDate", toDate);
        return patientRoomFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public List<Object[]> fetchDoctorPaymentInward() {
        HashMap hm = new HashMap();
        String sql = ((((((("Select b.paidForBillFee.staff.speciality," + " sum(b.paidForBillFee.feeValue) ") + " FROM BillItem b ") + " where b.retired=false ") + " and b.bill.billType=:bType ") + " and b.paidForBillFee.bill.patientEncounter.discharged=true ") + " and(b.paidForBillFee.bill.billType=:refType1 ") + " or b.paidForBillFee.bill.billType=:refType2 )") + " and b.paidForBillFee.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate";
        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        sql += " group by b.paidForBillFee.staff.speciality " + " order by b.paidForBillFee.staff.speciality.name ";
        hm.put("bType", BillType.PaymentBill);
        hm.put("refType1", BillType.InwardBill);
        hm.put("refType2", BillType.InwardProfessional);
        hm.put("fromDate", fromDate);
        hm.put("toDate", toDate);
        return billFeeFacade.findAggregates(sql, hm, TemporalType.TIMESTAMP);
    }

    public List<Object[]> fetchDoctorPaymentInwardModified(Date frmDate, Date tDate, boolean byDischargedDate) {
        HashMap hm = new HashMap();
        String sql = (((("Select b.staff.speciality," + " sum(b.feeValue) ") + " FROM BillFee b ") + " where (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) and b.retired=false ") + " and(b.bill.billType=:refType1 ") + " or b.bill.billType=:refType2 )";
        if (byDischargedDate) {
            sql += " and b.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate";
        } else {
            sql += " and b.createdAt between :fromDate and :toDate";
        }
        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        sql += " group by b.staff.speciality " + " order by b.staff.speciality.name ";
        hm.put("refType1", BillType.InwardBill);
        hm.put("refType2", BillType.InwardProfessional);
        hm.put("fromDate", frmDate);
        hm.put("toDate", tDate);
        return billFeeFacade.findAggregates(sql, hm, TemporalType.TIMESTAMP);
    }

    private List<Object[]> fetchDoctorPaymentInwardPaid(Date frmDate, Date tDate, boolean byDischargDate) {
        ////// // System.out.println("fetchDoctorPaymentInwardPaid");
        String sql;
        Map m = new HashMap();
        m.put("bclass", BilledBill.class);
        m.put("fd", frmDate);
        m.put("td", tDate);
        m.put("btp", BillType.PaymentBill);
        m.put("refBtp1", BillType.InwardBill);
        m.put("refBtp2", BillType.InwardProfessional);

        sql = "select bf.paidForBillFee.staff.speciality,"
                + " sum(bf.paidForBillFee.feeValue) "
                + " from BillItem bf"
                + " where bf.retired=false "
                + " and bf.bill.cancelled=false "
                + " and type(bf.bill)=:bclass"
                + " and bf.bill.billType=:btp"
                + " and (bf.paidForBillFee.bill.billType=:refBtp1"
                + " or bf.paidForBillFee.bill.billType=:refBtp2)";

//        Remove Cancelled
        sql = "select bf.paidForBillFee.staff.speciality,"
                + " sum(bf.paidForBillFee.feeValue) "
                + " from BillItem bf"
                + " where bf.retired=false "
                + " and type(bf.bill)=:bclass"
                + " and bf.bill.billType=:btp"
                + " and (bf.paidForBillFee.bill.billType=:refBtp1"
                + " or bf.paidForBillFee.bill.billType=:refBtp2)";

        if (byDischargDate) {
            sql += " and bf.paidForBillFee.bill.patientEncounter.dateOfDischarge between :fd and :td ";
        } else {
            sql += " and bf.createdAt between :fd and :td ";
        }

        if (speciality != null) {
            sql += " and bf.paidForBillFee.staff.speciality=:s ";
            m.put("s", speciality);
        }

        if (admissionType != null) {
            sql += " and bf.paidForBillFee.bill.patientEncounter.admissionType=:admTp ";
            m.put("admTp", admissionType);
        }
        if (paymentMethod != null) {
            sql += " and bf.paidForBillFee.bill.patientEncounter.paymentMethod=:pm";
            m.put("pm", paymentMethod);
        }
        if (institution != null) {
            sql += " and bf.paidForBillFee.bill.patientEncounter.creditCompany=:cd";
            m.put("cd", institution);
        }

        sql += " group by bf.paidForBillFee.staff.speciality "
                + " order by bf.paidForBillFee.staff.speciality.name ";

        ////// // System.out.println("sql = " + sql);
        ////// // System.out.println("m = " + m);
        return getBillFeeFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    public void createDoctorPaymentInward(Date frmDate, Date tDate, boolean byDischargedDate) {
        ////// // System.out.println("createDoctorPaymentInward");
        professionals = new ArrayList<>();
        professionalGross = 0;
        List<Object[]> list = fetchDoctorPaymentInwardModified(frmDate, tDate, byDischargedDate);
        for (Object[] obj : list) {
            Speciality sp = (Speciality) obj[0];
            double dbl = (Double) obj[1];

            String1Value2 string1Value2 = new String1Value2();
            string1Value2.setSpeciality(sp);
            string1Value2.setString(sp.getName());
            string1Value2.setValue1(dbl);

            professionalGross += string1Value2.getValue1();

            professionals.add(string1Value2);

        }
    }

    public void createDoctorPaymentInwardPaid(Date frmDate, Date tDate, boolean byDischargedDate) {
        professionalsPaid = new ArrayList<>();
        professionalGrossPaid = 0;
        ////// // System.out.println("frmDate = " + frmDate);
        ////// // System.out.println("tDate = " + tDate);
        List<Object[]> list = fetchDoctorPaymentInwardPaid(frmDate, tDate, byDischargedDate);
        for (Object[] obj : list) {
            Speciality sp = (Speciality) obj[0];
            double dbl = (Double) obj[1];

            String1Value2 string1Value2 = new String1Value2();
            string1Value2.setSpeciality(sp);
            string1Value2.setString(sp.getName());
            string1Value2.setValue1(dbl);

            professionalGrossPaid += string1Value2.getValue1();

            professionalsPaid.add(string1Value2);

        }
    }

    public List<String1Value2> getProfessionalsPaid() {
        return professionalsPaid;
    }

    public void setProfessionalsPaid(List<String1Value2> professionalsPaid) {
        this.professionalsPaid = professionalsPaid;
    }

    public double getProfessionalGrossPaid() {
        return professionalGrossPaid;
    }

    public void setProfessionalGrossPaid(double professionalGrossPaid) {
        this.professionalGrossPaid = professionalGrossPaid;
    }

    public void createTimedService() {
        HashMap hm = new HashMap();
        String sql = "SELECT i.item,"
                + " sum(i.serviceValue),"
                + " sum(i.discount) "
                + " FROM PatientItem i "
                + " where i.retired=false "
                + " and i.patientEncounter.discharged=true "
                + " and i.patientEncounter.dateOfDischarge between :fd and :td  ";
        hm.put("fd", fromDate);
        hm.put("td", toDate);

        if (admissionType != null) {
            sql = sql + " and i.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);

        }

        if (paymentMethod != null) {
            sql = sql + " and i.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and i.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }

        sql += " group by i.item "
                + " order by i.item.name";

        List<Object[]> results = billFeeFacade.findAggregates(sql, hm, TemporalType.TIMESTAMP);

        if (results == null) {
            return;
        }

        timedServices = new ArrayList<>();
        for (Object[] obj : results) {
            String1Value2 row = new String1Value2();
            Item item = (Item) obj[0];
            row.setString(item.getName());
            row.setValue1((double) obj[1]);
            row.setValue2((double) obj[2]);

            timedGross += row.getValue1();
            timedDiscount += row.getValue2();
            timedServices.add(row);
        }
    }

    public double fetchAdmissionFeeDiscount() {
        HashMap hm = new HashMap();
        hm.put("inwTp", InwardChargeType.AdmissionFee);
        hm.put("btp", BillType.InwardFinalBill);
        String sql = ((((("SELECT  sum(i.discount)" + " FROM BillItem i join PatientEncounter pe on i.bill.id=pe.finalBill.id") + " where i.retired=false") + " and i.inwardChargeType=:inwTp") + " and i.bill.billType=:btp ") + " and pe.discharged=true ") + " and pe.dateOfDischarge between :fd and :td  ";
        if (admissionType != null) {
            sql = sql + " and pe.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and pe.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and pe.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        hm.put("fd", fromDate);
        hm.put("td", toDate);
        return billFeeFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_shadowed_type_name)
    public void calAdmissionFee() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calAdmissionFee — see lower::lir's module docs");
    }

    public double fetchOutSideFee() {
        HashMap hm = new HashMap();
        hm.put("btp", BillType.InwardOutSideBill);
        String sql = (((("SELECT  sum(i.netTotal)" + " FROM Bill i ") + " where i.retired=false") + " and i.billType=:btp ") + " and i.patientEncounter.discharged=true ") + " and i.patientEncounter.dateOfDischarge between :fd and :td  ";
        if (admissionType != null) {
            sql = sql + " and i.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and i.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and i.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        hm.put("fd", fromDate);
        hm.put("td", toDate);
        return billFeeFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double fetchAdmissionFee() {
        HashMap hm = new HashMap();
        String sql = ((("SELECT  sum(i.admissionType.admissionFee)" + " FROM PatientEncounter i ") + " where i.retired=false ") + " and i.discharged=true ") + " and i.dateOfDischarge between :fd and :td  ";
        if (admissionType != null) {
            sql = sql + " and i.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and i.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and i.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        return billFeeFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public Double[] fetchIssue(BillType billType) {
        String sql;
        HashMap hm = new HashMap();
        sql = "SELECT  sum(b.grossValue),"
                + " sum(b.marginValue),"
                + " sum(b.discount),"
                + " sum(b.netValue) "
                + " FROM BillItem b "
                + " WHERE b.retired=false "
                + " and b.bill.billType=:btp "
                + " and b.bill.patientEncounter.discharged=true "
                + " and b.bill.patientEncounter.dateOfDischarge between :fd and :td ";

        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);

        }

        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }

        hm.put("fd", fromDate);
        hm.put("td", toDate);
        hm.put("btp", billType);

        Object obj[] = billFeeFacade.findAggregateModified(sql, hm, TemporalType.TIMESTAMP);
//        System.err.println("OBJ " + obj);
        if (obj == null) {
            Double[] dbl = new Double[4];
            dbl[0] = 0.0;
            dbl[1] = 0.0;
            dbl[2] = 0.0;
            dbl[3] = 0.0;
            return dbl;
        } else {
            return Arrays.copyOf(obj, obj.length, Double[].class);
        }
    }

    // TODO(body: retention_calls_stubbed_member:calAdmissionFee)
    public void createInwardService() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardService — see lower::lir's module docs");
    }

    private List<Object[]> calFee() {
        String sql;
        Map m = new HashMap();
        sql = ((((((((("select bf.billItem.item.category, " + " sum(bf.feeDiscount),") + " sum(bf.feeMargin),") + " sum(bf.feeGrossValue),") + " sum(bf.feeValue),") + " sum(bf.billItem.qty)") + " from BillFee bf ") + " where bf.retired=false ") + " and bf.bill.patientEncounter.discharged=true ") + " and bf.billItem.retired=false ") + " and bf.fee.feeType!=:ftp ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("ftp", FeeType.Staff);
        m.put("billType", BillType.InwardBill);
        sql = (sql + " and bf.bill.billType=:billType ") + " and bf.bill.patientEncounter.dateOfDischarge between :fd and :td ";
        if (admissionType != null) {
            sql = sql + " and bf.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bf.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bf.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql = (sql + " group by bf.billItem.item.category") + "  order by bf.billItem.item.category.name";
        return billFeeFacade.findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    private long calFee(Category category1, Bill bill) {
        String sql;
        Map m = new HashMap();
        sql = ((((((("select count(bf.billItem)" + " from BillFee bf ") + " where ") + " bf.retired=false ") + " and type(bf.bill)=:class ") + " and bf.billItem.item.category=:cat") + " and bf.billItem.retired=false ") + " and bf.bill.patientEncounter.discharged=true ") + " and bf.fee.feeType!=:ftp ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("class", bill.getClass());
        m.put("cat", category1);
        m.put("ftp", FeeType.Staff);
        m.put("billType", BillType.InwardBill);
        sql = (sql + " and bf.bill.billType=:billType and") + " bf.bill.patientEncounter.dateOfDischarge between :fd and :td ";
        if (admissionType != null) {
            sql = sql + " and bf.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bf.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bf.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        return billFeeFacade.findLongByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createOpdServiceWithoutPro() {
        List<Object[]> results = calFee();
//        PatientEncounter pe = new PatientEncounter();
//        pe.getAdmissionType();
        if (results == null) {
            return;
        }

        opdServices = new ArrayList<>();

        for (Object[] objs : results) {

            OpdService row = new OpdService();
            row.setCategory((Category) objs[0]);
            row.setDiscount((double) objs[1]);
            row.setMargin((double) objs[2]);
            row.setGrossValue((double) objs[3]);
            row.setNetValue((double) objs[4]);
            Double dbl = (Double) objs[5];

            if (dbl != null) {
                row.setCount(dbl.longValue());
            }
//            System.err.println("objs 1 = ");
//            try {
//                long billed = calFee(row.getCategory(), new BilledBill());
////                System.err.println("objs 2 = ");
//                long cancel = calFee(row.getCategory(), new CancelledBill());
////                System.err.println("objs 3 = ");
//                long ret = calFee(row.getCategory(), new RefundBill());
//                row.setCount(billed - (cancel + ret));
//            } catch (Exception e) {
//                row.setCount(0l);
//            }
            opdSrviceGross += row.getGrossValue();
            opdServiceMargin += row.getMargin();
            opdServiceDiscount += row.getDiscount();
            opdServiceNetValue += row.getNetValue();
            opdServices.add(row);

        }
    }

    public void createRoomTable() {
        roomChargeInwards = new ArrayList<>();
        Double[] dbl = fetchRoomValues();

        RoomChargeInward row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.RoomCharges);
        row.setCalculated(dbl[0]);
        row.setDiscount(dbl[1]);
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.MaintainCharges);
        row.setCalculated(dbl[2]);
        row.setDiscount(dbl[3]);
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.MOCharges);
        row.setCalculated(dbl[4]);
        row.setDiscount(dbl[5]);
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.NursingCharges);
        row.setCalculated(dbl[6]);
        row.setDiscount(dbl[7]);
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.LinenCharges);
        row.setCalculated(dbl[8]);
        row.setDiscount(dbl[9]);
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.AdministrationCharge);

        row.setCalculated(dbl[10]);
        row.setDiscount(dbl[11]);
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.MedicalCareICU);
        row.setCalculated(dbl[12]);
        row.setDiscount(dbl[13]);
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomChargeInwards.add(row);
        ///////////////
    }

    // TODO(body: retention_shadowed_type_name)
    public void bhtCreditPayments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bhtCreditPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Double totalBhtCreditPayments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for totalBhtCreditPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void opdCreditPayments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for opdCreditPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Double totalOfOpdCreditPayments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for totalOfOpdCreditPayments — see lower::lir's module docs");
    }

    public void createRoomTime() {
        Date startTime = new Date();

        categoryTimes = new ArrayList<>();

        for (RoomCategory rm : roomCategoryController.getItems()) {
            long time = 0;
            double calculated = 0;
            double added = 0;
            Calendar frm = Calendar.getInstance();
            Calendar to = Calendar.getInstance();
            Calendar ans = Calendar.getInstance();
            List<PatientRoom> list = fetchPatientRoomTime(rm);
            for (PatientRoom pt : list) {
                frm.setTime(pt.getAdmittedAt());
                to.setTime(pt.getDischargedAt());
                time += (to.getTimeInMillis() - frm.getTimeInMillis());

                added += pt.getAddedRoomCharge();
                calculated += (pt.getCalculatedRoomCharge() - pt.getAddedRoomCharge());

            }

            CategoryTime row = new CategoryTime();
            row.setRoomCategory((RoomCategory) rm);
            row.setTime(time / (1000 * 60 * 60));
            row.setCalculated(calculated);
            row.setAdded(added);
            categoryTimes.add(row);
        }
    }

    public void createRoomTime(Category cat) {
        long dbl = 0;
        Calendar frm = Calendar.getInstance();
        Calendar to = Calendar.getInstance();
        Calendar ans = Calendar.getInstance();
        patientRooms = fetchPatientRoomTime(cat);
        for (PatientRoom pt : patientRooms) {
            if (pt.getAdmittedAt() != null && pt.getDischargedAt() != null) {
                frm.setTime(pt.getAdmittedAt());
                to.setTime(pt.getDischargedAt());
                long val = (to.getTimeInMillis() - frm.getTimeInMillis());
                pt.setTmpStayedTime(val / (1000 * 60 * 60));
            }

        }
    }

    public void createBHTDiscountTable() {
        Date statTime = new Date();

        String sql;
        Map m = new HashMap();
        billItems = new ArrayList<>();
//        BillItem bi = new BillItem();
//        bi.getBill().getPatientEncounter().getBhtNo();
        sql = "select bi"
                + " from BillItem bi where "
                + " bi.bill.patientEncounter.dateOfDischarge between :fd and :td "
                + " and bi.retired=false "
                + " and type(bi.bill)=:class "
                + " and bi.bill.billType=:bt "
                + " and bi.bill.cancelled=false ";

        m.put("bt", BillType.InwardFinalBill);
        m.put("class", BilledBill.class);
        m.put("fd", fromDate);
        m.put("td", toDate);

        if (admissionType != null) {
            sql += " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);

        }

        if (paymentMethod != null) {
            sql += " and bi.bill.patientEncounter.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }

        if (institution != null) {
            sql += " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }

        if (patientEncounter != null) {
            sql += " and bi.bill.patientEncounter=:pe ";
            m.put("pe", patientEncounter);
        }

        sql += " order by bi.bill.patientEncounter.bhtNo ,bi.inwardChargeType";

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        Double[] dbl = fetchFinalBillTotals();

        inwardGross = dbl[0];
        inwardMargin = dbl[1];
        inwardDiscount = dbl[2];
        inwardNetValue = dbl[3];
    }

    public Double[] fetchFinalBillTotals() {
        String sql;
        Map m = new HashMap();
        sql = "select sum(bi.grossValue),"
                + " sum(bi.marginValue),"
                + " sum(bi.discount),"
                + " sum(bi.netValue)"
                + " from BillItem bi where "
                + " bi.bill.patientEncounter.dateOfDischarge between :fd and :td "
                + " and bi.retired=false "
                + " and type(bi.bill)=:class "
                + " and bi.bill.billType=:bt "
                + " and bi.bill.cancelled=false ";

        m.put("bt", BillType.InwardFinalBill);
        m.put("class", BilledBill.class);
        m.put("fd", fromDate);
        m.put("td", toDate);

        if (admissionType != null) {
            sql += " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }

        if (paymentMethod != null) {
            sql += " and bi.bill.patientEncounter.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }

        if (institution != null) {
            sql += " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }

        if (patientEncounter != null) {
            sql += " and bi.bill.patientEncounter=:pe ";
            m.put("pe", patientEncounter);
        }

        Object obj[] = patientRoomFacade.findAggregateModified(sql, m, TemporalType.TIMESTAMP);
        if (obj == null) {
            Double[] dbl = new Double[4];
            dbl[0] = 0.0;
            dbl[1] = 0.0;
            dbl[2] = 0.0;
            dbl[3] = 0.0;

            return dbl;
        } else {
            return Arrays.copyOf(obj, obj.length, Double[].class);
        }
    }

    public List<CategoryTime> getCategoryTimes() {
        return categoryTimes;
    }

    public void setCategoryTimes(List<CategoryTime> categoryTimes) {
        this.categoryTimes = categoryTimes;
    }

    public List<PatientRoom> getPatientRooms() {
        return patientRooms;
    }

    public void setPatientRooms(List<PatientRoom> patientRooms) {
        this.patientRooms = patientRooms;
    }

    public RoomCategoryController getRoomCategoryController() {
        return roomCategoryController;
    }

    public void setRoomCategoryController(RoomCategoryController roomCategoryController) {
        this.roomCategoryController = roomCategoryController;
    }

    public double getBillItemNetValue() {
        return billItemNetValue;
    }

    public void setBillItemNetValue(double billItemNetValue) {
        this.billItemNetValue = billItemNetValue;
    }

    public List<BillItem> getBillItemMediciene() {
        return billItemMediciene;
    }

    public void setBillItemMediciene(List<BillItem> billItemMediciene) {
        this.billItemMediciene = billItemMediciene;
    }

    public List<BillItem> getBillItemOutSide() {
        return billItemOutSide;
    }

    public void setBillItemOutSide(List<BillItem> billItemOutSide) {
        this.billItemOutSide = billItemOutSide;
    }

    public List<BillItem> getBillItemAdimissionFee() {
        return billItemAdimissionFee;
    }

    public void setBillItemAdimissionFee(List<BillItem> billItemAdimissionFee) {
        this.billItemAdimissionFee = billItemAdimissionFee;
    }

    public List<BillItem> getBillItemGeneralIssuing() {
        return billItemGeneralIssuing;
    }

    public void setBillItemGeneralIssuing(List<BillItem> billItemGeneralIssuing) {
        this.billItemGeneralIssuing = billItemGeneralIssuing;
    }

    public double getInwardAdmissionFeeNetValue() {
        return inwardAdmissionFeeNetValue;
    }

    public void setInwardAdmissionFeeNetValue(double inwardAdmissionFeeNetValue) {
        this.inwardAdmissionFeeNetValue = inwardAdmissionFeeNetValue;
    }

    public double getInwardMedicieneNetValue() {
        return inwardMedicieneNetValue;
    }

    public void setInwardMedicieneNetValue(double inwardMedicieneNetValue) {
        this.inwardMedicieneNetValue = inwardMedicieneNetValue;
    }

    public double getInwardGeneralIssuingNetValue() {
        return inwardGeneralIssuingNetValue;
    }

    public void setInwardGeneralIssuingNetValue(double inwardGeneralIssuingNetValue) {
        this.inwardGeneralIssuingNetValue = inwardGeneralIssuingNetValue;
    }

    public double getInwardOutSideNetValue() {
        return inwardOutSideNetValue;
    }

    public void setInwardOutSideNetValue(double inwardOutSideNetValue) {
        this.inwardOutSideNetValue = inwardOutSideNetValue;
    }

    public Item getService() {
        return service;
    }

    public void setService(Item service) {
        this.service = service;
    }

    public void makeNull() {
        opdSrviceGross = 0;
        opdServiceMargin = 0;
        opdServiceDiscount = 0;
        opdServiceNetValue = 0;
        roomGross = 0;
        roomDiscount = 0;
        timedGross = 0;
        timedDiscount = 0;
        professionalGross = 0;
        inwardGross = 0;
        inwardMargin = 0;
        inwardDiscount = 0;
        inwardNetValue = 0;
    }

    public void resetCreditCompanyReports() {
        institution = null;
        site = null;
        admittingInstitution = null;
        department = null;
        outstandingOnly = false;
        dateBasis = "createdAt";
        admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;
        reportType = "aggregate";
        bills = null;
        billItems = null;
        debtorSettlementItems = null;
        debtorBillTotal = 0;
        debtorPaidTotal = 0;
        debtorOutstandingTotal = 0;
        commitmentBills = null;
        debtorProcessedDateBasis = null;
        debtorProcessedAdmissionStatus = null;
        commitmentProcessedDateBasis = null;
        commitmentTotal = 0;
        commitmentPaidTotal = 0;
        commitmentBalanceTotal = 0;
        commitmentProcessedAt = null;
        commitmentPaidByBillId = new HashMap<>();
        creditPaymentTotalValue = 0;
    }

    // TODO(body: retention_calls_stubbed_member:createInwardService)
    public void process() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for process — see lower::lir's module docs");
    }

    public void processProfessionalPayment() {
        ////// // System.out.println("professinal payment bill processing");
        makeNull();

        createDoctorPaymentInward(getFromDate(), getToDate(), false);
        createDoctorPaymentInwardPaid(getFromDatePaid(), getToDatePaid(), false);

        for (String1Value2 added : professionals) {

            for (String1Value2 paid : professionalsPaid) {
                if (paid.getSpeciality().equals(added.getSpeciality())) {
                    added.setValue2(paid.getValue1());
//                    break;
                }
            }
        }
    }

    public void processProfessionalPaymentByDischargedDate() {
        makeNull();

        createDoctorPaymentInward(getFromDate(), getToDate(), true);
        createDoctorPaymentInwardPaid(getFromDatePaid(), getToDatePaid(), true);

        for (String1Value2 added : professionals) {

            for (String1Value2 paid : professionalsPaid) {
                if (paid.getSpeciality().equals(added.getSpeciality())) {
                    added.setValue2(paid.getValue1());
                    break;
                }
            }
        }
    }

    public void processRoomTime() {
        makeNull();
        createRoomTime();
    }

    public PatientEncounterFacade getPatientEncounterFacade() {
        return patientEncounterFacade;
    }

    public void setPatientEncounterFacade(PatientEncounterFacade patientEncounterFacade) {
        this.patientEncounterFacade = patientEncounterFacade;
    }

    public InwardBeanController getInwardBeanController() {
        return inwardBeanController;
    }

    public void setInwardBeanController(InwardBeanController inwardBeanController) {
        this.inwardBeanController = inwardBeanController;
    }

    public double getAdmissionGross() {
        return admissionGross;
    }

    public void setAdmissionGross(double admissionGross) {
        this.admissionGross = admissionGross;
    }

    public double getAdmissionDiscount() {
        return admissionDiscount;
    }

    public void setAdmissionDiscount(double admissionDiscount) {
        this.admissionDiscount = admissionDiscount;
    }

    public double getAdmissionNetValue() {
        return admissionNetValue;
    }

    public void setAdmissionNetValue(double admissionNetValue) {
        this.admissionNetValue = admissionNetValue;
    }

    public List<String1Value2> getRoomTimes() {
        return roomTimes;
    }

    public void setRoomTimes(List<String1Value2> roomTimes) {
        this.roomTimes = roomTimes;
    }

    private void createFinalSummeryMonth() {
        finalValues = new ArrayList<>();
        String1Value2 dd;
        dd = new String1Value2();
        dd.setString("Total Gross ");
        dd.setValue1((((inwardGross + opdSrviceGross) + roomGross) + professionalGross) + timedGross);
        finalValues.add(dd);
        dd = new String1Value2();
        dd.setString("Total Margin ");
        dd.setValue1(inwardMargin + opdServiceMargin);
        finalValues.add(dd);
        dd = new String1Value2();
        dd.setString("Total Discount ");
        dd.setValue1(((inwardDiscount + timedDiscount) + roomDiscount) + opdServiceDiscount);
        finalValues.add(dd);
        dd = new String1Value2();
        dd.setString("Total Net ");
        Double tmp = (((inwardNetValue + opdServiceNetValue) + (roomGross - roomDiscount)) + professionalGross) + (timedGross - timedDiscount);
        dd.setValue1(tmp);
        finalValues.add(dd);
    }

    public void createPaidByPatient() {
        String sql;
        Map m = new HashMap();
        sql = "SELECT b FROM Bill b "
                + " WHERE b.retired=false "
                + " and b.billType=:bty"
                + " and b.patientEncounter.dateOfDischarge between :frmd and :td";

        m.put("bty", BillType.InwardPaymentBill);
        m.put("frmd", fromDate);
        m.put("td", toDate);

        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:adty";
            m.put("adty", admissionType);
        }

        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod=:paymth";
            m.put("paymth", paymentMethod);
        }

        if (institution != null) {
            sql += " and b.patientEncounter.creditCompany=:crdcom";
            m.put("crdcom", institution);
        }

        paidbyPatient = billFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        totalofCreatePaidByPatient();
    }

    public double totalofCreatePaidByPatient() {
        String sql;
        Map m = new HashMap();
        sql = (("SELECT sum(b.netTotal) FROM Bill b " + " WHERE b.retired=false ") + " and b.billType=:bty") + " and b.patientEncounter.dateOfDischarge between :frmd and :td";
        m.put("bty", BillType.InwardPaymentBill);
        m.put("frmd", fromDate);
        m.put("td", toDate);
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:adty";
            m.put("adty", admissionType);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod=:paymth";
            m.put("paymth", paymentMethod);
        }
        if (institution != null) {
            sql += " and b.patientEncounter.creditCompany=:crdcom";
            m.put("crdcom", institution);
        }
        paidbyPatientTotalValue = billFacade.findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return paidbyPatientTotalValue;
    }

    public void createCreditPayment() {
        String sql;
        Map m = new HashMap();
        sql = (("SELECT bi FROM BillItem bi " + " WHERE bi.retired=false ") + " and bi.bill.billType=:bty") + " and bi.patientEncounter.dateOfDischarge between :frmd and :td";
        m.put("bty", BillType.CashRecieveBill);
        m.put("frmd", fromDate);
        m.put("td", toDate);
        if (admissionType != null) {
            sql += " and bi.patientEncounter.admissionType =:adty";
            m.put("adty", admissionType);
        }
        if (paymentMethod != null) {
            sql += " and bi.patientEncounter.paymentMethod=:paymth";
            m.put("paymth", paymentMethod);
        }
        if (institution != null) {
            sql += " and bi.patientEncounter.creditCompany=:crdcom";
            m.put("crdcom", institution);
        }
        billItems = BillItemFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        totalofCreateCreditPayment();
    }

    public double totalofCreateCreditPayment() {
        String sql;
        Map m = new HashMap();
        sql = (("SELECT sum(bi.netValue) FROM BillItem bi " + " WHERE bi.retired=false ") + " and bi.bill.billType=:bty") + " and bi.patientEncounter.dateOfDischarge between :frmd and :td";
        m.put("bty", BillType.CashRecieveBill);
        m.put("frmd", fromDate);
        m.put("td", toDate);
        if (admissionType != null) {
            sql += " and bi.patientEncounter.admissionType =:adty";
            m.put("adty", admissionType);
        }
        if (paymentMethod != null) {
            sql += " and bi.patientEncounter.paymentMethod=:paymth";
            m.put("paymth", paymentMethod);
        }
        if (institution != null) {
            sql += " and bi.patientEncounter.creditCompany=:crdcom";
            m.put("crdcom", institution);
        }
        creditPaymentTotalValue = BillItemFacade.findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return creditPaymentTotalValue;
    }

    public String processCategoryBillItems() {
        String sql;
        Map m = new HashMap();
        sql = "select bf "
                + " from BillFee bf "
                + " where bf.bill.patientEncounter.discharged=true "
                + " and bf.retired=false "
                + " and bf.billItem.retired=false "
                + " and bf.fee.feeType!=:ftp ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("ftp", FeeType.Staff);
        m.put("billType", BillType.InwardBill);
        sql = sql + " and bf.bill.billType=:billType and"
                + " bf.bill.patientEncounter.dateOfDischarge between :fd and :td ";
        if (admissionType != null) {
            sql = sql + " and bf.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);

        }

        if (category != null) {
            sql = sql + " and bf.billItem.item.category=:category";
            m.put("category", category);
        }

        if (paymentMethod != null) {
            sql = sql + " and bf.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and bf.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }

        sql = sql + " order by bf.bill.patientEncounter.bhtNo";
        billFees = billFeeFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);

//        PatientEncounter pe = new PatientEncounter();
//        pe.getBhtNo();
        if (billFees == null) {
            billFees = new ArrayList<>();
        }

        billFreeGross = 0.0;
        billFeeDiscount = 0.0;
        billFeeMargin = 0.0;
        billFeeNet = 0.0;

        for (BillFee f : billFees) {
            if (f.getFeeGrossValue() != null) {
                billFreeGross += f.getFeeGrossValue();
            }
            billFeeDiscount += f.getFeeDiscount();
            billFeeMargin += f.getFeeMargin();
            billFeeNet += f.getFeeValue();
        }

        return "report_income_by_caregories_and_bht";
    }

    public String processProfessionalFees() {
        String sql;
        Map m = new HashMap();
        sql = "select bf "
                + " from BillFee bf "
                + " where bf.bill.patientEncounter.discharged=true "
                + " and bf.retired=false "
                + " and bf.billItem.retired=false "
                + " and bf.fee.feeType=:ftp "
                // Collected by the doctor at billing: not a hospital payable (#17490).
                + " and (bf.collectedByDoctorAtBilling = false or bf.collectedByDoctorAtBilling is null) ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("ftp", FeeType.Staff);
        m.put("billType1", BillType.InwardBill);
        m.put("billType2", BillType.InwardProfessional);
        sql = sql + " and (bf.bill.billType=:billType1"
                + " or bf.bill.billType=:billType2)"
                + " and bf.bill.patientEncounter.dateOfDischarge between :fd and :td ";

        if (admissionType != null) {
            sql = sql + " and bf.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);

        }

        if (speciality != null) {
            sql = sql + " and bf.staff.speciality=:sp";
            m.put("sp", speciality);
        }

        if (staff != null) {
            sql = sql + " and bf.staff=:stf";
            m.put("sp", staff);
        }

        if (paymentMethod != null) {
            sql = sql + " and bf.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and bf.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }

        sql = sql + " order by bf.bill.patientEncounter.bhtNo";
        billFees = billFeeFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);

//        PatientEncounter pe = new PatientEncounter();
//        pe.getBhtNo();
//        if (billFees == null) {
//            billFees = new ArrayList<>();
//        }
//
//        billFreeGross = 0.0;
//        billFeeDiscount = 0.0;
//        billFeeMargin = 0.0;
//        billFeeNet = 0.0;
//
//        for (BillFee f : billFees) {
//            if (f.getFeeGrossValue() != null) {
//                billFreeGross += f.getFeeGrossValue();
//            }
//            billFeeDiscount += f.getFeeDiscount();
//            billFeeMargin += f.getFeeMargin();
//            billFeeNet += f.getFeeValue();
//
//        }
        Double[] dbl = totalOfProcessProfessionalFees();

        billFeeNet = dbl[0];
        billfeePaidValue = dbl[1];

        return "report_income_by_professional_fees_and_bht";
    }

    public Double[] totalOfProcessProfessionalFees() {
        String sql;
        Map m = new HashMap();
        sql = "select sum(bf.feeValue),sum(bf.paidValue) "
                + " from BillFee bf "
                + " where bf.bill.patientEncounter.discharged=true "
                + " and bf.retired=false "
                + " and bf.billItem.retired=false "
                + " and bf.fee.feeType=:ftp "
                // Collected by the doctor at billing: not a hospital payable (#17490).
                + " and (bf.collectedByDoctorAtBilling = false or bf.collectedByDoctorAtBilling is null) ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("ftp", FeeType.Staff);
        m.put("billType1", BillType.InwardBill);
        m.put("billType2", BillType.InwardProfessional);
        sql = sql + " and (bf.bill.billType=:billType1"
                + " or bf.bill.billType=:billType2)"
                + " and bf.bill.patientEncounter.dateOfDischarge between :fd and :td ";

        if (admissionType != null) {
            sql = sql + " and bf.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);

        }

        if (speciality != null) {
            sql = sql + " and bf.staff.speciality=:sp";
            m.put("sp", speciality);
        }

        if (staff != null) {
            sql = sql + " and bf.staff=:stf";
            m.put("sp", staff);
        }

        if (paymentMethod != null) {
            sql = sql + " and bf.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and bf.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }

        sql = sql + " order by bf.bill.patientEncounter.bhtNo";

        Object totalObj[] = billFeeFacade.findAggregateModified(sql, m, TemporalType.TIMESTAMP);
        if (totalObj == null) {
            Double dbl[] = new Double[2];
            dbl[0] = 0.0;
            dbl[1] = 0.0;
            return dbl;

        } else {
            return Arrays.copyOf(totalObj, totalObj.length, Double[].class);
        }
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public double getBillfeePaidValue() {
        return billfeePaidValue;
    }

    public void setBillfeePaidValue(double billfeePaidValue) {
        this.billfeePaidValue = billfeePaidValue;
    }

    public void processPatientRooms() {
        String sql;
        Map m = new HashMap();
        sql = ((("select bf " + " from PatientRoom bf ") + " where bf.patientEncounter.discharged=true ") + " and bf.retired=false") + " and bf.patientEncounter.dateOfDischarge between :fd and :td ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        if (admissionType != null) {
            sql = sql + " and bf.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bf.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bf.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bf.patientEncounter.bhtNo";
        patientRooms = patientRoomFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        if (billFees == null) {
            billFees = new ArrayList<>();
        }
    }

    public void processInwardCharges() {
        processInwardChargesAdmissionFee();
        processInwardChargesMediceine();
        processInwardChargesGeneralIssuing();
        processInwardChargesOutSideCharges();
    }

    public void processInwardChargesAdmissionFee() {
        String sql;
        Map m = new HashMap();
        sql = ((((("select bi " + " from BillItem bi ") + " where bi.bill.patientEncounter.discharged=true ") + " and bi.retired=false") + " and bi.bill.patientEncounter.dateOfDischarge between :fd and :td ") + " and bi.bill.billType=:bty") + " and bi.inwardChargeType=:inwty";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bty", BillType.InwardFinalBill);
        m.put("inwty", InwardChargeType.AdmissionFee);
        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bi.bill.patientEncounter.bhtNo";
        billItemAdimissionFee = BillItemFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        totalOfProcessInwardChargesAdmissionFee();
        if (billFees == null) {
            billFees = new ArrayList<>();
        }
    }

    public double totalOfProcessInwardChargesAdmissionFee() {
        String sql;
        Map m = new HashMap();
        sql = ((((("select sum(bi.netValue) " + " from BillItem bi ") + " where bi.bill.patientEncounter.discharged=true ") + " and bi.retired=false") + " and bi.bill.patientEncounter.dateOfDischarge between :fd and :td ") + " and bi.bill.billType=:bty") + " and bi.inwardChargeType=:inwty";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bty", BillType.InwardFinalBill);
        m.put("inwty", InwardChargeType.AdmissionFee);
        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bi.bill.patientEncounter.bhtNo";
        inwardAdmissionFeeNetValue = BillItemFacade.findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return inwardAdmissionFeeNetValue;
    }

    public void processInwardChargesMediceine() {
        String sql;
        Map m = new HashMap();
        sql = ((((("select bi " + " from BillItem bi ") + " where bi.bill.patientEncounter.discharged=true ") + " and bi.retired=false") + " and bi.bill.patientEncounter.dateOfDischarge between :fd and :td ") + " and bi.bill.billType=:bty") + " and bi.inwardChargeType=:inwty";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bty", BillType.PharmacyBhtPre);
        m.put("inwty", InwardChargeType.Medicine);
        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bi.bill.patientEncounter.bhtNo";
        billItemMediciene = BillItemFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        totalOfProcessInwardChargesMediceine();
        if (billFees == null) {
            billFees = new ArrayList<>();
        }
    }

    public double totalOfProcessInwardChargesMediceine() {
        String sql;
        Map m = new HashMap();
        sql = ((((("select sum(bi.netValue) " + " from BillItem bi ") + " where bi.bill.patientEncounter.discharged=true ") + " and bi.retired=false") + " and bi.bill.patientEncounter.dateOfDischarge between :fd and :td ") + " and bi.bill.billType=:bty") + " and bi.inwardChargeType=:inwty";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bty", BillType.PharmacyBhtPre);
        m.put("inwty", InwardChargeType.Medicine);
        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bi.bill.patientEncounter.bhtNo";
        inwardMedicieneNetValue = BillItemFacade.findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return inwardMedicieneNetValue;
    }

    public void processInwardChargesGeneralIssuing() {
        String sql;
        Map m = new HashMap();
        sql = ((((("select bi " + " from BillItem bi ") + " where bi.bill.patientEncounter.discharged=true ") + " and bi.retired=false") + " and bi.bill.patientEncounter.dateOfDischarge between :fd and :td ") + " and bi.bill.billType=:bty") + " and bi.inwardChargeType=:inwty";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bty", BillType.StoreBhtPre);
        m.put("inwty", InwardChargeType.GeneralIssuing);
        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bi.bill.patientEncounter.bhtNo";
        billItemGeneralIssuing = BillItemFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        totalOfProcessInwardChargesIssuing();
        if (billFees == null) {
            billFees = new ArrayList<>();
        }
    }

    public double totalOfProcessInwardChargesIssuing() {
        String sql;
        Map m = new HashMap();
        sql = ((((("select sum(bi.netValue) " + " from BillItem bi ") + " where bi.bill.patientEncounter.discharged=true ") + " and bi.retired=false") + " and bi.bill.patientEncounter.dateOfDischarge between :fd and :td ") + " and bi.bill.billType=:bty") + " and bi.inwardChargeType=:inwty";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bty", BillType.StoreBhtPre);
        m.put("inwty", InwardChargeType.GeneralIssuing);
        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bi.bill.patientEncounter.bhtNo";
        inwardGeneralIssuingNetValue = BillItemFacade.findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return inwardGeneralIssuingNetValue;
    }

    public void processInwardChargesOutSideCharges() {
        String sql;
        Map m = new HashMap();
        sql = (((("select bi " + " from BillItem bi ") + " where bi.bill.patientEncounter.discharged=true ") + " and bi.retired=false") + " and bi.bill.patientEncounter.dateOfDischarge between :fd and :td ") + " and bi.bill.billType=:bty";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bty", BillType.InwardOutSideBill);
        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bi.bill.patientEncounter.bhtNo";
        billItemOutSide = BillItemFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        totalOfProcessInwardChargesOutSideCharges();
        if (billFees == null) {
            billFees = new ArrayList<>();
        }
    }

    public double totalOfProcessInwardChargesOutSideCharges() {
        String sql;
        Map m = new HashMap();
        sql = (((("select sum(bi.netValue) " + " from BillItem bi ") + " where bi.bill.patientEncounter.discharged=true ") + " and bi.retired=false") + " and bi.bill.patientEncounter.dateOfDischarge between :fd and :td ") + " and bi.bill.billType=:bty";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bty", BillType.InwardOutSideBill);
        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }
        sql += " order by bi.bill.patientEncounter.bhtNo";
        inwardOutSideNetValue = BillItemFacade.findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return inwardOutSideNetValue;
    }

    public List<String1Value2> getTimedServices() {
        return timedServices;
    }

    public void setTimedServices(List<String1Value2> timedServices) {
        this.timedServices = timedServices;
    }

    public List<RoomChargeInward> getRoomChargeInwards() {
        return roomChargeInwards;
    }

    public void setRoomChargeInwards(List<RoomChargeInward> roomChargeInwards) {
        this.roomChargeInwards = roomChargeInwards;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public String getDateBasis() {
        return dateBasis;
    }

    public void setDateBasis(String dateBasis) {
        this.dateBasis = dateBasis;
    }

    public Institution getAdmittingInstitution() {
        return admittingInstitution;
    }

    public void setAdmittingInstitution(Institution admittingInstitution) {
        this.admittingInstitution = admittingInstitution;
    }

    public boolean isOutstandingOnly() {
        return outstandingOnly;
    }

    public void setOutstandingOnly(boolean outstandingOnly) {
        this.outstandingOnly = outstandingOnly;
    }

    public AdmissionStatus getAdmissionStatus() {
        return admissionStatus;
    }

    public void setAdmissionStatus(AdmissionStatus admissionStatus) {
        this.admissionStatus = admissionStatus;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public List<BillItem> getDebtorSettlementItems() {
        return debtorSettlementItems;
    }

    public void setDebtorSettlementItems(List<BillItem> debtorSettlementItems) {
        this.debtorSettlementItems = debtorSettlementItems;
    }

    private String resolveDateField(String basis, String defaultField, String encounterAlias) {
        return resolveDateField(basis, defaultField, encounterAlias, null);
    }

    private String resolveDateField(String basis, String defaultField, String encounterAlias, String finalBillCreatedAtField) {
        if ("dischargeDate".equals(basis)) {
            return encounterAlias + ".dateOfDischarge";
        } else {
            if ("admissionDate".equals(basis)) {
                return encounterAlias + ".dateOfAdmission";
            } else {
                if ("finalBillCreatedAt".equals(basis) && (finalBillCreatedAtField != null)) {
                    return finalBillCreatedAtField;
                }
            }
        }
        return defaultField;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public double getDebtorBillTotal() {
        return debtorBillTotal;
    }

    public double getDebtorPaidTotal() {
        return debtorPaidTotal;
    }

    public double getDebtorOutstandingTotal() {
        return debtorOutstandingTotal;
    }

    public List<Bill> getCommitmentBills() {
        return commitmentBills;
    }

    public double getCommitmentPaidTotal() {
        return commitmentPaidTotal;
    }

    public double getCommitmentBalanceTotal() {
        return commitmentBalanceTotal;
    }

    public Date getCommitmentProcessedAt() {
        return commitmentProcessedAt;
    }

    public double getCommitmentPaid(Bill commitmentBill) {
        if (commitmentBill == null || commitmentBill.getId() == null) {
            return 0;
        }
        Double paid = commitmentPaidByBillId.get(commitmentBill.getId());
        return paid == null ? 0 : paid;
    }

    public double getCommitmentBalance(Bill commitmentBill) {
        if (commitmentBill == null) {
            return 0;
        }
        return commitmentBill.getNetTotal() - getCommitmentPaid(commitmentBill);
    }

    public double getCommitmentTotal() {
        return commitmentTotal;
    }

    public List<OpdService> getOpdServices() {
        return opdServices;
    }

    public void setOpdServices(List<OpdService> opdServices) {
        this.opdServices = opdServices;
    }

    public List<String1Value2> getProfessionals() {
        return professionals;
    }

    public void setProfessionals(List<String1Value2> professionals) {
        this.professionals = professionals;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public List<String2Value4> getInwardCharges() {
        return inwardCharges;
    }

    public void setInwardCharges(List<String2Value4> inwardCharges) {
        this.inwardCharges = inwardCharges;
    }

    public PatientRoomFacade getPatientRoomFacade() {
        return patientRoomFacade;
    }

    public void setPatientRoomFacade(PatientRoomFacade patientRoomFacade) {
        this.patientRoomFacade = patientRoomFacade;
    }

    public double getOpdSrviceGross() {
        return opdSrviceGross;
    }

    public void setOpdSrviceGross(double opdSrviceGross) {
        this.opdSrviceGross = opdSrviceGross;
    }

    public double getOpdServiceMargin() {
        return opdServiceMargin;
    }

    public void setOpdServiceMargin(double opdServiceMargin) {
        this.opdServiceMargin = opdServiceMargin;
    }

    public double getOpdServiceDiscount() {
        return opdServiceDiscount;
    }

    public void setOpdServiceDiscount(double opdServiceDiscount) {
        this.opdServiceDiscount = opdServiceDiscount;
    }

    public double getRoomGross() {
        return roomGross;
    }

    public void setRoomGross(double roomGross) {
        this.roomGross = roomGross;
    }

    public double getRoomDiscount() {
        return roomDiscount;
    }

    public void setRoomDiscount(double roomDiscount) {
        this.roomDiscount = roomDiscount;
    }

    public double getTimedGross() {
        return timedGross;
    }

    public void setTimedGross(double timedGross) {
        this.timedGross = timedGross;
    }

    public double getTimedDiscount() {
        return timedDiscount;
    }

    public void setTimedDiscount(double timedDiscount) {
        this.timedDiscount = timedDiscount;
    }

    public double getProfessionalGross() {
        return professionalGross;
    }

    public void setProfessionalGross(double professionalGross) {
        this.professionalGross = professionalGross;
    }

    public double getInwardGross() {
        return inwardGross;
    }

    public void setInwardGross(double inwardGross) {
        this.inwardGross = inwardGross;
    }

    public double getInwardMargin() {
        return inwardMargin;
    }

    public void setInwardMargin(double inwardMargin) {
        this.inwardMargin = inwardMargin;
    }

    public double getInwardDiscount() {
        return inwardDiscount;
    }

    public void setInwardDiscount(double inwardDiscount) {
        this.inwardDiscount = inwardDiscount;
    }

    public List<Bill> getPaidbyPatient() {
        return paidbyPatient;
    }

    public void setPaidbyPatient(List<Bill> paidbyPatient) {
        this.paidbyPatient = paidbyPatient;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public double getPaidbyPatientTotalValue() {
        return paidbyPatientTotalValue;
    }

    public void setPaidbyPatientTotalValue(double paidbyPatientTotalValue) {
        this.paidbyPatientTotalValue = paidbyPatientTotalValue;
    }

    public double getCreditPaymentTotalValue() {
        return creditPaymentTotalValue;
    }

    public void setCreditPaymentTotalValue(double creditPaymentTotalValue) {
        this.creditPaymentTotalValue = creditPaymentTotalValue;
    }

    public double getOpdServiceNetValue() {
        return opdServiceNetValue;
    }

    public void setOpdServiceNetValue(double opdServiceNetValue) {
        this.opdServiceNetValue = opdServiceNetValue;
    }

    public double getInwardNetValue() {
        return inwardNetValue;
    }

    public void setInwardNetValue(double inwardNetValue) {
        this.inwardNetValue = inwardNetValue;
    }

    public BillItemFacade getBillItemFacade() {
        return BillItemFacade;
    }

    public void setBillItemFacade(BillItemFacade BillItemFacade) {
        this.BillItemFacade = BillItemFacade;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public List<BillFee> getBillFees() {
        return billFees;
    }

    public void setBillFees(List<BillFee> billFees) {
        this.billFees = billFees;
    }

    public double getBillFreeGross() {
        return billFreeGross;
    }

    public void setBillFreeGross(double billFreeGross) {
        this.billFreeGross = billFreeGross;
    }

    public double getBillFeeMargin() {
        return billFeeMargin;
    }

    public void setBillFeeMargin(double billFeeMargin) {
        this.billFeeMargin = billFeeMargin;
    }

    public double getBillFeeDiscount() {
        return billFeeDiscount;
    }

    public void setBillFeeDiscount(double billFeeDiscount) {
        this.billFeeDiscount = billFeeDiscount;
    }

    public double getBillFeeNet() {
        return billFeeNet;
    }

    public void setBillFeeNet(double billFeeNet) {
        this.billFeeNet = billFeeNet;
    }

    public List<String1Value2> getFinalValues() {
        return finalValues;
    }

    public void setFinalValues(List<String1Value2> finalValues) {
        this.finalValues = finalValues;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Date getFromDatePaid() {
        if (fromDatePaid == null) {
            fromDatePaid = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDatePaid;
    }

    public void setFromDatePaid(Date fromDatePaid) {
        this.fromDatePaid = fromDatePaid;
    }

    public Date getToDatePaid() {
        if (toDatePaid == null) {
            toDatePaid = CommonFunctions.getEndOfDay(new Date());
        }
        return toDatePaid;
    }

    public void setToDatePaid(Date toDatePaid) {
        this.toDatePaid = toDatePaid;
    }

    private List<Bill> findCreditCompanyCommitmentBills() {
        return findCreditCompanyCommitmentBills(false);
    }

    private List<Bill> findCreditCompanyCommitmentBills(boolean commitmentReport) {
        HashMap hm = new HashMap();
        // Bill.billDate is @Temporal(DATE), so a From/To with a time of day cannot
        // filter on it. Legacy backfilled commitment bills may have no final bill;
        // their billTime carries the discharge/final bill time instead.
        String paymentDateField = commitmentReport ? "coalesce(fb.createdAt, b.billTime)" : "b.billDate";
        // dateBasis is shared with other reports on this session bean; for the commitment
        // report a leftover "finalBillCreatedAt" must also tolerate a null final bill.
        String dateField = resolveDateField(dateBasis, paymentDateField, "b.patientEncounter",
                commitmentReport ? paymentDateField : "fb.createdAt");
        // LEFT JOIN (not the implicit b.referenceBill.* path used elsewhere) so a
        // commitment bill with no final bill reference isn't dropped by an inner join -
        // see the FINAL_BILL_ORDER comment below for why that matters here.
        String sql = "Select b from Bill b LEFT JOIN b.referenceBill fb "
                + " where b.retired=false "
                + " and (b.cancelled=false or b.cancelled is null) "
                + " and (fb is null or (fb.retired=false and (fb.cancelled=false or fb.cancelled is null))) "
                + " and b.billTypeAtomic=:bta "
                + " and " + dateField + " between :frm and :to ";

        if (institution != null) {
            sql += " and b.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        if (admittingInstitution != null) {
            sql += " and b.patientEncounter.institution=:ins ";
            hm.put("ins", admittingInstitution);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site=:site ";
            hm.put("site", site);
        }
        if (department != null) {
            sql += " and b.patientEncounter.department=:dept ";
            hm.put("dept", department);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod=:pm ";
            hm.put("pm", paymentMethod);
        }

        sql += " order by b.creditCompany.name, b.billDate ";

        hm.put("bta", BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);
        hm.put("frm", getFromDate());
        hm.put("to", getToDate());

        List<Bill> found = billFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
        if (found == null) {
            return new ArrayList<>();
        }
        if (commitmentReport) {
            found = keepEffectiveFinalBillVersionOnly(found);
        }
        // Sorted in Java: ordering on b.referenceBill in JPQL would inner-join it
        // and drop any commitment bill without a final bill. Creation order, not
        // the deptId string, which would put .../194/... before .../2/...
        found.sort(FINAL_BILL_ORDER);
        return found;
    }

    // TODO(body: retention_shadowed_type_name)
    public void inwardCreditCompanyDebtors() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for inwardCreditCompanyDebtors — see lower::lir's module docs");
    }

    private void addSyntheticDebtorRow(PatientEncounter pe, double chargeTotal, List<BillTypeAtomic> ccPaymentTypes, List<BillTypeAtomic> paymentAndDepositTypes, String label, Date rowDate) {
        String ccPaidSql = (("Select sum(b.netTotal) from Bill b" + " where b.retired=false") + " and b.patientEncounter=:pe") + " and b.billTypeAtomic in :ccPaymentTypes";
        HashMap<String, Object> ccPaidParams = new HashMap<>();
        ccPaidParams.put("pe", pe);
        ccPaidParams.put("ccPaymentTypes", ccPaymentTypes);
        double ccPaid = billFacade.findDoubleByJpql(ccPaidSql, ccPaidParams);
        String depositSql = (("Select sum(b.netTotal) from Bill b" + " where b.retired=false") + " and b.patientEncounter=:pe") + " and b.billTypeAtomic in :depositTypes";
        HashMap<String, Object> depositParams = new HashMap<>();
        depositParams.put("pe", pe);
        depositParams.put("depositTypes", paymentAndDepositTypes);
        double deposited = billFacade.findDoubleByJpql(depositSql, depositParams);
        double totalPaid = ccPaid + deposited;
        double outstanding = chargeTotal - totalPaid;
        if (outstandingOnly && (outstanding <= 0.01)) {
            return;
        }
        Bill syntheticBill = new Bill();
        syntheticBill.setPatientEncounter(pe);
        syntheticBill.setPatient(pe.getPatient());
        syntheticBill.setCreditCompany(pe.getCreditCompany());
        syntheticBill.setDeptId(label);
        syntheticBill.setBillDate(rowDate);
        syntheticBill.setNetTotal(chargeTotal);
        syntheticBill.setSettledAmountBySponsor(ccPaid);
        syntheticBill.setSettledAmountByPatient(deposited);
        syntheticBill.setPaidAmount(totalPaid);
        bills.add(syntheticBill);
        debtorBillTotal += chargeTotal;
        debtorPaidTotal += totalPaid;
        debtorOutstandingTotal += outstanding;
    }

    public void inwardCreditCompanyCommitments() {
        commitmentProcessedDateBasis = dateBasis;
        commitmentBills = findCreditCompanyCommitmentBills(true);
        commitmentPaidByBillId = findCommitmentSettledAmounts(commitmentBills);
        commitmentTotal = 0;
        commitmentPaidTotal = 0;
        commitmentBalanceTotal = 0;
        for (Bill b : commitmentBills) {
            commitmentTotal += b.getNetTotal();
            commitmentPaidTotal += getCommitmentPaid(b);
            commitmentBalanceTotal += getCommitmentBalance(b);
        }
        commitmentProcessedAt = new Date();
    }

    private List<Bill> keepEffectiveFinalBillVersionOnly(List<Bill> commitmentRows) {
        Map<Long, PatientEncounter> encounters = new HashMap<>();
        for (Bill b : commitmentRows) {
            if (b.getReferenceBill() != null && b.getPatientEncounter() != null) {
                encounters.put(b.getPatientEncounter().getId(), b.getPatientEncounter());
            }
        }
        if (encounters.isEmpty()) {
            return commitmentRows;
        }

        Map<Long, List<Bill>> versionsByEncounter = new HashMap<>();
        List<PatientEncounter> pes = new ArrayList<>(encounters.values());
        int chunk = 500;
        for (int i = 0; i < pes.size(); i += chunk) {
            String jpql = "select b from Bill b "
                    + " where b.patientEncounter in :pes "
                    + " and b.billTypeAtomic=:bta "
                    + " and b.retired=false "
                    + " and (b.cancelled=false or b.cancelled is null)";
            HashMap<String, Object> params = new HashMap<>();
            params.put("pes", new ArrayList<>(pes.subList(i, Math.min(i + chunk, pes.size()))));
            params.put("bta", BillTypeAtomic.INWARD_FINAL_BILL);
            List<Bill> versions = billFacade.findByJpql(jpql, params);
            if (versions == null) {
                continue;
            }
            for (Bill v : versions) {
                versionsByEncounter.computeIfAbsent(v.getPatientEncounter().getId(), k -> new ArrayList<>()).add(v);
            }
        }

        Map<Long, Long> effectiveVersionIdByEncounter = new HashMap<>();
        for (PatientEncounter pe : pes) {
            Bill effective = selectEffectiveFinalBillVersion(pe, versionsByEncounter.get(pe.getId()));
            if (effective != null) {
                effectiveVersionIdByEncounter.put(pe.getId(), effective.getId());
            }
        }

        List<Bill> kept = new ArrayList<>();
        for (Bill b : commitmentRows) {
            if (b.getReferenceBill() == null || b.getPatientEncounter() == null) {
                kept.add(b);
                continue;
            }
            Long effectiveId = effectiveVersionIdByEncounter.get(b.getPatientEncounter().getId());
            if (effectiveId != null && effectiveId.equals(b.getReferenceBill().getId())) {
                kept.add(b);
            }
        }
        return kept;
    }

    private Bill selectEffectiveFinalBillVersion(PatientEncounter pe, List<Bill> liveVersions) {
        if (liveVersions == null || liveVersions.isEmpty()) {
            return null;
        }
        Long encounterFinalBillId = pe.getFinalBill() == null ? null : pe.getFinalBill().getId();
        Bill confirmed = null;
        Bill latestApproved = null;
        for (Bill v : liveVersions) {
            if (v.isConfirmedFinalBill() || v.getId().equals(encounterFinalBillId)) {
                if (confirmed == null || v.isConfirmedFinalBill()) {
                    confirmed = v;
                }
            }
            if (v.getApproveAt() != null
                    && (latestApproved == null || LATER_VERSION.compare(v, latestApproved) > 0)) {
                latestApproved = v;
            }
        }
        if (confirmed != null && confirmed.getApproveAt() != null) {
            return confirmed;
        }
        if (latestApproved != null) {
            return latestApproved;
        }
        return confirmed;
    }

    private Map<Long, Double> findCommitmentSettledAmounts(List<Bill> commitmentRows) {
        Map<Long, Double> paid = new HashMap<>();
        if (commitmentRows == null || commitmentRows.isEmpty()) {
            return paid;
        }
        List<BillTypeAtomic> settlementTypes =
                BillTypeAtomic.findByCountedServiceType(CountedServiceType.CREDIT_SETTLE_BY_COMPANY);
        int chunk = 500;
        for (int i = 0; i < commitmentRows.size(); i += chunk) {
            String jpql = "select bi.referenceBill.id, sum(bi.netValue) from BillItem bi "
                    + " where bi.retired=false "
                    + " and bi.referenceBill in :bills "
                    + " and bi.bill.billTypeAtomic in :types "
                    + " group by bi.referenceBill.id";
            HashMap<String, Object> params = new HashMap<>();
            params.put("bills", new ArrayList<>(commitmentRows.subList(i, Math.min(i + chunk, commitmentRows.size()))));
            params.put("types", settlementTypes);
            List<Object[]> rows = getBillItemFacade().findObjectArrayByJpql(jpql, params, TemporalType.TIMESTAMP);
            if (rows == null) {
                continue;
            }
            for (Object[] r : rows) {
                if (r[0] != null && r[1] != null) {
                    paid.put(((Number) r[0]).longValue(), ((Number) r[1]).doubleValue());
                }
            }
        }
        return paid;
    }

    public void downloadCreditCompanyDebtorsExcel() {
        exportCreditCompanyDebtors(true);
    }

    public void downloadCreditCompanyDebtorsPdf() {
        exportCreditCompanyDebtors(false);
    }

    public void downloadCreditCompanyCommitmentsExcel() {
        exportCreditCompanyCommitments(true);
    }

    public void downloadCreditCompanyCommitmentsPdf() {
        exportCreditCompanyCommitments(false);
    }

    private void exportCreditCompanyDebtors(boolean excel) {
        if (bills == null || bills.isEmpty()) {
            JsfUtil.addErrorMessage("Nothing to export. Please process the report first.");
            return;
        }
        TabularReportExporter.Align l = TabularReportExporter.Align.LEFT;
        TabularReportExporter.Align r = TabularReportExporter.Align.RIGHT;
        TabularReportExporter ex = newCreditCompanyExporter("Inpatient Credit Company Debtor Report", true, debtorProcessedDateBasis)
                .column("Commitment Bill No", 2.6f, l)
                .column("Final Bill No", 2.4f, l)
                .column("BHT No", 1.2f, l)
                .column("Patient Name", 2.2f, l)
                .column("Credit Company", 2.2f, l)
                .column("Bill Date", 1.2f, l)
                .column("Admitted", 1.2f, l)
                .column("Discharged", 1.2f, l)
                .column("Final Bill Value", 1.4f, r)
                .column("Company Commitment", 1.4f, r)
                .column("Settled by Company", 1.4f, r)
                .column("Settled by Patient", 1.4f, r)
                .column("Total Paid", 1.4f, r)
                .column("Outstanding", 1.4f, r);
        ex.filter("Admission Status", debtorProcessedAdmissionStatus == null
                ? AdmissionStatus.ANY_STATUS.getLabel() : debtorProcessedAdmissionStatus.getLabel());
        boolean hasActive = false;
        boolean hasBillPending = false;
        for (Bill b : bills) {
            PatientEncounter pe = b.getPatientEncounter();
            Bill fb = b.getReferenceBill();
            if (fb == null && ACTIVE_ROW_LABEL.equals(b.getDeptId())) {
                hasActive = true;
            }
            if (fb == null && BILL_PENDING_ROW_LABEL.equals(b.getDeptId())) {
                hasBillPending = true;
            }
            ex.row(b.getDeptId(),
                    fb == null ? "" : fb.getDeptId(),
                    pe == null ? "" : pe.getBhtNo(),
                    b.getPatient() == null || b.getPatient().getPerson() == null ? "" : b.getPatient().getPerson().getName(),
                    b.getCreditCompany() == null ? "" : b.getCreditCompany().getName(),
                    b.getBillDate(),
                    pe == null ? null : pe.getDateOfAdmission(),
                    pe == null ? null : pe.getDateOfDischarge(),
                    fb == null ? null : fb.getNetTotal(),
                    b.getNetTotal(),
                    b.getSettledAmountBySponsor(),
                    b.getSettledAmountByPatient(),
                    b.getPaidAmount(),
                    b.getNetTotal() - b.getPaidAmount());
        }
        ex.totals("Total", null, null, null, null, null, null, null, null, null,
                debtorBillTotal, null, null, debtorPaidTotal, debtorOutstandingTotal);
        ex.note("Final Bill Value is not totalled: a final bill shared by two or more credit companies appears once per company.");
        for (String note : pendingRowDateNotes(debtorProcessedDateBasis, debtorProcessedAdmissionStatus, hasActive, hasBillPending)) {
            ex.note(note);
        }
        writeExport(ex, excel, "inward_credit_company_debtors");
    }

    private void exportCreditCompanyCommitments(boolean excel) {
        if (commitmentBills == null || commitmentBills.isEmpty()) {
            JsfUtil.addErrorMessage("Nothing to export. Please process the report first.");
            return;
        }
        boolean showPaidAndRemaining = configOptionApplicationController.getBooleanValueByKey(
                "Credit Company Commitment Report - Show Paid and Remaining Columns", true);
        TabularReportExporter.Align l = TabularReportExporter.Align.LEFT;
        TabularReportExporter ex = newCreditCompanyExporter("Inpatient Credit Company Commitment Report", false, commitmentProcessedDateBasis)
                .column("No.", 0.5f, TabularReportExporter.Align.CENTER)
                .column("Final Bill No", 2.4f, l)
                .column("BHT No", 1.2f, l)
                .column("Patient Name", 2.4f, l)
                .column("Date of Discharge", 1.3f, l)
                .column("Credit Company", 2.4f, l)
                .column("Credit Company Commitment Value", 1.6f, TabularReportExporter.Align.RIGHT);
        if (showPaidAndRemaining) {
            ex.column("Paid by Credit Company", 1.4f, TabularReportExporter.Align.RIGHT)
                    .column("Remaining Commitment", 1.4f, TabularReportExporter.Align.RIGHT);
        }
        int no = 1;
        for (Bill b : commitmentBills) {
            PatientEncounter pe = b.getPatientEncounter();
            List<Object> row = new ArrayList<>(Arrays.asList(
                    String.valueOf(no++),
                    b.getReferenceBill() == null ? "" : b.getReferenceBill().getDeptId(),
                    pe == null ? "" : pe.getBhtNo(),
                    b.getPatient() == null || b.getPatient().getPerson() == null ? "" : b.getPatient().getPerson().getName(),
                    pe == null ? null : pe.getDateOfDischarge(),
                    b.getCreditCompany() == null ? "" : b.getCreditCompany().getName(),
                    b.getNetTotal()));
            if (showPaidAndRemaining) {
                row.add(getCommitmentPaid(b));
                row.add(getCommitmentBalance(b));
            }
            ex.row(row.toArray());
        }
        List<Double> totals = new ArrayList<>(Arrays.asList(null, null, null, null, null, null, commitmentTotal));
        if (showPaidAndRemaining) {
            totals.add(commitmentPaidTotal);
            totals.add(commitmentBalanceTotal);
        }
        ex.totals("Total", totals.toArray(new Double[0]));
        writeExport(ex, excel, "inward_credit_company_commitments");
    }

    static String dateBasisLabel(String dateBasis) {
        if ("dischargeDate".equals(dateBasis)) {
            return "Discharge Date";
        } else {
            if ("admissionDate".equals(dateBasis)) {
                return "Admission Date";
            } else {
                if ("finalBillCreatedAt".equals(dateBasis)) {
                    return "Final Bill Created Date";
                }
            }
        }
        return "Payment/Bill Date";
    }

    static boolean excludesCurrentlyAdmitted(String dateBasis) {
        return "dischargeDate".equals(dateBasis);
    }

    static List<String> pendingRowDateNotes(String dateBasis, AdmissionStatus admissionStatus, boolean hasActive, boolean hasBillPending) {
        List<String> notes = new ArrayList<>();
        boolean admissionBasis = "admissionDate".equals(dateBasis);
        boolean dischargeBasis = "dischargeDate".equals(dateBasis);
        if (hasActive) {
            notes.add(ACTIVE_ROW_LABEL + " rows are currently admitted patients with no final bill yet:"
                    + " Company Commitment shows running charges."
                    + (admissionBasis ? "" : " They are selected by Admission Date, not " + dateBasisLabel(dateBasis) + "."));
        }
        if (hasBillPending && !admissionBasis && !dischargeBasis) {
            notes.add(BILL_PENDING_ROW_LABEL + " rows are selected by Discharge Date, not "
                    + dateBasisLabel(dateBasis) + ": they have no final bill yet.");
        }
        boolean statusIncludesAdmitted = admissionStatus == null
                || admissionStatus == AdmissionStatus.ANY_STATUS
                || admissionStatus == AdmissionStatus.ADMITTED_BUT_NOT_DISCHARGED;
        if (excludesCurrentlyAdmitted(dateBasis) && statusIncludesAdmitted) {
            notes.add("Currently admitted patients are not included: they have no discharge date.");
        }
        return notes;
    }

    private TabularReportExporter newCreditCompanyExporter(String title, boolean withOutstandingFilter, String processedDateBasis) {
        String institutionName = sessionController.getInstitution() != null
                ? sessionController.getInstitution().getName() : "";
        String printedBy = sessionController.getLoggedUser() != null
                && sessionController.getLoggedUser().getWebUserPerson() != null
                ? sessionController.getLoggedUser().getWebUserPerson().getName() : null;
        SimpleDateFormat dtf = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        String dateBasisLabel = dateBasisLabel(processedDateBasis);
        TabularReportExporter ex = new TabularReportExporter(institutionName, title, printedBy,
                sessionController.getApplicationPreference().getShortDateFormat())
                .filter("From", dtf.format(getFromDate()))
                .filter("To", dtf.format(getToDate()))
                .filter("Date Basis", dateBasisLabel)
                .filter("Credit Company", institution == null ? "All" : institution.getName())
                .filter("Institution", admittingInstitution == null ? "All" : admittingInstitution.getName())
                .filter("Site", site == null ? "All" : site.getName())
                .filter("Department", department == null ? "All" : department.getName())
                .filter("Admission Type", admissionType == null ? "All" : admissionType.getName())
                .filter("Payment Method", paymentMethod == null ? "All" : paymentMethod.getLabel());
        if (withOutstandingFilter) {
            ex.filter("Outstanding Only", outstandingOnly ? "Yes" : "No");
        }
        return ex;
    }

    private void writeExport(TabularReportExporter ex, boolean excel, String fileNameBase) {
        try {
            if (excel) {
                ex.writeExcel(fileNameBase);
            } else {
                ex.writePdf(fileNameBase);
            }
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error generating the export: " + e.getMessage());
        }
    }

    public void inwardCreditCompanyPayments() {
        HashMap hm = new HashMap();
        String dateField = resolveDateField(dateBasis, "b.bill.createdAt", "b.patientEncounter");
        String sql = ((((("Select b from BillItem b " + " where b.retired=false ") + " and b.bill.retired=false ") + " and b.bill.billTypeAtomic in :btas ") + " and ") + dateField) + " between :frm and :to ";
        if (institution != null) {
            sql += " and b.referenceBill.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        if (admittingInstitution != null) {
            sql += " and b.patientEncounter.institution=:ins ";
            hm.put("ins", admittingInstitution);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site=:site ";
            hm.put("site", site);
        }
        if (department != null) {
            sql += " and b.patientEncounter.department=:dept ";
            hm.put("dept", department);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql += " and b.bill.paymentMethod=:pm ";
            hm.put("pm", paymentMethod);
        }
        sql += " order by b.referenceBill.creditCompany.name, b.bill.createdAt ";
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_RECEIVED);
        btas.add(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_CANCELLATION);
        hm.put("btas", btas);
        hm.put("frm", getFromDate());
        hm.put("to", getToDate());
        billItems = BillItemFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
        totalInwardCreditCompanyPayments();
    }

    public Double totalInwardCreditCompanyPayments() {
        HashMap hm = new HashMap();
        String dateField = resolveDateField(dateBasis, "b.bill.createdAt", "b.patientEncounter");
        String sql = ((((("Select sum(b.netValue) from BillItem b " + " where b.retired=false ") + " and b.bill.retired=false ") + " and b.bill.billTypeAtomic in :btas ") + " and ") + dateField) + " between :frm and :to ";
        if (institution != null) {
            sql += " and b.referenceBill.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        if (admittingInstitution != null) {
            sql += " and b.patientEncounter.institution=:ins ";
            hm.put("ins", admittingInstitution);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site=:site ";
            hm.put("site", site);
        }
        if (department != null) {
            sql += " and b.patientEncounter.department=:dept ";
            hm.put("dept", department);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql += " and b.bill.paymentMethod=:pm ";
            hm.put("pm", paymentMethod);
        }
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_RECEIVED);
        btas.add(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_CANCELLATION);
        hm.put("btas", btas);
        hm.put("frm", getFromDate());
        hm.put("to", getToDate());
        creditPaymentTotalValue = BillItemFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
        return creditPaymentTotalValue;
    }

    public class OpdService {
        PatientEncounter bht;
        Category category;
        double grossValue;
        double discount;
        double margin;
        double netValue;
        Long count;

        public Long getCount() {
            return count;
        }

        public void setCount(Long count) {
            this.count = count;
        }

        public PatientEncounter getBht() {
            return bht;
        }

        public void setBht(PatientEncounter bht) {
            this.bht = bht;
        }

        public Category getCategory() {
            return category;
        }

        public void setCategory(Category category) {
            this.category = category;
        }

        public double getGrossValue() {
            return grossValue;
        }

        public void setGrossValue(double grossValue) {
            this.grossValue = grossValue;
        }

        public double getDiscount() {
            return discount;
        }

        public void setDiscount(double discount) {
            this.discount = discount;
        }

        public double getMargin() {
            return margin;
        }

        public void setMargin(double margin) {
            this.margin = margin;
        }

        public double getNetValue() {
            return netValue;
        }

        public void setNetValue(double netValue) {
            this.netValue = netValue;
        }
    }

    public class RoomChargeInward {
        InwardChargeType inwardChargeType;
        double calculated;
        double discount;
        double addition;

        public InwardChargeType getInwardChargeType() {
            return inwardChargeType;
        }

        public void setInwardChargeType(InwardChargeType inwardChargeType) {
            this.inwardChargeType = inwardChargeType;
        }

        public double getCalculated() {
            return calculated;
        }

        public void setCalculated(double calculated) {
            this.calculated = calculated;
        }

        public double getDiscount() {
            return discount;
        }

        public void setDiscount(double discount) {
            this.discount = discount;
        }

        public double getAddition() {
            return addition;
        }

        public void setAddition(double addition) {
            this.addition = addition;
        }
    }

    public class CategoryTime {
        Category roomCategory;
        private double time;
        private double calculated;
        private double added;

        public Category getRoomCategory() {
            return roomCategory;
        }

        public void setRoomCategory(Category roomCategory) {
            this.roomCategory = roomCategory;
        }

        public double getTime() {
            return time;
        }

        public void setTime(double time) {
            this.time = time;
        }

        public double getCalculated() {
            return calculated;
        }

        public void setCalculated(double calculated) {
            this.calculated = calculated;
        }

        public double getAdded() {
            return added;
        }

        public void setAdded(double added) {
            this.added = added;
        }
    }

    public class ItemRateRow {

        public ItemRateRow() {
        }

        public ItemRateRow(Item item, double rate) {
            this.item = item;
            this.rate = rate;
        }
        Item item;
        double rate;

        public Item getItem() {
            return item;
        }

        public void setItem(Item item) {
            this.item = item;
        }

        public double getRate() {
            return rate;
        }

        public void setRate(double rate) {
            this.rate = rate;
        }
    }
}
