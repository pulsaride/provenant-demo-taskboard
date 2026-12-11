package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.InstitutionController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.InwardBeanController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.InstitutionType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.dataStructure.PharmacyImportCol;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.core.entity.inward.InwardService;
import com.divudi.core.entity.inward.TimedItem;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.Atm;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.ItemsDistributors;
import com.divudi.core.entity.pharmacy.MeasurementUnit;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.PharmaceuticalItem;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemType;
import com.divudi.core.entity.pharmacy.StockHistory;
import com.divudi.core.entity.pharmacy.StoreItemCategory;
import com.divudi.core.entity.pharmacy.VirtualProductIngredient;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.core.entity.pharmacy.Vmpp;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade;
import com.divudi.adapters.out.legacy.core.facade.AmppFacade;
import com.divudi.adapters.out.legacy.core.facade.AtmFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade;
import com.divudi.adapters.out.legacy.core.facade.MeasurementUnitFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.StoreItemCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.VirtualProductIngredientFacade;
import com.divudi.adapters.out.legacy.core.facade.VmpFacade;
import com.divudi.adapters.out.legacy.core.facade.VmppFacade;
import com.divudi.adapters.out.legacy.core.facade.VtmFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import jxl.Cell;
import jxl.Sheet;
import jxl.Workbook;
import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.FormulaEvaluator;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PharmacyItemExcelManager implements Serializable {

    public PharmacyItemExcelManager() {
    }

    @Autowired
    @Lazy
    private AtmFacade atmFacade;

    @Autowired
    @Lazy
    private VtmFacade vtmFacade;

    @Autowired
    @Lazy
    private AmpFacade ampFacade;

    @Autowired
    @Lazy
    private VmpFacade vmpFacade;

    @Autowired
    @Lazy
    private AmppFacade amppFacade;

    @Autowired
    @Lazy
    private VmppFacade vmppFacade;

    @Autowired
    @Lazy
    private VirtualProductIngredientFacade vtmInAmpFacade;

    @Autowired
    @Lazy
    private MeasurementUnitFacade muFacade;

    @Autowired
    @Lazy
    private PharmaceuticalItemCategoryFacade pharmaceuticalItemCategoryFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    StoreItemCategoryFacade storeItemCategoryFacade;

    @Autowired
    @Lazy
    PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private StockHistoryFacade stockHistoryFacade;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Inject
    private InstitutionController institutionController;

    @Inject
    SessionController sessionController;

    @Inject
    PharmacyPurchaseController pharmacyPurchaseController;

    private int number = 0;

    private int catCol = 1;

    private int ampCol = 2;

    private int codeCol = 3;

    private int barcodeCol = 4;

    private int vtmCol = 5;

    private int strengthOfIssueUnitCol = 6;

    private int strengthUnitCol = 7;

    private int issueUnitsPerPackCol = 8;

    private int issueUnitCol = 9;

    private int packUnitCol = 10;

    private int distributorCol = 11;

    private int manufacturerCol = 12;

    private int importerCol = 13;

    private int doeCol = 14;

    private int batchCol = 15;

    private int stockQtyCol = 16;

    private int pruchaseRateCol = 17;

    private int saleRateCol = 18;

    private List<PharmacyImportCol> itemNotPresent;

    private List<String> itemsWithDifferentGenericName;

    private List<String> itemsWithDifferentCode;

    private int startRow = 1;

    List<Vtm> vtms;

    List<Amp> amps;

    List<Ampp> ampps;

    private StringBuilder message;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Inject
    InwardBeanController inwardBeanController;

    @Inject
    ItemController itemController;

    @Autowired
    @Lazy
    StockFacade stockFacade;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    List<String> itemNamesFailedToImport;

    private List<Amp> updatingAmps;

    private List<Amp> allAmps;

    @Autowired
    @Lazy
    ItemsDistributorsFacade itemsDistributorsFacade;

    @Autowired
    @Lazy
    PharmaceuticalItemFacade pharmaceuticalItemFacade;
    // TODO(methods_dropped_legacy_signature: getFile, setFile)

    public int getNumber() {
        return number;
    }

    public void setNumber(int number) {
        this.number = number;
    }

    public int getDistributorCol() {
        return distributorCol;
    }

    public void setDistributorCol(int distributorCol) {
        this.distributorCol = distributorCol;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public void removeDuplicateAmpps() {
        List<Ampp> temAmpps = getAmppFacade().findAll(true);
        Set<String> uniqueNames = new HashSet<>();

        for (Ampp ampp : temAmpps) {
            if (!ampp.isRetired()) {
                if (uniqueNames.contains(ampp.getName())) {
                    ampp.setRetired(true);
                    getAmppFacade().edit(ampp);
                } else {
                    uniqueNames.add(ampp.getName());
                }
            }
        }
    }

    public void resetSessionBillNumberType() {
        String sql;
        Map temMap = new HashMap();

        sql = "select b from Item b where type(b)=:tp ";
        temMap.put("tp", Service.class);
        List<Item> list = getItemFacade().findByJpql(sql, temMap);

        for (Item i : list) {
            i.setSessionNumberType(null);
            getItemFacade().edit(i);
        }
    }

    public void resetInwardChargeType() {
        resetInwardChargeTypeInvesitagation();
        resetInwardChargeTypeService();
        resetInwardChargeTypeServiceDefault();
        resetInwardChargeTypeRoomTypeDefault();
    }

    public void resetFinalBillPaidValue() {
        String sql = "Select b From BilledBill b "
                + " where b.retired=false"
                + " and b.billType=:btp"
                + " and b.cancelled=false";
        HashMap hm = new HashMap();
        hm.put("btp", BillType.InwardFinalBill);

        List<Bill> bills = billFacade.findByJpql(sql, hm);

        for (Bill b : bills) {
            inwardBeanController.updateFinalFill(b.getPatientEncounter());
        }
    }

    public void restCreditUsedAmount() {
        String sql = "Select p from PatientEncounter p "
                + " where p.retired=false "
                + " and p.creditUsedAmount=0 "
                + " and p.paymentMethod=:pm ";
        HashMap hm = new HashMap();
        hm.put("pm", PaymentMethod.Credit);
        List<PatientEncounter> list = patientEncounterFacade.findByJpql(sql, hm);

        for (PatientEncounter pe : list) {
            if (pe.getFinalBill() == null) {
                continue;
            }
            double net = pe.getFinalBill().getNetTotal() - pe.getFinalBill().getPaidAmount();
            pe.setCreditUsedAmount(net);

            patientEncounterFacade.edit(pe);

        }
    }

    public void resetInwardChargeTypeInvesitagation() {
        String sql;
        Map temMap = new HashMap();

        sql = "select b from Item b where type(b)=:tp ";
        temMap.put("tp", Investigation.class);
        List<Item> list = getItemFacade().findByJpql(sql, temMap);

        for (Item i : list) {
            i.setInwardChargeType(InwardChargeType.Laboratory);
            getItemFacade().edit(i);
        }
    }

    public void resetMarginAndDiscountAndNetTotal() {
        String sql = "Select b from Bill b "
                + " where b.retired=false "
                + " and b.billType=:btp ";
        HashMap hm = new HashMap();
        hm.put("btp", BillType.PharmacyBhtPre);
        List<Bill> list = billFacade.findByJpql(sql, hm);

        for (Bill b : list) {
            sql = "select sum(b.marginValue),"
                    + " sum(b.discount),"
                    + " sum(b.netValue)"
                    + " from BillItem b "
                    + " where b.retired=false"
                    + " and b.bill=:bil";
            hm.clear();
            hm.put("bil", b);

            Object[] obj = billItemFacade.findAggregateModified(sql, hm, TemporalType.DATE);

            if (obj == null) {
                continue;
            }

            Double[] dbl = Arrays.copyOf(obj, obj.length, Double[].class);

            b.setMargin(dbl[0]);
            b.setDiscount(dbl[1]);
            b.setNetTotal(dbl[2]);
            billFacade.edit(b);

        }
    }

    public void resetInwardChargeTypeService() {
        String sql;
        Map temMap = new HashMap();

        sql = "select b from Item b "
                + " where type(b)=:tp "
                + " and b.inwardChargeType=:inw ";
        temMap.put("tp", Service.class);
        temMap.put("inw", InwardChargeType.Investigations);
        List<Item> list = getItemFacade().findByJpql(sql, temMap);

        for (Item i : list) {
            i.setInwardChargeType(InwardChargeType.MedicalServices);
            getItemFacade().edit(i);
        }
    }

    public void resetInwardChargeTypeServiceDefault() {
        String sql;
        Map temMap = new HashMap();

        sql = "select b from Item b "
                + " where (type(b)=:tp1 "
                + " or type(b)=:tp2"
                + " or type(b)=:tp3 )"
                + " and b.inwardChargeType is null ";
        temMap.put("tp1", Service.class);
        temMap.put("tp2", TimedItem.class);
        temMap.put("tp3", InwardService.class);
        List<Item> list = getItemFacade().findByJpql(sql, temMap);

        for (Item i : list) {
            i.setInwardChargeType(InwardChargeType.MedicalServices);
            getItemFacade().edit(i);
        }
    }

    public void resetInwardChargeTypeRoomTypeDefault() {
        String sql;
        Map temMap = new HashMap();

        sql = "select b from Item b "
                + " where b.inwardChargeType=:inw1"
                + " or  b.inwardChargeType=:inw2 "
                + " or  b.inwardChargeType=:inw3 "
                + " or  b.inwardChargeType=:inw4 "
                + " or  b.inwardChargeType=:inw5 "
                + " or  b.inwardChargeType=:inw6 "
                + " or  b.inwardChargeType=:inw7 "
                + " or  b.inwardChargeType=:inw8 "
                + " or  b.inwardChargeType=:inw9 "
                + " or  b.inwardChargeType=:inw10 ";

        temMap.put("inw1", InwardChargeType.AdministrationCharge);
        temMap.put("inw2", InwardChargeType.LinenCharges);
        temMap.put("inw3", InwardChargeType.MedicalCareICU);
        temMap.put("inw4", InwardChargeType.MOCharges);
        temMap.put("inw5", InwardChargeType.MaintainCharges);
        temMap.put("inw6", InwardChargeType.NursingCharges);
        temMap.put("inw7", InwardChargeType.RoomCharges);
        //Others
        temMap.put("inw8", InwardChargeType.Medicine);
        temMap.put("inw9", InwardChargeType.ProfessionalCharge);
        temMap.put("inw10", InwardChargeType.MedicalCare);

        List<Item> list = getItemFacade().findByJpql(sql, temMap);
        for (Item i : list) {
            i.setInwardChargeType(InwardChargeType.MedicalServices);
            getItemFacade().edit(i);
        }
    }

    public ItemController getItemController() {
        return itemController;
    }

    public void setItemController(ItemController itemController) {
        this.itemController = itemController;
    }

    private Item fetchPharmacyItem(Item item) {
        Map m = new HashMap();
        m.put("dep", DepartmentType.Store);
        m.put("nm", ("%" + item.getName().toUpperCase()) + "%");
        String sql = (((" select c from Amp c " + " where c.retired=false ") + " and (c.departmentType is null") + " or c.departmentType!=:dep )") + " and (c.name) like :nm ";
        return getItemFacade().findFirstByJpql(sql, m);
    }

    public StockFacade getStockFacade() {
        return stockFacade;
    }

    public void setStockFacade(StockFacade stockFacade) {
        this.stockFacade = stockFacade;
    }

    public double fetchStockQty(Item item) {
        String sql;
        Map m = new HashMap();
        m.put("i", item);
        sql = "select sum(s.stock) from Stock s where s.itemBatch.item=:i";
        return getStockFacade().findDoubleByJpql(sql, m);
    }

    public void removeStoreItem() {
        for (Item storeItem : getItemController().fetchStoreItem()) {

            Item pharmacyItem = fetchPharmacyItem(storeItem);

            if (pharmacyItem == null) {
                continue;
            }

            double qty = fetchStockQty(pharmacyItem);

            if (qty != 0) {
                JsfUtil.addErrorMessage(pharmacyItem.getName() + " NOT Removed Beacause there is stock");
                continue;
            }

            pharmacyItem.setRetired(true);
            pharmacyItem.setRetireComments("Bulk Remove");
            pharmacyItem.setRetiredAt(new Date());
            pharmacyItem.setRetirer(getSessionController().getLoggedUser());
            getItemFacade().edit(pharmacyItem);
        }
    }

    public void updateCancelGRN() {
//        CancelledBill b=new CancelledBill();
//        b.getNetTotal();
//        b.getGrnNetTotal();
//        b.getBillType();

        List<Bill> bills;

        String sql;
        Map m = new HashMap();

        sql = " select b from CancelledBill b where "
                + " b.billType=:bt ";

        m.put("bt", BillType.StoreGrnBill);

        bills = getBillFacade().findByJpql(sql, m);
        for (Bill b : bills) {
            b.setGrnNetTotal(0 - b.getBilledBill().getGrnNetTotal());
            getBillFacade().edit(b);
        }
    }

    public void updateStaffShiftWithRoster() {
        String sql = "select s from StaffShift s"
                + "  where s.retired=false"
                + "  and s.staff is not null "
                + " and s.roster is null";
        List<StaffShift> list = staffShiftFacade.findByJpql(sql);
        if (list == null) {
            return;
        }

        for (StaffShift stf : list) {
            stf.setRoster(stf.getStaff().getRoster());
            staffShiftFacade.edit(stf);
        }
    }

    public void updateBillDeptID() {
        BillType[] btps = {BillType.AgentPaymentReceiveBill, BillType.CashRecieveBill, BillType.GrnPaymentPre, BillType.PettyCash};
        List<BillType> btpList = Arrays.asList(btps);
        String sql = "select s from Bill s"
                + "  where s.retired=false "
                + "  and s.billType in :btp "
                + "  and s.deptId is null ";
        HashMap hm = new HashMap();
        hm.put("btp", btpList);
        List<Bill> list = billFacade.findByJpql(sql, hm);
        if (list == null) {
            return;
        }

        for (Bill stf : list) {
            stf.setDeptId("gen");
            billFacade.edit(stf);
        }
    }

    private StockHistory getPreviousStockHistoryByBatch(ItemBatch itemBatch, Department department, Date date) {
        String sql = ("Select sh from StockHistory sh where sh.retired=false and" + " sh.itemBatch=:itmB and sh.department=:dep and sh.pbItem.billItem.createdAt<:dt ") + " order by sh.pbItem.billItem.createdAt desc";
        HashMap hm = new HashMap();
        hm.put("itmB", itemBatch);
        hm.put("dt", date);
        hm.put("dep", department);
        return getStockHistoryFacade().findFirstByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    private PharmaceuticalBillItem getPreviousPharmacuticalBillByBatch(ItemBatch itemBatch, Department department, Date date) {
        String sql = ((("Select sh from PharmaceuticalBillItem sh where " + " sh.itemBatch=:itmB and sh.billItem.bill.department=:dep ") + " and (sh.billItem.bill.billType=:btp1 or sh.billItem.bill.billType=:btp2 )") + "  and sh.billItem.createdAt<:dt ") + " order by sh.billItem.createdAt desc";
        HashMap hm = new HashMap();
        hm.put("itmB", itemBatch);
        hm.put("dt", date);
        hm.put("dep", department);
        hm.put("btp1", BillType.PharmacyGrnBill);
        hm.put("btp2", BillType.PharmacyPurchaseBill);
        return getPharmaceuticalBillItemFacade().findFirstByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    @Deprecated
    public String importToExcelWithStock() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importToExcelWithStock — see lower::lir's module docs");
    }

    public List<String> getItemNamesFailedToImport() {
        return itemNamesFailedToImport;
    }

    public void setItemNamesFailedToImport(List<String> itemNamesFailedToImport) {
        this.itemNamesFailedToImport = itemNamesFailedToImport;
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importFromExcelByName() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importFromExcelByName — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importFromExcelByBarcode() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importFromExcelByBarcode — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importItemDistributors() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importItemDistributors — see lower::lir's module docs");
    }

    public void tnametoName() {
        List<Amp> amps = getAmpFacade().findAll();
        for (Amp a : amps) {
            if (a.getSname() != null && !a.getSname().trim().isEmpty()) {
                a.setTname(a.getName());
                a.setName(a.getSname());
                getAmpFacade().edit(a);
            }
        }
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importCorrectNameByBarcode() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importCorrectNameByBarcode — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importFindMissingNames() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importFindMissingNames — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importVtmFromExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importVtmFromExcel — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importToExcel — see lower::lir's module docs");
    }

    private String getStringCellValue(org.apache.poi.ss.usermodel.Cell cell) {
        if (cell == null) {
            return "";
        }
        DataFormatter formatter = new DataFormatter(Locale.ENGLISH);
        FormulaEvaluator evaluator = cell.getSheet().getWorkbook().getCreationHelper().createFormulaEvaluator();
        return formatter.formatCellValue(cell, evaluator).trim();
    }

    private double parseDouble(String value) {
        if (value == null || value.trim().isEmpty()) {
            return 0.0;
        }
        try {
            return Double.parseDouble(value.trim());
        } catch (NumberFormatException e) {
            return 0.0;
        }
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importStoreItemsToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importStoreItemsToExcel — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String detectMismatch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for detectMismatch — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importToExcelBarcode() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importToExcelBarcode — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String importToExcelCategoriOnly() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importToExcelCategoriOnly — see lower::lir's module docs");
    }

    public PharmaceuticalItemFacade getPharmaceuticalItemFacade() {
        return pharmaceuticalItemFacade;
    }

    public void setPharmaceuticalItemFacade(PharmaceuticalItemFacade pharmaceuticalItemFacade) {
        this.pharmaceuticalItemFacade = pharmaceuticalItemFacade;
    }

    public void removeAllPharmaceuticalItems() {
        String sql;
        sql = "select p from PharmaceuticalItem p";
        List<PharmaceuticalItem> pis = getPharmaceuticalItemFacade().findByJpql(sql);
        for (PharmaceuticalItem p : pis) {
            getPharmaceuticalItemFacade().remove(p);
        }
    }

    public ItemsDistributorsFacade getItemsDistributorsFacade() {
        return itemsDistributorsFacade;
    }

    public void setItemsDistributorsFacade(ItemsDistributorsFacade itemsDistributorsFacade) {
        this.itemsDistributorsFacade = itemsDistributorsFacade;
    }

    public int getStartRow() {
        return startRow;
    }

    public void setStartRow(int startRow) {
        this.startRow = startRow;
    }

    public int getAmpCol() {
        return ampCol;
    }

    public void setAmpCol(int ampCol) {
        this.ampCol = ampCol;
    }

    public AmpFacade getAmpFacade() {
        return ampFacade;
    }

    public void setAmpFacade(AmpFacade ampFacade) {
        this.ampFacade = ampFacade;
    }

    public AmppFacade getAmppFacade() {
        return amppFacade;
    }

    public void setAmppFacade(AmppFacade amppFacade) {
        this.amppFacade = amppFacade;
    }

    public AtmFacade getAtmFacade() {
        return atmFacade;
    }

    public void setAtmFacade(AtmFacade atmFacade) {
        this.atmFacade = atmFacade;
    }

    public int getMeasurementUnitCol() {
        return issueUnitCol;
    }

    public void setMeasurementUnitCol(int issueUnitCol) {
        this.issueUnitCol = issueUnitCol;
    }

    public int getMeasurementUnitsPerPackCol() {
        return issueUnitsPerPackCol;
    }

    public void setMeasurementUnitsPerPackCol(int issueUnitsPerPackCol) {
        this.issueUnitsPerPackCol = issueUnitsPerPackCol;
    }

    public int getCatCol() {
        return catCol;
    }

    public void setCatCol(int catCol) {
        this.catCol = catCol;
    }

    public VirtualProductIngredientFacade getVtmInAmpFacade() {
        return vtmInAmpFacade;
    }

    public void setVtmInAmpFacade(VirtualProductIngredientFacade vtmInAmpFacade) {
        this.vtmInAmpFacade = vtmInAmpFacade;
    }

    public MeasurementUnitFacade getMuFacade() {
        return muFacade;
    }

    public void setMuFacade(MeasurementUnitFacade muFacade) {
        this.muFacade = muFacade;
    }

    public int getIssueUnitCol() {
        return issueUnitCol;
    }

    public void setIssueUnitCol(int issueUnitCol) {
        this.issueUnitCol = issueUnitCol;
    }

    public int getStrengthUnitCol() {
        return strengthUnitCol;
    }

    public void setStrengthUnitCol(int strengthUnitCol) {
        this.strengthUnitCol = strengthUnitCol;
    }

    public int getIssueUnitsPerPackCol() {
        return issueUnitsPerPackCol;
    }

    public void setIssueUnitsPerPackCol(int issueUnitsPerPackCol) {
        this.issueUnitsPerPackCol = issueUnitsPerPackCol;
    }

    public int getPackUnitCol() {
        return packUnitCol;
    }

    public void setPackUnitCol(int packUnitCol) {
        this.packUnitCol = packUnitCol;
    }

    public PharmaceuticalItemCategoryFacade getPharmaceuticalItemCategoryFacade() {
        return pharmaceuticalItemCategoryFacade;
    }

    public void setPharmaceuticalItemCategoryFacade(PharmaceuticalItemCategoryFacade pharmaceuticalItemCategoryFacade) {
        this.pharmaceuticalItemCategoryFacade = pharmaceuticalItemCategoryFacade;
    }

    public int getStrengthOfIssueUnitCol() {
        return strengthOfIssueUnitCol;
    }

    public void setStrengthOfIssueUnitCol(int strengthOfIssueUnitCol) {
        this.strengthOfIssueUnitCol = strengthOfIssueUnitCol;
    }

    public int getMeasurmentUnitCol() {
        return strengthUnitCol;
    }

    public void setMeasurmentUnitCol(int strengthUnitCol) {
        this.strengthUnitCol = strengthUnitCol;
    }

    public VmpFacade getVmpFacade() {
        return vmpFacade;
    }

    public void setVmpFacade(VmpFacade vmpFacade) {
        this.vmpFacade = vmpFacade;
    }

    public VmppFacade getVmppFacade() {
        return vmppFacade;
    }

    public void setVmppFacade(VmppFacade vmppFacade) {
        this.vmppFacade = vmppFacade;
    }

    public int getVtmCol() {
        return vtmCol;
    }

    public void setVtmCol(int vtmCol) {
        this.vtmCol = vtmCol;
    }

    public VtmFacade getVtmFacade() {
        return vtmFacade;
    }

    public void setVtmFacade(VtmFacade vtmFacade) {
        this.vtmFacade = vtmFacade;
    }

    public VirtualProductIngredientFacade getVtmsVmpsFacade() {
        return vtmInAmpFacade;
    }

    public void setVtmsVmpsFacade(VirtualProductIngredientFacade vtmInAmpFacade) {
        this.vtmInAmpFacade = vtmInAmpFacade;
    }

    public List<Ampp> getAmpps() {
        if (ampps == null) {
            ampps = getAmppFacade().findAll();
        }
        return ampps;
    }

    public void setAmpps(List<Ampp> ampps) {
        this.ampps = ampps;
    }

    public List<Amp> getAmps() {
        if (amps == null) {
            amps = getAmpFacade().findAll();
        }
        return amps;
    }

    public void setAmps(List<Amp> amps) {
        this.amps = amps;
    }

    public List<Vtm> getVtms() {
        if (vtms == null) {
            vtms = getVtmFacade().findAll();
        }
        return vtms;
    }

    public void setVtms(List<Vtm> vtms) {
        this.vtms = vtms;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public int getCodeCol() {
        return codeCol;
    }

    public void setCodeCol(int codeCol) {
        this.codeCol = codeCol;
    }

    public int getManufacturerCol() {
        return manufacturerCol;
    }

    public void setManufacturerCol(int manufacturerCol) {
        this.manufacturerCol = manufacturerCol;
    }

    public int getImporterCol() {
        return importerCol;
    }

    public void setImporterCol(int importerCol) {
        this.importerCol = importerCol;
    }

    public InstitutionController getInstitutionController() {
        return institutionController;
    }

    public void setInstitutionController(InstitutionController institutionController) {
        this.institutionController = institutionController;
    }

    public int getBarcodeCol() {
        return barcodeCol;
    }

    public void setBarcodeCol(int barcodeCol) {
        this.barcodeCol = barcodeCol;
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

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public StockHistoryFacade getStockHistoryFacade() {
        return stockHistoryFacade;
    }

    public void setStockHistoryFacade(StockHistoryFacade stockHistoryFacade) {
        this.stockHistoryFacade = stockHistoryFacade;
    }

    public List<String> getItemsWithDifferentGenericName() {
        return itemsWithDifferentGenericName;
    }

    public void setItemsWithDifferentGenericName(List<String> itemsWithDifferentGenericName) {
        this.itemsWithDifferentGenericName = itemsWithDifferentGenericName;
    }

    public List<String> getItemsWithDifferentCode() {
        return itemsWithDifferentCode;
    }

    public void setItemsWithDifferentCode(List<String> itemsWithDifferentCode) {
        this.itemsWithDifferentCode = itemsWithDifferentCode;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public List<PharmacyImportCol> getItemNotPresent() {
        return itemNotPresent;
    }

    public void setItemNotPresent(List<PharmacyImportCol> itemNotPresent) {
        this.itemNotPresent = itemNotPresent;
    }

    public StoreItemCategoryFacade getStoreItemCategoryFacade() {
        return storeItemCategoryFacade;
    }

    public void setStoreItemCategoryFacade(StoreItemCategoryFacade storeItemCategoryFacade) {
        this.storeItemCategoryFacade = storeItemCategoryFacade;
    }

    public int getDoeCol() {
        return doeCol;
    }

    public void setDoeCol(int doeCol) {
        this.doeCol = doeCol;
    }

    public int getBatchCol() {
        return batchCol;
    }

    public void setBatchCol(int batchCol) {
        this.batchCol = batchCol;
    }

    public int getStockQtyCol() {
        return stockQtyCol;
    }

    public void setStockQtyCol(int stockQtyCol) {
        this.stockQtyCol = stockQtyCol;
    }

    public int getPruchaseRateCol() {
        return pruchaseRateCol;
    }

    public void setPruchaseRateCol(int pruchaseRateCol) {
        this.pruchaseRateCol = pruchaseRateCol;
    }

    public int getSaleRateCol() {
        return saleRateCol;
    }

    public void setSaleRateCol(int saleRateCol) {
        this.saleRateCol = saleRateCol;
    }

    public PharmacyPurchaseController getPharmacyPurchaseController() {
        return pharmacyPurchaseController;
    }

    public void setPharmacyPurchaseController(PharmacyPurchaseController pharmacyPurchaseController) {
        this.pharmacyPurchaseController = pharmacyPurchaseController;
    }

    public String getMessage() {
        return message.toString();
    }

    public void setMessage(String message) {
        this.message = new StringBuilder(message);
    }

    public List<Amp> getUpdatingAmps() {
        return updatingAmps;
    }

    public void setUpdatingAmps(List<Amp> updatingAmps) {
        this.updatingAmps = updatingAmps;
    }

    public List<Amp> getAllAmps() {
        return allAmps;
    }

    public void setAllAmps(List<Amp> allAmps) {
        this.allAmps = allAmps;
    }
}
