package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import static com.divudi.domain.core.data.DepartmentListMethod.AllDepartmentsOfLoggedInstitution;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.domain.core.data.DepartmentListMethod;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.dataStructure.ItemReorders;
import com.divudi.core.data.dataStructure.ItemTransactionSummeryRow;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Reorder;
import com.divudi.core.entity.pharmacy.StockHistory;
import com.divudi.adapters.out.legacy.core.facade.ReorderFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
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
import org.joda.time.DateTime;
import org.joda.time.Days;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class ReorderController implements Serializable {

    public ReorderController() {
    }

    @Inject
    AmpController ampController;

    @Inject
    StockController stockController;

    @Inject
    TransferRequestController transferRequestController;

    @Inject
    PharmacyController pharmacyController;

    @Inject
    SessionController sessionController;

    @Inject
    DepartmentController departmentController;

    @Inject
    ItemController itemController;

    @Inject
    PurchaseOrderRequestController purchaseOrderRequestController;

    @Autowired
    @Lazy
    ReorderFacade ejbFacade;

    @Autowired
    @Lazy
    ReorderFacade reorderFacade;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    private Reorder current;

    private List<Reorder> items = null;

    List<Reorder> departmentReorders;

    Department department;

    Department fromDepartment;

    Department toDepartment;

    Institution institution;

    Person person;

    Date fromDate;

    Date toDate;

    Date orderingDate;

    Date expectedDeliveryDate;

    Date nextDeliveryDate;

    List<Reorder> reorders;

    List<ItemReorders> itemReorders;

    List<Reorder> userSelectedReorders;

    List<Item> selectableItems;

    List<Item> userSelectedItems;

    AutoOrderMethod autoOrderMethod;

    boolean readOnly = true;

    BillType[] billTypes;

    DepartmentListMethod departmentListMethod;

    List<Reorder> reordersAvailableForSelection;

    Item item;

    Department historyDept;

    List<Item> listedItems;
    // TODO(methods_dropped_legacy_signature: onEdit)

    public String navigateReorderManagement() {
        return "/pharmacy/reorder_management?faces-redirect=true";
    }

    public void updateReorder(Reorder ro) {
        if (ro == null) {
            return;
        }
        save(ro);
    }

    public List<Reorder> fillReordersBySelectedDepartment() {
        reorders = null;
        Map m = new HashMap();
        String sql = "select r from Reorder r where r.department=:dep";
        m.put("dep", department);
        reorders = reorderFacade.findByJpql(sql, m);
        return reorders;
    }

    public List<Reorder> fillReordersBySelectedInstitution() {
        reorders = null;
        Map m = new HashMap();
        String sql = "select r from Reorder r where r.institution=:ins";
        m.put("ins", institution);
        reorders = reorderFacade.findByJpql(sql, m);
        return reorders;
    }

    public boolean isAmpHaveReorder(Amp amp, Department dept, Institution ins) {
        List<Reorder> r;
        Map m = new HashMap();
        String sql = "select r from Reorder r where r.item=:amp";
        m.put("amp", amp);

        if (dept != null) {
            sql += " and r.department=:dep";
            m.put("dep", dept);
        }

        if (ins != null) {
            sql += " and r.institution=:ins";
            m.put("ins", ins);
        }

        r = reorderFacade.findByJpql(sql, m);
        return !r.isEmpty();
    }

    public void removeReOrder(Reorder ro) {
        if (ro != null) {
            reorderFacade.remove(ro);
        }
    }

    public void createReOrdersByDepartment() {
        List<Amp> amps;
        amps = getAmpController().findItems();
        for (Amp amp : amps) {
            if (isAmpHaveReorder(amp, department, null) == false) {
                Reorder ro = new Reorder();
                ro.setDepartment(department);
                ro.setItem(amp);
                reorderFacade.create(ro);
            }
        }
    }

    public void createReOrdersByInstituion() {
        List<Amp> amps = getAmpController().findItems();
        for (Amp amp : amps) {
            if (isAmpHaveReorder(amp, null, institution) == false) {
                Reorder ro = new Reorder();
                ro.setInstitution(institution);
                ro.setItem(amp);
                reorderFacade.create(ro);
            }
        }
    }

    public void createDailyItemSummery() {
        createDailyItemSummery(item, historyDept, fromDate, toDate);
    }

    public void createDailyItemSummery(Item item, Department dept) {
        this.item = item;
        this.historyDept = dept;
        createDailyItemSummery(item, dept, fromDate, toDate);
    }

    public void createDailyItemSummery(Item item, Department dept, Date fromDate, Date toDate) {
    }

    public DepartmentListMethod getDepartmentListMethod() {
        if (departmentListMethod == null) {
            departmentListMethod = AllDepartmentsOfLoggedInstitution;
        }
        return departmentListMethod;
    }

    public void setDepartmentListMethod(DepartmentListMethod departmentListMethod) {
        this.departmentListMethod = departmentListMethod;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    public Department getFromDepartment() {
        if (fromDepartment == null) {
            fromDepartment = sessionController.getDepartment();
        }
        return fromDepartment;
    }

    public void setFromDepartment(Department fromDepartment) {
        this.fromDepartment = fromDepartment;
    }

    public boolean isReadOnly() {
        return readOnly;
    }

    public void setReadOnly(boolean readOnly) {
        this.readOnly = readOnly;
    }

    public Date getNextDeliveryDate() {
        if (nextDeliveryDate == null) {
            Calendar c = Calendar.getInstance();
            c.add(Calendar.DATE, 17);
            nextDeliveryDate = c.getTime();
        }
        return nextDeliveryDate;
    }

    public void setNextDeliveryDate(Date nextDeliveryDate) {
        this.nextDeliveryDate = nextDeliveryDate;
    }

    public Date getOrderingDate() {
        if (orderingDate == null) {
            orderingDate = new Date();
        }
        return orderingDate;
    }

    public void setOrderingDate(Date orderingDate) {
        this.orderingDate = orderingDate;
    }

    public Date getExpectedDeliveryDate() {
        if (expectedDeliveryDate == null) {
            Calendar c = Calendar.getInstance();
            c.add(Calendar.DATE, 3);
            expectedDeliveryDate = c.getTime();
        }
        return expectedDeliveryDate;
    }

    public void setExpectedDeliveryDate(Date expectedDeliveryDate) {
        this.expectedDeliveryDate = expectedDeliveryDate;
    }

    public void findDailyStockAverage() {
        findDailyStockAverage(item, historyDept, fromDate, toDate);
    }

    public void findDailyStockAverage(Item item, Department dept) {
        this.item = item;
        this.historyDept = dept;
        findDailyStockAverage(item, dept, fromDate, toDate);
    }

    public List<ItemTransactionSummeryRow> findDailyStockAverage(Item item, Department dept, Date fd, Date td) {
        String jpql;
        List<ItemTransactionSummeryRow> rows;
        jpql = "SELECT new com.divudi.core.data.dataStructure.ItemTransactionSummeryRow"
                + "(s.item, avg(s.stockQty), FUNC('DATE',s.createdAt)) "
                + " FROM StockHistory s "
                + " WHERE s.createdAt between :fd and :td "
                + " and s.item=:item ";
        Map temMap = new HashMap();
        temMap.put("fd", fd);
        temMap.put("td", td);
        temMap.put("item", item);
        if (dept != null) {
            jpql += " and s.department=:d ";
            temMap.put("d", dept);
        }
        StockHistory sh = new StockHistory();
        sh.getItem();
        sh.getStockQty();
        sh.getDepartment();
        sh.getCreatedAt();

        jpql += " group by FUNC('DATE',s.createdAt) "
                + "order by FUNC('DATE',s.createdAt)  ";

        List<Object[]> dsso = ejbFacade.findAggregates(jpql, temMap, TemporalType.DATE);

        if (dsso == null) {
            dsso = new ArrayList<>();
            //    //// // System.out.println("new list as null");
        }
        rows = new ArrayList<>();
        for (Object b : dsso) {
            ItemTransactionSummeryRow dsr = (ItemTransactionSummeryRow) b;
            rows.add(dsr);
        }
        return rows;
    }

    public List<ItemTransactionSummeryRow> findDailySale(Item item, Department dept, Date fd, Date td) {
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacySale);
        return findDailyTransactions(item, dept, fd, td, bts);
    }

    public List<ItemTransactionSummeryRow> findDailyPurchase(Item item, Department dept, Date fd, Date td) {
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacyPurchaseBill);
        bts.add(BillType.PharmacyGrnBill);
        return findDailyTransactions(item, dept, fd, td, bts);
    }

    public List<ItemTransactionSummeryRow> findDailyTransferIn(Item item, Department dept, Date fd, Date td) {
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacyTransferReceive);
        return findDailyTransactions(item, dept, fd, td, bts);
    }

    public List<ItemTransactionSummeryRow> findDailyTransferOut(Item item, Department dept, Date fd, Date td) {
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacyTransferIssue);
        return findDailyTransactions(item, dept, fd, td, bts);
    }

    public List<ItemTransactionSummeryRow> findDailyTransactions(Item item, Department dept, Date fd, Date td, List<BillType> billTypes) {
        String jpql;
        List<ItemTransactionSummeryRow> rows;
//        if (false) {
//            BillItem bi = new BillItem();
//            bi.getQty();
//            bi.getItem();
//        }
        jpql = "SELECT new com.divudi.core.data.dataStructure.ItemTransactionSummeryRow(s.item, sum(s.qty), FUNC('DATE',s.bill.createdAt)) "
                + " FROM BillItem s "
                + " WHERE s.bill.createdAt between :fd and :td "
                + " and s.item=:item ";
        Map temMap = new HashMap();
        temMap.put("fd", fd);
        temMap.put("td", td);
        temMap.put("item", item);
        if (dept != null) {
            jpql += " and s.bill.department=:d ";
            temMap.put("d", dept);
        }
        jpql += " and s.bill.billType in :bts ";
        temMap.put("bts", billTypes);
        StockHistory sh = new StockHistory();
        sh.getItem();
        sh.getStockQty();
        sh.getDepartment();
        sh.getCreatedAt();

        jpql += " group by FUNC('DATE',s.bill.createdAt) "
                + "order by FUNC('DATE',s.bill.createdAt)  ";

        List<Object[]> dsso = ejbFacade.findAggregates(jpql, temMap, TemporalType.DATE);

        if (dsso == null) {
            dsso = new ArrayList<>();
            //    //// // System.out.println("new list as null");
        }
        rows = new ArrayList<>();
        for (Object b : dsso) {
            ItemTransactionSummeryRow dsr = (ItemTransactionSummeryRow) b;
            dsr.setQuantity(Math.abs(dsr.getQuantity()));
            rows.add(dsr);
        }
        return rows;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            Calendar c = Calendar.getInstance();
            c.add(Calendar.YEAR, -1);
            fromDate = c.getTime();
//            fromDate = new Date();//request by Mr.Mahinda
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = new Date();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public BillType[] getBillTypes() {
        if (billTypes == null) {
            billTypes = new BillType[]{BillType.PharmacySale};
        }
        return billTypes;
    }

    public void setBillTypes(BillType[] billTypes) {
        this.billTypes = billTypes;
    }

    // TODO(body: retention_calls_stubbed_member:generateReorders)
    public void fillReorders() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillReorders — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateReorders)
    public void fillReordersForRequiredItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillReordersForRequiredItems — see lower::lir's module docs");
    }

    public List<Reorder> getReorders() {
        return reorders;
    }

    public void setReorders(List<Reorder> reorders) {
        this.reorders = reorders;
    }

    public List<ItemReorders> getItemReorders() {
        if (itemReorders == null) {
            itemReorders = new ArrayList<>();
        }
        return itemReorders;
    }

    public void setItemReorders(List<ItemReorders> itemReorders) {
        this.itemReorders = itemReorders;
    }

    public void listAllItems() {
        String j;
        Map m = new HashMap();
//        if (false) {
//            Reorder r = new Reorder();
//            r.getDepartment();
//            r.getRol();
//        }
        j = "select r from Reorder r where r.department=:dept ";
        m.put("dept", getDepartment());
        reordersAvailableForSelection = new ArrayList<>();
        reordersAvailableForSelection = ejbFacade.findByJpql(j, m);
        userSelectedItems = new ArrayList<>();
        selectableItems = new ArrayList<>();
        for (Reorder r : reordersAvailableForSelection) {
            double s = pharmacyBean.getItemStockQty(r.getItem(), department);
            r.setTransientStock(s);
            selectableItems.add(r.getItem());
        }
    }

    public void listItemsBelowRol() {
        String j;
        Map m = new HashMap();
//        if (false) {
//            Reorder r = new Reorder();
//            r.getDepartment();
//            r.getRol();
//        }
        j = "select r from Reorder r where r.department=:dept ";
        m.put("dept", getDepartment());
        reordersAvailableForSelection = new ArrayList<>();
        List<Reorder> lst = ejbFacade.findByJpql(j, m);
        userSelectedItems = new ArrayList<>();
        selectableItems = new ArrayList<>();
        for (Reorder r : lst) {

            double s = pharmacyBean.getItemStockQty(r.getItem(), department);
            if (r.getRol() >= s) {
                r.setTransientStock(s);
                reordersAvailableForSelection.add(r);
                selectableItems.add(r.getItem());
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:generateReorders)
    public void generateReorders() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReorders — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateReorders)
    public void generateReorders(boolean overWrite) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReorders — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateReorders)
    public void generateReorders(boolean overWrite, boolean requiredItemOnly) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReorders — see lower::lir's module docs");
    }

    public List<Department> getActiveDepartments(Institution ins, boolean includeAllInstitutionDepartmentsIfInstitutionIsNull) {
        Map<Long, Department> ds;
        ds = new HashMap<>();
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacyAdjustment);
        bts.add(BillType.PharmacyBhtPre);
        bts.add(BillType.PharmacyGrnBill);
        bts.add(BillType.PharmacyGrnReturn);
        bts.add(BillType.PharmacyIssue);
        bts.add(BillType.PharmacyPre);
        bts.add(BillType.PharmacyPurchaseBill);
        bts.add(BillType.PharmacyReturnWithoutTraising);
        bts.add(BillType.PharmacyTransferIssue);
        bts.add(BillType.PharmacySale);
        bts.add(BillType.PharmacyTransferIssue);
        bts.add(BillType.PharmacyTransferReceive);
        //// // System.out.println("bts = " + bts);
        String sql = "Select b.department from "
                + " Bill b "
                + " where b.retired=false "
                + " and b.billType in :bts "
                + " and b.createdAt between :fd and :td ";
        Map m = new HashMap();
        if (ins == null) {
            if (!includeAllInstitutionDepartmentsIfInstitutionIsNull) {
                return new ArrayList<>();
            }
        } else {
            sql += " and (b.institution=:ins or b.department.institution=:ins) ";
            m.put("ins", ins);
        }
        sql += " group by b.department";

        m.put("bts", bts);
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        List<Department> depst = departmentController.getDepartments(sql, m);

        //// // System.out.println("m = " + m);
