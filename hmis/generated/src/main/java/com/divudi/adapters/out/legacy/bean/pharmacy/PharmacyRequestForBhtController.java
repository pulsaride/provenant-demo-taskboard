package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;
import java.util.*;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.NotificationController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.adapters.out.legacy.bean.inward.InwardBeanController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.adapters.out.legacy.core.data.StockQty;
import com.divudi.core.data.Title;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.domain.core.data.inward.SurgeryBillType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.clinical.Prescription;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.core.entity.pharmacy.UserStockContainer;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PrescriptionFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyCalculation;
import com.divudi.adapters.out.legacy.ejb.PharmacyService;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PharmacyRequestForBhtController implements Serializable {

    public PharmacyRequestForBhtController() {
    }

    @Inject
    UserStockController userStockController;

    @Inject
    PaymentSchemeController PaymentSchemeController;

    @Inject
    SessionController sessionController;

    @Inject
    PharmacyCalculation pharmacyCalculation;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    ItemController itemController;

    @Inject
    WebUserController webUserController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    StockFacade stockFacade;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private PrescriptionFacade prescriptionFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    com.divudi.adapters.out.legacy.ejb.PrescriptionService prescriptionService;

    @Autowired
    @Lazy
    com.divudi.adapters.out.legacy.ejb.PrescriptionToItemService prescriptionToItemService;

    @Autowired
    @Lazy
    private PharmacyService pharmacyService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.InpatientPackageItemFacade inpatientPackageItemFacade;

    Item selectedAlternative;

    private PreBill preBill;

    Bill printBill;

    Bill bill;

    BillItem billItem;

    Stock replacableStock;

    Item selectedAvailableAmp;

    BillItem editingBillItem;

    Double qty;

    Stock stock;

    private Item item;

    private PatientEncounter patientEncounter;

    int activeIndex;

    boolean billPreview = false;

    Department department;

    String errorMessage = "";

    private boolean includeVtm = true;

    private boolean includeAtm = true;

    private boolean includeVmp = true;

    private boolean includeAmp = true;

    private BillItem billItemForEdit;

    private List<Item> substituteAmps;

    private Item selectedSubstituteAmp;

    private Double editQty;

    private boolean editSavedSuccessfully;

    private boolean settlingBhtRequest;

    List<Stock> replaceableStocks;

    List<Item> itemsWithoutStocks;

    List<BillItem> billItems;

    private UserStockContainer userStockContainer;

    private List<ClinicalFindingValue> allergyListOfPatient;

    private Bill batchBill;

    @Inject
    private BillBeanController billBean;

    @Inject
    NotificationController notificationController;

    @Inject
    MeasurementUnitController measurementUnitController;

    @Autowired
    @Lazy
    BillService billService;

    private String comment;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Inject
    private InwardBeanController inwardBean;

    @Inject
    PriceMatrixController priceMatrixController;

    private static final int MAX_RECENT_PHARMACIES = 5;

    @Autowired
    @Lazy
    private StockHistoryFacade stockHistoryFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.pharmacy.BhtIssueRequestNativeSqlService bhtIssueRequestNativeSqlService;

    private com.divudi.domain.core.data.dto.pharmacy.BhtIssueRequestPrintDto bhtIssueRequestPrintDto;

    private Long bhtIssueRequestPrintDtoBillId;
    // TODO(methods_dropped_legacy_signature: onEdit, calculateBillItemListner, handleSelect, handleMedicineSelect, paymentSchemeChanged, calculateRateListner)

    public void selectSurgeryBillListener() {
        patientEncounter = getBatchBill().getPatientEncounter();
    }

    // TODO(body: retention_calls_stubbed_member:settleBhtIssue)
    public void settleSurgeryBhtIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleSurgeryBhtIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settleBhtIssue)
    public void settleSurgeryBhtIssueStore() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleSurgeryBhtIssueStore — see lower::lir's module docs");
    }

    public void makeNull() {
        selectedAlternative = null;
        preBill = null;
        printBill = null;
        bhtIssueRequestPrintDtoBillId = null;
        bill = null;
        billItem = null;
        editingBillItem = null;
        qty = null;
        stock = null;
        activeIndex = 0;
        billPreview = false;
        replaceableStocks = null;
        itemsWithoutStocks = null;
        patientEncounter = null;
        allergyListOfPatient = null;
        batchBill = null;
    }

    public void makeNullWithFill() {
        makeNull();
//        searchController.createInwardBHTForIssueTable();
    }

    public double getOldQty(BillItem bItem) {
        String sql = "Select b.qty From BillItem b" + " where b.retired=false and b.bill=:b and b=:itm";
        HashMap hm = new HashMap();
        hm.put("b", getPreBill());
        hm.put("itm", bItem);
        return getBillItemFacade().findDoubleByJpql(sql, hm);
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    private void setZeroToQty(BillItem tmp) {
        tmp.setQty(0.0);
        tmp.getPharmaceuticalBillItem().setQtyInUnit(0.0f);

        userStockController.updateUserStock(tmp.getTransUserStock(), 0);
    }

    @Deprecated
    public boolean onEdit(BillItem tmp) {
        //Cheking Minus Value && Null
        if (tmp.getQty() <= 0 || tmp.getQty() == null) {
            setZeroToQty(tmp);
            onEditCalculation(tmp);

            JsfUtil.addErrorMessage("Can not enter a minus value");
            return true;
        }

        Stock fetchedStock = getStockFacade().find(tmp.getPharmaceuticalBillItem().getStock().getId());

        if (tmp.getQty() > fetchedStock.getStock()) {
            setZeroToQty(tmp);
            onEditCalculation(tmp);

            JsfUtil.addErrorMessage("No Sufficient Stocks?");
            return true;
        }

        //Check Is There Any Other User using same Stock
        if (!userStockController.isStockAvailable(tmp.getPharmaceuticalBillItem().getStock(), tmp.getQty(), getSessionController().getLoggedUser())) {

            setZeroToQty(tmp);
            onEditCalculation(tmp);

            JsfUtil.addErrorMessage("Another User On Change Bill Item "
                    + " Qty value is resetted");
            return true;
        }

        userStockController.updateUserStock(tmp.getTransUserStock(), tmp.getQty());

        onEditCalculation(tmp);

        return false;
    }

    private void onEditCalculation(BillItem tmp) {
        tmp.setGrossValue(tmp.getQty() * tmp.getRate());
        tmp.getPharmaceuticalBillItem().setQtyInUnit(0 - tmp.getQty());

        calculateBillItemForEditing(tmp);

        calTotal();
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public List<Stock> getReplaceableStocks() {
        return replaceableStocks;
    }

    public Double getQty() {
        return qty;
    }

    public void setQty(Double qty) {
        if ((qty != null) && (qty <= 0)) {
            JsfUtil.addErrorMessage("Can not enter a minus value");
            return;
        }
        this.qty = qty;
    }

    public Stock getStock() {
        return stock;
    }

    public void setStock(Stock stock) {
        this.stock = stock;
    }

    public void setReplaceableStocks(List<Stock> replaceableStocks) {
        this.replaceableStocks = replaceableStocks;
    }

    public Item getSelectedAlternative() {
        return selectedAlternative;
    }

    public void setSelectedAlternative(Item selectedAlternative) {
        this.selectedAlternative = selectedAlternative;
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectReplaceableStocks() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectReplaceableStocks — see lower::lir's module docs");
    }

    public List<Item> getItemsWithoutStocks() {
        return itemsWithoutStocks;
    }

    public void setItemsWithoutStocks(List<Item> itemsWithoutStocks) {
        this.itemsWithoutStocks = itemsWithoutStocks;
    }

    public void resetAll() {
        userStockController.retiredAllUserStockContainer(getSessionController().getLoggedUser());
        clearBill();
        clearBillItem();
        billPreview = false;
        makeNull();
        department = null;
        replaceableStocks = new ArrayList<>();
        itemsWithoutStocks = new ArrayList<>();
        errorMessage = "";
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectReplaceableStocksNew() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectReplaceableStocksNew — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBillItem)
    public void makeStockAsBillItemStock() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeStockAsBillItemStock — see lower::lir's module docs");
    }

    public void fillReplaceableStocksForAmp(Amp ampIn) {
        String sql;
        Map m = new HashMap();
        double d = 0.0;
        Amp amp = ampIn;
        m.put("d", getDepartment());
        m.put("s", d);
        m.put("vmp", amp.getVmp());
        m.put("a", amp);
        sql = (((("select i from Stock i join treat(i.itemBatch.item as Amp) amp " + "where i.stock >:s and ") + "i.department=:d and ") + "amp.vmp=:vmp ") + "and amp<>:a ") + "order by i.itemBatch.item.name";
        replaceableStocks = getStockFacade().findByJpql(sql, m);
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Item> completeRetailSaleItems(String qry) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeRetailSaleItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Item> completeRetailSaleItems(String qry, Department d) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeRetailSaleItems — see lower::lir's module docs");
    }

    public List<Stock> completeAvailableStocks(String qry) {
        List<Stock> items;
        String sql;
        Map m = new HashMap();
        m.put("d", getSessionController().getLoggedUser().getDepartment());
        double d = 0.0;
        m.put("s", d);
        m.put("depTp", DepartmentType.Store);
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        if (qry.length() > 4) {
            sql = ((((((("select i from Stock i" + " where i.stock >:s") + " and i.department=:d ") + " and i.itemBatch.item.departmentType is null ") + " or i.itemBatch.item.departmentType!=:depTp ") + " and ((i.itemBatch.item.name) like :n ") + " or (i.itemBatch.item.code) like :n ") + " or (i.itemBatch.item.barcode) like :n )  ") + " order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        } else {
            sql = (((((("select i from Stock i " + " where i.stock >:s ") + " and i.department=:d") + " and i.itemBatch.item.departmentType is null ") + " or i.itemBatch.item.departmentType!=:depTp ") + "  and ((i.itemBatch.item.name) like :n ") + " or (i.itemBatch.item.code) like :n)  ") + " order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        }
        items = getStockFacade().findByJpql(sql, m, 20);
        itemsWithoutStocks = completeRetailSaleItems(qry);
        return items;
    }

    public List<Stock> completeAvailableStocksStore(String qry) {
        List<Stock> items;
        String sql;
        Map m = new HashMap();
        m.put("d", getSessionController().getLoggedUser().getDepartment());
        double d = 0.0;
        m.put("s", d);
        m.put("depTp", DepartmentType.Store);
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        if (qry.length() > 4) {
            sql = (((((("select i from Stock i" + " where i.stock >:s") + " and i.department=:d ") + " and i.itemBatch.item.departmentType=:depTp ") + " and ((i.itemBatch.item.name) like :n ") + " or (i.itemBatch.item.code) like :n ") + " or (i.itemBatch.item.barcode) like :n )  ") + " order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        } else {
            sql = ((((("select i from Stock i " + " where i.stock >:s ") + " and i.department=:d") + " and i.itemBatch.item.departmentType=:depTp ") + "  and ((i.itemBatch.item.name) like :n ") + " or (i.itemBatch.item.code) like :n)  ") + " order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        }
        items = getStockFacade().findByJpql(sql, m, 20);
        return items;
    }

    // TODO(body: retention_unresolved_type_name)
    public BillItem getBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItem — see lower::lir's module docs");
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    // TODO(body: retention_unresolved_type_name)
    private void savePreBillFinally(Patient pt, Department matrixDepartment, BillType billType, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreBillFinally — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void savePreBillFinallyRequest(Patient pt, Department matrixDepartment, BillType billType, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreBillFinallyRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void savePreBillFinallyPreservingToDepartment(Patient pt, Department matrixDepartment, BillType billType, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreBillFinallyPreservingToDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void savePreBillItemsFinally(List<BillItem> list) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreBillItemsFinally — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    private void savePreBillItemsFinallyRequestOld(List<BillItem> list) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreBillItemsFinallyRequestOld — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void savePreBillItemsFinallyRequest(List<BillItem> list) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreBillItemsFinallyRequest — see lower::lir's module docs");
    }

    private boolean checkAllBillItem() {
        if (getPreBill().getBillItems() == null) {
            return true;
        }
        if (getPreBill().getBillItems().isEmpty()) {
            return true;
        }
        return false;
    }

    // TODO(body: retention_unresolved_type_name)
    public void settlePharmacyBhtIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePharmacyBhtIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void settlePharmacyBhtIssueAccept() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePharmacyBhtIssueAccept — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settleBhtIssueRequest)
    @Deprecated
    public void settlePharmacyBhtIssueRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePharmacyBhtIssueRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settleBhtRequestInternal)
    public void settleBhtRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBhtRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:persistBhtRequest)
    private void settleBhtRequestInternal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBhtRequestInternal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean persistBhtRequest(BillTypeAtomic bta, BillType bt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for persistBhtRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settleBhtIssue)
    public void settleStoreBhtIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleStoreBhtIssue — see lower::lir's module docs");
    }

    private boolean errorCheck() {
        if ((getPatientEncounter() == null) || (getPatientEncounter().getPatient() == null)) {
            JsfUtil.addErrorMessage("Please Select a BHT");
            return true;
        }
        if (getPatientEncounter().getCurrentPatientRoom() == null) {
            JsfUtil.addErrorMessage("Please Select Patient Room");
            return true;
        }
        if (getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge() == null) {
            JsfUtil.addErrorMessage("Please Set Room");
            return true;
        }
        if (getPatientEncounter().isNursingDischarged()) {
            JsfUtil.addErrorMessage("Cannot issue medicines: nursing discharge has already been confirmed for this patient.");
            return true;
        }
        if (getPatientEncounter().isDischarged()) {
            JsfUtil.addErrorMessage("Sorry Patient is Discharged!!!");
            return true;
        }
        if (getPatientEncounter().isPaymentFinalized()) {
            JsfUtil.addErrorMessage("Sorry this BHT was Settled !!!");
            return true;
        }
        if (checkAllBillItem()) {
            return true;
        }
        return false;
    }

    // TODO(body: retention_unresolved_type_name)
    private void settleBhtIssue(BillType btp, Department matrixDepartment, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBhtIssue — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:settleEditedBhtIssueRequest)
    public void settleEditedPharmacyBhtIssueRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleEditedPharmacyBhtIssueRequest — see lower::lir's module docs");
    }

    public boolean isPreBillAlreadyIssuedAgainstRequest() {
        return ((preBill != null) && (preBill.getId() != null)) && hasNonCancelledIssuingAgainstRequest(preBill);
    }

    private boolean hasNonCancelledIssuingAgainstRequest(Bill requestBill) {
        String jpql = ((("SELECT COUNT(b) FROM Bill b WHERE b.retired = false " + "AND b.billType = :btp ") + "AND b.referenceBill = :ref ") + "AND b.cancelled = false ") + "AND b.refunded = false";
        Map<String, Object> params = new HashMap<>();
        params.put("btp", BillType.PharmacyBhtPre);
        params.put("ref", requestBill);
        Long count = billFacade.findLongByJpql(jpql, params);
        return (count != null) && (count > 0);
    }

    // TODO(body: retention_unresolved_type_name)
    private void settleEditedBhtIssueRequest(BillType btp, Department matrixDepartment, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleEditedBhtIssueRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    private void settleBhtIssueRequest(BillType bt, BillTypeAtomic bta, Department matrixDepartment, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBhtIssueRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void settleBhtIssueRequestAccept(BillType btp, Department matrixDepartment, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBhtIssueRequestAccept — see lower::lir's module docs");
    }

    private RoomCategory resolveCurrentRoomCategory(PatientEncounter encounter) {
        if (((encounter == null) || (encounter.getCurrentPatientRoom() == null)) || (encounter.getCurrentPatientRoom().getRoomFacilityCharge() == null)) {
            return null;
        }
        return encounter.getCurrentPatientRoom().getRoomFacilityCharge().getRoomCategory();
    }

    public void updateMargin(List<BillItem> billItems, Bill bill, Department matrixDepartment, PaymentMethod paymentMethod) {
        double total = 0;
        double netTotal = 0;
        double marginTotal = 0;
        PatientEncounter encounter = bill != null ? bill.getPatientEncounter() : null;
        for (BillItem bi : billItems) {

            double rate = Math.abs(bi.getRate());
            double margin = 0;

            PriceMatrix priceMatrix = getPriceMatrixController().fetchInwardMargin(bi, rate, matrixDepartment, paymentMethod, null,
                    encounter != null ? encounter.getAdmissionType() : null, resolveCurrentRoomCategory(encounter));

            if (priceMatrix != null) {
                margin = ((bi.getGrossValue() * priceMatrix.getMargin()) / 100);
            }

            bi.setMarginValue(margin);

            bi.setNetValue(bi.getGrossValue() + bi.getMarginValue());
            bi.setAdjustedValue(bi.getNetValue());
            getBillItemFacade().edit(bi);

            total += bi.getGrossValue();
            netTotal += bi.getNetValue();
            marginTotal += bi.getMarginValue();
        }

        bill.setTotal(total);
        bill.setNetTotal(netTotal);
        bill.setMargin(marginTotal);
        getBillFacade().edit(bill);
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean checkItemBatch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkItemBatch — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addBillItem)
    public void addBillItemDispenseOnly() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addBillItemDispenseOnly — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addBillItem — see lower::lir's module docs");
    }

    public boolean addBillItemFromPrescription(Prescription sourcePrescription) {
        if (sourcePrescription == null || sourcePrescription.getItem() == null) {
            return false;
        }
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No patient Selected.");
            return false;
        }

        Item dispensableItem = sourcePrescription.getItem();
        Double calculatedQty = null;
        try {
            com.divudi.adapters.out.legacy.ejb.PrescriptionToItemService.PrescriptionToItemResult result
                    = prescriptionToItemService.calculateItemAndQuantity(sourcePrescription);
            if (result == null) {
                JsfUtil.addErrorMessage("Could not resolve a dispensable item for "
                        + dispensableItem.getName() + ". Skipped.");
                return false;
            }
            if (result.isSuccess()) {
                if (result.getItem() != null) {
                    dispensableItem = result.getItem();
                }
                if (result.getQuantity() != null) {
                    calculatedQty = result.getQuantity();
                }
            } else {
                // The conversion did not succeed. When it failed only because the
                // prescription is incomplete (no dose/frequency/duration) we still
                // let the user request the prescribed item and edit the quantity on
                // the request page. Any other failure (e.g. no suitable AMP for a
                // VTM/ATM) is surfaced and the item is skipped rather than guessing.
                if (!prescriptionToItemService.isCalculationPossible(sourcePrescription)) {
                    JsfUtil.addWarningMessage(dispensableItem.getName()
                            + ": quantity could not be calculated (incomplete prescription). Please set the quantity on the request.");
                } else {
                    JsfUtil.addErrorMessage(dispensableItem.getName() + ": "
                            + (result.getErrorMessage() != null ? result.getErrorMessage()
                            : "could not be converted to a request item") + ". Skipped.");
                    return false;
                }
            }
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error preparing request for " + dispensableItem.getName()
                    + ": " + e.getMessage() + ". Skipped.");
            return false;
        }
        if (calculatedQty == null || calculatedQty <= 0) {
            // Incomplete-prescription path only — the user must review/adjust on
            // the request page before settling.
            calculatedQty = 1.0;
        }

        BillItem newBillItem = new BillItem();
        newBillItem.setItem(dispensableItem);
        newBillItem.setQty(calculatedQty);
        newBillItem.setInwardChargeType(InwardChargeType.Medicine);
        newBillItem.setBill(getPreBill());

        Prescription inMemoryPrescription = new Prescription();
        // Carry the PRESCRIBED medicine onto the prescription so the Directions
        // text reflects what was ordered, not the resolved dispensable AMP/VMP.
        Item prescribedItem = sourcePrescription.getItem() != null
                ? sourcePrescription.getItem()
                : dispensableItem;
        inMemoryPrescription.setItem(prescribedItem);
        inMemoryPrescription.setDose(sourcePrescription.getDose());
        inMemoryPrescription.setDoseUnit(sourcePrescription.getDoseUnit());
        inMemoryPrescription.setFrequencyUnit(sourcePrescription.getFrequencyUnit());
        inMemoryPrescription.setDuration(sourcePrescription.getDuration());
        inMemoryPrescription.setDurationUnit(sourcePrescription.getDurationUnit());
        inMemoryPrescription.setPrescribedFrom(sourcePrescription.getPrescribedFrom());
        inMemoryPrescription.setPrescribedTo(sourcePrescription.getPrescribedTo());
        inMemoryPrescription.setComment(sourcePrescription.getComment());
        inMemoryPrescription.setPatient(getPatientEncounter().getPatient());
        inMemoryPrescription.setEncounter(getPatientEncounter());
        inMemoryPrescription.setIndoor(true);
        newBillItem.setPrescription(inMemoryPrescription);

        String prescriptionText = inMemoryPrescription.getFormattedPrescriptionWithoutIndoorOutdoor();
        if (inMemoryPrescription.getComment() != null && !inMemoryPrescription.getComment().trim().isEmpty()) {
            prescriptionText += " - " + inMemoryPrescription.getComment();
        }
        newBillItem.setDescreption(prescriptionText);

        PharmaceuticalBillItem pharmaceuticalBillItem = new PharmaceuticalBillItem();
        pharmaceuticalBillItem.setQty(-calculatedQty); // Negative quantity for requests
        pharmaceuticalBillItem.setBillItem(newBillItem);
        newBillItem.setPharmaceuticalBillItem(pharmaceuticalBillItem);

        newBillItem.setSearialNo(getPreBill().getBillItems().size() + 1);
        getPreBill().getBillItems().add(newBillItem);
        return true;
    }

    private String lastPharmacyKey(Department wardDept) {
        Long id = wardDept != null ? wardDept.getId() : null;
        return "Last Requested Pharmacy For Ward " + id;
    }

    private String recentPharmaciesKey(Department wardDept) {
        Long id = wardDept != null ? wardDept.getId() : null;
        return "Recent Requested Pharmacies For Ward " + id;
    }

    public Department resolveWardDepartment() {
        if ((((patientEncounter != null) && (patientEncounter.getCurrentPatientRoom() != null)) && (patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge() != null)) && (patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge().getDepartment() != null)) {
            return patientEncounter.getCurrentPatientRoom().getRoomFacilityCharge().getDepartment();
        }
        return sessionController.getDepartment();
    }

    // TODO(body: retention_unresolved_type_name)
    public void rememberRequestedPharmacyForWard(Department wardDept, Department pharmacy) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for rememberRequestedPharmacyForWard — see lower::lir's module docs");
    }

    public Department getDefaultRequestedPharmacy() {
        Department wardDept = resolveWardDepartment();
        if ((wardDept == null) || (wardDept.getId() == null)) {
            return null;
        }
        String id = configOptionApplicationController.getShortTextValueByKey(lastPharmacyKey(wardDept), "");
        Department d = findDepartmentById(id);
        if ((d == null) || (d.getDepartmentType() != DepartmentType.Pharmacy)) {
            return null;
        }
        return d;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Department> getRecentRequestedPharmacies() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getRecentRequestedPharmacies — see lower::lir's module docs");
    }

    public boolean isDefaultRequestedPharmacy(Department pharmacy) {
        if (pharmacy == null) {
            return false;
        }
        Department defaultPharmacy = getDefaultRequestedPharmacy();
        return (defaultPharmacy != null) && defaultPharmacy.equals(pharmacy);
    }

    private Department findDepartmentById(String id) {
        if (id == null || id.trim().isEmpty()) {
            return null;
        }
        try {
            return departmentFacade.find(Long.valueOf(id.trim()));
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public void selectRequestedPharmacy(Department pharmacy) {
        this.department = pharmacy;
    }

    private void calTotal() {
        getPreBill().setTotal(0);
        double netTot = 0.0;
        double discount = 0.0;
        double grossTot = 0.0;
        int index = 0;
        for (BillItem b : getPreBill().getBillItems()) {
            if (b.isRetired()) {
                continue;
            }
            b.setSearialNo(index++);

            netTot = netTot + b.getNetValue();
            grossTot = grossTot + b.getGrossValue();
            discount = discount + b.getDiscount();
            getPreBill().setTotal(getPreBill().getTotal() + b.getNetValue());
        }
        getPreBill().setNetTotal(netTot);
        getPreBill().setTotal(grossTot);
        getPreBill().setGrantTotal(grossTot);
        getPreBill().setDiscount(discount);
    }

    public void removeBillItem(BillItem b) {
        getPreBill().getBillItems().remove(b);
        calTotal();
    }

    // calculateBillItemListner() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:getBillItem)
    public void calculateBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBillItem — see lower::lir's module docs");
    }

    public void calculateBillItemForEditing(BillItem bi) {
        if ((((getPreBill() == null) || (bi == null)) || (bi.getPharmaceuticalBillItem() == null)) || (bi.getPharmaceuticalBillItem().getStock() == null)) {
            return;
        }
        bi.setGrossValue(bi.getPharmaceuticalBillItem().getStock().getItemBatch().getRetailsaleRate() * bi.getQty());
        bi.setNetValue(bi.getQty() * bi.getPharmaceuticalBillItem().getStock().getItemBatch().getRetailsaleRate());
        bi.setDiscount(bi.getGrossValue() - bi.getNetValue());
    }

    // handleSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    // handleMedicineSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    private void autoSetDoseUnitForMedicine(Item selectedItem) {
        com.divudi.core.entity.pharmacy.MeasurementUnit preferredDoseUnit = null;

        if (selectedItem instanceof com.divudi.core.entity.pharmacy.Amp) {
            preferredDoseUnit = getPreferredDoseUnitForAmp((com.divudi.core.entity.pharmacy.Amp) selectedItem);
        } else if (selectedItem instanceof com.divudi.core.entity.pharmacy.Vmp) {
            preferredDoseUnit = getPreferredDoseUnitForVmp((com.divudi.core.entity.pharmacy.Vmp) selectedItem);
        }

        // Set the dose unit if found
        if (preferredDoseUnit != null && billItem.getPrescription() != null) {
            billItem.getPrescription().setDoseUnit(preferredDoseUnit);
        }
    }

    private com.divudi.core.entity.pharmacy.MeasurementUnit getPreferredDoseUnitForAmp(com.divudi.core.entity.pharmacy.Amp amp) {
        if (amp.getIssueUnit() != null) {
            return amp.getIssueUnit();
        } else {
            if (amp.getStrengthUnit() != null) {
                return amp.getStrengthUnit();
            } else {
                if (amp.getVmp() != null) {
                    if (amp.getVmp().getIssueUnit() != null) {
                        return amp.getVmp().getIssueUnit();
                    } else {
                        if (amp.getVmp().getStrengthUnit() != null) {
                            return amp.getVmp().getStrengthUnit();
                        }
                    }
                }
            }
        }
        return null;
    }

    private com.divudi.core.entity.pharmacy.MeasurementUnit getPreferredDoseUnitForVmp(com.divudi.core.entity.pharmacy.Vmp vmp) {
        if (vmp.getIssueUnit() != null) {
            return vmp.getIssueUnit();
        } else {
            if (vmp.getStrengthUnit() != null) {
                return vmp.getStrengthUnit();
            } else {
                if (vmp.getDosageForm() != null) {
                    com.divudi.core.entity.pharmacy.MeasurementUnit defaultUnit = getDefaultDoseUnitForDosageForm(vmp.getDosageForm());
                    if (defaultUnit != null) {
                        return defaultUnit;
                    }
                }
            }
        }
        return null;
    }

    private com.divudi.core.entity.pharmacy.MeasurementUnit getDefaultDoseUnitForDosageForm(com.divudi.core.entity.Category dosageForm) {
        if (dosageForm == null || dosageForm.getName() == null) {
            return null;
        }

        String formName = dosageForm.getName().toLowerCase();

        // Try to get a suitable dose unit from measurement unit controller
        if (measurementUnitController != null) {
            java.util.List<com.divudi.core.entity.pharmacy.MeasurementUnit> doseUnits = measurementUnitController.getDoseUnits();

            // Map common dosage forms to appropriate dose units
            if (formName.contains("tablet") || formName.contains("capsule") || formName.contains("pill")) {
                // For solid forms, look for "tablet", "capsule", or count-based units
                for (com.divudi.core.entity.pharmacy.MeasurementUnit unit : doseUnits) {
                    String unitName = unit.getName().toLowerCase();
                    if (unitName.contains("tablet") || unitName.contains("capsule") || unitName.equals("nos") || unitName.equals("each")) {
                        return unit;
                    }
                }
            } else if (formName.contains("syrup") || formName.contains("liquid") || formName.contains("suspension") || formName.contains("solution")) {
                // For liquid forms, look for "ml", "mL", or volume-based units
                for (com.divudi.core.entity.pharmacy.MeasurementUnit unit : doseUnits) {
                    String unitName = unit.getName().toLowerCase();
                    if (unitName.equals("ml") || unitName.equals("ml") || unitName.contains("milliliter")) {
                        return unit;
                    }
                }
            } else if (formName.contains("cream") || formName.contains("ointment") || formName.contains("gel")) {
                // For topical forms, look for "g", "gram", or weight-based units
                for (com.divudi.core.entity.pharmacy.MeasurementUnit unit : doseUnits) {
                    String unitName = unit.getName().toLowerCase();
                    if (unitName.equals("g") || unitName.equals("gm") || unitName.contains("gram")) {
                        return unit;
                    }
                }
            } else if (formName.contains("injection") || formName.contains("ampoule") || formName.contains("vial")) {
                // For injections, look for "ml", "ampoule", or "vial"
                for (com.divudi.core.entity.pharmacy.MeasurementUnit unit : doseUnits) {
                    String unitName = unit.getName().toLowerCase();
                    if (unitName.equals("ml") || unitName.equals("ml") || unitName.contains("ampoule") || unitName.contains("vial")) {
                        return unit;
                    }
                }
            }
        }

        return null;
    }

    // paymentSchemeChanged() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:calculateRates)
    public void calculateAllRates() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateAllRates — see lower::lir's module docs");
    }

    // calculateRateListner() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:getBillItem)
    public void calculateRates(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateRates — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Stock> completeAvailableStocksSelectedPharmacy(String qry) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeAvailableStocksSelectedPharmacy — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateBillComponent(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBillComponent — see lower::lir's module docs");
    }

    public boolean checkBillComponent(Bill b) {
        boolean flag = false;
        for (PharmaceuticalBillItem i : getPharmaceuticalBillItemFacade().getPharmaceuticalBillItems(b)) {
//            //// // System.out.println("i.getQtyInUnit() = " + i.getQtyInUnit());
            double billedIssue = getPharmacyCalculation().getBilledInwardPharmacyRequest(i.getBillItem(), BillType.PharmacyBhtPre);
//            //// // System.out.println("billedIssue = " + billedIssue);
            double cancelledIssue = getPharmacyCalculation().getCancelledInwardPharmacyRequest(i.getBillItem(), BillType.PharmacyBhtPre);
//            //// // System.out.println("cancelledIssue = " + cancelledIssue);
            double refundedIssue = getPharmacyCalculation().getRefundedInwardPharmacyRequest(i.getBillItem(), BillType.PharmacyBhtPre);
//            //// // System.out.println("refundedIssue = " + refundedIssue);

            double issuableQty = Math.abs(i.getQtyInUnit()) - (Math.abs(billedIssue) - (Math.abs(cancelledIssue) + Math.abs(refundedIssue)));
            if (issuableQty > 0) {
                flag = true;
            }

        }

        return flag;
    }

    // TODO(body: retention_calls_stubbed_member:getBillItem)
    public void handleSelectAction() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for handleSelectAction — see lower::lir's module docs");
    }

    private void clearBill() {
        preBill = null;
        userStockContainer = null;
    }

    private void clearBillItem() {
        billItem = null;
        editingBillItem = null;
        qty = null;
        item = null;
    }

    public boolean CheckDateAfterOneMonthCurrentDateTime(Date date) {
        Calendar calDateOfExpiry = Calendar.getInstance();
        calDateOfExpiry.setTime(CommonFunctions.getEndOfDay(date));
        Calendar cal = Calendar.getInstance();
        cal.setTime(CommonFunctions.getEndOfDay(new Date()));
        cal.add(Calendar.DATE, 31);
        if (cal.getTimeInMillis() <= calDateOfExpiry.getTimeInMillis()) {
            return false;
        } else {
            return true;
        }
    }

    // TODO(body: retention_calls_stubbed_member:persistBhtRequest)
    public void saveBhtIssueRequestFrompharmacy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBhtIssueRequestFrompharmacy — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String loadDraftForEditing(Bill draftBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadDraftForEditing — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:fillSubstituteAmpsFor)
    public void prepareEditBillItem(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareEditBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void fillSubstituteAmpsFor(Item currentItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillSubstituteAmpsFor — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:isAjaxRequest)
    public void saveEditedBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveEditedBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:hasMeaningfulPrescriptionData)
    private void rebuildBillItemDescription(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for rebuildBillItemDescription — see lower::lir's module docs");
    }

    public BillItem getBillItemForEdit() {
        return billItemForEdit;
    }

    public void setBillItemForEdit(BillItem billItemForEdit) {
        this.billItemForEdit = billItemForEdit;
    }

    public List<Item> getSubstituteAmps() {
        return substituteAmps;
    }

    public void setSubstituteAmps(List<Item> substituteAmps) {
        this.substituteAmps = substituteAmps;
    }

    public Item getSelectedSubstituteAmp() {
        return selectedSubstituteAmp;
    }

    public void setSelectedSubstituteAmp(Item selectedSubstituteAmp) {
        this.selectedSubstituteAmp = selectedSubstituteAmp;
    }

    public Double getEditQty() {
        return editQty;
    }

    public void setEditQty(Double editQty) {
        this.editQty = editQty;
    }

    public boolean isEditSavedSuccessfully() {
        return editSavedSuccessfully;
    }

    public void setEditSavedSuccessfully(boolean editSavedSuccessfully) {
        this.editSavedSuccessfully = editSavedSuccessfully;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Item> completePrescriptionMedicineWithTypeFilter(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completePrescriptionMedicineWithTypeFilter — see lower::lir's module docs");
    }

    public boolean isIncludeVtm() {
        return includeVtm;
    }

    public void setIncludeVtm(boolean includeVtm) {
        this.includeVtm = includeVtm;
    }

    public boolean isIncludeAtm() {
        return includeAtm;
    }

    public void setIncludeAtm(boolean includeAtm) {
        this.includeAtm = includeAtm;
    }

    public boolean isIncludeVmp() {
        return includeVmp;
    }

    public void setIncludeVmp(boolean includeVmp) {
        this.includeVmp = includeVmp;
    }

    public boolean isIncludeAmp() {
        return includeAmp;
    }

    public void setIncludeAmp(boolean includeAmp) {
        this.includeAmp = includeAmp;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public PrescriptionFacade getPrescriptionFacade() {
        return prescriptionFacade;
    }

    public void setPrescriptionFacade(PrescriptionFacade prescriptionFacade) {
        this.prescriptionFacade = prescriptionFacade;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public BillItem getEditingBillItem() {
        return editingBillItem;
    }

    public void setEditingBillItem(BillItem editingBillItem) {
        this.editingBillItem = editingBillItem;
    }

    public StockFacade getStockFacade() {
        return stockFacade;
    }

    public void setStockFacade(StockFacade stockFacade) {
        this.stockFacade = stockFacade;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public PreBill getPreBill() {
        if (preBill == null) {
            preBill = new PreBill();
        }
        return preBill;
    }

    public void setPreBill(PreBill preBill) {
        this.preBill = preBill;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public boolean isBillPreview() {
        return billPreview;
    }

    public void setBillPreview(boolean billPreview) {
        this.billPreview = billPreview;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public int getActiveIndex() {
        return activeIndex;
    }

    public void setActiveIndex(int activeIndex) {
        this.activeIndex = activeIndex;
    }

    public Bill getPrintBill() {
        return printBill;
    }

    public void setPrintBill(Bill printBill) {
        this.printBill = printBill;
    }

    public com.divudi.domain.core.data.dto.pharmacy.BhtIssueRequestPrintDto getBhtIssueRequestPrintDto() {
        if (printBill == null || printBill.getId() == null) {
            return null;
        }
        if (!printBill.getId().equals(bhtIssueRequestPrintDtoBillId)) {
            bhtIssueRequestPrintDto = bhtIssueRequestNativeSqlService.loadPrintDtoByBillId(printBill.getId());
            bhtIssueRequestPrintDtoBillId = printBill.getId();
            if (bhtIssueRequestPrintDto == null) {
                JsfUtil.addErrorMessage("BHT Issue Request not found");
            }
        }
        return bhtIssueRequestPrintDto;
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return PaymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController PaymentSchemeController) {
        this.PaymentSchemeController = PaymentSchemeController;
    }

    public StockHistoryFacade getStockHistoryFacade() {
        return stockHistoryFacade;
    }

    public void setStockHistoryFacade(StockHistoryFacade stockHistoryFacade) {
        this.stockHistoryFacade = stockHistoryFacade;
    }

    public UserStockContainer getUserStockContainer() {
        if (userStockContainer == null) {
            userStockContainer = new UserStockContainer();
        }
        return userStockContainer;
    }

    public void setUserStockContainer(UserStockContainer userStockContainer) {
        this.userStockContainer = userStockContainer;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
        this.allergyListOfPatient = null;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public Bill getBatchBill() {
        return batchBill;
    }

    public void setBatchBill(Bill batchBill) {
        this.batchBill = batchBill;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public PharmacyCalculation getPharmacyCalculation() {
        return pharmacyCalculation;
    }

    public void setPharmacyCalculation(PharmacyCalculation pharmacyCalculation) {
        this.pharmacyCalculation = pharmacyCalculation;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public Stock getReplacableStock() {
        return replacableStock;
    }

    public void setReplacableStock(Stock replacableStock) {
        this.replacableStock = replacableStock;
    }

    public Item getSelectedAvailableAmp() {
        return selectedAvailableAmp;
    }

    public void setSelectedAvailableAmp(Item selectedAvailableAmp) {
        this.selectedAvailableAmp = selectedAvailableAmp;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public void calculateDurationFromDates() {
        if ((billItem != null) && (billItem.getPrescription() != null)) {
            prescriptionService.autoCalculatePrescriptionDates(billItem.getPrescription());
        }
    }

    public void calculateToDateFromDuration() {
        if ((billItem != null) && (billItem.getPrescription() != null)) {
            prescriptionService.autoCalculatePrescriptionDates(billItem.getPrescription());
        }
    }

    public void calculateFromDateFromDuration() {
        if ((billItem != null) && (billItem.getPrescription() != null)) {
            prescriptionService.autoCalculatePrescriptionDates(billItem.getPrescription());
        }
    }

    public void validatePrescriptionDates() {
        if (billItem != null && billItem.getPrescription() != null) {
            String validationMessage = prescriptionService.validatePrescriptionDates(billItem.getPrescription());
            if (validationMessage != null && !validationMessage.isEmpty()) {
                setErrorMessage(validationMessage);
            } else {
                setErrorMessage(""); // Clear error message if valid
            }
        }
    }

    public void calculateItemAndQuantityFromPrescription() {
        if (billItem == null || billItem.getPrescription() == null) {
            setErrorMessage("No prescription available for calculation");
            return;
        }

        try {
            com.divudi.adapters.out.legacy.ejb.PrescriptionToItemService.PrescriptionToItemResult result
                    = prescriptionToItemService.calculateItemAndQuantity(billItem.getPrescription());

            if (result.isSuccess()) {
                // Set the calculated item and quantity
                if (result.getItem() != null) {
                    setItem(result.getItem());
                    billItem.setItem(result.getItem());
                }

                if (result.getQuantity() != null) {
                    setQty(result.getQuantity());
                }

                // Clear any previous error messages
                setErrorMessage("");

                // Show calculation note if available
                if (result.getCalculationNote() != null && !result.getCalculationNote().isEmpty()) {
                    // You could store this in a separate field or display it in UI
                    // For now, we'll use it internally
                }

            } else {
                // Show error message
                setErrorMessage("Calculation Error: " + result.getErrorMessage());
            }

        } catch (Exception e) {
            setErrorMessage("Error calculating item and quantity: " + e.getMessage());
        }
    }

    public void generateDispenseFromPrescription() {
        calculateItemAndQuantityFromPrescription();
        if (errorMessage != null && !errorMessage.isEmpty()) {
            JsfUtil.addErrorMessage(errorMessage);
        }
    }

    // TODO(body: retention_calls_stubbed_member:addBillItem)
    public void calculateAndAddBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateAndAddBillItem — see lower::lir's module docs");
    }

    public boolean isCalculationPossible() {
        if ((billItem == null) || (billItem.getPrescription() == null)) {
            return false;
        }
        return prescriptionToItemService.isCalculationPossible(billItem.getPrescription());
    }

    public String getCalculationExplanation() {
        if ((billItem == null) || (billItem.getPrescription() == null)) {
            return "No prescription available";
        }
        return prescriptionToItemService.getCalculationExplanation(billItem.getPrescription());
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean hasMeaningfulPrescriptionData(Prescription prescription, Item dispenseItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for hasMeaningfulPrescriptionData — see lower::lir's module docs");
    }

    public List<ClinicalFindingValue> getAllergyListOfPatient() {
        return allergyListOfPatient;
    }

    public void setAllergyListOfPatient(List<ClinicalFindingValue> allergyListOfPatient) {
        this.allergyListOfPatient = allergyListOfPatient;
    }
}
