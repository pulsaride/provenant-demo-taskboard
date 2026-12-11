package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.CategoryController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.adapters.out.legacy.core.data.ItemSupplierPrices;
import com.divudi.domain.core.data.ItemType;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.core.data.dto.AmpDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.VirtualProductIngredient;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.facade.VirtualProductIngredientFacade;
import com.divudi.adapters.out.legacy.core.facade.VmpFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class AmpController implements Serializable {

    public AmpController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private AmpFacade ejbFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private VmpFacade vmpFacade;

    @Autowired
    @Lazy
    private VirtualProductIngredientFacade vivFacade;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    StockFacade stockFacade;

    List<Amp> selectedItems;

    private Amp current;

    private Vtm vtm;

    private List<Amp> items = null;

    String selectText = "";

    private String tabId = "tabVmp";

    private VirtualProductIngredient addingVtmInVmp;

    private Vmp currentVmp;

    List<Amp> itemsByCode = null;

    List<Amp> listToRemove = null;

    Department department;

    List<Amp> itemList;

    List<ItemSupplierPrices> itemSupplierPrices;

    @Inject
    SessionController sessionController;

    @Inject
    ItemsDistributorsController itemDistributorsController;

    @Inject
    CategoryController categoryController;

    @Inject
    VmpController vmpController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private ItemController itemController;

    @Inject
    private AuditService auditService;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Inject
    private AuditEventController auditEventController;

    private boolean duplicateCode;

    private boolean editable;

    private AmpDto selectedAmpDto;

    private List<AmpDto> ampDtos;

    private List<AmpDto> pharmacyAmpListDtos;

    private List<AuditEvent> ampAuditEvents;

    private String filterStatus = "active";

    List<Amp> ampList = null;

    private List<Amp> filteredItems;
    // TODO(methods_dropped_legacy_signature: getFile, setFile, onTabChange)

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public String navigateToCreateItemList() {
        return "/pharmacy/list_amps?faces-redirect=true";
    }

    public String navigateToCreateMedicineList() {
        return "/pharmacy/list_medicines?faces-redirect=true";
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadAmps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadAmps — see lower::lir's module docs");
    }

    public String navigateToListAllAmps() {
        String jpql = ((("Select amp " + " from Amp amp ") + " where amp.retired=:ret ") + " and amp.departmentType=:dep ") + " order by amp.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("dep", DepartmentType.Pharmacy);
        items = getFacade().findByJpql(jpql, m);
        return "/emr/reports/amps?faces-redirect=true";
    }

    public Amp findOrCreateAmpByName(String ampName) {
        String jpql = "Select amp "
                + " from Amp amp "
                + " where amp.retired=:ret "
                + " and amp.name=:ampName "
                + " and amp.departmentType=:dep "
                + " order by amp.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("ampName", ampName);
        m.put("dep", DepartmentType.Pharmacy);
        Amp amp = getFacade().findFirstByJpql(jpql, m);
        if (amp == null) {
            amp = new Amp();
            amp.setName(ampName);
            amp.setDepartmentType(DepartmentType.Pharmacy); // Set to Pharmacy
            amp.setItemType(ItemType.Amp);
            amp.setSymanticType(SymanticType.Pharmacologic_Substance);
            getFacade().create(amp);
        }
        return amp;
    }

    public void fillItemsForItemSupplierPrices() {
        List<Amp> amps = getLongCodeItems();
        itemSupplierPrices = new ArrayList<>();
        for (Amp a : amps) {
            ItemSupplierPrices p = new ItemSupplierPrices();
            p.setItem(a);
            p.setAmp(a);
            p.setVmp(a.getVmp());
            itemSupplierPrices.add(p);
        }
//        for (ItemSupplierPrices p : itemSupplierPrices) {
//            p.setPp(getPharmacyBean().getLastPurchaseRate(p.getAmp()));
//        }
//        for (ItemSupplierPrices p : itemSupplierPrices) {
//            p.setSp(getPharmacyBean().getLastRetailRate(p.getAmp()));
//        }
//        for (ItemSupplierPrices p : itemSupplierPrices) {
//            p.setSupplier(itemDistributorsController.getDistributor(p.getAmp()));
//        }
    }

    public void fillPricesForItemSupplierPrices() {
//        List<Amp> amps = getLongCodeItems();
//        itemSupplierPrices = new ArrayList<>();
//        for (Amp a : amps) {
//            ItemSupplierPrices p = new ItemSupplierPrices();
//            p.setItem(a);
//            p.setAmp(a);
//            p.setVmp(a.getVmp());
//            itemSupplierPrices.add(p);
//        }
        for (ItemSupplierPrices p : itemSupplierPrices) {
            p.setPp(getPharmacyBean().getLastPurchaseRate(p.getAmp()));
            p.setSp(getPharmacyBean().getLastRetailRate(p.getAmp()));
        }
//        for (ItemSupplierPrices p : itemSupplierPrices) {
//            p.setSupplier(itemDistributorsController.getDistributor(p.getAmp()));
//        }
    }

    public void fillSuppliersForItemSupplierPrices() {
        for (ItemSupplierPrices p : itemSupplierPrices) {
            p.setSupplier(itemDistributorsController.getDistributor(p.getAmp()));
        }
    }

    public List<Amp> getListToRemove() {
        if (listToRemove == null) {
            listToRemove = new ArrayList<>();
        }
        return listToRemove;
    }

    public void setListToRemove(List<Amp> listToRemove) {
        this.listToRemove = listToRemove;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public StockFacade getStockFacade() {
        return stockFacade;
    }

    public void setStockFacade(StockFacade stockFacade) {
        this.stockFacade = stockFacade;
    }

    public List<Amp> getItemList() {
        return itemList;
    }

    public void setItemList(List<Amp> itemList) {
        this.itemList = itemList;
    }

    public double fetchStockQty(Item item) {
        String sql;
        Map m = new HashMap();
        m.put("i", item);
        sql = "select sum(s.stock) from Stock s where s.itemBatch.item=:i";
        return getStockFacade().findDoubleByJpql(sql, m);
    }

    public void removeSelectedItems() {
        for (Amp s : getListToRemove()) {
            double qty = fetchStockQty(s);

            if (qty != 0) {
                JsfUtil.addErrorMessage(s.getName() + " NOT Removed Beacause there is stock");
                continue;
            }

            s.setRetired(true);
            s.setRetireComments("Bulk Remove");
            s.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(s);
        }

        listToRemove = null;
        createItemList();
    }

    public void createMedicineList() {
        Map m = new HashMap();
        m.put("dep", DepartmentType.Pharmacy);
        String sql = ((("select c from PharmaceuticalItem c " + " where c.retired=false ") + " and (c.departmentType is null ") + " or c.departmentType=:dep) ") + " order by c.name";
        items = getFacade().findByJpql(sql, m);
    }

    public void createItemList() {
        Map m = new HashMap();
        m.put("dep", DepartmentType.Pharmacy);
        String sql = ((("select c from Amp c " + " where c.retired=false ") + " and (c.departmentType is null ") + " or c.departmentType=:dep) ") + " order by c.name";
        items = getFacade().findByJpql(sql, m);
    }

    public void createItemListPharmacy() {
        Map m = new HashMap();
        m.put("dep", DepartmentType.Store);
        m.put("dep2", DepartmentType.Inventry);
        String sql = (((("select c from Amp c " + " where c.retired=false ") + " and (c.departmentType is null ") + " or c.departmentType!=:dep ") + " or c.departmentType!=:dep2 )") + " order by c.name ";
        items = getFacade().findByJpql(sql, m);
    }

    public List<Amp> deleteOrNotItem(boolean b, DepartmentType dt) {
        Map m = new HashMap();
        String sql = (" select c from Amp c where " + " (c.departmentType is null") + " or c.departmentType!=:dt )";
        if (b) {
            sql += " and c.retired=false ";
        } else {
            sql += " and c.retired=true ";
        }
        m.put("dt", dt);
        return getFacade().findByJpql(sql, m);
    }

    public List<Amp> deleteOrNotStoreItem(boolean b, DepartmentType dt) {
        Map m = new HashMap();
        String sql = " select c from Amp c where " + " c.departmentType=:dt ";
        if (b) {
            sql += " and c.retired=false ";
        } else {
            sql += " and c.retired=true ";
        }
        m.put("dt", dt);
        return getFacade().findByJpql(sql, m);
    }

    public void pharmacyDeleteItem() {
        itemList = deleteOrNotItem(false, DepartmentType.Store);
    }

    public void pharmacyNoDeleteItem() {
        itemList = deleteOrNotItem(true, DepartmentType.Store);
    }

    public void storeDeleteItem() {
        itemList = deleteOrNotStoreItem(false, DepartmentType.Store);
    }

    public void storeNoDeleteItem() {
        itemList = deleteOrNotStoreItem(true, DepartmentType.Store);
    }

    // onTabChange() not reproduced: its real signature needs org.primefaces.event.TabChangeEvent — no equivalent in the target stack.

    public List<Amp> getSelectedItems() {
        if (selectText.trim().isEmpty()) {
            selectedItems = getFacade().findByJpql("select c from Amp c where c.retired=false order by c.name");
        } else {
            selectedItems = getFacade().findByJpql(("select c from Amp c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        }
        return selectedItems;
    }

    public List<Amp> completeAmp(String qry) {
        List<Amp> suggestions;
        if ((qry == null) || qry.trim().isEmpty()) {
            suggestions = new ArrayList<>();
        } else {
            String jpql = "SELECT c FROM Amp c WHERE c.retired = false AND LOWER(c.name) LIKE :query " + "AND c.departmentType=:dep ORDER BY c.name";
            Map<String, Object> parameters = new HashMap<>();
            parameters.put("query", ("%" + qry.trim().toLowerCase()) + "%");
            parameters.put("dep", DepartmentType.Pharmacy);
            suggestions = getFacade().findByJpqlWithoutCache(jpql, parameters);
        }
        return suggestions;
    }

    public List<Amp> completeAmpAny(String qry) {
        List<Amp> suggestions;
        if ((qry == null) || qry.trim().isEmpty()) {
            suggestions = new ArrayList<>();
        } else {
            String jpql = "SELECT c FROM Amp c WHERE c.retired = false AND (LOWER(c.name) LIKE :query OR LOWER(c.code) LIKE :query) ORDER BY c.name";
            Map<String, Object> parameters = new HashMap<>();
            parameters.put("query", ("%" + qry.trim().toLowerCase()) + "%");
            suggestions = getFacade().findByJpqlWithoutCache(jpql, parameters);
        }
        return suggestions;
    }

    public List<Amp> completeAmpWithRetired(String qry) {
        List<Amp> a = null;
        Map m = new HashMap();
        m.put("n", ("%" + qry) + "%");
        m.put("dep", DepartmentType.Store);
        if (qry != null) {
            a = getFacade().findByJpql((("select c from Amp c where " + " (c.departmentType!=:dep or c.departmentType is null) ") + " and ((c.name) like :n or (c.code)  ") + "like :n or (c.barcode) like :n) order by c.name", m, 30);
        }
        if (a == null) {
            a = new ArrayList<>();
        }
        return a;
    }

    public List<Item> getPharmaceuticalAndStoreItemAmp(String qry) {
        List<Item> a = new ArrayList<>();
        a.addAll(completeAmpWithRetired(qry));
        a.addAll(itemController.completeStoreItemOnlyWithRetired(qry));
        return a;
    }

    public List<Amp> completeAmpByName(String qry) {
        Map<String, Object> m = new HashMap<>();
        m.put("q", ("%" + qry) + "%");
        m.put("dep", DepartmentType.Store);
        if (qry != null) {
            ampList = getFacade().findByJpql(((("select c from Amp c where " + " c.retired = false and ") + " (c.departmentType is null or c.departmentType != :dep) and ") + " (lower(c.name) like lower(:q) or lower(c.code) like lower(:q)) ") + " order by c.name", m, 15);
        }
        if (ampList == null) {
            ampList = new ArrayList<>();
        }
        return ampList;
    }

    public Amp findAmpByName(String name) {
        Map m = new HashMap();
        m.put("n", name);
        if ((name == null) || name.trim().isEmpty()) {
            return null;
        }
        String jpql = ((("select c " + " from Amp c ") + " where ") + " c.retired=:ret") + " and c.name=:n";
        m.put("ret", false);
        m.put("n", name);
        Amp amp = getFacade().findFirstByJpql(jpql, m);
        return amp;
    }

    public List<Vmp> completeVmpByName(String qry) {
        List<Vmp> vmps = new ArrayList<>();
        Map m = new HashMap();
        m.put("n", ("%" + qry) + "%");
        m.put("dep", DepartmentType.Store);
        if (qry != null) {
            vmps = getVmpFacade().findByJpql(((("select c from Vmp c where " + " c.retired=false and") + " (c.departmentType is null") + " or c.departmentType!=:dep )and ") + "((c.name) like :n ) order by c.name", m, 30);
        }
        return vmps;
    }

    public void prepareAddNewVmp() {
        addingVtmInVmp = new VirtualProductIngredient();
    }

    public void prepareAdd() {
        current = new Amp();
        current.setItemType(ItemType.Amp);
        current.setDepartmentType(DepartmentType.Pharmacy);
        selectedAmpDto = null;
        ampAuditEvents = null;
        editable = true;
    }

    public void edit() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select one to edit");
            return;
        }
        // Sync the DTO with current entity
        if (current.getId() != null) {
            selectedAmpDto = createAmpDto(current);
        }
        fillNullFieldsFromVmp(current);
        editable = true;
    }

    private void fillNullFieldsFromVmp(Amp amp) {
        if ((amp == null) || (amp.getVmp() == null)) {
            return;
        }
        Vmp vmp = amp.getVmp();
        if (amp.getCategory() == null) {
            amp.setCategory(vmp.getCategory());
        }
        if (amp.getStrengthOfAnIssueUnit() == null) {
            amp.setStrengthOfAnIssueUnit(vmp.getStrengthOfAnIssueUnit());
        }
        if (amp.getStrengthUnit() == null) {
            amp.setStrengthUnit(vmp.getStrengthUnit());
        }
        if (amp.getDosageForm() == null) {
            amp.setDosageForm(vmp.getDosageForm());
        }
        if (amp.getIssueUnit() == null) {
            amp.setIssueUnit(vmp.getIssueUnit());
        }
    }

    public void prepareEdit() {
        edit();
    }

    public void cancel() {
        current = null;
        selectedAmpDto = null;
        ampAuditEvents = null;
        editable = false;
    }

    public void listnerCategorySelect() {
        if (getCurrent().getCategory() == null) {
            JsfUtil.addErrorMessage("Please Select Category");
            getCurrent().setCode("");
            return;
        }
        if (getCurrent().getCategory().getDescription() == null || getCurrent().getCategory().getDescription().isEmpty()) {
            getCurrent().getCategory().setDescription(getCurrent().getName());
        }

        Map m = new HashMap();
        String sql = "select c from Amp c "
                + " where c.retired=false"
                + " and c.category=:cat "
                + " and c.code is not null "
                + " and (c.departmentType is null "
                + " or c.departmentType=:dep) "
                + " order by c.code desc";

        m.put("dep", DepartmentType.Pharmacy);
        m.put("cat", getCurrent().getCategory());

        Amp amp = getFacade().findFirstByJpql(sql, m);

        DecimalFormat df = new DecimalFormat("0000");
        if (amp != null && !amp.getCode().isEmpty()) {

            String s = amp.getCode().substring(2);

            int i = Integer.parseInt(s);
            i++;
            if (getCurrent().getId() != null) {
                Amp selectedAmp = getFacade().find(getCurrent().getId());
                if (!getCurrent().getCategory().equals(selectedAmp.getCategory())) {
                    getCurrent().setCode(getCurrent().getCategory().getDescription() + df.format(i));
                } else {
                    getCurrent().setCode(selectedAmp.getCode());
                }
            } else {
                getCurrent().setCode(getCurrent().getCategory().getDescription() + df.format(i));
            }
        } else {
            getCurrent().setCode(getCurrent().getCategory().getDescription() + df.format(1));
        }
    }

    public void setSelectedItems(List<Amp> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    private boolean errorCheck() {
        if (current.getCategory() == null) {
            JsfUtil.addErrorMessage("Please Select Category");
            return true;
        }
        if (getTabId().equals("tabVmp")) {
            if (getCurrent().getVmp() == null) {
                JsfUtil.addErrorMessage("Please Select VMP");
                return true;
            }
        }
        if ((getCurrent().getCode() == null) || getCurrent().getCode().isEmpty()) {
            JsfUtil.addErrorMessage("Code Empty.You Can't Save Item without Code.");
            return true;
        }
        return false;
    }

    private boolean errorCheckForGen() {
        if (addingVtmInVmp == null) {
            return true;
        }
        if (addingVtmInVmp.getVtm() == null) {
            JsfUtil.addErrorMessage("Select Vtm");
            return true;
        }
        if (currentVmp == null) {
            return true;
        }
        if (addingVtmInVmp.getStrength() == 0.0) {
            JsfUtil.addErrorMessage("Type Strength");
            return true;
        }
        if (currentVmp.getCategory() == null) {
            JsfUtil.addErrorMessage("Select Category");
            return true;
        }
        if (addingVtmInVmp.getStrengthUnit() == null) {
            JsfUtil.addErrorMessage("Select Strenth Unit");
            return true;
        }
        return false;
    }

    public String createVmpName() {
        return (((((addingVtmInVmp.getVtm().getName() + " ") + addingVtmInVmp.getStrength()) + " ") + addingVtmInVmp.getStrengthUnit().getName()) + " ") + currentVmp.getCategory().getName();
    }

    public String createAmpName() {
        if (getTabId().equals("tabGen")) {
            return getCurrentVmp().getName();
        } else {
            return getCurrent().getVmp().getName();
        }
    }

    private void saveVmp() {
        if (currentVmp.getName() == null || currentVmp.getName().isEmpty()) {
            currentVmp.setName(createVmpName());
        }

        if (currentVmp.getId() == null || currentVmp.getId() == 0) {
            getVmpFacade().create(currentVmp);
        } else {
            getVmpFacade().edit(currentVmp);
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void save() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for save — see lower::lir's module docs");
    }

    public boolean checkItemCode(String code, Amp savingAmp) {
        if (savingAmp == null) {
            return false;
        }
        Map m = new HashMap();
        String jpql = ("select c from Amp c " + " where c.retired=false") + " and (c.code is not null and c.code=:icode)";
        if (savingAmp.getId() != null) {
            jpql += " and c.id <> :id ";
            m.put("id", savingAmp.getId());
        }
        m.put("icode", code);
        Amp amp = getFacade().findFirstByJpql(jpql, m);
        return amp != null;
    }

    public void checkCodeDuplicate() {
        duplicateCode = checkItemCode(current.getCode(), current);
        if (duplicateCode) {
            JsfUtil.addErrorMessage("This Code has Already been Used.");
        }
    }

    public void generateCode() {
        int length = configOptionApplicationController.getIntegerValueByKey("AMP_CODE_LENGTH", 4);
        String code = "";

        if (configOptionApplicationController.getBooleanValueByKey("AMP_CODE_NUMERIC_ONLY")) {
            code = generateNumericCode(length);
        } else if (configOptionApplicationController.getBooleanValueByKey("AMP_CODE_CHARACTERS_ONLY")) {
            code = generateCharacterCode(length);
        } else if (configOptionApplicationController.getBooleanValueByKey("AMP_CODE_ALPHANUMERIC")) {
            code = generateAlphaNumericCode(length);
        } else {
            // Default fallback if no generation mode is configured - use numeric
            code = generateNumericCode(length);
            JsfUtil.addSuccessMessage("Generated numeric code (default mode). Configure AMP_CODE_* options for other formats.");
        }

        if (code != null && !code.trim().isEmpty()) {
            current.setCode(code);
            checkCodeDuplicate();
            if (!duplicateCode) {
                JsfUtil.addSuccessMessage("Unique code generated successfully: " + code);
            }
        } else {
            JsfUtil.addErrorMessage("Failed to generate code. Please check configuration.");
        }
    }

    private String generateNumericCode(int length) {
        long max = 0;
        List<Amp> all = findItems();
        for (Amp a : all) {
            try {
                long val = Long.parseLong(a.getCode());
                if (val > max) {
                    max = val;
                }
            } catch (Exception e) {
            }
        }
        long next = max + 1;
        String format = "%0" + length + "d";
        String code = String.format(format, next);
        while (checkItemCode(code, current)) {
            next++;
            code = String.format(format, next);
        }
        return code;
    }

    private String generateCharacterCode(int length) {
        String base = generateShortCode(current.getName());
        if (base.isEmpty()) {
            base = "AMP"; // Default fallback
        }
        if (base.length() > length) {
            base = base.substring(0, length);
        }
        String code = base.toUpperCase();
        int index = 1;
        while (checkItemCode(code, current)) {
            String suffix = String.valueOf(index);
            int cut = Math.max(0, length - suffix.length());
            String prefix = base.length() > cut ? base.substring(0, cut) : base;
            code = (prefix + suffix).toUpperCase();
            index++;
        }
        if (code.length() > length) {
            code = code.substring(0, length);
        }
        return code;
    }

    private String generateAlphaNumericCode(int length) {
        String base = generateShortCode(current.getName()).toUpperCase();
        if (base.length() >= length) {
            base = base.substring(0, length - 1);
        }
        int digits = Math.max(1, length - base.length());
        long index = 1;
        String code;
        String format = "%0" + digits + "d";
        code = base + String.format(format, index);
        while (checkItemCode(code, current)) {
            index++;
            code = base + String.format(format, index);
        }
        return code;
    }

    private String generateShortCode(String name) {
        StringBuilder sc = new StringBuilder();
        if (name == null || name.trim().isEmpty()) {
            return "";
        }
        String[] words = name.split(" ");
        if (words.length == 1 && words[0].length() >= 3) {
            sc = new StringBuilder(words[0].substring(0, 3).toLowerCase());
        } else {
            for (String w : words) {
                if (!w.isEmpty()) {
                    sc.append(w.charAt(0));
                }
            }
            sc = new StringBuilder(sc.toString().toLowerCase());
        }
        return sc.toString();
    }

    public void saveSelected() {
        if (errorCheck()) {
            return;
        }
//
//        if (getTabId().toString().equals("tabGen")) {
//            if (errorCheckForGen()) {
//                return;
//            }
//
//            saveVmp();
//            getAddingVtmInVmp().setVmp(currentVmp);
//            if (getAddingVtmInVmp().getId() == null || getAddingVtmInVmp().getId() == null) {
//                getVivFacade().create(getAddingVtmInVmp());
//            } else {
//                getVivFacade().edit(getAddingVtmInVmp());
//            }
//
//            getCurrent().setVmp(currentVmp);
//        }

        if (current.getName() == null || current.getName().isEmpty()) {
            current.setName(createAmpName());
        }

        current.setDepartmentType(DepartmentType.Pharmacy);

        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        // getItems();
        editable = false;
    }

    public void saveAmp(Amp amp) {
        if (amp == null) {
            return;
        }
        if (amp.getId() == null) {
            getFacade().create(amp);
        } else {
            getFacade().edit(amp);
        }
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public AmpFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(AmpFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Amp getCurrent() {
        if (current == null) {
            current = new Amp();
        }
        return current;
    }

    public void setCurrent(Amp current) {
        this.current = current;
        currentVmp = new Vmp();
        addingVtmInVmp = new VirtualProductIngredient();
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void delete() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    private AmpFacade getFacade() {
        return ejbFacade;
    }

    public List<Amp> getItems() {
        if (items == null) {
            String jpql;
            Map<String, Object> params = new HashMap<>();
            jpql = ("select a " + " from Amp a ") + " where a.departmentType=:dep ";
            params.put("dep", DepartmentType.Pharmacy);
            if ("active".equals(filterStatus)) {
                jpql += "and a.retired=:retired ";
                params.put("retired", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    jpql += "and a.retired=:retired ";
                    params.put("retired", true);
                }
            }
            jpql += "order by a.name";
            items = getFacade().findByJpql(jpql, params);
        }
        return items;
    }

    public List<Amp> findItems() {
        String jpql = ((("select a " + " from Amp a ") + " where a.retired=:ret") + " and a.departmentType=:dep") + " order by a.name";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("dep", DepartmentType.Pharmacy);
        return getFacade().findByJpql(jpql, params);
    }

    public List<Amp> getLongCodeItems() {
        List<Amp> lst;
        String sql;
        sql = "select a from Amp a where a.retired=false and length(a.code) > 5";
        lst = getFacade().findByJpql(sql);
        return lst;
    }

    public Vtm getVtm() {
        return vtm;
    }

    public void setVtm(Vtm vtm) {
        this.vtm = vtm;
    }

    public String getTabId() {
        return tabId;
    }

    public void setTabId(String tabId) {
        this.tabId = tabId;
    }

    public VirtualProductIngredient getAddingVtmInVmp() {
        if (addingVtmInVmp == null) {
            addingVtmInVmp = new VirtualProductIngredient();
        }
        return addingVtmInVmp;
    }

    public void setAddingVtmInVmp(VirtualProductIngredient addingVtmInVmp) {
        this.addingVtmInVmp = addingVtmInVmp;
    }

    public Vmp getCurrentVmp() {
        if (currentVmp == null) {
            currentVmp = new Vmp();
        }
        return currentVmp;
    }

    public void setCurrentVmp(Vmp currentVmp) {
        this.currentVmp = currentVmp;
        getCurrent().setVmp(currentVmp);
    }

    public VmpFacade getVmpFacade() {
        return vmpFacade;
    }

    public void setVmpFacade(VmpFacade vmpFacade) {
        this.vmpFacade = vmpFacade;
    }

    public VirtualProductIngredientFacade getVivFacade() {
        return vivFacade;
    }

    public void setVivFacade(VirtualProductIngredientFacade vivFacade) {
        this.vivFacade = vivFacade;
    }

    public List<Amp> getFilteredItems() {
        return filteredItems;
    }

    public void setFilteredItems(List<Amp> filteredItems) {
        this.filteredItems = filteredItems;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<ItemSupplierPrices> getItemSupplierPrices() {
        return itemSupplierPrices;
    }

    public void setItemSupplierPrices(List<ItemSupplierPrices> itemSupplierPrices) {
        this.itemSupplierPrices = itemSupplierPrices;
    }

    public void setItems(List<Amp> items) {
        this.items = items;
    }

    public ConfigOptionApplicationController getConfigOptionApplicationController() {
        return configOptionApplicationController;
    }

    public void setConfigOptionApplicationController(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public boolean isDuplicateCode() {
        return duplicateCode;
    }

    public void setDuplicateCode(boolean duplicateCode) {
        this.duplicateCode = duplicateCode;
    }

    public boolean isEditable() {
        return editable;
    }

    public void setEditable(boolean editable) {
        this.editable = editable;
    }

    public List<Amp> findAmpsNeedingCodeGeneration() {
        int minCodeLength = configOptionApplicationController.getIntegerValueByKey("AMP_CODE_LENGTH", 4);
        String jpql = (("select a from Amp a " + " where a.retired = false ") + " and (a.code is null or a.code = '' or length(a.code) < :minLength)") + " order by a.name";
        Map<String, Object> params = new HashMap<>();
        params.put("minLength", minCodeLength);
        return getFacade().findByJpql(jpql, params);
    }

    public int getAmpsNeedingCodeGenerationCount() {
        int minCodeLength = configOptionApplicationController.getIntegerValueByKey("AMP_CODE_LENGTH", 4);

        String jpql = "select count(a) from Amp a "
                + " where a.retired = false "
                + " and (a.code is null or a.code = '' or length(a.code) < :minLength)";

        Map<String, Object> params = new HashMap<>();
        params.put("minLength", minCodeLength);

        Long count = getFacade().findLongByJpql(jpql, params);
        return count != null ? count.intValue() : 0;
    }

    public void prepareBulkCodeGeneration() {
        List<Amp> ampsToUpdate = findAmpsNeedingCodeGeneration();
        if (ampsToUpdate.isEmpty()) {
            JsfUtil.addSuccessMessage("All AMPs already have proper codes. No action needed.");
            return;
        }

        String message = String.format("Found %d AMPs that need code generation/improvement:%n%n", ampsToUpdate.size());
        StringBuilder details = new StringBuilder();
        int displayLimit = 10; // Show first 10 items

        for (int i = 0; i < Math.min(ampsToUpdate.size(), displayLimit); i++) {
            Amp amp = ampsToUpdate.get(i);
            String currentCode = amp.getCode();
            details.append(String.format("- %s (Current code: %s)%n",
                amp.getName(),
                (currentCode == null || currentCode.trim().isEmpty()) ? "MISSING" : "'" + currentCode + "'"));
        }

        if (ampsToUpdate.size() > displayLimit) {
            details.append(String.format("... and %d more items%n", ampsToUpdate.size() - displayLimit));
        }

        JsfUtil.addInfoMessage(message + details.toString());
    }

    public void performBulkCodeGeneration() {
        List<Amp> ampsToUpdate = findAmpsNeedingCodeGeneration();
        if (ampsToUpdate.isEmpty()) {
            JsfUtil.addSuccessMessage("All AMPs already have proper codes. No action needed.");
            return;
        }

        int successCount = 0;
        int errorCount = 0;
        int minCodeLength = configOptionApplicationController.getIntegerValueByKey("AMP_CODE_LENGTH", 4);

        StringBuilder errors = new StringBuilder();

        for (Amp amp : ampsToUpdate) {
            try {
                String existingCode = amp.getCode();
                String newCode = null;

                if (existingCode == null || existingCode.trim().isEmpty()) {
                    // Generate new code
                    newCode = generateCodeForAmp(amp);
                } else if (existingCode.length() < minCodeLength) {
                    // Pad existing short code with leading zeros
                    newCode = padCodeWithZeros(existingCode, minCodeLength);
                }

                if (newCode != null && !newCode.trim().isEmpty()) {
                    // Verify uniqueness
                    if (!checkItemCode(newCode, amp)) {
                        amp.setCode(newCode);
                        amp.setEditedAt(new Date());
                        amp.setEditer(getSessionController().getLoggedUser());
                        getFacade().edit(amp);
                        successCount++;
                    } else {
                        errorCount++;
                        errors.append(String.format("Failed to generate unique code for %s%n", amp.getName()));
                    }
                } else {
                    errorCount++;
                    errors.append(String.format("Failed to generate code for %s%n", amp.getName()));
                }

            } catch (Exception e) {
                errorCount++;
                errors.append(String.format("Error processing %s: %s%n", amp.getName(), e.getMessage()));
            }
        }

        // Clear cache and refresh
        recreateModel();

        // Report results
        if (successCount > 0) {
            JsfUtil.addSuccessMessage(String.format("Successfully generated codes for %d AMPs.", successCount));
        }

        if (errorCount > 0) {
            JsfUtil.addErrorMessage(String.format("%d AMPs had errors:%n%s", errorCount, errors.toString()));
        }
    }

    private String generateCodeForAmp(Amp amp) {
        int length = configOptionApplicationController.getIntegerValueByKey("AMP_CODE_LENGTH", 4);

        // Temporarily set the amp as current to use existing generation methods
        Amp originalCurrent = this.current;
        this.current = amp;

        String code = "";
        try {
            if (configOptionApplicationController.getBooleanValueByKey("AMP_CODE_NUMERIC_ONLY")) {
                code = generateNumericCode(length);
            } else if (configOptionApplicationController.getBooleanValueByKey("AMP_CODE_CHARACTERS_ONLY")) {
                code = generateCharacterCode(length);
            } else if (configOptionApplicationController.getBooleanValueByKey("AMP_CODE_ALPHANUMERIC")) {
                code = generateAlphaNumericCode(length);
            } else {
                // Default to numeric
                code = generateNumericCode(length);
            }
        } finally {
            // Restore original current
            this.current = originalCurrent;
        }

        return code;
    }

    private String padCodeWithZeros(String existingCode, int minLength) {
        if (existingCode == null) {
            return null;
        }

        String trimmedCode = existingCode.trim();
        if (trimmedCode.length() >= minLength) {
            return trimmedCode;
        }

        // Check if the code is numeric - if so, pad with zeros
        try {
            Long.parseLong(trimmedCode);
            // It's numeric, pad with leading zeros
            String format = "%0" + minLength + "d";
            return String.format(format, Long.parseLong(trimmedCode));
        } catch (NumberFormatException e) {
            // It's not numeric, pad with zeros at the beginning
            StringBuilder padded = new StringBuilder();
            int zerosNeeded = minLength - trimmedCode.length();
            for (int i = 0; i < zerosNeeded; i++) {
                padded.append("0");
            }
            padded.append(trimmedCode);
            return padded.toString();
        }
    }

    public List<AmpDto> getAmpDtos() {
        String jpql = (("SELECT new com.divudi.core.data.dto.AmpDto(" + "a.id, a.name, a.code, a.barcode, a.inactive, ") + "v.id, v.name) ") + "FROM Amp a LEFT JOIN a.vmp v WHERE a.departmentType=:dep ";
        Map<String, Object> params = new HashMap<>();
        params.put("dep", DepartmentType.Pharmacy);
        if ("active".equals(filterStatus)) {
            jpql += "AND a.inactive=:inactive ";
            params.put("inactive", false);
        } else {
            if ("inactive".equals(filterStatus)) {
                jpql += "AND a.inactive=:inactive ";
                params.put("inactive", true);
            }
        }
        jpql += "ORDER BY a.name";
        return (List<AmpDto>) (getFacade().findLightsByJpql(jpql, params));
    }

    public List<AmpDto> completeAmpDto(String query) {
        if ((query == null) || (query.trim().length() < 2)) {
            return new ArrayList<>();
        }
        String jpql = ((((("SELECT new com.divudi.core.data.dto.AmpDto(" + "a.id, a.name, a.code, a.barcode, a.inactive, ") + "v.id, v.name) ") + "FROM Amp a LEFT JOIN a.vmp v ") + "WHERE (LOWER(a.name) LIKE :query OR LOWER(a.code) LIKE :query OR LOWER(a.barcode) LIKE :query) ") + "AND a.departmentType=:dep ") + "AND a.retired=false ";
        Map<String, Object> params = new HashMap<>();
        params.put("query", ("%" + query.toLowerCase()) + "%");
        params.put("dep", DepartmentType.Pharmacy);
        if ("active".equals(filterStatus)) {
            jpql += "AND a.inactive=:inactive ";
            params.put("inactive", false);
        } else {
            if ("inactive".equals(filterStatus)) {
                jpql += "AND a.inactive=:inactive ";
                params.put("inactive", true);
            }
        }
        jpql += "ORDER BY a.name";
        return (List<AmpDto>) (getFacade().findLightsByJpql(jpql, params));
    }

    public void setSelectedAmpDto(AmpDto selectedAmpDto) {
        this.selectedAmpDto = selectedAmpDto;
        if ((selectedAmpDto != null) && (selectedAmpDto.getId() != null)) {
            this.current = getFacade().find(selectedAmpDto.getId());
        } else {
            this.current = null;
        }
    }

    public AmpDto getSelectedAmpDto() {
        return selectedAmpDto;
    }

    public AmpDto createAmpDto(Amp amp) {
        if (amp == null) {
            return null;
        }
        return new AmpDto(amp.getId(), amp.getName(), amp.getCode(),
                amp.getBarcode(), amp.isInactive(),
                amp.getVmp() != null ? amp.getVmp().getId() : null,
                amp.getVmp() != null ? amp.getVmp().getName() : null);
    }

    public String getFilterStatus() {
        return filterStatus;
    }

    public void setFilterStatus(String filterStatus) {
        this.filterStatus = filterStatus;
    }

    public void setFilterToActive() {
        filterStatus = "active";
        refreshData();
    }

    public void setFilterToInactive() {
        filterStatus = "inactive";
        refreshData();
    }

    public void setFilterToAll() {
        filterStatus = "all";
        refreshData();
    }

    public void refreshData() {
        recreateModel();
        ampDtos = null; // Clear DTO cache
        pharmacyAmpListDtos = null;

        // Clear selection if current item doesn't match new filter
        if (current != null) {
            boolean shouldKeepSelection = false;
            switch (filterStatus) {
                case "active":
                    shouldKeepSelection = !current.isInactive();
                    break;
                case "inactive":
                    shouldKeepSelection = current.isInactive();
                    break;
                case "all":
                    shouldKeepSelection = true;
                    break;
            }

            if (!shouldKeepSelection) {
                current = null;
                selectedAmpDto = null;
                ampAuditEvents = null;
            }
        }
    }

    public boolean isShowingActive() {
        return "active".equals(filterStatus);
    }

    public boolean isShowingInactive() {
        return "inactive".equals(filterStatus);
    }

    public boolean isShowingAll() {
        return "all".equals(filterStatus);
    }

    public String getFilterStatusDisplay() {
        switch (filterStatus) {
            case "active":
                return "Active AMPs";
            case "inactive":
                return "Inactive AMPs";
            case "all":
                return "All AMPs";
            default:
                return "Active AMPs";
        }
    }

    private Map<String, Object> createAuditMap(Amp amp) {
        Map<String, Object> auditData = new HashMap<>();
        if (amp != null) {
            // Core identification
            auditData.put("id", amp.getId());
            auditData.put("name", amp.getName());
            auditData.put("code", amp.getCode());
            auditData.put("barcode", amp.getBarcode());
            auditData.put("retired", amp.isRetired());
            auditData.put("departmentType", amp.getDepartmentType() != null ?
                    amp.getDepartmentType().toString() : null);

            // VMP relationship
            auditData.put("vmpId", amp.getVmp() != null ? amp.getVmp().getId() : null);
            auditData.put("vmpName", amp.getVmp() != null ? amp.getVmp().getName() : null);

            // ATM relationship (if exists)
            auditData.put("atmId", amp.getAtm() != null ? amp.getAtm().getId() : null);
            auditData.put("atmName", amp.getAtm() != null ? amp.getAtm().getName() : null);

            // Category and type information
            auditData.put("categoryId", amp.getCategory() != null ? amp.getCategory().getId() : null);
            auditData.put("categoryName", amp.getCategory() != null ? amp.getCategory().getName() : null);
            auditData.put("itemType", amp.getItemType() != null ? amp.getItemType().toString() : null);

            // Business rules
            auditData.put("discountAllowed", amp.isDiscountAllowed());
            auditData.put("refundsAllowed", amp.isRefundsAllowed());
            auditData.put("consumptionAllowed", amp.isConsumptionAllowed());
            auditData.put("allowFractions", amp.isAllowFractions());

            // Strength and units
            auditData.put("strengthOfAnIssueUnit", amp.getStrengthOfAnIssueUnit());
            auditData.put("strengthUnit", amp.getStrengthUnit());
            auditData.put("issueUnit", amp.getIssueUnit());
        }
        return auditData;
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    public void toggleAmpStatus() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toggleAmpStatus — see lower::lir's module docs");
    }

    public String getToggleStatusButtonText() {
        if (current == null || current.getId() == null) {
            return "Toggle Status";
        }
        return current.isInactive() ? "Activate" : "Deactivate";
    }

    public String getToggleStatusButtonIcon() {
        if (current == null || current.getId() == null) {
            return "fas fa-toggle-off";
        }
        return current.isInactive() ? "fas fa-check-circle" : "fas fa-times-circle";
    }

    public String getToggleStatusButtonClass() {
        if (current == null || current.getId() == null) {
            return "ui-button-secondary";
        }
        // If inactive, show green "Activate" button
        // If active, show orange "Deactivate" button
        return current.isInactive() ? "ui-button-success" : "ui-button-warning";
    }

    public void fillAmpAuditEvents() {
        if (current != null && current.getId() != null) {
            try {
                String jpql = "SELECT a FROM AuditEvent a WHERE a.objectId = :objectId "
                        + "AND a.entityType = :entityType ORDER BY a.eventDataTime DESC";
                Map<String, Object> parameters = new HashMap<>();
                parameters.put("objectId", current.getId());
                parameters.put("entityType", "Amp");

                ampAuditEvents = auditEventFacade.findByJpql(jpql, parameters);
            } catch (Exception e) {
                ampAuditEvents = new ArrayList<>();
                JsfUtil.addErrorMessage("Error loading audit history: " + e.getMessage());
            }
        } else {
            ampAuditEvents = new ArrayList<>();
        }
    }

    public String navigateToAmpAuditEvents() {
        fillAmpAuditEvents();
        return "/pharmacy/admin/amp_audit_events?faces-redirect=true";
    }

    public List<AuditEvent> getAmpAuditEvents() {
        if (ampAuditEvents == null) {
            fillAmpAuditEvents();
        }
        return ampAuditEvents;
    }

    public void refreshAuditEvents() {
        ampAuditEvents = null;
        fillAmpAuditEvents();
    }

    public List<AmpDto> getPharmacyAmpListDtos() {
        if (pharmacyAmpListDtos == null) {
            String jpql = ((((((((("SELECT new com.divudi.core.data.dto.AmpDto(" + "a.id, a.name, a.code, a.barcode, a.inactive, ") + "v.name, df.name, cat.name, ") + "a.numberOfDaysToMarkAsShortExpiary, ") + "a.discountAllowed, a.refundsAllowed, ") + "a.consumptionAllowed, a.allowFractions) ") + "FROM Amp a ") + "LEFT JOIN a.vmp v ") + "LEFT JOIN a.dosageForm df ") + "LEFT JOIN a.category cat ") + "WHERE a.retired=false AND a.departmentType=:dep ";
            Map<String, Object> params = new HashMap<>();
            params.put("dep", DepartmentType.Pharmacy);
            if ("active".equals(filterStatus)) {
                jpql += "AND a.inactive=:inact ";
                params.put("inact", false);
            } else {
                if ("inactive".equals(filterStatus)) {
                    jpql += "AND a.inactive=:inact ";
                    params.put("inact", true);
                }
            }
            jpql += "ORDER BY a.name";
            pharmacyAmpListDtos = (List<AmpDto>) (getEjbFacade().findLightsByJpql(jpql, params));
        }
        return pharmacyAmpListDtos;
    }

    public String navigateToAmpList() {
        filterStatus = "all";
        pharmacyAmpListDtos = null;
        getPharmacyAmpListDtos();
        return "/pharmacy/admin/amp_list?faces-redirect=true";
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AmpDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AmpConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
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