//        if (false) {
//            Stock s = new Stock();
//            s.getDepartment();
//            s.getItemBatch().getItem().setDepartmentType(DepartmentType.Pharmacy);
//        }
        sql = "select s.department from Stock s "
                + " where s.stock > 0 "
                + " and (s.itemBatch.item.departmentType=:dt or s.itemBatch.item.departmentType is null) ";
        m = new HashMap();
        if (ins == null) {
            if (!includeAllInstitutionDepartmentsIfInstitutionIsNull) {
                return new ArrayList<>();
            }
        } else {
            sql += " and s.department.institution=:ins ";
            m.put("ins", ins);
        }
        sql += " group by s.department";

        m.put("dt", DepartmentType.Pharmacy);
        List<Department> depss = departmentController.getDepartments(sql, m);

        for (Department d : depst) {
            ds.put(d.getId(), d);
        }
        for (Department d : depss) {
            ds.put(d.getId(), d);
        }

        List<Department> deps = new ArrayList<>(ds.values());

        return deps;
    }

    private void save(Reorder ro) {
        if (ro == null) {
            return;
        }
        if (ro.getId() == null) {
            reorderFacade.create(ro);
        } else {
            reorderFacade.edit(ro);
        }
    }

    public String autoOrderByDistributor() {
        autoOrderMethod = AutoOrderMethod.ByDistributor;
        return "/pharmacy/auto_ordering_by_distributor";
    }

    public String autoOrderByRol() {
        autoOrderMethod = AutoOrderMethod.ByDistributor;
        return "/pharmacy/auto_ordering_by_items_below_rol";
    }

    public String autoOrderByAllItems() {
        autoOrderMethod = AutoOrderMethod.ByAll;
        return "/pharmacy/auto_ordering_by_all_items";
    }

    public String autoOrderByGenerics() {
        autoOrderMethod = AutoOrderMethod.ByGeneric;
        return "/pharmacy/auto_ordering_by_items_by_generic";
    }

    public List<Item> getListedItems() {
        return listedItems;
    }

    public void setListedItems(List<Item> listedItems) {
        this.listedItems = listedItems;
    }

    public List<Item> getUserSelectedItems() {
        return userSelectedItems;
    }

    public void setUserSelectedItems(List<Item> userSelectedItems) {
        this.userSelectedItems = userSelectedItems;
    }

    public void generateUserSelectedItemsFromUserSelectedReorders() {
        userSelectedItems = new ArrayList<>();
        for (Reorder r : userSelectedReorders) {
            userSelectedItems.add(r.getItem());
        }
    }

    // TODO(body: retention_calls_stubbed_member:findFirstPharmacyMovementDate)
    private void generateReorders(boolean overWrite, boolean requiredItemsOnly, DepartmentListMethod departmentListMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReorders — see lower::lir's module docs");
    }

    public Reorder findReorder(Department dept, Item item) {
        String sql;
        Map m = new HashMap();
        m.put("dept", dept);
        m.put("item", item);
        sql = "select r from Reorder r where r.department=:dept and r.item=:item";
        Reorder r = reorderFacade.findFirstByJpql(sql, m);
        if (r == null) {
            r = new Reorder();
            r.setDepartment(dept);
            r.setItem(item);
            reorderFacade.create(r);
        }
        return r;
    }

    public void saveReorders() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        for (ItemReorders ir : itemReorders) {
            for (Reorder r : ir.getReorders()) {
                reorderFacade.edit(r);
            }
        }
        JsfUtil.addSuccessMessage("Saved.");
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    public List<Item> getSelectableItems() {
        return selectableItems;
    }

    public void setSelectableItems(List<Item> selectableItems) {
        this.selectableItems = selectableItems;
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public String createPharmacyOrderRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyOrderRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generatePharmacyTransferRequestBillComponents)
    public String createPharmacyTransferRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyTransferRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addItem)
    private void generatePharmacyTransferRequestBillComponents() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePharmacyTransferRequestBillComponents — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateBillTotals)
    private void generatePharmacyOrderBillComponents() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePharmacyOrderBillComponents — see lower::lir's module docs");
    }

    public double calculateRoq(Reorder reorder) {
        int numberOfDaysToOrder = Math.max(reorder.getPurchaseCycleDurationInDays(), reorder.getLeadTimeInDays());
        return numberOfDaysToOrder * reorder.getDemandInUnitsPerDay();
    }

    public double calculateRol(Reorder reorder) {
        int numberOfDaysToOrder = Math.max(reorder.getPurchaseCycleDurationInDays(), reorder.getLeadTimeInDays());
        return numberOfDaysToOrder * reorder.getDemandInUnitsPerDay();
    }

    public int calculateLeadTime(Reorder reorder) {
        String jpql;
        Map m = new HashMap();
        DateTime dt = new DateTime();
        DateTime tfd = dt.minusMonths(reorder.getMonthsConsideredForShortTermAnalysis());
        Date fd = tfd.toDate();
        Date td = new Date();

        BillItem bi = new BillItem();
        bi.getReferanceBillItem();

        jpql = "Select b, rb "
                + " from BillItem bi "
                + " join bi.bill b "
                + " join bi.referanceBillItem rbi "
                + " join rbi.bill rb "
                + " where b.billType in :bts "
                + " and rb.billType in :rbts "
                + " and bi.item=:amp "
                + " and b.createdAt between :fd and :td "
                + " ";

        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacyOrderApprove);

        List<BillType> rbts = new ArrayList<>();
        bts.add(BillType.PharmacyGrnBill);

        m.put("bts", bts);
        m.put("rbts", rbts);
        m.put("amp", reorder.getItem());
        m.put("fd", fd);
        m.put("td", td);
        List<Object[]> obj = ejbFacade.findAggregates(jpql, m);

        if (obj == null) {
            return 7;
        }

        int count = 0;
        long differenceInMs = 0L;
        for (Object[] objc : obj) {
            Bill b = (Bill) objc[0];
            //    //// // System.out.println("b = " + b);
            Bill rf = (Bill) objc[1];
            //    //// // System.out.println("rf = " + rf);
            count++;
            //    //// // System.out.println("count = " + count);
            differenceInMs = differenceInMs + (rf.getCreatedAt().getTime() - b.getCreatedAt().getTime());
            //    //// // System.out.println("differenceInMs = " + differenceInMs);
        }

        int avgLeadTimeInDays;

        try {
            long avgLeadTimeInMs = differenceInMs / count;
            avgLeadTimeInDays = ((Long) (avgLeadTimeInMs / (1000 * 60 * 60 * 24))).intValue();
        } catch (Exception e) {
            avgLeadTimeInDays = 7;
        }
        return avgLeadTimeInDays;
    }

    public double calculateDailyDemandInUnits(Reorder reorder) {
        //    //// // System.out.println("Calculate daily demand in Units - reorder = " + reorder);
        String jpql;
        Map m = new HashMap();
        DateTime dt = new DateTime();
        DateTime tfd = dt.minusMonths(reorder.getMonthsConsideredForShortTermAnalysis());
        Date fd = tfd.toDate();
        Date td = new Date();

        List<BillType> bts = new ArrayList<>();

        jpql = "Select max(bi.bill.createdAt), min(bi.bill.createdAt), sum(bi.qty) "
                + " from BillItem bi "
                + " where bi.bill.billType in :bts "
                + " and bi.item=:amp "
                + " and bi.bill.createdAt between :fd and :td ";

        bts.add(BillType.PharmacyAdjustment);
        bts.add(BillType.PharmacyPre);
        bts.add(BillType.PharmacyBhtPre);
        bts.add(BillType.PharmacyIssue);
        bts.add(BillType.PharmacyTransferIssue);
        m.put("bts", bts);
        m.put("amp", reorder.getItem());
        m.put("fd", fd);
        m.put("td", td);
        //    //// // System.out.println("m = " + m);
        //    //// // System.out.println("jpql = " + jpql);
        Object[] obj = ejbFacade.findSingleAggregate(jpql, m);
        //    //// // System.out.println("obj = " + obj);
        if (obj == null) {
            return 14;
        }
        Date minDate;
        Date maxDate;
        double totalQty;

        try {
            //    //// // System.out.println(" obj[0] = " + obj[0]);
            minDate = (Date) obj[0];
        } catch (Exception e) {
            minDate = new Date();
        }
        try {
            //    //// // System.out.println(" obj[1] = " + obj[1]);
            maxDate = (Date) obj[1];
        } catch (Exception e) {
            maxDate = new Date();
        }
        try {
            //    //// // System.out.println(" obj[2] = " + obj[2]);
            totalQty = Math.abs((Double) obj[2]);
        } catch (Exception e) {
            totalQty = 0.0;
        }

        DateTime mind = new DateTime(minDate);
        DateTime maxd = new DateTime(maxDate);
        Days daysDiff = Days.daysBetween(mind, maxd);

        int ds = daysDiff.getDays();
        //    //// // System.out.println("ds = " + ds);
        //    //// // System.out.println("totalQty = " + totalQty);

        double dailyDemand;
        if (ds == 0) {
            ds = 1;
        }
        try {
            dailyDemand = totalQty / ds;
        } catch (Exception e) {
            dailyDemand = 1.0;
        }
        if (dailyDemand == 0.0) {
            dailyDemand = 1.0;
        }
        //    //// // System.out.println("dailyDemand = " + dailyDemand);
        return dailyDemand;
    }

    public int calculateOrderingCycleDurationInDays(Reorder reorder) {
        //    //// // System.out.println("calculating ordering cycle duration");
        String jpql;
        Map m = new HashMap();

        DateTime dt = new DateTime();
        DateTime tfd = dt.minusMonths(reorder.getMonthsConsideredForShortTermAnalysis());

        Date fd = tfd.toDate();
        Date td = new Date();

        jpql = "Select max(bi.bill.createdAt),min(bi.bill.createdAt),count(bi) "
                + " from BillItem bi "
                + " where bi.bill.billType in :bts"
                + " and bi.item=:amp "
                + " and bi.bill.createdAt between :fd and :td "
                + " group by bi.bill";

        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacyPurchaseBill);
        bts.add(BillType.PharmacyGrnBill);

        m.put("bts", bts);
        m.put("amp", reorder.getItem());
        m.put("fd", fd);
        m.put("td", td);

        //    //// // System.out.println("jpql = " + jpql);
        //    //// // System.out.println("m = " + m);
        Object[] obj = ejbFacade.findSingleAggregate(jpql, m);

        //    //// // System.out.println("obj = " + obj);
        if (obj == null) {
            return 14;
        }
        Date minDate;
        Date maxDate;
        int count;

        try {
            //    //// // System.out.println(" obj[0] = " + obj[0]);
            minDate = (Date) obj[0];
        } catch (Exception e) {
            minDate = new Date();
        }
        try {
            //    //// // System.out.println(" obj[1] = " + obj[1]);
            maxDate = (Date) obj[1];
        } catch (Exception e) {
            maxDate = new Date();
        }
        try {
            //    //// // System.out.println(" obj[2] = " + obj[2]);
            count = (int) obj[2];
        } catch (Exception e) {
            count = 1;
        }

        if (count == 0) {
            count = 1;
        }
        DateTime mind = new DateTime(minDate);
        DateTime maxd = new DateTime(maxDate);

        Days daysDiff = Days.daysBetween(maxd, mind);

        int ds = daysDiff.getDays();
        //    //// // System.out.println("ds = " + ds);
        //    //// // System.out.println("count = " + count);
        return ds / count;
    }

    public AmpController getAmpController() {
        return ampController;
    }

    public void setAmpController(AmpController ampController) {
        this.ampController = ampController;
    }

    public List<Reorder> getDepartmentReorders() {
        return departmentReorders;
    }

    public void setDepartmentReorders(List<Reorder> departmentReorders) {
        this.departmentReorders = departmentReorders;
    }

    public Reorder getCurrent() {
        return current;
    }

    public void setCurrent(Reorder current) {
        this.current = current;
    }

    public List<Reorder> getItems() {
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    public void setItems(List<Reorder> items) {
        this.items = items;
    }

    public ReorderFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ReorderFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public Department getDepartment() {
        if (department == null) {
            department = sessionController.getDepartment();
        }
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Person getPerson() {
        return person;
    }

    public void setPerson(Person person) {
        this.person = person;
    }

    public Reorder getReorder(java.lang.Long id) {
        return ejbFacade.find(id);
    }

    public ItemController getItemController() {
        return itemController;
    }

    public PurchaseOrderRequestController getPurchaseOrderRequestController() {
        return purchaseOrderRequestController;
    }

    public PharmacyController getPharmacyController() {
        return pharmacyController;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public DepartmentController getDepartmentController() {
        return departmentController;
    }

    public StockController getStockController() {
        return stockController;
    }

    public ReorderFacade getReorderFacade() {
        return reorderFacade;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Department getHistoryDept() {
        return historyDept;
    }

    public void setHistoryDept(Department historyDept) {
        this.historyDept = historyDept;
    }

    public List<Reorder> getReordersAvailableForSelection() {
        return reordersAvailableForSelection;
    }

    public void setReordersAvailableForSelection(List<Reorder> reordersAvailableForSelection) {
        this.reordersAvailableForSelection = reordersAvailableForSelection;
    }

    public List<Reorder> getUserSelectedReorders() {
        return userSelectedReorders;
    }

    public void setUserSelectedReorders(List<Reorder> userSelectedReorders) {
        this.userSelectedReorders = userSelectedReorders;
    }

    enum AutoOrderMethod {
        ByDistributor,
        ByRol,
        ByAll,
        ByGeneric,
        ;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ReorderControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
