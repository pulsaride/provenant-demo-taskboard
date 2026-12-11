package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.pharmacy.StockVarientBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StockVarientBillItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: searchBills: LazyDataModel<Bill>)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class VariantAdjustment implements Serializable {

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private StockVarientBillItemFacade stockVarientBillItemFacade;

    private Bill reportedBill;

    private Bill adjustedBill;

    private Date fromDate;

    Date toDate;

    private boolean printPreview;

    private String txtSearch;

    private List<StockVarientBillItem> stockVarientBillItems;

    @Inject
    private PharmacyController pharmacyController;
    // TODO(methods_dropped_legacy_signature: getSearchBills, setSearchBills)

    public void onlyVariantItemBySystemStock() {
        createBillComponent();
        List<StockVarientBillItem> tmp = new ArrayList<>();

        for (StockVarientBillItem i : stockVarientBillItems) {
            if (i.getSystemStock() != i.getPhysicalStock()) {
                tmp.add(i);
            }
        }
        stockVarientBillItems = tmp;
    }

    public void onlyVariantItemByCalculatedStock() {
        createBillComponent();
        List<StockVarientBillItem> tmp = new ArrayList<>();

        for (StockVarientBillItem i : stockVarientBillItems) {
            if (i.getCalCulatedStock() != i.getPhysicalStock()) {
                tmp.add(i);
            }
        }

        stockVarientBillItems = tmp;
    }

    public void clearList() {
        printPreview = false;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void Adjust() {
        getAdjustedBill().setBackwardReferenceBill(getReportedBill());
        getAdjustedBill().setDeptId(getBillNumberBean().institutionBillNumberGenerator(getReportedBill().getDepartment(), BillType.PharmacyMajorAdjustment, BillClassType.BilledBill, BillNumberSuffix.ADJ));
        getAdjustedBill().setInsId(getBillNumberBean().institutionBillNumberGenerator(getReportedBill().getInstitution(), BillType.PharmacyMajorAdjustment, BillClassType.BilledBill, BillNumberSuffix.ADJ));

        getAdjustedBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getAdjustedBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        getAdjustedBill().setCreater(getSessionController().getLoggedUser());
        getAdjustedBill().setCreatedAt(Calendar.getInstance().getTime());
        getBillFacade().create(getAdjustedBill());

        for (StockVarientBillItem bi : stockVarientBillItems) {
            bi.setCreatedAt(Calendar.getInstance().getTime());
            bi.setCreater(getSessionController().getLoggedUser());
            bi.setBill(getAdjustedBill());

            getStockVarientBillItemFacade().create(bi);
        }

        //Update Requested Bill Reference
        getReportedBill().setForwardReferenceBill(getAdjustedBill());
        getBillFacade().edit(getReportedBill());
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public Bill getReportedBill() {
        if (reportedBill == null) {
            reportedBill = new BilledBill();
        }
        return reportedBill;
    }

    public void createBill() {
        getAdjustedBill().setBillType(BillType.PharmacyMajorAdjustment);
        getAdjustedBill().setBackwardReferenceBill(getReportedBill());
    }

    public void createBillComponent() {
        stockVarientBillItems = null;
        String sql = "Select p from StockVarientBillItem p where p.bill=:bil order by p.item.name ";
        HashMap hm = new HashMap();
        hm.put("bil", getReportedBill());

        List<StockVarientBillItem> tmp = getStockVarientBillItemFacade().findByJpql(sql, hm);
        //System.err.println("Size "+tmp.size());
        for (StockVarientBillItem i : tmp) {
            StockVarientBillItem bi = new StockVarientBillItem();
            bi.clone(i);

            getStockVarientBillItems().add(i);
        }
    }

    public void createAdjustmentBill() {
        createBill();
        createBillComponent();
    }

    public void setReportedBill(Bill reportedBill) {
        this.reportedBill = reportedBill;
        adjustedBill = null;
        printPreview = false;
        stockVarientBillItems = null;
        createAdjustmentBill();
    }

    public Bill getAdjustedBill() {
        if (adjustedBill == null) {
            adjustedBill = new BilledBill();
            adjustedBill.setBillType(BillType.PharmacyMajorAdjustment);
        }
        return adjustedBill;
    }

    public void setAdjustedBill(Bill adjustedBill) {
        this.adjustedBill = adjustedBill;
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public PharmacyController getPharmacyController() {
        return pharmacyController;
    }

    public void setPharmacyController(PharmacyController pharmacyController) {
        this.pharmacyController = pharmacyController;
    }

    public boolean getPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    // TODO(body: body_reaches_dropped_member:searchBills)
    public void makeListNull() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeListNull — see lower::lir's module docs");
    }

    // getSearchBills() not reproduced: its real signature needs org.primefaces.model.LazyDataModel — no equivalent in the target stack.

    // setSearchBills() not reproduced: its real signature needs org.primefaces.model.LazyDataModel — no equivalent in the target stack.

    public String getTxtSearch() {
        return txtSearch;
    }

    public void setTxtSearch(String txtSearch) {
        this.txtSearch = txtSearch;
    }

    public StockVarientBillItemFacade getStockVarientBillItemFacade() {
        return stockVarientBillItemFacade;
    }

    public void setStockVarientBillItemFacade(StockVarientBillItemFacade stockVarientBillItemFacade) {
        this.stockVarientBillItemFacade = stockVarientBillItemFacade;
    }

    public List<StockVarientBillItem> getStockVarientBillItems() {
        if (stockVarientBillItems == null) {
            stockVarientBillItems = new ArrayList<>();
        }
        return stockVarientBillItems;
    }

    public void setStockVarientBillItems(List<StockVarientBillItem> stockVarientBillItems) {
        this.stockVarientBillItems = stockVarientBillItems;
    }
}
