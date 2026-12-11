package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.BillBeanController; import com.divudi.bean.common.BillSearch; import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.bean.common.DepartmentController; import com.divudi.bean.common.EnumController; import com.divudi.bean.common.ExcelController; import com.divudi.adapters.out.legacy.bean.common.OpdPreSettleController; import com.divudi.adapters.out.legacy.bean.common.PdfController; import com.divudi.bean.common.SessionController; import com.divudi.adapters.out.legacy.bean.common.TokenController; import com.divudi.adapters.out.legacy.bean.common.TransferController; import com.divudi.bean.common.WebUserController;

import com.divudi.adapters.out.legacy.bean.cashTransaction.CashBookEntryController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerEntryController;
import com.divudi.bean.channel.ChannelSearchController;
import com.divudi.adapters.out.legacy.bean.channel.analytics.ReportTemplateController;
import com.divudi.adapters.out.legacy.bean.opd.OpdBillController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.IncomeBundle;
import com.divudi.core.data.IncomeRow;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.data.dto.PharmacyFreeItemReceivedDTO;
import com.divudi.domain.core.data.dto.PharmacyFreeItemSummaryDTO;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.core.light.common.BillLight;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: downloadingExcel: StreamedContent)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PharmacyProcurementReportController implements Serializable {

    public PharmacyProcurementReportController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private DrawerFacade drawerFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Inject
    private BillBeanController billBean;

    @Inject
    private SessionController sessionController;

    @Inject
    private TransferController transferController;

    @Inject
    private PharmacySaleBhtController pharmacySaleBhtController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private OpdPreSettleController opdPreSettleController;

    @Inject
    private PharmacyPreSettleController pharmacyPreSettleController;

    @Inject
    private TokenController tokenController;

    @Inject
    private DepartmentController departmentController;

    @Inject
    private BillSearch billSearch;

    @Inject
    private PharmacyBillSearch pharmacyBillSearch;

    @Inject
    private OpdBillController opdBillController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private ChannelSearchController channelSearchController;

    @Inject
    private ReportTemplateController reportTemplateController;

    @Inject
    private CashBookEntryController cashBookEntryController;

    @Inject
    private ExcelController excelController;

    @Inject
    private PdfController pdfController;

    @Inject
    private DrawerEntryController drawerEntryController;

    @Inject
    private DrawerController drawerController;

    @Inject
    private EnumController enumController;

    private String visitType;

    private String methodType;

    private String searchType;

    private String reportType;

    private Date fromDate;

    private Date toDate;

    private Category category;

    private BillType billType;

    private BillTypeAtomic billTypeAtomic;

    private BillClassType billClassType;

    private PaymentMethod paymentMethod;

    private List<PaymentMethod> paymentMethods;

    private WebUser webUser;

    private Staff staff;

    private Staff currentStaff;

    private Institution institution;

    private Institution creditCompany;

    private Institution dealer;

    private Institution site;

    private Institution toSite;

    private Institution fromInstitution;

    private Institution toInstitution;

    private Department department;

    private Department fromDepartment;

    private Department toDepartment;

    private Patient patient;

    private PatientEncounter patientEncounter;

    private Item item;

    private SearchKeyword searchKeyword;

    private ReportKeyWord reportKeyWord;

    private IncomeBundle bundle;

    private int maxResult = 50;

    private List<BillLight> donationBills;

    private BillLight billLight;

    private DepartmentType[] departmentTypes;

    private String freeItemReportType = "DETAIL";

    private List<PharmacyFreeItemReceivedDTO> freeItemRows;

    private List<PharmacyFreeItemSummaryDTO> freeItemSummaryRows;

    private double freeItemTotalPaidQty;

    private double freeItemTotalFreeQty;

    private double freeItemTotalFreeValue;

    private double freeItemTotalReturnedPaidQty;

    private double freeItemTotalReceivedPaidQty;

    private double freeItemTotalReceivedFreeQty;

    private double freeItemTotalReturnedFreeQty;

    private long freeItemLineCount;

    private long freeItemBillCount;
    // TODO(methods_dropped_legacy_signature: getDownloadingExcel, setDownloadingExcel, getFile, setFile)

    public String navigateToPurchaseItemList() {
        return "/pharmacy/reports/procurement_reports/purchase_item_list?faces-redirect=true";
    }

    public String navigateToDonationBillList() {
        generateDonationBillList();
        return "/pharmacy/reports/procurement_reports/donation_bill_list?faces-redirect=true";
    }

    public String navigateToDonationBillListPrint() {
        generateDonationBillList();
        return "/pharmacy/reports/procurement_reports/donation_bill_list_print?faces-redirect=true";
    }

    public String navigateToFreeItemsReceivedReport() {
        resetFreeItemFilters();
        fromDate = CommonFunctions.getStartOfDay();
        toDate = CommonFunctions.getEndOfDay();
        return "/pharmacy/pharmacy_report_grn_free_items_by_supplier?faces-redirect=true";
    }

    public String navigateToViewDonationBill() {
        if (billLight == null) {
            JsfUtil.addErrorMessage("No Bill Selected");
            return null;
        }
        Bill b = billFacade.find(billLight.getId());
        pharmacyBillSearch.setBill(b);
        return "/pharmacy/pharmacy_reprint_purchase?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:setDownloadingExcel)
    public void resetAllFiltersExceptDateRange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetAllFiltersExceptDateRange — see lower::lir's module docs");
    }

    private void resetFreeItemFilters() {
        setInstitution(null);
        setSite(null);
        setDepartment(null);
        setDealer(null);
        setItem(null);
        departmentTypes = null;
        freeItemReportType = "DETAIL";
        freeItemRows = new ArrayList<>();
        freeItemSummaryRows = new ArrayList<>();
        freeItemTotalPaidQty = 0;
        freeItemTotalFreeQty = 0;
        freeItemTotalFreeValue = 0;
        freeItemTotalReturnedPaidQty = 0;
        freeItemTotalReceivedPaidQty = 0;
        freeItemTotalReceivedFreeQty = 0;
        freeItemTotalReturnedFreeQty = 0;
        freeItemLineCount = 0;
        freeItemBillCount = 0;
    }

    public void processFreeItemsReceivedReport() {
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select the from and to dates");
            return;
        }
        freeItemRows = new ArrayList<>();
        freeItemSummaryRows = new ArrayList<>();
        freeItemTotalPaidQty = 0;
        freeItemTotalFreeQty = 0;
        freeItemTotalFreeValue = 0;
        freeItemTotalReturnedPaidQty = 0;
        freeItemTotalReceivedPaidQty = 0;
        freeItemTotalReceivedFreeQty = 0;
        freeItemTotalReturnedFreeQty = 0;
        freeItemLineCount = 0;
        freeItemBillCount = 0;
        try {
            List<BillTypeAtomic> btas = new ArrayList<>();
            btas.add(BillTypeAtomic.PHARMACY_GRN);
            btas.add(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
            Map<String, Object> m = new HashMap<>();
            String jpql = "select new com.divudi.core.data.dto.PharmacyFreeItemReceivedDTO("
                    + " bi.id, b.id, b.createdAt, b.deptId, b.invoiceNumber, b.billTypeAtomic, d.name, d.departmentType,"
                    + " s.id, s.name, i.id, i.code, i.name, pbi.qty, pbi.freeQty, "
                    + " pbi.purchaseRate, f.lineGrossRate, f.lineDiscountRate, f.unitsPerPack) "
                    + " from BillItem bi join bi.pharmaceuticalBillItem pbi left join bi.billItemFinanceDetails f join bi.bill b join b.department d join bi.item i"
                    + " left join b.fromInstitution s "
                    + " where bi.retired=false and b.retired=false and b.cancelled=false and pbi.freeQty > 0 "
                    + " and b.billTypeAtomic in :btas and b.createdAt between :fd and :td ";
            m.put("btas", btas);
            m.put("fd", fromDate);
            m.put("td", toDate);
            if (institution != null) {
                jpql += " and b.institution=:ins ";
                m.put("ins", institution);
            }
            if (site != null) {
                jpql += " and d.site=:site ";
                m.put("site", site);
            }
            if (department != null) {
                jpql += " and b.department=:dep ";
                m.put("dep", department);
            }
            if (dealer != null) {
                jpql += " and b.fromInstitution=:sup ";
                m.put("sup", dealer);
            }
            if (item != null) {
                jpql += " and bi.item=:item ";
                m.put("item", item);
            }
            if (departmentTypes != null && departmentTypes.length > 0) {
                jpql += " and d.departmentType in :dts ";
                m.put("dts", Arrays.asList(departmentTypes));
            }
            jpql += " order by b.createdAt, b.id, bi.id";
            List<?> res = billItemFacade.findLightsByJpql(jpql, m, TemporalType.TIMESTAMP);
            for (Object o : res) {
                freeItemRows.add((PharmacyFreeItemReceivedDTO) o);
            }
            applyFreeItemReturns();
            buildFreeItemSummaries();
        } catch (Exception e) {
            JsfUtil.addErrorMessage(e, "Error in processing the free items received report");
        }
    }

    private void applyFreeItemReturns() {
        Map<Long, PharmacyFreeItemReceivedDTO> byBillItemId = new HashMap<>();
        for (PharmacyFreeItemReceivedDTO r : freeItemRows) {
            if (r.getBillItemId() != null) {
                byBillItemId.put(r.getBillItemId(), r);
            }
        }
        if (byBillItemId.isEmpty()) {
            return;
        }
        List<BillTypeAtomic> returnTypes = Arrays.asList(
                BillTypeAtomic.PHARMACY_GRN_RETURN,
                BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_REFUND);
        List<Long> ids = new ArrayList<>(byBillItemId.keySet());
        int chunk = 500;
        for (int i = 0; i < ids.size(); i += chunk) {
            List<Long> part = ids.subList(i, Math.min(i + chunk, ids.size()));
            String jpql = "select rbi.referanceBillItem.id, sum(abs(rp.qty)), sum(abs(rp.freeQty))"
                    + " from BillItem rbi join rbi.pharmaceuticalBillItem rp join rbi.bill rb"
                    + " where rbi.retired=false and rb.retired=false and rb.cancelled=false"
                    + " and rb.billTypeAtomic in :rbtas"
                    + " and rbi.referanceBillItem.id in :ids"
                    + " and (rb.completed=true or exists (select sh.id from StockHistory sh where sh.pbItem=rp))"
                    + " group by rbi.referanceBillItem.id";
            Map<String, Object> m = new HashMap<>();
            m.put("rbtas", returnTypes);
            m.put("ids", part);
            List<?> res = billItemFacade.findLightsByJpql(jpql, m);
            for (Object o : res) {
                Object[] row = (Object[]) o;
                if (row == null || row[0] == null) {
                    continue;
                }
                PharmacyFreeItemReceivedDTO r = byBillItemId.get(((Number) row[0]).longValue());
                if (r == null) {
                    continue;
                }
                double rawPaid = row[1] == null ? 0.0 : ((Number) row[1]).doubleValue();
                double rawFree = row[2] == null ? 0.0 : ((Number) row[2]).doubleValue();
                double receivedPaid = r.getPaidQty() == null ? 0.0 : r.getPaidQty();
                double receivedFree = r.getFreeQty() == null ? 0.0 : r.getFreeQty();
                // With "Purchase Return by Total Quantity" a return stores paid and
                // free units together in qty (freeQty 0). Anything returned beyond
                // the paid quantity received must therefore be free stock.
                double returnedPaid = Math.min(rawPaid, receivedPaid);
                double returnedFree = Math.min(rawFree + (rawPaid - returnedPaid), receivedFree);
                r.setReturnedPaidQty(returnedPaid);
                r.setReturnedFreeQty(returnedFree);
            }
        }
    }

    private void buildFreeItemSummaries() {
        Set<Long> allBills = new HashSet<>();
        Map<String, PharmacyFreeItemSummaryDTO> groups = new LinkedHashMap<>();
        Map<String, Set<Long>> groupBills = new HashMap<>();
        SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd");
        for (PharmacyFreeItemReceivedDTO r : freeItemRows) {
            double paid = r.getNetPaidQty();
            double free = r.getNetFreeQty();
            double value = r.getFreeValue();
            freeItemTotalPaidQty += paid;
            freeItemTotalFreeQty += free;
            freeItemTotalFreeValue += value;
            freeItemTotalReturnedPaidQty += r.getReturnedPaidQty();
            freeItemTotalReceivedPaidQty += r.getPaidQty() == null ? 0.0 : r.getPaidQty();
            freeItemTotalReceivedFreeQty += r.getFreeQty() == null ? 0.0 : r.getFreeQty();
            freeItemTotalReturnedFreeQty += r.getReturnedFreeQty();
            freeItemLineCount++;
            allBills.add(r.getBillId());

            String gk;
            String label;
            if ("SUPPLIER".equals(freeItemReportType)) {
                gk = String.valueOf(r.getSupplierId());
                label = r.getSupplierName() != null ? r.getSupplierName() : "No Supplier";
            } else if ("ITEM".equals(freeItemReportType)) {
                gk = String.valueOf(r.getItemId());
                label = r.getItemName();
            } else if ("DATE".equals(freeItemReportType)) {
                label = r.getReceivedDate() == null ? "" : df.format(r.getReceivedDate());
                gk = label;
            } else {
                continue;
            }
            PharmacyFreeItemSummaryDTO g = groups.get(gk);
            if (g == null) {
                g = new PharmacyFreeItemSummaryDTO();
                g.setKey(label);
                g.setSupplierId(r.getSupplierId());
                g.setItemId(r.getItemId());
                g.setItemCode(r.getItemCode());
                if (r.getReceivedDate() != null) {
                    g.setDate(CommonFunctions.getStartOfDay(r.getReceivedDate()));
                }
                groups.put(gk, g);
                groupBills.put(gk, new HashSet<>());
            }
            g.setLineCount(g.getLineCount() + 1);
            g.setPaidQty(g.getPaidQty() + paid);
            g.setFreeQty(g.getFreeQty() + free);
            g.setFreeValue(g.getFreeValue() + value);
            groupBills.get(gk).add(r.getBillId());
        }
        freeItemBillCount = allBills.size();
        for (Map.Entry<String, PharmacyFreeItemSummaryDTO> e : groups.entrySet()) {
            e.getValue().setBillCount(groupBills.get(e.getKey()).size());
        }
        freeItemSummaryRows = new ArrayList<>(groups.values());
        if ("DATE".equals(freeItemReportType)) {
            freeItemSummaryRows.sort((a, b) -> a.getKey().compareTo(b.getKey()));
        } else {
            freeItemSummaryRows.sort((a, b) -> Double.compare(b.getFreeValue(), a.getFreeValue()));
        }
    }

    public void viewFreeItemDetailsForSupplier(Long supplierId) {
        if (supplierId == null) {
            JsfUtil.addErrorMessage("No supplier selected");
            return;
        }
        Institution sup = institutionFacade.find(supplierId);
        if (sup == null) {
            JsfUtil.addErrorMessage("Supplier not found");
            return;
        }
        dealer = sup;
        freeItemReportType = "DETAIL";
        processFreeItemsReceivedReport();
    }

    public void viewFreeItemDetailsForItem(Long itemId) {
        if (itemId == null) {
            JsfUtil.addErrorMessage("No item selected");
            return;
        }
        Item it = itemFacade.find(itemId);
        if (it == null) {
            JsfUtil.addErrorMessage("Item not found");
            return;
        }
        item = it;
        freeItemReportType = "DETAIL";
        processFreeItemsReceivedReport();
    }

    public List<DepartmentType> getAvailableDepartmentTypes() {
        return Arrays.asList(DepartmentType.values());
    }

    // TODO(body: retention_calls_stubbed_member:resetAllFiltersExceptDateRange)
    public void resetAllFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetAllFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateProcurementDetailsForBillItems)
    public void processProcurementItemList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processProcurementItemList — see lower::lir's module docs");
    }

    private void generateDonationBillList() {
        Map<String, Object> m = new HashMap<>();
        String jpql = "select new com.divudi.core.light.common.BillLight(b.id, b.deptId, b.createdAt, b.institution.name, b.toDepartment.name, b.creater.name, b.fromInstitution.name, b.fromInstitution.phone, b.total, b.discount, b.netTotal, b.fromInstitution.id) " + " from Bill b where b.retired=:ret and b.billType=:bt and b.createdAt between :fromDate and :toDate";
        if (institution != null) {
            jpql += " and b.institution=:ins";
            m.put("ins", institution);
        }
        if (department != null) {
            jpql += " and b.department=:dep";
            m.put("dep", department);
        }
        jpql += " order by b.createdAt desc";
        m.put("ret", false);
        m.put("bt", BillType.PharmacyDonationBill);
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        donationBills = (List<BillLight>) (billFacade.findLightsByJpql(jpql, m, TemporalType.TIMESTAMP));
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public PaymentFacade getPaymentFacade() {
        return paymentFacade;
    }

    public void setPaymentFacade(PaymentFacade paymentFacade) {
        this.paymentFacade = paymentFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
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

    public StockFacade getStockFacade() {
        return stockFacade;
    }

    public void setStockFacade(StockFacade stockFacade) {
        this.stockFacade = stockFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public DrawerFacade getDrawerFacade() {
        return drawerFacade;
    }

    public void setDrawerFacade(DrawerFacade drawerFacade) {
        this.drawerFacade = drawerFacade;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public TransferController getTransferController() {
        return transferController;
    }

    public void setTransferController(TransferController transferController) {
        this.transferController = transferController;
    }

    public PharmacySaleBhtController getPharmacySaleBhtController() {
        return pharmacySaleBhtController;
    }

    public void setPharmacySaleBhtController(PharmacySaleBhtController pharmacySaleBhtController) {
        this.pharmacySaleBhtController = pharmacySaleBhtController;
    }

    public WebUserController getWebUserController() {
        return webUserController;
    }

    public void setWebUserController(WebUserController webUserController) {
        this.webUserController = webUserController;
    }

    public OpdPreSettleController getOpdPreSettleController() {
        return opdPreSettleController;
    }

    public void setOpdPreSettleController(OpdPreSettleController opdPreSettleController) {
        this.opdPreSettleController = opdPreSettleController;
    }

    public PharmacyPreSettleController getPharmacyPreSettleController() {
        return pharmacyPreSettleController;
    }

    public void setPharmacyPreSettleController(PharmacyPreSettleController pharmacyPreSettleController) {
        this.pharmacyPreSettleController = pharmacyPreSettleController;
    }

    public TokenController getTokenController() {
        return tokenController;
    }

    public void setTokenController(TokenController tokenController) {
        this.tokenController = tokenController;
    }

    public DepartmentController getDepartmentController() {
        return departmentController;
    }

    public void setDepartmentController(DepartmentController departmentController) {
        this.departmentController = departmentController;
    }

    public BillSearch getBillSearch() {
        return billSearch;
    }

    public void setBillSearch(BillSearch billSearch) {
        this.billSearch = billSearch;
    }

    public PharmacyBillSearch getPharmacyBillSearch() {
        return pharmacyBillSearch;
    }

    public void setPharmacyBillSearch(PharmacyBillSearch pharmacyBillSearch) {
        this.pharmacyBillSearch = pharmacyBillSearch;
    }

    public OpdBillController getOpdBillController() {
        return opdBillController;
    }

    public void setOpdBillController(OpdBillController opdBillController) {
        this.opdBillController = opdBillController;
    }

    public ConfigOptionApplicationController getConfigOptionApplicationController() {
        return configOptionApplicationController;
    }

    public void setConfigOptionApplicationController(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public ChannelSearchController getChannelSearchController() {
        return channelSearchController;
    }

    public void setChannelSearchController(ChannelSearchController channelSearchController) {
        this.channelSearchController = channelSearchController;
    }

    public ReportTemplateController getReportTemplateController() {
        return reportTemplateController;
    }

    public void setReportTemplateController(ReportTemplateController reportTemplateController) {
        this.reportTemplateController = reportTemplateController;
    }

    public CashBookEntryController getCashBookEntryController() {
        return cashBookEntryController;
    }

    public void setCashBookEntryController(CashBookEntryController cashBookEntryController) {
        this.cashBookEntryController = cashBookEntryController;
    }

    public ExcelController getExcelController() {
        return excelController;
    }

    public void setExcelController(ExcelController excelController) {
        this.excelController = excelController;
    }

    public PdfController getPdfController() {
        return pdfController;
    }

    public void setPdfController(PdfController pdfController) {
        this.pdfController = pdfController;
    }

    public DrawerEntryController getDrawerEntryController() {
        return drawerEntryController;
    }

    public void setDrawerEntryController(DrawerEntryController drawerEntryController) {
        this.drawerEntryController = drawerEntryController;
    }

    public DrawerController getDrawerController() {
        return drawerController;
    }

    public void setDrawerController(DrawerController drawerController) {
        this.drawerController = drawerController;
    }

    public EnumController getEnumController() {
        return enumController;
    }

    public void setEnumController(EnumController enumController) {
        this.enumController = enumController;
    }

    public String getVisitType() {
        return visitType;
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    public String getMethodType() {
        return methodType;
    }

    public void setMethodType(String methodType) {
        this.methodType = methodType;
    }

    public String getSearchType() {
        return searchType;
    }

    public void setSearchType(String searchType) {
        this.searchType = searchType;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public BillClassType getBillClassType() {
        return billClassType;
    }

    public void setBillClassType(BillClassType billClassType) {
        this.billClassType = billClassType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public List<PaymentMethod> getPaymentMethods() {
        return paymentMethods;
    }

    public void setPaymentMethods(List<PaymentMethod> paymentMethods) {
        this.paymentMethods = paymentMethods;
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        this.currentStaff = currentStaff;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public Institution getDealer() {
        return dealer;
    }

    public void setDealer(Institution dealer) {
        this.dealer = dealer;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Institution getToSite() {
        return toSite;
    }

    public void setToSite(Institution toSite) {
        this.toSite = toSite;
    }

    public Institution getFromInstitution() {
        return fromInstitution;
    }

    public void setFromInstitution(Institution fromInstitution) {
        this.fromInstitution = fromInstitution;
    }

    public Institution getToInstitution() {
        return toInstitution;
    }

    public void setToInstitution(Institution toInstitution) {
        this.toInstitution = toInstitution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Department getFromDepartment() {
        return fromDepartment;
    }

    public void setFromDepartment(Department fromDepartment) {
        this.fromDepartment = fromDepartment;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public SearchKeyword getSearchKeyword() {
        return searchKeyword;
    }

    public void setSearchKeyword(SearchKeyword searchKeyword) {
        this.searchKeyword = searchKeyword;
    }

    public ReportKeyWord getReportKeyWord() {
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public IncomeBundle getBundle() {
        return bundle;
    }

    public void setBundle(IncomeBundle bundle) {
        this.bundle = bundle;
    }

    // getDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // setDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public List<BillLight> getDonationBills() {
        if (donationBills == null) {
            donationBills = new ArrayList<>();
        }
        return donationBills;
    }

    public void setDonationBills(List<BillLight> donationBills) {
        this.donationBills = donationBills;
    }

    public BillLight getBillLight() {
        return billLight;
    }

    public void setBillLight(BillLight billLight) {
        this.billLight = billLight;
    }

    public int getMaxResult() {
        return maxResult;
    }

    public void setMaxResult(int maxResult) {
        this.maxResult = maxResult;
    }

    public DepartmentType[] getDepartmentTypes() {
        return departmentTypes;
    }

    public void setDepartmentTypes(DepartmentType[] departmentTypes) {
        this.departmentTypes = departmentTypes;
    }

    public String getFreeItemReportType() {
        return freeItemReportType;
    }

    public void setFreeItemReportType(String freeItemReportType) {
        this.freeItemReportType = freeItemReportType;
    }

    public List<PharmacyFreeItemReceivedDTO> getFreeItemRows() {
        return freeItemRows;
    }

    public void setFreeItemRows(List<PharmacyFreeItemReceivedDTO> freeItemRows) {
        this.freeItemRows = freeItemRows;
    }

    public List<PharmacyFreeItemSummaryDTO> getFreeItemSummaryRows() {
        return freeItemSummaryRows;
    }

    public void setFreeItemSummaryRows(List<PharmacyFreeItemSummaryDTO> freeItemSummaryRows) {
        this.freeItemSummaryRows = freeItemSummaryRows;
    }

    public double getFreeItemTotalPaidQty() {
        return freeItemTotalPaidQty;
    }

    public double getFreeItemTotalFreeQty() {
        return freeItemTotalFreeQty;
    }

    public double getFreeItemTotalFreeValue() {
        return freeItemTotalFreeValue;
    }

    public double getFreeItemTotalReturnedPaidQty() {
        return freeItemTotalReturnedPaidQty;
    }

    public double getFreeItemTotalReturnedFreeQty() {
        return freeItemTotalReturnedFreeQty;
    }

    public double getFreeItemTotalReceivedPaidQty() {
        return freeItemTotalReceivedPaidQty;
    }

    public double getFreeItemTotalReceivedFreeQty() {
        return freeItemTotalReceivedFreeQty;
    }

    public long getFreeItemLineCount() {
        return freeItemLineCount;
    }

    public long getFreeItemBillCount() {
        return freeItemBillCount;
    }
}
