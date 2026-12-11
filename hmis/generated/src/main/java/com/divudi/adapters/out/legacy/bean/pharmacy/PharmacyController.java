package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.domain.core.data.BillType; import com.divudi.core.data.BillTypeAtomic; import com.divudi.adapters.out.legacy.core.data.DepartmentCategoryWiseItems; import com.divudi.core.data.DepartmentType; import com.divudi.adapters.out.legacy.core.data.DepartmentWiseBill; import com.divudi.core.data.InstitutionType; import com.divudi.domain.core.data.OptionScope; import com.divudi.core.data.PaymentMethod; import com.divudi.adapters.out.legacy.core.data.PharmacyRow;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.Category; import com.divudi.core.entity.Department; import com.divudi.core.entity.DosageForm; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Amp; import com.divudi.core.entity.pharmacy.Ampp; import com.divudi.core.entity.pharmacy.Atm; import com.divudi.core.entity.pharmacy.ItemBatch; import com.divudi.core.entity.pharmacy.MeasurementUnit; import com.divudi.core.entity.pharmacy.Stock; import com.divudi.core.entity.pharmacy.Vmp; import com.divudi.core.entity.pharmacy.Vmpp; import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade; import com.divudi.adapters.out.legacy.core.facade.BillFacade; import com.divudi.adapters.out.legacy.core.facade.BillItemFacade; import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade; import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade; import com.divudi.adapters.out.legacy.core.facade.ItemFacade; import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade; import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import java.util.*;
import org.apache.poi.ss.usermodel.*;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ItemController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.adapters.out.legacy.bean.common.ReportTimerController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.data.dataStructure.CategoryWithItem;
import com.divudi.adapters.out.legacy.core.data.dataStructure.DepartmentSale;
import com.divudi.adapters.out.legacy.core.data.dataStructure.DepartmentStock;
import com.divudi.adapters.out.legacy.core.data.dataStructure.InstitutionSale;
import com.divudi.adapters.out.legacy.core.data.dataStructure.InstitutionStock;
import com.divudi.core.data.dataStructure.ItemQuantityAndValues;
import com.divudi.core.data.dataStructure.ItemTransactionSummeryRow;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PharmacySummery;
import com.divudi.adapters.out.legacy.core.data.dataStructure.StockAverage;
import com.divudi.core.data.dto.AmpDto;
import com.divudi.domain.core.data.dto.BeforeStockTakingDTO;
import com.divudi.domain.core.data.dto.ConsumptionBillDto;
import com.divudi.domain.core.data.dto.ConsumptionBillItemDto;
import com.divudi.domain.core.data.dto.ConsumptionCategoryItemDto;
import com.divudi.adapters.out.legacy.core.data.dto.DepartmentSaleIssueDTO;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentWiseSaleDTO;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentWiseSaleGroupDTO;
import com.divudi.core.data.dto.PharmacyGrnItemDTO;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacyGrnReturnItemDTO;
import com.divudi.core.data.dto.PharmacyItemPurchaseDTO;
import com.divudi.core.data.dto.PharmacySaleByBillTypeDTO;
import com.divudi.domain.core.data.dto.StockTransferDetailRowDTO;
import com.divudi.core.data.reports.InventoryReports;
import com.divudi.domain.core.data.table.String1Value1;
import com.divudi.domain.core.light.pharmacy.PharmaceuticalItemLight;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyService;
import com.divudi.adapters.out.legacy.service.BillService;
import com.itextpdf.text.BaseColor;
import com.itextpdf.text.Document;
import com.itextpdf.text.DocumentException;
import com.itextpdf.text.Element;
import com.itextpdf.text.FontFactory;
import com.itextpdf.text.PageSize;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Phrase;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.annotation.PostConstruct;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.OutputStream;
import java.io.Serializable;
import java.math.BigDecimal;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.BinaryOperator;
import java.util.function.Function;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: itemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: vtmFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: atmFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: vmpFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: ampFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: vmppFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: amppFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: piFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: departmentFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: stockFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billItemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: itemBatchFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: pharmaceuticalBillItemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: institutionFacade: ejb_ref_unresolved)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PharmacyController implements Serializable {

    @Inject
    private SessionController sessionController;

    @Inject
    private AmpController ampController;

    @Inject
    private com.divudi.adapters.out.legacy.bean.store.StoreAmpController storeAmpController;

    @Inject
    private com.divudi.adapters.out.legacy.bean.lab.LabAmpController labAmpController;

    @Inject
    private com.divudi.adapters.out.legacy.bean.store.StoreVtmController storeVtmController;

    @Inject
    private com.divudi.adapters.out.legacy.bean.lab.LabVtmController labVtmController;

    @Inject
    private com.divudi.adapters.out.legacy.bean.store.StoreAtmController storeAtmController;

    @Inject
    private com.divudi.adapters.out.legacy.bean.lab.LabAtmController labAtmController;

    @Inject
    private com.divudi.adapters.out.legacy.bean.store.StoreVmpController storeVmpController;

    @Inject
    private com.divudi.adapters.out.legacy.bean.lab.LabVmpController labVmpController;

    @Inject
    VtmController vtmController;

    @Inject
    AtmController atmController;

    @Inject
    ManufacturerController manufaturerController;

    @Inject
    ImporterController importerController;

    @Inject
    DiscardCategoryController discardCategoryController;

    @Inject
    VmpController vmpController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    PharmacyErrorChecking pharmacyErrorChecking;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    private ReportTimerController reportTimerController;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    PharmacyService pharmacyService;

    private static final long serialVersionUID = 1L;

    private int pharmacyAdminIndex;

    private int pharmacySummaryIndex;

    private int pharmacyHistoryIndex;

    private Item pharmacyItem;

    boolean hasSale;

    boolean hasWholesale;

    boolean hasInward;

    boolean hasIssue;

    boolean hasTransferOut;

    boolean hasPurchase;

    boolean hasTransferIn;

    private List<DepartmentSale> departmentSale;

    private List<BillItem> grns;

    private List<com.divudi.adapters.out.legacy.core.data.dto.PendingGrnDisplayDTO> pendingGrns;

    private List<com.divudi.core.data.dto.PharmacyGrnItemDTO> grnDtos;

    private List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyGrnReturnItemDTO> grnReturnDtos;

    private List<BillItem> pos;

    private List<com.divudi.core.data.dto.PharmacyItemPoDTO> poDtos;

    private List<com.divudi.core.data.dto.PharmacyItemPoDTO> pendingPoDtos;

    private List<BillItem> directPurchase;

    private List<PharmacyItemPurchaseDTO> directPurchaseDtos;

    private List<Bill> bills;

    private Map<Long, BigDecimal> grnStockAmountsByBillId;

    List<ItemTransactionSummeryRow> itemTransactionSummeryRows;

    private int managePharamcyReportIndex = -1;

    double persentage;

    Category category;

    private DosageForm dosageForm;

    private PharmaceuticalItemLight selectedLight;

    private List<PharmaceuticalItemLight> selectedLights;

    private List<PharmaceuticalItemLight> allLights;

    private List<Atm> atms;

    private List<Vtm> vtms;

    private List<Vmp> vmps;

    private List<Amp> amps;

    private List<Vmpp> vmpps;

    private List<Ampp> ampps;

    private List<Atm> atmsSelected;

    private List<Vtm> vtmsSelected;

    private List<Vmp> vmpsSelected;

    private List<Amp> ampsSelected;

    private List<Vmpp> vmppsSelected;

    private List<Ampp> amppsSelected;

    private List<Amp> filteredAmps;

    private List<com.divudi.core.data.dto.AmpDto> ampDtos;

    private List<com.divudi.core.data.dto.AmpDto> ampDtosSelected;

    private List<com.divudi.core.data.dto.AmpDto> filteredAmpDtos;

    private Atm atm;

    private Vtm vtm;

    private Vmp vmp;

    private Amp amp;

    private AmpDto selectedAmpDto;

    private Vmpp vmpp;

    private Ampp ampp;

    private Date fromDate;

    private Date toDate;

    private Department department;

    private Department dept;

    private Department fromDepartment;

    private Department toDepartment;

    private Institution site;

    private Institution toInstitution;

    private Institution fromInstitution;

    private PaymentMethod paymentMethod;

    private String reportType;

    private String purchaseType;

    private double totalCreditPurchaseValue;

    private double totalCashPurchaseValue;

    private double totalCashCostValue;

    private double totalCreditCostValue;

    private double totalPurchase;

    private List<String1Value1> data;

    private double totalSaleValue;

    private double totalCreditSaleValue;

    private double totalCashSaleValue;

    private double totalCostValue;

    private double totalRetailValue;

    private double totalNetTotal;

    private double totalCashNetTotal;

    private double totalCreditNetTotal;

    private double totalGrnNetTotal;

    private double totalGrnNetTotalAbsolute;

    private double totalReturnAmount;

    private double totalActualNetValue;

    private double totalNetValueAdjustment;

    private double billTablePurchaseTotal;

    private double billTableRetailTotal;

    private double billTableCostTotal;

    private Item item;

    private List<BillItem> billItems;

    private List<PharmacyRow> pharmacyRows;

    private List<PharmacySummery> departmentSummaries;

    private List<CategoryWithItem> issueDepartmentCategoryWiseItems;

    private List<DepartmentCategoryWiseItems> resultsList;

    private Map<String, List<StockTransferDetailRowDTO>> departmentWiseRows;

    private Map<String, Double[]> departmentTotalsMap;

    private List<TransferBreakdownGroup> transferBreakdownGroups;

    private TransferBreakdownTotals transferBreakdownTotals;

    private String breakdownPrimaryColumnLabel;

    private String transferType;

    private Institution fromSite;

    private Institution toSite;

    private List<DepartmentWiseBill> departmentWiseBillList;

    private List<Stock> stockList;

    private double qty;

    private MeasurementUnit issueUnit;

    // TODO(initializer: unsupported_form)
    private Map<String, Map<String, Double[]>> departmentTotals;

    // TODO(initializer: unsupported_form)
    private Map<String, Double[]> pharmacyTotals;

    // TODO(initializer: unsupported_form)
    private Map<String, Map<String, List<DepartmentCategoryWiseItems>>> departmentCategoryMap;

    private List<PharmacySummery> summaries;

    private double grantStock;

    private double grantSaleQty;

    private double grantBhtIssueQty;

    private double grantSaleValue;

    private double grantBhtValue;

    private double grantWholeSaleQty;

    private double grantWholeSaleValue;

    private double grantTransferIssueQty;

    private double grantIssueQty;

    private double grantTransferIssueValue;

    private double grantIssueValue;

    private List<InstitutionStock> institutionStocks;

    private List<com.divudi.domain.core.data.dto.PharmacyInstitutionStockDTO> institutionStockDtos;

    private List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentStockDTO> departmentStockDtos;

    private List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyBatchStockDTO> batchDetailsDtos;

    private boolean batchDetailsEnabled = false;

    // TODO(initializer: unsupported_form)
    private Map<Long, Double> institutionTotals;

    // TODO(initializer: unsupported_form)
    private Set<Long> displayedInstitutionIds;

    private Institution institution;

    private List<DepartmentType> selectedDepartmentTypes;

    private List<StockAverage> stockAverages;

    @Inject
    private ItemController itemController;

    private List<InstitutionSale> institutionSales;

    private List<InstitutionSale> institutionWholeSales;

    private List<InstitutionSale> institutionBhtIssue;

    private List<com.divudi.core.data.dto.PharmacySaleByBillTypeDTO> salesByBillType;

    private List<com.divudi.core.data.dto.PharmacySaleByBillTypeDTO> wholeSaleByBillType;

    private List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentWiseSaleGroupDTO> departmentWiseSaleGroups;

    private List<com.divudi.core.data.dto.PharmacyTransferIssueByDepartmentDTO> transferIssuesByDepartment;

    private List<com.divudi.core.data.dto.PharmacyTransferReceiveByDepartmentDTO> transferReceivesByDepartment;

    private List<com.divudi.core.data.dto.PharmacyDisposeIssueByDepartmentDTO> disposeIssuesByDepartment;

    private List<DepartmentSaleIssueDTO> departmentSaleIssueDtos;

    private double grantDepartmentSaleIssueTotalQty;

    private List<ConsumptionBillDto> consumptionBillDtos;

    private List<ConsumptionBillItemDto> consumptionBillItemDtos;

    // TODO(initializer: unsupported_form)
    private Map<String, Map<String, List<ConsumptionCategoryItemDto>>> consumptionCategoryDtoMap;

    private List<InstitutionSale> institutionTransferIssue;

    private List<InstitutionSale> institutionIssue;

    private List<InstitutionSale> institutionTransferReceive;

    private double grantTransferReceiveQty = 0;

    private double grantTransferReceiveValue = 0;

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("pharmacy/pharmacy_analytics");
        metadata.setPageName("Pharmacy Analytics Dashboard");
        metadata.setDescription("Central dashboard for pharmacy analytics, reports and business intelligence");
        metadata.setControllerClass("PharmacyController");
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Summary Reports Tab", "Controls visibility of the Summary Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Financial Reports Tab", "Controls visibility of the Financial Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Stock Reports Tab", "Controls visibility of the Stock Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Item Reports Tab", "Controls visibility of the Item Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Movement Reports Tab", "Controls visibility of the Movement Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Retail Sale Reports Tab", "Controls visibility of the Retail Sale Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Wholesale Reports Tab", "Controls visibility of the Wholesale Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Inpatient Reports Tab", "Controls visibility of the Inpatient Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Procurement Reports Tab", "Controls visibility of the Procurement Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Disbursement Reports Tab", "Controls visibility of the Disbursement Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Adjustment Reports Tab", "Controls visibility of the Adjustment Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Analytics Disposal Reports Tab", "Controls visibility of the Disposal Reports tab section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Income Report", "Controls visibility of Pharmacy Income Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Income and Cost", "Controls visibility of Pharmacy Income and Cost report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Daily Stock Values", "Controls visibility of Daily Stock Values report buttons", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Bill Types", "Controls visibility of Bill Types report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show F 9B Report", "Controls visibility of F 9B Pharmacy Composite Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Cash In/Out Report", "Controls visibility of Cash In/Out Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Cashier Report", "Controls visibility of Cashier Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Cashier Summary", "Controls visibility of Cashier Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show All Cashier Report", "Controls visibility of All Cashier Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show All Cashier Summary", "Controls visibility of All Cashier Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Cashier Detailed Report by Department", "Controls visibility of Cashier Detailed Report by Department button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Sale Summary", "Controls visibility of Pharmacy Sale Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Sale Summary Date", "Controls visibility of Pharmacy Sale Summary Date button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show All Department Sale Summary", "Controls visibility of All Department Sale Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Summary - By Bill Type", "Controls visibility of Sale Summary - By Bill Type button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Summary - By Payment Method", "Controls visibility of Sale Summary - By Payment Method button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Summary - By Payment Method (By Bill)", "Controls visibility of Sale Summary - By Payment Method (By Bill) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Overview Report", "Controls visibility of Stock Overview Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Report by Batch", "Controls visibility of Stock Report by Batch buttons (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Report by Item", "Controls visibility of Stock Report by Item buttons", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Report by Expiry", "Controls visibility of Stock Report by Expiry button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show All Staff Stock", "Controls visibility of All Staff Stock button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Expiring Stock Report by Batch", "Controls visibility of Expiring Stock Report by Batch button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Zero Stock Item Report", "Controls visibility of Zero Stock Item Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Suppliers Expiring Stocks", "Controls visibility of Suppliers Expiring Stocks button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Report by Item - Order by VMP", "Controls visibility of Stock Report by Item - Order by VMP button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Report by Product", "Controls visibility of Stock Report by Product button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Report of Single Product", "Controls visibility of Stock Report of Single Product button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Supplier Stock Report", "Controls visibility of Supplier Stock Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Suppliers Stock Summary", "Controls visibility of Suppliers Stock Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Category Stock Report", "Controls visibility of Category Stock Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Category Stock Summary", "Controls visibility of Category Stock Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock History", "Controls visibility of Stock History button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Before Stock Taking Report", "Controls visibility of Before Stock Taking Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show After Stock Taking Report", "Controls visibility of After Stock Taking Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Taking Report(New)", "Controls visibility of Stock Taking Report(New) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock With Movement", "Controls visibility of Stock With Movement button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Summary (with Suppliers)", "Controls visibility of Stock Summary (with Suppliers) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Report (with Suppliers)", "Controls visibility of Stock Report (with Suppliers) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Stock Report by Batch for Export", "Controls visibility of Stock Report by Batch for Export button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Bin Card", "Controls visibility of Bin Card button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Item Bin Card", "Controls visibility of Item Bin Card button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Batch Bin Card", "Controls visibility of Batch Bin Card button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Items (AMP) List", "Controls visibility of Items (AMP) List button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Medicine (VTM,ATM,VMP,AMP,VMPP and AMPP) List", "Controls visibility of Medicine (VTM,ATM,VMP,AMP,VMPP and AMPP) List button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Single Items Summary", "Controls visibility of Single Item Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show All Items Summary", "Controls visibility of All Items Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Items Without Distributor", "Controls visibility of Items Without Distributor button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Items With Suppliers and Prices", "Controls visibility of Items With Suppliers and Prices button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Items With Distributor", "Controls visibility of Items With Distributor button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Items With Multiple Distributor(Items Only)", "Controls visibility of Items With Multiple Distributor(Items Only) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Item With Multiple Distributor", "Controls visibility of Item With Multiple Distributor button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show ROL and ROQ Management", "Controls visibility of ROL and ROQ Management button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Reorder Analysis", "Controls visibility of Reorder Analysis button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Movement Report Stock By Date", "Controls visibility of Movement Report Stock By Date button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Movement Report Stock By Date - By Batch", "Controls visibility of Movement Report Stock By Date - By Batch button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy All Report", "Controls visibility of Pharmacy All Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Movement Out by Sale, Issue, and Consumption with Current Stock Report", "Controls visibility of Movement Out by Sale, Issue, and Consumption with Current Stock Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Report", "Controls visibility of Sale Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Prescription Report", "Controls visibility of Prescription Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Institution Item Movement", "Controls visibility of Institution Item Movement button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Fast Moving", "Controls visibility of Fast Moving button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Slow Moving", "Controls visibility of Slow Moving button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Non Moving", "Controls visibility of Non Moving button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Prescription Summary", "Controls visibility of Prescription Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Referring Doctor Wise Sale Report", "Controls visibility of Referring Doctor Wise Sale Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Presciption List", "Controls visibility of Presciption List button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show List of Pharmacy Bills", "Controls visibility of List of Pharmacy Bills button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Retail Sale Bill List", "Controls visibility of Retail Sale Bill List button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Detail - By Bill", "Controls visibility of Sale Detail - By Bill button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Detail - By Bill Items", "Controls visibility of Sale Detail - By Bill Items button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Detail - By Discount Scheme", "Controls visibility of Sale Detail - By Discount Scheme button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Summary By Discount Scheme Summary", "Controls visibility of Sale Summary By Discount Scheme Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Sale Detail - By Payment Method", "Controls visibility of Sale Detail - By Payment Method button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Sale Report", "Controls visibility of Pharmacy Sale Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Wholesale Report", "Controls visibility of Pharmacy Wholesale Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Wholesale Credit Bills", "Controls visibility of Pharmacy Wholesale Credit Bills button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show BHT Issue - By Bill", "Controls visibility of BHT Issue - By Bill button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show BHT Issue - By Bill Item", "Controls visibility of BHT Issue - By Bill Item button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show BHT Issue - By Item", "Controls visibility of BHT Issue - By Item button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show BHT Issue - Staff", "Controls visibility of BHT Issue - Staff button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show BHT Issue With Margin Report", "Controls visibility of BHT Issue With Margin Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Procurement Report", "Controls visibility of Pharmacy Procurement Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show GRN Summary", "Controls visibility of GRN Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Department Stock By Batch", "Controls visibility of Department Stock By Batch button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Purchase Orders Not Approved", "Controls visibility of the Purchase Order Status report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Department Stock By Batch to Upload", "Controls visibility of Department Stock By Batch to Upload button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Item-wise Procurement", "Controls visibility of Item-wise Procurement button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Purcharse Bill with Supplier", "Controls visibility of Purcharse Bill with Supplier button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy GRN Report", "Controls visibility of Pharmacy GRN Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy GRN and purchase Report", "Controls visibility of Pharmacy GRN and purchase Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show GRN Purchase Items by Supplier", "Controls visibility of GRN Purchase Items by Supplier button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show GRN Summary By Supplier", "Controls visibility of GRN Summary By Supplier button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show GRN Bill Item Report", "Controls visibility of GRN Bill Item Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show GRN Registry", "Controls visibility of GRN Registry button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show GRN Return List", "Controls visibility of GRN Return List button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Purchase Order Summary", "Controls visibility of Purchase Order Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Purchase Bills by Department", "Controls visibility of Purchase Bills by Department button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Purchase Summary By Supplier", "Controls visibility of Purchase Summary By Supplier button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Purchase Summary (Credit / Cash )", "Controls visibility of Purchase Summary (Credit / Cash ) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Purchase and GRN Summary (Credit / Cash )", "Controls visibility of Purchase and GRN Summary (Credit / Cash ) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Purchase Summary By Supplier (Credit / Cash)", "Controls visibility of Purchase Summary By Supplier (Credit / Cash) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show GRN Payment Summary", "Controls visibility of GRN Payment Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show GRN Payment Summary By Supplier", "Controls visibility of GRN Payment Summary By Supplier button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Pharmacy Return Without Traising", "Controls visibility of Pharmacy Return Without Traising button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Procurement Bill Item List", "Controls visibility of Procurement Bill Item List button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Donation Bills", "Controls visibility of Donation Bills button (default: true, requires PharmacyDonation privilege)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Issue By Bill Item", "Controls visibility of Transfer Issue By Bill Item button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Issue by Bill", "Controls visibility of Transfer Issue by Bill button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Issue by Bill Summary", "Controls visibility of Transfer Issue by Bill Summary button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Receive By Bill Item", "Controls visibility of Transfer Receive By Bill Item button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Receive by Bill", "Controls visibility of Transfer Receive by Bill button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Receive by Bill Summary", "Controls visibility of Transfer Receive by Bill Summary button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Report Transfer Issued not Recieved", "Controls visibility of Report Transfer Issued not Recieved button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Staff Stock Report", "Controls visibility of Staff Stock Report button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Report Summary", "Controls visibility of Transfer Report Summary button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Issue Summary Report By Date", "Controls visibility of Transfer Issue Summary Report By Date button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Transfer Receive Vs BHT Issue Quntity Totals By Item", "Controls visibility of Transfer Receive Vs BHT Issue Quntity Totals By Item button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Item-vice adjustments", "Controls visibility of Item-wise adjustments button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Expiry adjustments", "Controls visibility of Expiry adjustments button (default: true)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Unit Issue by bill", "Controls visibility of Unit Issue by bill button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Unit Issue by Department", "Controls visibility of Unit Issue by Department button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Unit Issue by Item (Batch)", "Controls visibility of Unit Issue by Item (Batch) button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Analytics - Show Unit Issue by Item", "Controls visibility of Unit Issue by Item button", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to system configuration and settings", "Line 15: Config button visibility"));
        metadata.addPrivilege(new PrivilegeInfo("Developers", "Developer access to development and debugging features", "Line 215: Developer-only Stock Report by Batch section visibility"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyDonation", "Access to pharmacy donation management and reports", "Line 411: Donation Bills button requires this privilege"));
        pageMetadataRegistry.registerPage(metadata);
    }

    // TODO(body: retention_calls_stubbed_member:createBatchDetailsDto)
    public void fillDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillDetails — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:vtmFacade)
    private void fillVtms() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillVtms — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:atmFacade)
    private void fillAtms() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAtms — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:vmpFacade)
    private void fillVmps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillVmps — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:ampFacade)
    private void fillAmps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAmps — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:ampFacade)
    public void fillAmpsDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAmpsDto — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:vmppFacade)
    private void fillVmpps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillVmpps — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:amppFacade)
    private void fillAmpps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAmpps — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void listPharmacyPurchaseBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyPurchaseBills — see lower::lir's module docs");
    }

    public String navigateToBinCard() {
        if (pharmacyErrorChecking.getDepartment() == null) {
            pharmacyErrorChecking.setDepartment(getSessionController().getDepartment());
        }
        return "/pharmacy/bin_card_dto?faces-redirect=true";
    }

    public String navigateToItemBinCard() {
        if (pharmacyErrorChecking.getDepartment() == null) {
            pharmacyErrorChecking.setDepartment(getSessionController().getDepartment());
        }
        return "/pharmacy/bin_card_item?faces-redirect=true";
    }

    public String navigateToBatchBinCard() {
        if (pharmacyErrorChecking.getDepartment() == null) {
            pharmacyErrorChecking.setDepartment(getSessionController().getDepartment());
        }
        return "/pharmacy/bin_card_batch?faces-redirect=true";
    }

    public String navigateToItemsList() {
        return "/pharmacy/list_amps?faces-redirect=true";
    }

    public String navigateToMedicineList() {
        return "/pharmacy/list_medicines?faces-redirect=true";
    }

    public String navigateToItemsWithoutDistributor() {
        return "/pharmacy/pharmacy_report_list_amps_with_out_distributor?faces-redirect=true";
    }

    public String navigateToItemsWithSuppliersAndPrices() {
        return "/pharmacy/item_supplier_prices?faces-redirect=true";
    }

    public String navigateToItemsWithDistributor() {
        return "/pharmacy/pharmacy_report_list_distributor_with_distributor_items?faces-redirect=true";
    }

    public String navigateToItemsWithMultipleDistributorsItemsOnly() {
        return "/pharmacy/pharmacy_report_list_grater_than_one_distributor?faces-redirect=true";
    }

    public String navigateToItemWithMultipleDistributors() {
        return "/pharmacy/pharmacy_report_list_item_with_multiple_dealor?faces-redirect=true";
    }

    public String navigateToReorderAnalysis() {
        return "/pharmacy/ordering_data?faces-redirect=true";
    }

    public String navigateToReorderManagement() {
        return "/pharmacy/reorder_management?faces-redirect=true";
    }

    public String navigateToAllItemsTransactionSummary() {
        return "/pharmacy/raport_all_item_transaction_summery?faces-redirect=true";
    }

    public String navigateToItemTransactionDetails() {
        return "/pharmacy/pharmacy_item_transactions?faces-redirect=true";
    }

    public String navigateToStockTake() {
        return "/pharmacy/pharmacy_stock_take?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:fillPharmaceuticalLights)
    public String navigateToListPharmaceuticals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToListPharmaceuticals — see lower::lir's module docs");
    }

    public String navigateToPharmacyAnalytics() {
        return "/pharmacy/pharmacy_analytics?faces-redirect=true";
    }

    public String navigateToManagePharmaceuticals() {
        return "/pharmacy/admin/index?faces-redirect=true";
    }

    public String navigateToListAllPharmaceuticalItemsLight() {
        return "/pharmacy/admin/items?faces-redirect=true";
    }

    public String navigateToDosageForms() {
        return "/pharmacy/admin/dosage_forms?faces-redirect=true";
    }

    public String navigateToPharmaceuticalItemCategories() {
        return "/pharmacy/admin/pharmaceutical_item_category?faces-redirect=true";
    }

    public String navigateToAtc() {
        return "/pharmacy/admin/atc?faces-redirect=true";
    }

    public String navigateToAmp() {
        ampController.setItems(null);
        return "/pharmacy/admin/amp?faces-redirect=true";
    }

    public String navigateToStoreAmp() {
        storeAmpController.setItems(null);
        return "/pharmacy/admin/store_amp?faces-redirect=true";
    }

    public String navigateToLabAmp() {
        labAmpController.setItems(null);
        return "/pharmacy/admin/lab_amp?faces-redirect=true";
    }

    public String navigateToStoreVtm() {
        storeVtmController.clearDtoCache();
        return "/pharmacy/admin/store_vtm?faces-redirect=true";
    }

    public String navigateToLabVtm() {
        labVtmController.clearDtoCache();
        return "/pharmacy/admin/lab_vtm?faces-redirect=true";
    }

    public String navigateToAmpp() {
        return "/pharmacy/admin/ampp?faces-redirect=true";
    }

    public String navigateToAtm() {
        atmController.getItems();
        atmController.getCurrent();
        return "/pharmacy/admin/atm_dto?faces-redirect=true";
    }

    public String navigateToStoreAtm() {
        storeAtmController.clearDtoCache();
        return "/pharmacy/admin/store_atm?faces-redirect=true";
    }

    public String navigateToLabAtm() {
        labAtmController.clearDtoCache();
        return "/pharmacy/admin/lab_atm?faces-redirect=true";
    }

    public String navigateToStoreVmp() {
        return "/pharmacy/admin/store_vmp?faces-redirect=true";
    }

    public String navigateToLabVmp() {
        return "/pharmacy/admin/lab_vmp?faces-redirect=true";
    }

    public String navigateToManufacturers() {
        manufaturerController.getItems();
        manufaturerController.getCurrent();
        return "/pharmacy/pharmacy_manufacturer?faces-redirect=true";
    }

    public String navigateToDiscardCategory() {
        discardCategoryController.fillDiscardCategories();
        discardCategoryController.getItems();
        discardCategoryController.getCurrent();
        return "/pharmacy/pharmacy_discard_category?faces-redirect=true";
    }

    public String navigateToImporters() {
        importerController.getItems();
        importerController.getCurrent();
        return "/pharmacy/pharmacy_importer?faces-redirect=true";
    }

    public String navigateToSuppliers() {
        return "/pharmacy/pharmacy_dealer?faces-redirect=true";
    }

    public String navigateToItemSuppliers() {
        return "/pharmacy/pharmacy_items_distributors?faces-redirect=true";
    }

    public String navigateToVmp() {
        return "/pharmacy/admin/vmp?faces-redirect=true";
    }

    public String navigateToVtmDto() {
        vtmController.clearDtoCache();
        return "/pharmacy/admin/vtm_dto?faces-redirect=true";
    }

    public String navigateToVmpp() {
        return "/pharmacy/admin/vmpp_dto?faces-redirect=true";
    }

    public String navigateToStoreVmpp() {
        return "/pharmacy/admin/store_vmpp?faces-redirect=true";
    }

    public String navigateToLabVmpp() {
        return "/pharmacy/admin/lab_vmpp?faces-redirect=true";
    }

    public String navigateToStoreAmpp() {
        return "/pharmacy/admin/store_ampp?faces-redirect=true";
    }

    public String navigateToLabAmpp() {
        return "/pharmacy/admin/lab_ampp?faces-redirect=true";
    }

    public String navigateToDosageFormsMultiple() {
        return "/pharmacy/admin/dosage_forms_multiple?faces-redirect=true";
    }

    public String navigateToAtcMultiple() {
        return "/pharmacy/admin/atc_multiple?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:fillAmpsDto)
    public String navigateToAmpMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAmpMultiple — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillAmpps)
    public String navigateToAmppMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAmppMultiple — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillAtms)
    public String navigateToAtmMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAtmMultiple — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillVmps)
    public String navigateToVmpMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToVmpMultiple — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillVtms)
    public String navigateToVtmMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToVtmMultiple — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillVmpps)
    public String navigateToVmppMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToVmppMultiple — see lower::lir's module docs");
    }

    public String navigateToItemMismatchReport() {
        return "/pharmacy/pharmacy_item_mismatch_report?faces-redirect=true";
    }

    public String navigateToItemImport() {
        return "/pharmacy/pharmacy_item_import?faces-redirect=true";
    }

    public String navigateToItemImportWithoutStock() {
        return "/pharmacy/pharmacy_item_import_without_stock?faces-redirect=true";
    }

    public String navigateToItemImportWithStock() {
        return "/pharmacy/pharmacy_item_import_with_stock?faces-redirect=true";
    }

    public String navigateToItemImportByBarcode() {
        return "/pharmacy/pharmacy_item_import_by_barcode?faces-redirect=true";
    }

    public String navigateToItemImportStocksByName() {
        return "/pharmacy/pharmacy_item_import_stocks_by_name?faces-redirect=true";
    }

    public String navigateToPurchaseOpeningStock() {
        return "/pharmacy/pharmacy_purchase_openning_stock?faces-redirect=true";
    }

    public String navigateToImporterCategory() {
        return "/pharmacy/pharmacy_importer_category?faces-redirect=true";
    }

    public String navigateToItemImportBarcode() {
        return "/pharmacy/pharmacy_item_import_barcode?faces-redirect=true";
    }

    public String navigateToErrorCorrection() {
        return "/pharmacy/pharmacy_error_correction?faces-redirect=true";
    }

    public String navigateToTransferRequestAll() {
        return "/pharmacy/pharmacy_transfer_request_all?faces-redirect=true";
    }

    public String navigateToItemDistributorImport() {
        return "/pharmacy/pharmacy_item_distributor_import?faces-redirect=true";
    }

    public String navigateToItemNameFromBarcode() {
        return "/pharmacy/pharmacy_item_name_from_barcode?faces-redirect=true";
    }

    public String navigateToItemNamesMissing() {
        return "/pharmacy/pharmacy_item_names_missing?faces-redirect=true";
    }

    public String navigateToItemNamesCorrectionBySnapshot() {
        return "/pharmacy/pharmacy_item_names_correction_by_snapshot?faces-redirect=true";
    }

    public String navigateToItemByDistributor() {
        return "/pharmacy/pharmacy_item_by_distributor?faces-redirect=true";
    }

    public String navigateToErrorChecking() {
        return "/pharmacy/pharmacy_error_checking?faces-redirect=true";
    }

    public String navigateToErrorCheckingByDate() {
        return "/pharmacy/pharmacy_error_checking_date?faces-redirect=true";
    }

    public String navigateToDepartmentErrorReport() {
        return "/pharmacy/pharmacy_report_department_error?faces-redirect=true";
    }

    public String navigateToDepartmentStockByBatchMinus() {
        return "/pharmacy/pharmacy_report_department_stock_by_batch_minus?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:vtmFacade)
    public void deleteSingleVtm() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSingleVtm — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:atmFacade)
    public void deleteSingleAtm() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSingleAtm — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:vmpFacade)
    public void deleteSingleVmp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSingleVmp — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:ampFacade)
    public void deleteSingleAmp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSingleAmp — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:vmppFacade)
    public void deleteSingleVmpp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSingleVmpp — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:amppFacade)
    public void deleteSingleAmpp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSingleAmpp — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void deleteMultipleVtms() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteMultipleVtms — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void deleteMultipleVmps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteMultipleVmps — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void assignIssueUnitToMultipleVmps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for assignIssueUnitToMultipleVmps — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void deleteMultipleVmpps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteMultipleVmpps — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void deleteMultipleAmps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteMultipleAmps — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void deleteMultipleAtms() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteMultipleAtms — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void deleteMultipleAmpps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteMultipleAmpps — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateDiscountAllowed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateDiscountAllowed — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateDiscountNotAllowed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateDiscountNotAllowed — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateFractionsAllowed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateFractionsAllowed — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateFractionsNotAllowed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateFractionsNotAllowed — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateConsumptionAllowed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateConsumptionAllowed — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateConsumptionNotAllowed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateConsumptionNotAllowed — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateRefundsAllowed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateRefundsAllowed — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateRefundsNotAllowed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateRefundsNotAllowed — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateDiscountAllowedDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateDiscountAllowedDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateDiscountNotAllowedDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateDiscountNotAllowedDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateFractionsAllowedDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateFractionsAllowedDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateFractionsNotAllowedDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateFractionsNotAllowedDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateConsumptionAllowedDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateConsumptionAllowedDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateConsumptionNotAllowedDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateConsumptionNotAllowedDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateRefundsAllowedDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateRefundsAllowedDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void bulkUpdateRefundsNotAllowedDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateRefundsNotAllowedDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectAllAmpDtos() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectAllAmpDtos — see lower::lir's module docs");
    }

    public void deselectAllAmpDtos() {
        ampDtosSelected = new ArrayList<>();
        JsfUtil.addSuccessMessage("All AMPs deselected");
    }

    // TODO(body: retention_unresolved_type_name)
    public void clearItemHistory() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearItemHistory — see lower::lir's module docs");
    }

    public String generateFileNameForReport(String reportName) {
        if (reportName == null || reportName.trim().isEmpty()) {
            return ""; // Handle null or empty reportName
        }
        if (reportType != null && !reportType.trim().isEmpty()) {
            return reportName.trim() + " " + reportType.trim();
        }
        return reportName.trim();
    }

    @Deprecated
    public void generateGRNReportTableByBillItem(List<BillType> bt) {
        bills = null;
        totalCreditPurchaseValue = 0.0;
        totalCashPurchaseValue = 0.0;
        totalPurchase = 0.0;
    }

    // TODO(body: retention_unresolved_type_name)
    public void fetchBillItemDetailsToPrint() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchBillItemDetailsToPrint — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchBillItemDetailsToPrint)
    public String navigateToPrinteGeneratedGrnDetailedRportTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPrinteGeneratedGrnDetailedRportTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchBillItemDetailsToPrint)
    public String navigateToPrinteGeneratedGrnReturnReportTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPrinteGeneratedGrnReturnReportTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchBillItemDetailsToPrint)
    public String navigateToPrinteGeneratedGrnCancelReportTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPrinteGeneratedGrnCancelReportTable — see lower::lir's module docs");
    }

    public String navigateBackToGeneratedGrnDetailedRportTable() {
        return "/reports/inventoryReports/grn_report?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateGrnReportTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateGrnReportTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateGrnReturnVarianceReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateGrnReturnVarianceReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateGrnReturnVarianceTotals(List<Bill> billList) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateGrnReturnVarianceTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public static String formatDate(Date date) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for formatDate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String,Object> getFiltersForGRNDetailReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForGRNDetailReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersForGRNSummaryReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForGRNSummaryReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnDetailReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnDetailReportToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnDetailReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnDetailReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnReturnReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnReturnReportToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnReturnReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnReturnReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnCancellationReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnCancellationReportToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnCancellationReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnCancellationReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportSummaryReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportSummaryReportToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportSummaryReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportSummaryReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void createConsumptionReportTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createConsumptionReportTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createConsumptionReportTableDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createConsumptionReportTableDto — see lower::lir's module docs");
    }

    private void resetConsumptionDtoFields() {
        consumptionBillDtos = new ArrayList<>();
        consumptionBillItemDtos = new ArrayList<>();
        consumptionCategoryDtoMap = new HashMap<>();
        totalPurchase = 0.0;
        totalCostValue = 0.0;
        totalRetailValue = 0.0;
        totalSaleValue = 0.0;
        departmentTotals = new HashMap<>();
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionByBillDto(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionByBillDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionByBillItemDto(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionByBillItemDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionSummaryAndCategoryDto(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionSummaryAndCategoryDto — see lower::lir's module docs");
    }

    private void resetFields() {
        bills = null;
        billItems = null;
        departmentSummaries = null;
        issueDepartmentCategoryWiseItems = null;
        pharmacyRows = null;
        resultsList = null;
        totalCreditPurchaseValue = 0.0;
        totalCashPurchaseValue = 0.0;
        totalPurchase = 0.0;
        grantIssueQty = 0.0;
        transferBreakdownGroups = null;
        transferBreakdownTotals = null;
        breakdownPrimaryColumnLabel = null;
        billTablePurchaseTotal = 0.0;
        billTableRetailTotal = 0.0;
        billTableCostTotal = 0.0;
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionReportTableByBill(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableByBill — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    private static double consumptionValueSign(BillTypeAtomic bta) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for consumptionValueSign — see lower::lir's module docs");
    }

    private static String consumptionQtySumJpql(BillTypeAtomic bta) {
        if (((bta == BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE) || (bta == BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_RETURN)) || (bta == BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_CANCELLED)) {
            return "SUM(ABS(bi.qty))";
        }
        return "SUM(bi.qty)";
    }

    // TODO(body: retained_name_unbound)
    private static double consumptionQty(BillTypeAtomic bta, double storedQty) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for consumptionQty — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionReportTableByBill(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableByBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionReportTableByBillItems(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionReportTableByBillItems(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionReportTableAsSummary(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableAsSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void generateConsumptionReportTableByDepartmentAndCategoryWise() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableByDepartmentAndCategoryWise — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<DepartmentCategoryWiseItems> generateConsumptionReportTableByDepartmentAndCategoryWise(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableByDepartmentAndCategoryWise — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<DepartmentCategoryWiseItems> generateConsumptionReportTableByDepartmentAndCategoryWise(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableByDepartmentAndCategoryWise — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<DepartmentCategoryWiseItems> aggregateDepartmentCategoryWiseItems(List<DepartmentCategoryWiseItems> items) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for aggregateDepartmentCategoryWiseItems — see lower::lir's module docs");
    }

    private static boolean zeroOrNull(Double v) {
        return (v == null) || (v == 0.0);
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionReportTableAsCategoryWise(List<DepartmentCategoryWiseItems> list) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableAsCategoryWise — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getCategoryPurchaseTotalForConsumptionReport(String departmentName, String categoryName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCategoryPurchaseTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getCategoryCostTotalForConsumptionReport(String departmentName, String categoryName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCategoryCostTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getCategoryRetailTotalForConsumptionReport(String departmentName, String categoryName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCategoryRetailTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getCategoryNetTotalForConsumptionReport(String departmentName, String categoryName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCategoryNetTotalForConsumptionReport — see lower::lir's module docs");
    }

    public String getCategoryTotalForConsumptionReport(String departmentName, String categoryName) {
        return getCategoryNetTotalForConsumptionReport(departmentName, categoryName);
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDepartmentPurchaseTotalForConsumptionReport(String departmentName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDepartmentPurchaseTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDepartmentCostTotalForConsumptionReport(String departmentName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDepartmentCostTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDepartmentRetailTotalForConsumptionReport(String departmentName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDepartmentRetailTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDepartmentNetTotalForConsumptionReport(String departmentName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDepartmentNetTotalForConsumptionReport — see lower::lir's module docs");
    }

    public String getDepartmentTotalForConsumptionReport(String departmentName) {
        return getDepartmentNetTotalForConsumptionReport(departmentName);
    }

    private String formatNumber(double value) {
        DecimalFormat df = new DecimalFormat("#,##0.00");
        return df.format(value);
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDtoDeptPurchaseTotalForConsumptionReport(String deptName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDtoDeptPurchaseTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDtoDeptCostTotalForConsumptionReport(String deptName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDtoDeptCostTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDtoDeptRetailTotalForConsumptionReport(String deptName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDtoDeptRetailTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDtoDeptNetTotalForConsumptionReport(String deptName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDtoDeptNetTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDtoCategoryPurchaseTotalForConsumptionReport(String deptName, String catName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDtoCategoryPurchaseTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDtoCategoryCostTotalForConsumptionReport(String deptName, String catName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDtoCategoryCostTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDtoCategoryRetailTotalForConsumptionReport(String deptName, String catName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDtoCategoryRetailTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String getDtoCategoryNetTotalForConsumptionReport(String deptName, String catName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDtoCategoryNetTotalForConsumptionReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateConsumptionReportTableAsDepartmentSummary(List<DepartmentCategoryWiseItems> list) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateConsumptionReportTableAsDepartmentSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportConsumptionReportCategoryWiseToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportConsumptionReportCategoryWiseToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportConsumptionReportCategoryWiseToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportConsumptionReportCategoryWiseToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportConsumptionReportSummaryToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportConsumptionReportSummaryToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportConsumptionReportSummaryToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportConsumptionReportSummaryToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<String1Value1> calculateTotals(List<Bill> billList) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<String1Value1> calculateTotalsForDetailReport(List<Bill> billList) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalsForDetailReport — see lower::lir's module docs");
    }

    private void addIfNotZero(List<String1Value1> data, String label, double value, double value2, double value3) {
        addIfNotZero(data, label, value, value2, value3, 0.0);
    }

    private void addIfNotZero(List<String1Value1> data, String label, double value, double value2, double value3, double value4) {
        if ((((value != 0) || (value2 != 0)) || (value3 != 0)) || (value4 != 0)) {
            String1Value1 entry = new String1Value1();
            entry.setString(label);
            entry.setValue(value);
            entry.setValue2(value2);
            entry.setValue3(value3);
            entry.setValue4(value4);
            data.add(entry);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public List<String1Value1> calculateTotalsOld(List<Bill> billList) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalsOld — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<String1Value1> calculateTotalsForBillItems(List<BillItem> billItemList) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalsForBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createStockTransferReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStockTransferReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockTransferDetailReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockTransferDetailReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockTransferDetailReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockTransferDetailReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateReportByDepartmentWiseBill(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReportByDepartmentWiseBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateReportByDepartmentWiseBill(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReportByDepartmentWiseBill — see lower::lir's module docs");
    }

    private void addFilter(StringBuilder sql, Map<String, Object> parameters, String sqlField, String paramKey, Object value) {
        if (value != null) {
            sql.append(" AND ").append(sqlField).append(" = :").append(paramKey).append(" ");
            parameters.put(paramKey, value);
        }
    }

    private void additionalCommonFilltersForBillEntity(StringBuilder sql, Map<String, Object> parameters) {
        addFilter(sql, parameters, "b.fromInstitution", "fIns", fromInstitution);
        addFilter(sql, parameters, "b.fromDepartment.site", "fSite", fromSite);
        addFilter(sql, parameters, "b.fromDepartment", "fDept", fromDepartment);
        addFilter(sql, parameters, "b.toInstitution", "tIns", toInstitution);
        addFilter(sql, parameters, "b.toDepartment.site", "tSite", toSite);
        addFilter(sql, parameters, "b.toDepartment", "tDept", toDepartment);
        if (category != null) {
            sql.append(" AND EXISTS (SELECT bi FROM BillItem bi WHERE bi.bill = b AND bi.item.category = :cat) ");
            parameters.put("cat", category);
        }
        if (dosageForm != null) {
            sql.append(" AND EXISTS (SELECT bi FROM BillItem bi WHERE bi.bill = b AND bi.item.dosageForm = :df) ");
            parameters.put("df", dosageForm);
        }
        if (item != null) {
            sql.append(" AND EXISTS (SELECT bi FROM BillItem bi WHERE bi.bill = b AND bi.item = :item) ");
            parameters.put("item", item);
        }
        if (selectedDepartmentTypes != null && !selectedDepartmentTypes.isEmpty()) {
            sql.append(" AND b.departmentType IN :departmentTypes ");
            parameters.put("departmentTypes", selectedDepartmentTypes);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateReportByBillItems(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReportByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateReportByBillItems(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReportByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateBreakdownSummary(List<BillTypeAtomic> billTypeAtomics, boolean primaryFromDepartment) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBreakdownSummary — see lower::lir's module docs");
    }

    private double extractPositive(BigDecimal value) {
        if (value == null) {
            return 0.0;
        }
        return Math.abs(value.doubleValue());
    }

    private String resolveDepartmentName(String departmentName) {
        if ((departmentName == null) || departmentName.trim().isEmpty()) {
            return "Unspecified Department";
        }
        return departmentName;
    }

    private String resolveDepartmentName(Department department) {
        if (((department == null) || (department.getName() == null)) || department.getName().trim().isEmpty()) {
            return "Unspecified Department";
        }
        return department.getName();
    }

    // TODO(body: body_reaches_dropped_member:itemBatchFacade)
    private List<ItemBatch> getItemBatchesByItems(List<Item> items) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getItemBatchesByItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<PharmacyRow> createPharmacyRowsByBillItemsAndItemBatch(List<BillItem> billItems, List<ItemBatch> itemBatches) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyRowsByBillItemsAndItemBatch — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateReportAsSummary(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReportAsSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateGoodInTransitAmounts(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateGoodInTransitAmounts — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateReportAsSummaryWithGiT(BillType billType, Map<String, PharmacySummery> departmentMap) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReportAsSummaryWithGiT — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createBeforeStockTakingReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBeforeStockTakingReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Stock> convertDtosToStocks(List<BeforeStockTakingDTO> dtos) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for convertDtosToStocks — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void deleteSelectedPharmaceuticalLight() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSelectedPharmaceuticalLight — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:itemFacade)
    public void fillPharmaceuticalLights() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPharmaceuticalLights — see lower::lir's module docs");
    }

    public void makeNull() {
        departmentSale = null;
        pos = null;
        grns = null;
        pendingGrns = null;
        institutionSales = null;
        salesByBillType = null;
        wholeSaleByBillType = null;
        departmentWiseSaleGroups = null;
        transferIssuesByDepartment = null;
        transferReceivesByDepartment = null;
        disposeIssuesByDepartment = null;
        institutionStocks = null;
        institutionTransferIssue = null;
        directPurchase = null;
    }

    public List<Stock> completeAllStocks(String qry) {
        List<Stock> items;
        String sql;
        Map m = new HashMap();
        m.put("d", getSessionController().getLoggedUser().getDepartment());
        double d = 0.0;
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        sql = ((("select i from Stock i where i.department=:d and " + " ((i.itemBatch.item.name) like :n  or ") + " (i.itemBatch.item.code) like :n  or  ") + " (i.itemBatch.item.barcode) like :n ) ") + " order by i.stock desc";
        items = getStockFacade().findByJpql(sql, m, 30);
        return items;
    }

    public List<Item> completeAllStockItems(String qry) {
        List<Item> items;
        String sql;
        Map m = new HashMap();
        m.put("d", getSessionController().getLoggedUser().getDepartment());
        double d = 0.0;
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        sql = ((("select distinct(i.itemBatch.item) from Stock i where i.department=:d and " + " ((i.itemBatch.item.name) like :n  or ") + " (i.itemBatch.item.code) like :n  or  ") + " (i.itemBatch.item.barcode) like :n ) ") + " and i.stock>0 ";
        if (getCategory() != null) {
            sql += " and i.itemBatch.item.category=:cat ";
            m.put("cat", getCategory());
        }
        sql += " order by i.itemBatch.item.name ";
        items = getItemFacade().findByJpql(sql, m);
        return items;
    }

    public List<Stock> completeStaffStocks(String qry) {
        List<Stock> items;
        String sql;
        Map m = new HashMap();
        double d = 0.0;
        m.put("s", d);
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        sql = ((("select i from Stock i where i.stock >:s and " + "((i.staff.code) like :n or ") + "(i.staff.person.name) like :n or ") + "(i.itemBatch.item.name) like :n ) ") + "order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        items = getStockFacade().findByJpql(sql, m, 20);
        return items;
    }

    public List<Department> getInstitutionDepatrments(Institution ins) {
        List<Department> d;
        HashMap hm = new HashMap();
        String sql = "Select d From Department d where d.retired=false and d.institution=:ins";
        hm.put("ins", ins);
        d = getDepartmentFacade().findByJpql(sql, hm);
        return d;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createAllItemTransactionSummery() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAllItemTransactionSummery — see lower::lir's module docs");
    }

    public List<ItemQuantityAndValues> findPharmacyTrnasactionQuantityAndValues(Date fromDate, Date toDate, Institution ins, Department department, Item item, BillType[] billTypes, BillType[] referenceBillTypes) {
        String sql;
        Map m = new HashMap();
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        sql = ((("select new com.divudi.core.data.dataStructure.ItemQuantityAndValues(i.item, " + "sum(i.pharmaceuticalBillItem.qty), ") + "sum(i.netValue)) ") + " from BillItem i ") + " where i.bill.createdAt between :frm and :to  ";
        if (department != null) {
            m.put("dep", department);
            sql += " and i.bill.department=:dep";
        }
        if (item != null) {
            m.put("item", item);
            sql += " and i.item=:item ";
        }
        if (billTypes != null) {
            List<BillType> bts = Arrays.asList(billTypes);
            m.put("bts", bts);
            sql += " and i.bill.billType in :bts ";
        }
        if (referenceBillTypes != null) {
            List<BillType> rbts = Arrays.asList(referenceBillTypes);
            m.put("rbts", rbts);
            sql += " and i.bill.referenceBill.billType in :rbts ";
        }
        if (ins != null) {
            m.put("ins", ins);
            sql += " and (i.bill.institution=:ins or i.bill.department.institution=:ins) ";
        }
        sql += " group by i.item";
        sql += " order by i.item.name";
        List<ItemQuantityAndValues> lst = getBillItemFacade().findItemQuantityAndValuesList(sql, m, TemporalType.DATE);
        return lst;
    }

    // TODO(body: body_reaches_dropped_member:createStockAverageByPer)
    public void averageByDatePercentage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for averageByDatePercentage — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createStockAverageByPer(double dayCount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStockAverageByPer — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:createStockAverageByPer)
    public void averageByMonthByPercentage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for averageByMonthByPercentage — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double calDepartmentSaleQtyByPer(Department department, Item itm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentSaleQtyByPer — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void makeAllPharmaceuticalItemsToAllowDiscounts() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeAllPharmaceuticalItemsToAllowDiscounts — see lower::lir's module docs");
    }

    public double getGrantStock() {
        return grantStock;
    }

    public double getTransferIssueValueByInstitution(Institution toIns, Item i) {
        String sql;
        Map m = new HashMap();
        m.put("toIns", toIns);
        m.put("frmIns", getSessionController().getInstitution());
        m.put("i", i);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btp", BillType.PharmacyTransferIssue);
        sql = ("select sum(i.pharmaceuticalBillItem.stock.itemBatch.purcahseRate*i.pharmaceuticalBillItem.qty) " + "from BillItem i where i.bill.toInstitution=:toIns and i.bill.fromInstitution=:frmIns ") + " and i.item=:i and i.bill.billType=:btp and i.createdAt between :frm and :to ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public double getTransferIssueValueByDepartmet(Department toDep, Item i) {
        String sql;
        Map m = new HashMap();
        m.put("tDep", toDep);
        m.put("fDep", getSessionController().getDepartment());
        m.put("i", i);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btp", BillType.PharmacyTransferIssue);
        sql = ("select sum(i.pharmaceuticalBillItem.stock.itemBatch.purcahseRate*i.pharmaceuticalBillItem.qty) " + " from BillItem i where i.bill.toDepartment=:tDep and i.bill.fromDepartment=:fDep ") + " and i.item=:i and i.bill.billType=:btp and i.createdAt between :frm and :to ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public double getTransferIssueQtyByDepartmet(Department tDep, Item i) {
        String sql;
        Map m = new HashMap();
        m.put("tDep", tDep);
        m.put("fDep", getSessionController().getDepartment());
        m.put("i", i);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btp", BillType.PharmacyTransferIssue);
        sql = ("select sum(i.pharmaceuticalBillItem.qty) from BillItem i where i.bill.toDepartment=:tDep" + " and  i.bill.fromDepartment=:fDep") + " and i.item=:i and i.bill.billType=:btp and i.createdAt between :frm and :to ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public double getTransferIssueQtyByInstitution(Institution toIns, Item i) {
        String sql;
        Map m = new HashMap();
        m.put("tIns", toIns);
        m.put("fIns", getSessionController().getInstitution());
        m.put("i", i);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btp", BillType.PharmacyTransferIssue);
        sql = ("select sum(i.pharmaceuticalBillItem.qty) from BillItem i where " + " i.bill.toInstitution=:tIns and i.bill.fromInstitution=:fIns ") + " and i.item=:i and i.bill.billType=:btp and i.createdAt between :frm and :to ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Institution> getCompany() {
        String sql;
        HashMap hm = new HashMap();
        hm.put("type", InstitutionType.Company);
        sql = "select c from Institution c where c.retired=false and c.institutionType=:type order by c.name";
        return getInstitutionFacade().findByJpql(sql, hm);
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentStock(Institution institution) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentStock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentStock(Institution institution, Item itm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentStock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentTransferIssue(Institution institution) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentTransferIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentIssue(Institution institution) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentTransferReceive(Institution institution) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentTransferReceive — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentBhtIssue(Institution institution, List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentBhtIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double findAllOutTransactions(Item item) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findAllOutTransactions — see lower::lir's module docs");
    }

    public double findAllOutTransactions(Amp item) {
        List<Amp> amps = new ArrayList<>();
        amps.add(item);
        return findAllOutTransactions(amps);
    }

    public double findAllOutTransactions(List<Amp> amps) {
        List<BillType> bts = new ArrayList<>();
        bts.add(BillType.PharmacyBhtPre);
        bts.add(BillType.PharmacyPre);
        return findTransactionStocks(null, null, bts, amps, fromDate, toDate);
    }

    // TODO(body: retention_unresolved_type_name)
    public double findTransactionStocks(Department dep, Institution ins, List<BillType> billTypes, List<Amp> amps, Date fd, Date td) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findTransactionStocks — see lower::lir's module docs");
    }

    public double findTransactionQuentity(Item item) {
        List<BillType> billTypes = new ArrayList<>();
        billTypes.add(BillType.PharmacySale);
        billTypes.add(BillType.InwardPharmacyRequest);
        return 0.0;
    }

    public double findTransactionQuentity(Institution institution, Amp item, List<BillType> billTypes) {
        return 0.0;
    }

    // TODO(body: retention_unresolved_type_name)
    public double findTransactionQuentity(Institution institution, Item item, List<BillType> billTypes, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findTransactionQuentity — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentSale(Institution institution) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentSale — see lower::lir's module docs");
    }

    private List<BillTypeAtomic> retailSaleBillTypeAtomics() {
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_ADD_TO_STOCK);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS);
        return btas;
    }

    private List<BillTypeAtomic> wholeSaleBillTypeAtomics() {
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_WHOLESALE);
        btas.add(BillTypeAtomic.PHARMACY_WHOLESALE_CANCELLED);
        btas.add(BillTypeAtomic.PHARMACY_WHOLESALE_REFUND);
        return btas;
    }

    public void createDepartmentSaleDto() {
        List<Item> relatedAmpAndAmpps = pharmacyService.findRelatedItems(pharmacyItem);
        List<BillTypeAtomic> btas = retailSaleBillTypeAtomics();
        boolean listOnlyDepartmentTransactions = configOptionApplicationController.getBooleanValueByKey("Pharmacy History Lists Only Department Transactions for Sales", true);
        String jpql = (((((("SELECT new com.divudi.core.data.dto.PharmacySaleByBillTypeDTO(" + "i.bill.billTypeAtomic, ") + "sum(i.pharmaceuticalBillItem.qty) * -1) ") + "FROM BillItem i ") + "WHERE (i.bill.retired is null or i.bill.retired=false) ") + "AND i.item in :ris ") + "AND i.bill.billTypeAtomic in :btas ") + "AND i.createdAt between :frm and :to ";
        Map<String, Object> m = new HashMap<>();
        m.put("ris", relatedAmpAndAmpps);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btas", btas);
        if (listOnlyDepartmentTransactions) {
            jpql += "AND i.bill.department=:dep ";
            m.put("dep", sessionController.getDepartment());
        }
        jpql += "GROUP BY i.bill.billTypeAtomic";
        salesByBillType = (List<PharmacySaleByBillTypeDTO>) (getBillItemFacade().findLightsByJpql(jpql, m, TemporalType.TIMESTAMP));
    }

    public void createWholeSaleByBillTypeDto() {
        List<Item> relatedAmpAndAmpps = pharmacyService.findRelatedItems(pharmacyItem);
        if ((relatedAmpAndAmpps == null) || relatedAmpAndAmpps.isEmpty()) {
            wholeSaleByBillType = new ArrayList<>();
            return;
        }
        String jpql = (((((("SELECT new com.divudi.core.data.dto.PharmacySaleByBillTypeDTO(" + "i.bill.billTypeAtomic, ") + "sum(i.pharmaceuticalBillItem.qty) * -1) ") + "FROM BillItem i ") + "WHERE (i.bill.retired is null or i.bill.retired=false) ") + "AND i.item in :ris ") + "AND i.bill.billTypeAtomic in :btas ") + "AND i.createdAt between :frm and :to ";
        Map<String, Object> m = new HashMap<>();
        m.put("ris", relatedAmpAndAmpps);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btas", wholeSaleBillTypeAtomics());
        if (configOptionApplicationController.getBooleanValueByKey("Pharmacy History Lists Only Department Transactions for Sales", true)) {
            jpql += "AND i.bill.department=:dep ";
            m.put("dep", sessionController.getDepartment());
        }
        jpql += "GROUP BY i.bill.billTypeAtomic";
        wholeSaleByBillType = (List<PharmacySaleByBillTypeDTO>) (getBillItemFacade().findLightsByJpql(jpql, m, TemporalType.TIMESTAMP));
    }

    // TODO(body: retention_unresolved_type_name)
    public void createDepartmentWiseSaleDtos() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDepartmentWiseSaleDtos — see lower::lir's module docs");
    }

    public void createDepartmentTransferIssueDto() {
        List<Item> relatedAmpAndAmpps = pharmacyService.findRelatedItems(pharmacyItem);
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_ISSUE);
        btas.add(BillTypeAtomic.PHARMACY_ISSUE_CANCELLED);
        btas.add(BillTypeAtomic.PHARMACY_ISSUE_RETURN);
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_ISSUE);
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_ISSUE_CANCELLED);
        String jpql = (((((((("SELECT new com.divudi.core.data.dto.PharmacyTransferIssueByDepartmentDTO(" + "i.bill.toDepartment, ") + "sum(i.pharmaceuticalBillItem.qty) * -1) ") + "FROM BillItem i ") + "WHERE (i.bill.retired is null or i.bill.retired=false) ") + "AND i.item in :ris ") + "AND i.bill.billTypeAtomic in :btas ") + "AND i.bill.createdAt between :frm and :to ") + "AND i.bill.department=:dep ") + "GROUP BY i.bill.toDepartment";
        Map<String, Object> m = new HashMap<>();
        m.put("ris", relatedAmpAndAmpps);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btas", btas);
        m.put("dep", sessionController.getDepartment());
        transferIssuesByDepartment = (List<com.divudi.core.data.dto.PharmacyTransferIssueByDepartmentDTO>) (getBillItemFacade().findLightsByJpql(jpql, m, TemporalType.TIMESTAMP));
    }

    public void createDepartmentTransferReceiveDto() {
        List<Item> relatedAmpAndAmpps = pharmacyService.findRelatedItems(pharmacyItem);
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_RECEIVE);
        btas.add(BillTypeAtomic.PHARMACY_RECEIVE_CANCELLED);
        String jpql = (((((((("SELECT new com.divudi.core.data.dto.PharmacyTransferReceiveByDepartmentDTO(" + "i.bill.fromDepartment, ") + "sum(i.pharmaceuticalBillItem.qty)) ") + "FROM BillItem i ") + "WHERE (i.bill.retired is null or i.bill.retired=false) ") + "AND i.item in :ris ") + "AND i.bill.billTypeAtomic in :btas ") + "AND i.bill.createdAt between :frm and :to ") + "AND i.bill.toDepartment=:dep ") + "GROUP BY i.bill.fromDepartment";
        Map<String, Object> m = new HashMap<>();
        m.put("ris", relatedAmpAndAmpps);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btas", btas);
        m.put("dep", sessionController.getDepartment());
        transferReceivesByDepartment = (List<com.divudi.core.data.dto.PharmacyTransferReceiveByDepartmentDTO>) (getBillItemFacade().findLightsByJpql(jpql, m, TemporalType.TIMESTAMP));
    }

    public void createDepartmentDisposeIssueDto() {
        List<Item> relatedAmpAndAmpps = pharmacyService.findRelatedItems(pharmacyItem);
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE);
        btas.add(BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_CANCELLED);
        btas.add(BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_RETURN);
        String jpql = (((((((("SELECT new com.divudi.core.data.dto.PharmacyDisposeIssueByDepartmentDTO(" + "i.bill.toDepartment, ") + "sum(i.pharmaceuticalBillItem.qty) * -1) ") + "FROM BillItem i ") + "WHERE (i.bill.retired is null or i.bill.retired=false) ") + "AND i.item in :ris ") + "AND i.bill.billTypeAtomic in :btas ") + "AND i.bill.createdAt between :frm and :to ") + "AND i.bill.fromDepartment=:dep ") + "GROUP BY i.bill.toDepartment";
        Map<String, Object> m = new HashMap<>();
        m.put("ris", relatedAmpAndAmpps);
        m.put("frm", getFromDate());
        m.put("to", getToDate());
        m.put("btas", btas);
        m.put("dep", sessionController.getDepartment());
        disposeIssuesByDepartment = (List<com.divudi.core.data.dto.PharmacyDisposeIssueByDepartmentDTO>) (getBillItemFacade().findLightsByJpql(jpql, m, TemporalType.TIMESTAMP));
    }

    // TODO(body: retention_unresolved_type_name)
    public void createDepartmentSaleIssueDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDepartmentSaleIssueDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentSalesAllInstitutions(List<Institution> institutions) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentSalesAllInstitutions — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Object[]> calDepartmentWholeSale(Institution institution) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentWholeSale — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double calDepartmentSaleQty(Department department, Item itm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calDepartmentSaleQty — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:createStockAverage)
    public void averageByDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for averageByDate — see lower::lir's module docs");
    }

    public double getGrantWholeSaleQty() {
        return grantWholeSaleQty;
    }

    public void setGrantWholeSaleQty(double grantWholeSaleQty) {
        this.grantWholeSaleQty = grantWholeSaleQty;
    }

    public double getGrantWholeSaleValue() {
        return grantWholeSaleValue;
    }

    public void setGrantWholeSaleValue(double grantWholeSaleValue) {
        this.grantWholeSaleValue = grantWholeSaleValue;
    }

    // TODO(body: body_reaches_dropped_member:createStockAverage)
    public void averageByMonth() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for averageByMonth — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createStockAverage(double dayCount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStockAverage — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void createInstitutionStock() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionStock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createStocksDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStocksDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createBatchDetailsDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBatchDetailsDto — see lower::lir's module docs");
    }

    private boolean isBatchBlockEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("Pharmacy Item Details Section - Display Batch Block", true);
    }

    private boolean isBatchTabEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("Pharmacy Item Details Section - Display Batch Tab", true);
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInstitutionSale() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionSale — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInstitutionWholeSale() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionWholeSale — see lower::lir's module docs");
    }

    public double getGrantBhtIssueQty() {
        return grantBhtIssueQty;
    }

    public void setGrantBhtIssueQty(double grantBhtIssueQty) {
        this.grantBhtIssueQty = grantBhtIssueQty;
    }

    public double getGrantBhtValue() {
        return grantBhtValue;
    }

    public void setGrantBhtValue(double grantBhtValue) {
        this.grantBhtValue = grantBhtValue;
    }

    public List<InstitutionSale> getInstitutionBhtIssue() {
        return institutionBhtIssue;
    }

    public void setInstitutionBhtIssue(List<InstitutionSale> institutionBhtIssue) {
        this.institutionBhtIssue = institutionBhtIssue;
    }

    public List<DepartmentSaleIssueDTO> getDepartmentSaleIssueDtos() {
        return departmentSaleIssueDtos;
    }

    public void setDepartmentSaleIssueDtos(List<DepartmentSaleIssueDTO> departmentSaleIssueDtos) {
        this.departmentSaleIssueDtos = departmentSaleIssueDtos;
    }

    public double getGrantDepartmentSaleIssueTotalQty() {
        return grantDepartmentSaleIssueTotalQty;
    }

    public void setGrantDepartmentSaleIssueTotalQty(double grantDepartmentSaleIssueTotalQty) {
        this.grantDepartmentSaleIssueTotalQty = grantDepartmentSaleIssueTotalQty;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInstitutionBhtIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionBhtIssue — see lower::lir's module docs");
    }

    public List<InstitutionStock> getInstitutionStock() {
        return institutionStocks;
    }

    public List<InstitutionSale> getInstitutionIssue() {
        return institutionIssue;
    }

    public void setInstitutionIssue(List<InstitutionSale> institutionIssue) {
        this.institutionIssue = institutionIssue;
    }

    public List<InstitutionSale> getInstitutionWholeSales() {
        return institutionWholeSales;
    }

    public void setInstitutionWholeSales(List<InstitutionSale> institutionWholeSales) {
        this.institutionWholeSales = institutionWholeSales;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInstitutionTransferIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionTransferIssue — see lower::lir's module docs");
    }

    public double getGrantIssueQty() {
        return grantIssueQty;
    }

    public void setGrantIssueQty(double grantIssueQty) {
        this.grantIssueQty = grantIssueQty;
    }

    public double getGrantIssueValue() {
        return grantIssueValue;
    }

    public void setGrantIssueValue(double grantIssueValue) {
        this.grantIssueValue = grantIssueValue;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInstitutionIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInstitutionTransferReceive() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInstitutionTransferReceive — see lower::lir's module docs");
    }

    public List<BillItem> getGrns() {
        return grns;
    }

    public List<com.divudi.adapters.out.legacy.core.data.dto.PendingGrnDisplayDTO> getPendingGrns() {
        return pendingGrns;
    }

    public List<com.divudi.core.data.dto.PharmacyGrnItemDTO> getGrnDtos() {
        return grnDtos;
    }

    public void setGrnDtos(List<com.divudi.core.data.dto.PharmacyGrnItemDTO> grnDtos) {
        this.grnDtos = grnDtos;
    }

    public List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyGrnReturnItemDTO> getGrnReturnDtos() {
        return grnReturnDtos;
    }

    public void setGrnReturnDtos(List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyGrnReturnItemDTO> grnReturnDtos) {
        this.grnReturnDtos = grnReturnDtos;
    }

    // TODO(body: retention_calls_stubbed_member:createDirectPurchaseTable)
    @Deprecated
    public void createTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTable — see lower::lir's module docs");
    }

    public void createGrnTable() {
        List<Item> relatedAmpAndAmpps = pharmacyService.findRelatedItems(pharmacyItem);
        String jpql = ((((((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyGrnItemDTO(" + "b.bill.deptId, ") + "b.bill.department.name, ") + "b.bill.createdAt, ") + "b.bill.referenceBill.deptId, ") + "b.bill.fromInstitution.name, ") + "b.item.name, ") + "b.billItemFinanceDetails.quantity, ") + "b.billItemFinanceDetails.freeQuantity, ") + "b.pharmaceuticalBillItem.purchaseRate, ") + "b.billItemFinanceDetails.totalCostRate, ") + "b.billItemFinanceDetails.retailSaleRate, ") + "b.billItemFinanceDetails.netTotal) ") + "FROM BillItem b ") + "WHERE (b.bill.retired is null or b.bill.retired=false) ") + "AND b.bill.creater is not null ") + "AND (b.retired is null or b.retired=false) ") + "AND b.item IN :relatedAmpAndAmpps ") + "AND b.bill.department=:dept ") + "AND b.bill.billTypeAtomic IN :btas ") + "AND b.createdAt between :frm and :to ") + "AND b.bill.completed = true ") + "order by b.id desc";
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_GRN);
        btas.add(BillTypeAtomic.PHARMACY_GRN_CANCELLED);
        btas.add(BillTypeAtomic.PHARMACY_GRN_WHOLESALE);
        btas.add(BillTypeAtomic.PHARMACY_WHOLESALE_GRN_BILL);
        btas.add(BillTypeAtomic.PHARMACY_WHOLESALE_GRN_BILL_CANCELLED);
        Map<String, Object> params = new HashMap<>();
        params.put("relatedAmpAndAmpps", relatedAmpAndAmpps);
        params.put("dept", sessionController.getDepartment());
        params.put("frm", getFromDate());
        params.put("to", getToDate());
        params.put("btas", btas);
        grnDtos = (List<PharmacyGrnItemDTO>) (getBillItemFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void debugGrnReturnData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for debugGrnReturnData — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createGrnReturnTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnReturnTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void createDirectPurchaseTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDirectPurchaseTable — see lower::lir's module docs");
    }

    public void createDirectPurchaseTableDto() {
        List<Item> relatedItems = pharmacyService.findRelatedItems(pharmacyItem);
        if ((relatedItems == null) || relatedItems.isEmpty()) {
            directPurchaseDtos = new ArrayList<>();
            return;
        }
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_CANCELLED);
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_REFUND);
        String jpql = ((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyItemPurchaseDTO(" + "b.bill.id, ") + "b.bill.deptId, ") + "b.bill.fromInstitution.name, ") + "b.bill.creater.webUserPerson.name, ") + "b.bill.createdAt, ") + "b.billItemFinanceDetails.purchaseRate, ") + "b.billItemFinanceDetails.costRate, ") + "b.billItemFinanceDetails.retailSaleRate, ") + "b.billItemFinanceDetails.quantity, ") + "b.billItemFinanceDetails.freeQuantity, ") + "COALESCE(b.billItemFinanceDetails.netTotal, 0), ") + "b.item.name) ") + "FROM BillItem b ") + "WHERE (b.retired IS NULL OR b.retired = FALSE) ") + "AND b.item IN :relatedItems ") + "AND b.bill.billTypeAtomic in :btas ") + "AND b.createdAt BETWEEN :frm AND :to ") + "AND b.bill.completed = true ";
        boolean pharmacyHistoryListOnlyDepartmentTransactions = configOptionApplicationController.getBooleanValueByKey("Pharmacy History Lists Only Department Transactions for Direct Purchases", true);
        HashMap<String, Object> params = new HashMap<>();
        params.put("relatedItems", relatedItems);
        params.put("frm", getFromDate());
        params.put("to", getToDate());
        if (pharmacyHistoryListOnlyDepartmentTransactions) {
            params.put("department", getSessionController().getDepartment());
            jpql += "AND b.bill.department=:department ";
        }
        params.put("btas", btas);
        jpql += "ORDER BY b.id DESC";
        directPurchaseDtos = (List<PharmacyItemPurchaseDTO>) (getBillItemFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
    }

    public List<BillItem> getPos() {
        return pos;
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void createPoTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPoTable — see lower::lir's module docs");
    }

    public void createPoTableDto() {
        List<Item> relatedItems = pharmacyService.findRelatedItems(pharmacyItem);
        if ((relatedItems == null) || relatedItems.isEmpty()) {
            poDtos = new ArrayList<>();
            return;
        }
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_ORDER_APPROVAL);
        String jpql = ((((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyItemPoDTO(" + "b.bill.id, ") + "b.bill.deptId, ") + "b.bill.createdAt, ") + "b.bill.toInstitution.name, ") + "b.bill.creater.webUserPerson.name, ") + "b.item.name, ") + "b.pharmaceuticalBillItem.qty, ") + "b.pharmaceuticalBillItem.freeQty, ") + "b.pharmaceuticalBillItem.completedQty, ") + "b.pharmaceuticalBillItem.completedFreeQty, ") + "b.pharmaceuticalBillItem.remainingQty, ") + "b.pharmaceuticalBillItem.remainingFreeQty ") + ") ") + "FROM BillItem b ") + "WHERE (b.bill.cancelled IS NULL OR b.bill.cancelled = FALSE) ") + "AND (b.bill.retired IS NULL OR b.bill.retired = FALSE) ") + "AND (b.retired IS NULL OR b.retired = FALSE) ") + "AND b.item IN :relatedItems ") + "AND b.bill.billTypeAtomic in :bta ") + "AND b.createdAt BETWEEN :frm AND :to ";
        HashMap<String, Object> params = new HashMap<>();
        params.put("relatedItems", relatedItems);
        params.put("bta", btas);
        params.put("frm", getFromDate());
        params.put("to", getToDate());
        boolean pharmacyHistoryListOnlyDepartmentTransactions = configOptionApplicationController.getBooleanValueByKey("Pharmacy History Lists Only Department Transactions for Purchase Orders", true);
        if (pharmacyHistoryListOnlyDepartmentTransactions) {
            params.put("department", getSessionController().getDepartment());
            jpql += "AND b.bill.department=:department ";
        }
        jpql += "ORDER BY b.id DESC";
        poDtos = (List<com.divudi.core.data.dto.PharmacyItemPoDTO>) (getBillItemFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
    }

    // TODO(body: retention_unresolved_type_name)
    public void createPendingPoDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPendingPoDto — see lower::lir's module docs");
    }

    public List<com.divudi.core.data.dto.PharmacyItemPoDTO> getPoDtos() {
        return poDtos;
    }

    public void setPoDtos(List<com.divudi.core.data.dto.PharmacyItemPoDTO> poDtos) {
        this.poDtos = poDtos;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createPendingGrnTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPendingGrnTable — see lower::lir's module docs");
    }

    private double getGrnQty(BillItem b) {
        String sql = ("Select sum(b.pharmaceuticalBillItem.qty) From BillItem b where b.retired=false and b.creater is not null" + " and b.bill.cancelled=false and b.bill.billType=:btp and ") + " b.referanceBillItem=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", BillType.PharmacyGrnBill);
        double value = getBillFacade().findDoubleByJpql(sql, hm);
        return value;
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateGrnReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateGrnReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void loadGrnStockAmounts() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadGrnStockAmounts — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:grnSummarySign)
    public BigDecimal getGrnStockAmount(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnStockAmount — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    private int grnSummarySign(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for grnSummarySign — see lower::lir's module docs");
    }

    private String grnSummaryPurchaseTypeLabel() {
        if (purchaseType == null || purchaseType.trim().isEmpty()) {
            return "All Types";
        }
        switch (purchaseType) {
            case "grn":
                return "GRN";
            case "direct":
                return "Direct Purchase";
            case "grnReturn":
                return "GRN Return";
            case "directReturn":
                return "Direct Purchase Return";
            default:
                return "All Types";
        }
    }

    // TODO(body: retention_calls_stubbed_member:grnSummarySign)
    public double getGrnDisplayAmount(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnDisplayAmount — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:grnSummarySign)
    public double getGrnDisplayDiscount(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnDisplayDiscount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double getGrnSummaryTotalAmount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnSummaryTotalAmount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double getGrnSummaryTotalDiscount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnSummaryTotalDiscount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BigDecimal getGrnSummaryTotalStockAmount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnSummaryTotalStockAmount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double getGrnSummaryPrintPoSubTotal(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnSummaryPrintPoSubTotal — see lower::lir's module docs");
    }

    public double getGrnSummaryPrintGrnSubTotal(Bill bill) {
        return getGrnDisplayAmount(bill);
    }

    // TODO(body: retention_unresolved_type_name)
    public double getGrnSummaryPrintTotalPOAmount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnSummaryPrintTotalPOAmount — see lower::lir's module docs");
    }

    public double getGrnSummaryPrintTotalGrnAmount() {
        return getGrnSummaryTotalAmount();
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateTotalGrnAmount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalGrnAmount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateTotalPOAmount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalPOAmount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGRNAndDirectPurchaseDetailReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGRNAndDirectPurchaseDetailReportToExcel — see lower::lir's module docs");
    }

    public double getLastPurchaseRate(Item item) {
        return pharmacyBean.getLastPurchaseRate(item, getSessionController().getDepartment());
    }

    public double getLastRetailRate(Item item) {
        return pharmacyBean.getLastRetailRate(item, getSessionController().getDepartment());
    }

    public String fromDateFormatted() {
        String format = sessionController.getApplicationPreference().getLongDateFormat();
        return new SimpleDateFormat(format).format(fromDate).replaceAll("[: /]", "_");
    }

    public String toDateFormatted() {
        String format = sessionController.getApplicationPreference().getLongDateFormat();
        return new SimpleDateFormat(format).format(toDate).replaceAll("[: /]", "_");
    }

    // TODO(body: retention_unresolved_type_name)
    public String GRNHeader() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for GRNHeader — see lower::lir's module docs");
    }

    private PdfPCell textCell(String text, com.itextpdf.text.Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text == null ? "-" : text, font));
        cell.setPadding(2f); // smaller padding
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setHorizontalAlignment(Element.ALIGN_LEFT);
        return cell;
    }

    private PdfPCell numCell(Object val, com.itextpdf.text.Font font) {
        String s;
        if (val == null) {
            s = "-";
        } else if (val instanceof Double) {
            s = new java.text.DecimalFormat("#,##0.00").format((Double) val);
        } else if (val instanceof Float) {
            s = new java.text.DecimalFormat("#,##0.00").format((Float) val);
        } else if (val instanceof Long) {
            s = new java.text.DecimalFormat("#,##0").format((Long) val);
        } else if (val instanceof Integer) {
            s = String.valueOf(val);
        } else {
            s = String.valueOf(val);
        }
        PdfPCell cell = new PdfPCell(new Phrase(s, font));
        cell.setPadding(2f);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        return cell;
    }

    private PdfPCell headerCell(String text, com.itextpdf.text.Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text == null ? "-" : text, font));
        cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
        cell.setPadding(2f);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        return cell;
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGRNAndDirectPurchaseDetailReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGRNAndDirectPurchaseDetailReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGRNAndDirectPurchaseSummaryReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGRNAndDirectPurchaseSummaryReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGRNSummaryReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGRNSummaryReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String grnSummaryStatusLabel(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for grnSummaryStatusLabel — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getFiltersForGRNDetailReport)
    public void postProcessGRNAndDirectPurchaseReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessGRNAndDirectPurchaseReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getFiltersForGRNSummaryReport)
    public void postProcessGRNSummaryReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessGRNSummaryReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void postProcessGRNAndDirectPurchaseReportExcel(Object document, String reportTitle, Map<String, Object> filters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessGRNAndDirectPurchaseReportExcel — see lower::lir's module docs");
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    // TODO(body: body_reaches_dropped_member:departmentFacade)
    public DepartmentFacade getDepartmentFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDepartmentFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:departmentFacade)
    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setDepartmentFacade — see lower::lir's module docs");
    }

    public Item getPharmacyItem() {
        return pharmacyItem;
    }

    // TODO(body: body_reaches_dropped_member:fillDetails)
    public void setPharmacyItem(Item pharmacyItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPharmacyItem — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getRequestParameterMap)
    public void loadItemFromUrlParameter() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadItemFromUrlParameter — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillDetails)
    public void fillItemDetails(Item pharmacyItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillItemDetails — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:fillDetails)
    public void selectItemForHistory(Item pharmacyItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectItemForHistory — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double findPharmacyMovement(Department department, Item itm, BillType[] bts, Date fd, Date td) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findPharmacyMovement — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Date findFirstPharmacyMovementDate(Department department, Item itm, BillType[] bts, Date fd, Date td) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findFirstPharmacyMovementDate — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billItemFacade)
    public BillItemFacade getBillItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billItemFacade)
    public void setBillItemFacade(BillItemFacade billItemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:stockFacade)
    public StockFacade getStockFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStockFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:stockFacade)
    public void setStockFacade(StockFacade stockFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setStockFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public BillFacade getBillFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public void setBillFacade(BillFacade billFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillFacade — see lower::lir's module docs");
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        makeNull();
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        makeNull();
        this.toDate = toDate;
    }

    // TODO(body: body_reaches_dropped_member:pharmaceuticalBillItemFacade)
    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmaceuticalBillItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:pharmaceuticalBillItemFacade)
    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPharmaceuticalBillItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:ampFacade)
    public AmpFacade getAmpFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAmpFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:ampFacade)
    public void setAmpFacade(AmpFacade ampFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setAmpFacade — see lower::lir's module docs");
    }

    public List<DepartmentSale> getDepartmentSale() {
        return departmentSale;
    }

    public void setDepartmentSale(List<DepartmentSale> departmentSale) {
        this.departmentSale = departmentSale;
    }

    // TODO(body: body_reaches_dropped_member:institutionFacade)
    public InstitutionFacade getInstitutionFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getInstitutionFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:institutionFacade)
    public void setInstitutionFacade(InstitutionFacade institutionFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInstitutionFacade — see lower::lir's module docs");
    }

    public List<BillItem> getDirectPurchase() {
        return directPurchase;
    }

    public void setDirectPurchase(List<BillItem> directPurchase) {
        this.directPurchase = directPurchase;
    }

    public List<PharmacyItemPurchaseDTO> getDirectPurchaseDtos() {
        return directPurchaseDtos;
    }

    public void setDirectPurchaseDtos(List<PharmacyItemPurchaseDTO> directPurchaseDtos) {
        this.directPurchaseDtos = directPurchaseDtos;
    }

    public List<InstitutionStock> getInstitutionStocks() {
        return institutionStocks;
    }

    public void setInstitutionStocks(List<InstitutionStock> institutionStocks) {
        this.institutionStocks = institutionStocks;
    }

    public List<com.divudi.domain.core.data.dto.PharmacyInstitutionStockDTO> getInstitutionStockDtos() {
        return institutionStockDtos;
    }

    public void setInstitutionStockDtos(List<com.divudi.domain.core.data.dto.PharmacyInstitutionStockDTO> institutionStockDtos) {
        this.institutionStockDtos = institutionStockDtos;
    }

    public List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentStockDTO> getDepartmentStockDtos() {
        return departmentStockDtos;
    }

    public void setDepartmentStockDtos(List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentStockDTO> departmentStockDtos) {
        this.departmentStockDtos = departmentStockDtos;
    }

    public List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyBatchStockDTO> getBatchDetailsDtos() {
        return batchDetailsDtos;
    }

    public void setBatchDetailsDtos(List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyBatchStockDTO> batchDetailsDtos) {
        this.batchDetailsDtos = batchDetailsDtos;
    }

    public double getTotalBatchQuantity() {
        if (batchDetailsDtos == null || batchDetailsDtos.isEmpty()) {
            return 0.0;
        }
        return batchDetailsDtos.stream()
                .mapToDouble(dto -> dto.getQuantity() != null ? dto.getQuantity() : 0.0)
                .sum();
    }

    public boolean isBatchDetailsEnabled() {
        return batchDetailsEnabled;
    }

    public void setBatchDetailsEnabled(boolean batchDetailsEnabled) {
        this.batchDetailsEnabled = batchDetailsEnabled;
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Double> getInstitutionStockAggregated() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getInstitutionStockAggregated — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Double> getSiteStocks() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSiteStocks — see lower::lir's module docs");
    }

    public Map<Long, Double> getInstitutionTotals() {
        return institutionTotals;
    }

    public void setInstitutionTotals(Map<Long, Double> institutionTotals) {
        this.institutionTotals = institutionTotals;
    }

    public boolean isFirstDepartmentOfInstitution(com.divudi.domain.core.data.dto.PharmacyInstitutionStockDTO dto) {
        if ((dto == null) || (dto.getInstitutionId() == null)) {
            return false;
        }
        if (displayedInstitutionIds.contains(dto.getInstitutionId())) {
            return false;
        }
        displayedInstitutionIds.add(dto.getInstitutionId());
        return true;
    }

    public Double getInstitutionTotal(Long institutionId) {
        if ((institutionTotals == null) || (institutionId == null)) {
            return 0.0;
        }
        return institutionTotals.getOrDefault(institutionId, 0.0);
    }

    public List<InstitutionSale> getInstitutionSales() {
        return institutionSales;
    }

    public void setInstitutionSales(List<InstitutionSale> institutionSales) {
        this.institutionSales = institutionSales;
    }

    public List<com.divudi.core.data.dto.PharmacySaleByBillTypeDTO> getSalesByBillType() {
        return salesByBillType;
    }

    public void setSalesByBillType(List<com.divudi.core.data.dto.PharmacySaleByBillTypeDTO> salesByBillType) {
        this.salesByBillType = salesByBillType;
    }

    public Double getTotalSalesByBillTypeQuantity() {
        if (salesByBillType == null || salesByBillType.isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (com.divudi.core.data.dto.PharmacySaleByBillTypeDTO dto : salesByBillType) {
            if (dto.getQuantity() != null) {
                total += dto.getQuantity();
            }
        }
        return total;
    }

    public List<com.divudi.core.data.dto.PharmacySaleByBillTypeDTO> getWholeSaleByBillType() {
        return wholeSaleByBillType;
    }

    public void setWholeSaleByBillType(List<com.divudi.core.data.dto.PharmacySaleByBillTypeDTO> wholeSaleByBillType) {
        this.wholeSaleByBillType = wholeSaleByBillType;
    }

    public Double getTotalWholeSaleByBillTypeQuantity() {
        if (wholeSaleByBillType == null || wholeSaleByBillType.isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (com.divudi.core.data.dto.PharmacySaleByBillTypeDTO dto : wholeSaleByBillType) {
            if (dto.getQuantity() != null) {
                total += dto.getQuantity();
            }
        }
        return total;
    }

    public List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentWiseSaleGroupDTO> getDepartmentWiseSaleGroups() {
        return departmentWiseSaleGroups;
    }

    public void setDepartmentWiseSaleGroups(List<com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentWiseSaleGroupDTO> departmentWiseSaleGroups) {
        this.departmentWiseSaleGroups = departmentWiseSaleGroups;
    }

    public Double getTotalDepartmentWiseSaleQuantity() {
        if (departmentWiseSaleGroups == null || departmentWiseSaleGroups.isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (com.divudi.adapters.out.legacy.core.data.dto.PharmacyDepartmentWiseSaleGroupDTO group : departmentWiseSaleGroups) {
            if (group.getDepartmentTotal() != null) {
                total += group.getDepartmentTotal();
            }
        }
        return total;
    }

    public List<com.divudi.core.data.dto.PharmacyTransferIssueByDepartmentDTO> getTransferIssuesByDepartment() {
        return transferIssuesByDepartment;
    }

    public void setTransferIssuesByDepartment(List<com.divudi.core.data.dto.PharmacyTransferIssueByDepartmentDTO> transferIssuesByDepartment) {
        this.transferIssuesByDepartment = transferIssuesByDepartment;
    }

    public Double getTotalTransferIssuesByDepartmentQuantity() {
        if (transferIssuesByDepartment == null || transferIssuesByDepartment.isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (com.divudi.core.data.dto.PharmacyTransferIssueByDepartmentDTO dto : transferIssuesByDepartment) {
            if (dto.getQuantity() != null) {
                total += dto.getQuantity();
            }
        }
        return total;
    }

    public List<com.divudi.core.data.dto.PharmacyTransferReceiveByDepartmentDTO> getTransferReceivesByDepartment() {
        return transferReceivesByDepartment;
    }

    public void setTransferReceivesByDepartment(List<com.divudi.core.data.dto.PharmacyTransferReceiveByDepartmentDTO> transferReceivesByDepartment) {
        this.transferReceivesByDepartment = transferReceivesByDepartment;
    }

    public Double getTotalTransferReceivesByDepartmentQuantity() {
        if (transferReceivesByDepartment == null || transferReceivesByDepartment.isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (com.divudi.core.data.dto.PharmacyTransferReceiveByDepartmentDTO dto : transferReceivesByDepartment) {
            if (dto.getQuantity() != null) {
                total += dto.getQuantity();
            }
        }
        return total;
    }

    public List<com.divudi.core.data.dto.PharmacyDisposeIssueByDepartmentDTO> getDisposeIssuesByDepartment() {
        return disposeIssuesByDepartment;
    }

    public void setDisposeIssuesByDepartment(List<com.divudi.core.data.dto.PharmacyDisposeIssueByDepartmentDTO> disposeIssuesByDepartment) {
        this.disposeIssuesByDepartment = disposeIssuesByDepartment;
    }

    public List<ConsumptionBillDto> getConsumptionBillDtos() {
        return consumptionBillDtos;
    }

    public void setConsumptionBillDtos(List<ConsumptionBillDto> consumptionBillDtos) {
        this.consumptionBillDtos = consumptionBillDtos;
    }

    public List<ConsumptionBillItemDto> getConsumptionBillItemDtos() {
        return consumptionBillItemDtos;
    }

    public void setConsumptionBillItemDtos(List<ConsumptionBillItemDto> consumptionBillItemDtos) {
        this.consumptionBillItemDtos = consumptionBillItemDtos;
    }

    public Map<String, Map<String, List<ConsumptionCategoryItemDto>>> getConsumptionCategoryDtoMap() {
        return consumptionCategoryDtoMap;
    }

    public void setConsumptionCategoryDtoMap(Map<String, Map<String, List<ConsumptionCategoryItemDto>>> consumptionCategoryDtoMap) {
        this.consumptionCategoryDtoMap = consumptionCategoryDtoMap;
    }

    public Double getTotalDisposeIssuesByDepartmentQuantity() {
        if (disposeIssuesByDepartment == null || disposeIssuesByDepartment.isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (com.divudi.core.data.dto.PharmacyDisposeIssueByDepartmentDTO dto : disposeIssuesByDepartment) {
            if (dto.getQuantity() != null) {
                total += dto.getQuantity();
            }
        }
        return total;
    }

    public List<InstitutionSale> getInstitutionTransferIssue() {
        return institutionTransferIssue;
    }

    public void setInstitutionTransferIssue(List<InstitutionSale> institutionTransferIssue) {
        this.institutionTransferIssue = institutionTransferIssue;
    }

    public void setGrns(List<BillItem> grns) {
        this.grns = grns;
    }

    public void setPendingGrns(List<com.divudi.adapters.out.legacy.core.data.dto.PendingGrnDisplayDTO> pendingGrns) {
        this.pendingGrns = pendingGrns;
    }

    public void setPos(List<BillItem> pos) {
        this.pos = pos;
    }

    public void setGrantStock(double grantStock) {
        this.grantStock = grantStock;
    }

    public double getGrantSaleQty() {
        return grantSaleQty;
    }

    public void setGrantSaleQty(double grantSaleQty) {
        this.grantSaleQty = grantSaleQty;
    }

    public double getGrantSaleValue() {
        return grantSaleValue;
    }

    public void setGrantSaleValue(double grantSaleValue) {
        this.grantSaleValue = grantSaleValue;
    }

    public double getGrantTransferIssueQty() {
        return grantTransferIssueQty;
    }

    public void setGrantTransferIssueQty(double grantTransferIssueQty) {
        this.grantTransferIssueQty = grantTransferIssueQty;
    }

    public double getGrantTransferIssueValue() {
        return grantTransferIssueValue;
    }

    public void setGrantTransferIssueValue(double grantTransferIssueValue) {
        this.grantTransferIssueValue = grantTransferIssueValue;
    }

    public List<InstitutionSale> getInstitutionTransferReceive() {
        return institutionTransferReceive;
    }

    public void setInstitutionTransferReceive(List<InstitutionSale> institutionTransferReceive) {
        this.institutionTransferReceive = institutionTransferReceive;
    }

    public Map<String, Double[]> getDepartmentTotalsMap() {
        return departmentTotalsMap;
    }

    public void setDepartmentTotalsMap(Map<String, Double[]> departmentTotalsMap) {
        this.departmentTotalsMap = departmentTotalsMap;
    }

    public double getGrantTransferReceiveQty() {
        return grantTransferReceiveQty;
    }

    public void setGrantTransferReceiveQty(double grantTransferReceiveQty) {
        this.grantTransferReceiveQty = grantTransferReceiveQty;
    }

    public double getGrantTransferReceiveValue() {
        return grantTransferReceiveValue;
    }

    public void setGrantTransferReceiveValue(double grantTransferReceiveValue) {
        this.grantTransferReceiveValue = grantTransferReceiveValue;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<StockAverage> getStockAverages() {
        return stockAverages;
    }

    public void setStockAverages(List<StockAverage> stockAverages) {
        this.stockAverages = stockAverages;
    }

    public ItemController getItemController() {
        return itemController;
    }

    public void setItemController(ItemController itemController) {
        this.itemController = itemController;
    }

    public double getPersentage() {
        return persentage;
    }

    public void setPersentage(double persentage) {
        this.persentage = persentage;
    }

    public Department getDepartment() {
        if (department == null) {
            department = getSessionController().getDepartment();
        }
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<ItemTransactionSummeryRow> getItemTransactionSummeryRows() {
        return itemTransactionSummeryRows;
    }

    public void setItemTransactionSummeryRows(List<ItemTransactionSummeryRow> itemTransactionSummeryRows) {
        this.itemTransactionSummeryRows = itemTransactionSummeryRows;
    }

    public boolean isHasSale() {
        return hasSale;
    }

    public void setHasSale(boolean hasSale) {
        this.hasSale = hasSale;
    }

    public boolean isHasWholesale() {
        return hasWholesale;
    }

    public void setHasWholesale(boolean hasWholesale) {
        this.hasWholesale = hasWholesale;
    }

    public boolean isHasInward() {
        return hasInward;
    }

    public void setHasInward(boolean hasInward) {
        this.hasInward = hasInward;
    }

    public boolean isHasIssue() {
        return hasIssue;
    }

    public void setHasIssue(boolean hasIssue) {
        this.hasIssue = hasIssue;
    }

    public boolean isHasTransferOut() {
        return hasTransferOut;
    }

    public void setHasTransferOut(boolean hasTransferOut) {
        this.hasTransferOut = hasTransferOut;
    }

    public boolean isHasPurchase() {
        return hasPurchase;
    }

    public void setHasPurchase(boolean hasPurchase) {
        this.hasPurchase = hasPurchase;
    }

    public boolean isHasTransferIn() {
        return hasTransferIn;
    }

    public void setHasTransferIn(boolean hasTransferIn) {
        this.hasTransferIn = hasTransferIn;
    }

    // TODO(body: body_reaches_dropped_member:itemFacade)
    public ItemFacade getItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:itemFacade)
    public void setItemFacade(ItemFacade itemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setItemFacade — see lower::lir's module docs");
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public DosageForm getDosageForm() {
        return dosageForm;
    }

    public void setDosageForm(DosageForm dosageForm) {
        this.dosageForm = dosageForm;
    }

    public int getPharmacyAdminIndex() {
        return pharmacyAdminIndex;
    }

    public void setPharmacyAdminIndex(int pharmacyAdminIndex) {
        this.pharmacyAdminIndex = pharmacyAdminIndex;
    }

    public int getPharmacySummaryIndex() {
        return pharmacySummaryIndex;
    }

    public void setPharmacySummaryIndex(int pharmacySummaryIndex) {
        this.pharmacySummaryIndex = pharmacySummaryIndex;
    }

    public int getManagePharamcyReportIndex() {
        return managePharamcyReportIndex;
    }

    public void setManagePharamcyReportIndex(int managePharamcyReportIndex) {
        this.managePharamcyReportIndex = managePharamcyReportIndex;
    }

    public PharmaceuticalItemLight getSelectedLight() {
        return selectedLight;
    }

    public void setSelectedLight(PharmaceuticalItemLight selectedLight) {
        this.selectedLight = selectedLight;
    }

    public List<PharmaceuticalItemLight> getSelectedLights() {
        return selectedLights;
    }

    public void setSelectedLights(List<PharmaceuticalItemLight> selectedLights) {
        this.selectedLights = selectedLights;
    }

    public List<PharmaceuticalItemLight> getAllLights() {
        return allLights;
    }

    public void setAllLights(List<PharmaceuticalItemLight> allLights) {
        this.allLights = allLights;
    }

    public AmpController getAmpController() {
        return ampController;
    }

    public void setAmpController(AmpController ampController) {
        this.ampController = ampController;
    }

    public List<Atm> getAtms() {
        return atms;
    }

    public void setAtms(List<Atm> atms) {
        this.atms = atms;
    }

    public List<Vtm> getVtms() {
        return vtms;
    }

    public void setVtms(List<Vtm> vtms) {
        this.vtms = vtms;
    }

    public List<Vmp> getVmps() {
        return vmps;
    }

    public void setVmps(List<Vmp> vmps) {
        this.vmps = vmps;
    }

    public List<Amp> getAmps() {
        return amps;
    }

    public void setAmps(List<Amp> amps) {
        this.amps = amps;
    }

    public List<Vmpp> getVmpps() {
        return vmpps;
    }

    public void setVmpps(List<Vmpp> vmpps) {
        this.vmpps = vmpps;
    }

    public List<Atm> getAtmsSelected() {
        return atmsSelected;
    }

    public void setAtmsSelected(List<Atm> atmsSelected) {
        this.atmsSelected = atmsSelected;
    }

    public List<Vtm> getVtmsSelected() {
        return vtmsSelected;
    }

    public void setVtmsSelected(List<Vtm> vtmsSelected) {
        this.vtmsSelected = vtmsSelected;
    }

    public List<Vmp> getVmpsSelected() {
        return vmpsSelected;
    }

    public void setVmpsSelected(List<Vmp> vmpsSelected) {
        this.vmpsSelected = vmpsSelected;
    }

    public List<Amp> getAmpsSelected() {
        return ampsSelected;
    }

    public void setAmpsSelected(List<Amp> ampsSelected) {
        this.ampsSelected = ampsSelected;
    }

    public List<Amp> getFilteredAmps() {
        return filteredAmps;
    }

    public void setFilteredAmps(List<Amp> filteredAmps) {
        this.filteredAmps = filteredAmps;
    }

    public List<com.divudi.core.data.dto.AmpDto> getAmpDtos() {
        return ampDtos;
    }

    public void setAmpDtos(List<com.divudi.core.data.dto.AmpDto> ampDtos) {
        this.ampDtos = ampDtos;
    }

    public List<com.divudi.core.data.dto.AmpDto> getAmpDtosSelected() {
        return ampDtosSelected;
    }

    public void setAmpDtosSelected(List<com.divudi.core.data.dto.AmpDto> ampDtosSelected) {
        this.ampDtosSelected = ampDtosSelected;
    }

    public List<com.divudi.core.data.dto.AmpDto> getFilteredAmpDtos() {
        return filteredAmpDtos;
    }

    public void setFilteredAmpDtos(List<com.divudi.core.data.dto.AmpDto> filteredAmpDtos) {
        this.filteredAmpDtos = filteredAmpDtos;
    }

    public List<Vmpp> getVmppsSelected() {
        return vmppsSelected;
    }

    public void setVmppsSelected(List<Vmpp> vmppsSelected) {
        this.vmppsSelected = vmppsSelected;
    }

    public List<Ampp> getAmppsSelected() {
        return amppsSelected;
    }

    public void setAmppsSelected(List<Ampp> amppsSelected) {
        this.amppsSelected = amppsSelected;
    }

    public Atm getAtm() {
        return atm;
    }

    public void setAtm(Atm atm) {
        this.atm = atm;
    }

    public Vtm getVtm() {
        return vtm;
    }

    public void setVtm(Vtm vtm) {
        this.vtm = vtm;
    }

    public Vmp getVmp() {
        return vmp;
    }

    public void setVmp(Vmp vmp) {
        this.vmp = vmp;
    }

    public Amp getAmp() {
        return amp;
    }

    public void setAmp(Amp amp) {
        this.amp = amp;
    }

    public AmpDto getSelectedAmpDto() {
        return selectedAmpDto;
    }

    // TODO(body: body_reaches_dropped_member:ampFacade)
    public void setSelectedAmpDto(AmpDto selectedAmpDto) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setSelectedAmpDto — see lower::lir's module docs");
    }

    public Vmpp getVmpp() {
        return vmpp;
    }

    public void setVmpp(Vmpp vmpp) {
        this.vmpp = vmpp;
    }

    public Ampp getAmpp() {
        return ampp;
    }

    public void setAmpp(Ampp ampp) {
        this.ampp = ampp;
    }

    public List<Ampp> getAmpps() {
        return ampps;
    }

    public void setAmpps(List<Ampp> ampps) {
        this.ampps = ampps;
    }

    public MeasurementUnit getIssueUnit() {
        return issueUnit;
    }

    public void setIssueUnit(MeasurementUnit issueUnit) {
        this.issueUnit = issueUnit;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Institution getToInstitution() {
        return toInstitution;
    }

    public void setToInstitution(Institution toInstitution) {
        this.toInstitution = toInstitution;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public String getPurchaseType() {
        return purchaseType;
    }

    public void setPurchaseType(String purchaseType) {
        this.purchaseType = purchaseType;
    }

    public Department getDept() {
        return dept;
    }

    public void setDept(Department dept) {
        this.dept = dept;
    }

    public Institution getFromInstitution() {
        return fromInstitution;
    }

    public void setFromInstitution(Institution fromInstitution) {
        this.fromInstitution = fromInstitution;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public double getTotalCreditPurchaseValue() {
        return totalCreditPurchaseValue;
    }

    public void setTotalCreditPurchaseValue(double totalCreditPurchaseValue) {
        this.totalCreditPurchaseValue = totalCreditPurchaseValue;
    }

    public double getTotalCashPurchaseValue() {
        return totalCashPurchaseValue;
    }

    public void setTotalCashPurchaseValue(double totalCashPurchaseValue) {
        this.totalCashPurchaseValue = totalCashPurchaseValue;
    }

    public double getTotalNetTotal() {
        return totalNetTotal;
    }

    public void setTotalNetTotal(double totalNetTotal) {
        this.totalNetTotal = totalNetTotal;
    }

    public double getTotalCashNetTotal() {
        return totalCashNetTotal;
    }

    public void setTotalCashNetTotal(double totalCashNetTotal) {
        this.totalCashNetTotal = totalCashNetTotal;
    }

    public double getTotalCreditNetTotal() {
        return totalCreditNetTotal;
    }

    public void setTotalCreditNetTotal(double totalCreditNetTotal) {
        this.totalCreditNetTotal = totalCreditNetTotal;
    }

    public double getTotalGrnNetTotal() {
        return totalGrnNetTotal;
    }

    public void setTotalGrnNetTotal(double totalGrnNetTotal) {
        this.totalGrnNetTotal = totalGrnNetTotal;
    }

    public double getTotalGrnNetTotalAbsolute() {
        return totalGrnNetTotalAbsolute;
    }

    public void setTotalGrnNetTotalAbsolute(double totalGrnNetTotalAbsolute) {
        this.totalGrnNetTotalAbsolute = totalGrnNetTotalAbsolute;
    }

    public double getTotalReturnAmount() {
        return totalReturnAmount;
    }

    public void setTotalReturnAmount(double totalReturnAmount) {
        this.totalReturnAmount = totalReturnAmount;
    }

    public double getTotalActualNetValue() {
        return totalActualNetValue;
    }

    public void setTotalActualNetValue(double totalActualNetValue) {
        this.totalActualNetValue = totalActualNetValue;
    }

    public double getTotalNetValueAdjustment() {
        return totalNetValueAdjustment;
    }

    public void setTotalNetValueAdjustment(double totalNetValueAdjustment) {
        this.totalNetValueAdjustment = totalNetValueAdjustment;
    }

    public double getTotalCreditCostValue() {
        return totalCreditCostValue;
    }

    public void setTotalCreditCostValue(double totalCreditCostValue) {
        this.totalCreditCostValue = totalCreditCostValue;
    }

    public double getTotalCashCostValue() {
        return totalCashCostValue;
    }

    public void setTotalCashCostValue(double totalCashCostValue) {
        this.totalCashCostValue = totalCashCostValue;
    }

    public double getTotalPurchase() {
        return totalPurchase;
    }

    public void setTotalPurchase(double totalPurchase) {
        this.totalPurchase = totalPurchase;
    }

    public double getBillTablePurchaseTotal() {
        return billTablePurchaseTotal;
    }

    public double getBillTableRetailTotal() {
        return billTableRetailTotal;
    }

    public double getBillTableCostTotal() {
        return billTableCostTotal;
    }

    public List<String1Value1> getData() {
        return data;
    }

    public void setData(List<String1Value1> data) {
        this.data = data;
    }

    public double getTotalSaleValue() {
        return totalSaleValue;
    }

    public void setTotalSaleValue(double totalSaleValue) {
        this.totalSaleValue = totalSaleValue;
    }

    public double getTotalCreditSaleValue() {
        return totalCreditSaleValue;
    }

    public void setTotalCreditSaleValue(double totalCreditSaleValue) {
        this.totalCreditSaleValue = totalCreditSaleValue;
    }

    public double getTotalCashSaleValue() {
        return totalCashSaleValue;
    }

    public void setTotalCashSaleValue(double totalCashSaleValue) {
        this.totalCashSaleValue = totalCashSaleValue;
    }

    public Department getFromDepartment() {
        return fromDepartment;
    }

    public void setFromDepartment(Department fromDepartment) {
        this.fromDepartment = fromDepartment;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public List<PharmacyRow> getPharmacyRows() {
        return pharmacyRows;
    }

    public void setPharmacyRows(List<PharmacyRow> pharmacyRows) {
        this.pharmacyRows = pharmacyRows;
    }

    public List<PharmacySummery> getDepartmentSummaries() {
        return departmentSummaries;
    }

    public void setDepartmentSummaries(List<PharmacySummery> departmentSummaries) {
        this.departmentSummaries = departmentSummaries;
    }

    public List<CategoryWithItem> getIssueDepartmentCategoryWiseItems() {
        return issueDepartmentCategoryWiseItems;
    }

    public void setIssueDepartmentCategoryWiseItems(List<CategoryWithItem> issueDepartmentCategoryWiseItems) {
        this.issueDepartmentCategoryWiseItems = issueDepartmentCategoryWiseItems;
    }

    public String getTransferType() {
        return transferType;
    }

    public void setTransferType(String transferType) {
        this.transferType = transferType;
    }

    public Institution getFromSite() {
        return fromSite;
    }

    public void setFromSite(Institution fromSite) {
        this.fromSite = fromSite;
    }

    public Institution getToSite() {
        return toSite;
    }

    public void setToSite(Institution toSite) {
        this.toSite = toSite;
    }

    public List<DepartmentCategoryWiseItems> getResultsList() {
        return resultsList;
    }

    public void setResultsList(List<DepartmentCategoryWiseItems> resultsList) {
        this.resultsList = resultsList;
    }

    public Map<String, List<StockTransferDetailRowDTO>> getDepartmentWiseRows() {
        return departmentWiseRows;
    }

    public void setDepartmentWiseRows(Map<String, List<StockTransferDetailRowDTO>> departmentWiseRows) {
        this.departmentWiseRows = departmentWiseRows;
    }

    public List<TransferBreakdownGroup> getTransferBreakdownGroups() {
        return transferBreakdownGroups;
    }

    public TransferBreakdownTotals getTransferBreakdownTotals() {
        if (transferBreakdownTotals == null) {
            transferBreakdownTotals = new TransferBreakdownTotals();
        }
        return transferBreakdownTotals;
    }

    public String getBreakdownPrimaryColumnLabel() {
        return breakdownPrimaryColumnLabel;
    }

    public List<DepartmentWiseBill> getDepartmentWiseBillList() {
        return departmentWiseBillList;
    }

    public void setDepartmentWiseBillList(List<DepartmentWiseBill> departmentWiseBillList) {
        this.departmentWiseBillList = departmentWiseBillList;
    }

    public List<Stock> getStockList() {
        return stockList;
    }

    public void setStockList(List<Stock> stockList) {
        this.stockList = stockList;
    }

    public double getQty() {
        return qty;
    }

    public void setQty(double qty) {
        this.qty = qty;
    }

    public List<PharmacySummery> getSummaries() {
        return summaries;
    }

    public void setSummaries(List<PharmacySummery> summaries) {
        this.summaries = summaries;
    }

    public Map<String, Map<String, Double[]>> getDepartmentTotals() {
        return departmentTotals;
    }

    public Map<String, Double[]> getPharmacyTotals() {
        return pharmacyTotals;
    }

    public void setDepartmentTotals(Map<String, Map<String, Double[]>> departmentTotals) {
        this.departmentTotals = departmentTotals;
    }

    public void setPharmacyTotals(Map<String, Double[]> pharmacyTotals) {
        this.pharmacyTotals = pharmacyTotals;
    }

    public Map<String, Map<String, List<DepartmentCategoryWiseItems>>> getDepartmentCategoryMap() {
        return departmentCategoryMap;
    }

    public void setDepartmentCategoryMap(Map<String, Map<String, List<DepartmentCategoryWiseItems>>> departmentCategoryMap) {
        this.departmentCategoryMap = departmentCategoryMap;
    }

    public double getTotalCostValue() {
        return totalCostValue;
    }

    public void setTotalCostValue(double totalCostValue) {
        this.totalCostValue = totalCostValue;
    }

    public double getTotalRetailValue() {
        return totalRetailValue;
    }

    public void setTotalRetailValue(double totalRetailValue) {
        this.totalRetailValue = totalRetailValue;
    }

    public String getExpiryStyleClass(Date dateOfExpire) {
        if (dateOfExpire == null) {
            return "ui-messages-success";
        }
        Date currentDateEndOfDay = CommonFunctions.getEndOfDay(new Date());
        Date dateOfExpireEndOfDay = CommonFunctions.getEndOfDay(dateOfExpire);
        Date threeMonthsFromNow = CommonFunctions.getDateAfterThreeMonthsCurrentDateTime();
        if (currentDateEndOfDay.after(dateOfExpireEndOfDay)) {
            return "ui-messages-fatal";
        } else {
            if (threeMonthsFromNow.after(dateOfExpireEndOfDay)) {
                return "ui-messages-warn";
            }
        }
        return "ui-messages-success";
    }

    public String getExpiryBackgroundStyle(Date dateOfExpire) {
        if (dateOfExpire == null) {
            return "background-color: #dff0d8";
        }
        Date currentDateEndOfDay = CommonFunctions.getEndOfDay(new Date());
        Date dateOfExpireEndOfDay = CommonFunctions.getEndOfDay(dateOfExpire);
        Date threeMonthsFromNow = CommonFunctions.getDateAfterThreeMonthsCurrentDateTime();
        if (currentDateEndOfDay.after(dateOfExpireEndOfDay)) {
            return "background-color: #f2dede";
        } else {
            if (threeMonthsFromNow.after(dateOfExpireEndOfDay)) {
                return "background-color: #fcf8e3";
            }
        }
        return "background-color: #dff0d8";
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Map<String, Object>> createStockVarianceReport(Date fromDate, Date toDate, Department department) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStockVarianceReport — see lower::lir's module docs");
    }

    public List<Map<String, Object>> getStockVarianceReport(Date fromDate, Date toDate, Department department) {
        return createStockVarianceReport(fromDate, toDate, department);
    }

    public List<com.divudi.core.data.dto.PharmacyItemPoDTO> getPendingPoDtos() {
        return pendingPoDtos;
    }

    public void setPendingPoDtos(List<com.divudi.core.data.dto.PharmacyItemPoDTO> pendingPoDtos) {
        this.pendingPoDtos = pendingPoDtos;
    }

    public int getPharmacyHistoryIndex() {
        return pharmacyHistoryIndex;
    }

    public void setPharmacyHistoryIndex(int pharmacyHistoryIndex) {
        this.pharmacyHistoryIndex = pharmacyHistoryIndex;
    }

    public List<DepartmentType> getSelectedDepartmentTypes() {
        if (selectedDepartmentTypes == null) {
            selectedDepartmentTypes = new ArrayList<>();
        }
        return selectedDepartmentTypes;
    }

    public void setSelectedDepartmentTypes(List<DepartmentType> selectedDepartmentTypes) {
        this.selectedDepartmentTypes = selectedDepartmentTypes;
    }

    public List<DepartmentType> getAvailableDepartmentTypes() {
        return Arrays.asList(DepartmentType.Pharmacy, DepartmentType.Store, DepartmentType.Lab, DepartmentType.Kitchen);
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockTransferSummaryReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockTransferSummaryReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockTransferByBillToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockTransferByBillToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PdfPTable createInfoTablePdfExport(SimpleDateFormat sdf, Map<String, Object> filters) throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInfoTablePdfExport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersForStockTrasnferReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForStockTrasnferReport — see lower::lir's module docs");
    }

    public String getStockTransferByBillExcelFileName() {
        String filename = "Stock_Transfer_Report_By_Bill";
        String dates = CommonFunctions.dateRangeForFileName(fromDate, toDate, sessionController.getApplicationPreference().getLongDateFormat());

        if (transferType != null) {
            filename += "_" + (transferType.equals("receive") ? "Receive" : "Issue");
        }
        if (dates != null && !dates.isEmpty()) {
            filename += "_" + dates;
        }
        return filename;
    }

    // TODO(body: retention_unresolved_type_name)
    public String getSelectedDepartmentTypesString() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSelectedDepartmentTypesString — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockTransferSummaryReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockTransferSummaryReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void postProcessStockTransferByBillExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessStockTransferByBillExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void postProcessConsumptionByBillExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessConsumptionByBillExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportConsumptionReportByBillToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportConsumptionReportByBillToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public int addMetaDataToExcelSheet(XSSFWorkbook wb, XSSFSheet sheet, int rowIndex, String title, Map<String, Object> filters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addMetaDataToExcelSheet — see lower::lir's module docs");
    }

    public String getTransferTypeForBeforeStockTakingReport() {
        if (transferType == null) {
            return "-";
        }
        switch (transferType) {
            case "equal":
                return "Equal to";
            case "notEqual":
                return "Not Equal To";
            case "gThan":
                return "Greater than";
            case "lThan":
                return "Less than";
            case "gThanOrEqual":
                return "Greater than or Equal to";
            case "lThanOrEqual":
                return "Less than or Equal to";
            default:
                return "-";
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersForGrnReturnVarianceReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForGrnReturnVarianceReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersBeforeStockTakingReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersBeforeStockTakingReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnReturnVarianceReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnReturnVarianceReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnReturnVarianceReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnReturnVarianceReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportBeforeStockTakingReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportBeforeStockTakingReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void postProcessBeforeStockTakingReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessBeforeStockTakingReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockTransferBreakdownReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockTransferBreakdownReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockTransferBreakdownReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockTransferBreakdownReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createCell(Row row, int col, String value, CellStyle style) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCell — see lower::lir's module docs");
    }

    private void createCell(Row row, int col, double value, CellStyle style) {
        Cell cell = row.createCell(col);
        cell.setCellValue(value);
        if (style != null) {
            cell.setCellStyle(style);
        }
    }

    private void addCellToPdfTable(PdfPTable table, String content, com.itextpdf.text.Font font) {
        addCellToPdfTable(table, content, font, null, Element.ALIGN_LEFT);
    }

    private void addCellToPdfTable(PdfPTable table, String content, com.itextpdf.text.Font font, BaseColor backgroundColor, int alignment) {
        if (font == null) {
            font = FontFactory.getFont(FontFactory.HELVETICA, 8);
        }

        PdfPCell cell = new PdfPCell(new Phrase(content != null ? content : "", font));

        if (alignment < Element.ALIGN_LEFT || alignment > Element.ALIGN_JUSTIFIED) {
            alignment = Element.ALIGN_LEFT;
        }

        cell.setHorizontalAlignment(alignment);
        if (backgroundColor != null) {
            cell.setBackgroundColor(backgroundColor);
        }
        table.addCell(cell);
    }

    public static class TransferBreakdownGroup implements Serializable {

        public TransferBreakdownGroup(String primaryDepartmentName) {
            this.primaryDepartmentName = primaryDepartmentName;
        }
        private static final long serialVersionUID = 1L;
        private final String primaryDepartmentName;
        private double totalQuantity;
        private double totalPurchaseValue;
        private double totalCostValue;
        private double totalRetailValue;
        // TODO(initializer: unsupported_form)
        private Map<String, TransferBreakdownEntry> childEntries;
        private List<TransferBreakdownEntry> children;

        public void addEntry(String childName, double quantity, double purchaseValue, double costValue, double retailValue) {
            totalQuantity += quantity;
            totalPurchaseValue += purchaseValue;
            totalCostValue += costValue;
            totalRetailValue += retailValue;

            TransferBreakdownEntry entry = childEntries.computeIfAbsent(childName, TransferBreakdownEntry::new);
            entry.add(quantity, purchaseValue, costValue, retailValue);
        }

        public void finalizeChildren() {
            children = new ArrayList<>(childEntries.values());
        }

        public String getPrimaryDepartmentName() {
            return primaryDepartmentName;
        }

        public double getTotalQuantity() {
            return totalQuantity;
        }

        public double getTotalPurchaseValue() {
            return totalPurchaseValue;
        }

        public double getTotalCostValue() {
            return totalCostValue;
        }

        public double getTotalRetailValue() {
            return totalRetailValue;
        }

        public List<TransferBreakdownEntry> getChildren() {
            if (children == null) {
                finalizeChildren();
            }
            return children;
        }
    }

    public static class TransferBreakdownEntry implements Serializable {

        public TransferBreakdownEntry(String secondaryDepartmentName) {
            this.secondaryDepartmentName = secondaryDepartmentName;
        }
        private static final long serialVersionUID = 1L;
        private final String secondaryDepartmentName;
        private double quantity;
        private double purchaseValue;
        private double costValue;
        private double retailValue;

        public void add(double quantity, double purchaseValue, double costValue, double retailValue) {
            this.quantity += quantity;
            this.purchaseValue += purchaseValue;
            this.costValue += costValue;
            this.retailValue += retailValue;
        }

        public String getSecondaryDepartmentName() {
            return secondaryDepartmentName;
        }

        public double getQuantity() {
            return quantity;
        }

        public double getPurchaseValue() {
            return purchaseValue;
        }

        public double getCostValue() {
            return costValue;
        }

        public double getRetailValue() {
            return retailValue;
        }
    }

    public static class TransferBreakdownTotals implements Serializable {
        private static final long serialVersionUID = 1L;
        private double totalQuantity;
        private double totalPurchaseValue;
        private double totalCostValue;
        private double totalRetailValue;

        public void add(double quantity, double purchaseValue, double costValue, double retailValue) {
            totalQuantity += quantity;
            totalPurchaseValue += purchaseValue;
            totalCostValue += costValue;
            totalRetailValue += retailValue;
        }

        public double getTotalQuantity() {
            return totalQuantity;
        }

        public double getTotalPurchaseValue() {
            return totalPurchaseValue;
        }

        public double getTotalCostValue() {
            return totalCostValue;
        }

        public double getTotalRetailValue() {
            return totalRetailValue;
        }
    }
}
