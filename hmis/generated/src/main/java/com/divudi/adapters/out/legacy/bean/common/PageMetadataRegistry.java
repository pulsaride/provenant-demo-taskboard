package com.divudi.adapters.out.legacy.bean.common;

import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Named
public class PageMetadataRegistry implements Serializable {

    public PageMetadataRegistry() {
    }

    private static final long serialVersionUID = 1L;

    private Map<String, PageMetadata> registry;

    @PostConstruct
    public void init() {
        registry = new ConcurrentHashMap<>();
        registerPagesWithoutDedicatedControllers();
        // Pages will self-register by calling registerPage() method
        // This will be done from individual controllers' @PostConstruct methods
    }

    private void registerPagesWithoutDedicatedControllers() {
        PageMetadata shiftShortage = new PageMetadata(
                "cashier/record_shift_shortage",
                "Record Shift Shortage",
                "Record a cash shortage found during a cashier shift and settle it",
                "FinancialTransactionController"
        );
        shiftShortage.addPrivilege(new PrivilegeInfo(
                "Admin",
                "Administrative access to configuration interface",
                "Controls visibility of the Config button"
        ));
        registerPage(shiftShortage);

        PageMetadata opdDoctorPaymentBillReprint = new PageMetadata(
                "opd/professional_payments/payment_bill_reprint",
                "OPD Doctor Payment Bill Reprint",
                "Reprint an OPD doctor professional payment bill in various paper formats",
                "BillSearch"
        );
        opdDoctorPaymentBillReprint.addConfigOption(new ConfigOptionInfo(
                "OPD Doctor payment bill is A4 paper",
                "Prints the OPD doctor payment bill on A4 paper",
                OptionScope.APPLICATION
        ));
        opdDoctorPaymentBillReprint.addConfigOption(new ConfigOptionInfo(
                "OPD Doctor payment bill is five five paper.",
                "Prints the OPD doctor payment bill on five-five paper",
                OptionScope.APPLICATION
        ));
        opdDoctorPaymentBillReprint.addConfigOption(new ConfigOptionInfo(
                "OPD Doctor payment bill is POS paper",
                "Prints the OPD doctor payment bill on POS paper",
                OptionScope.APPLICATION
        ));
        opdDoctorPaymentBillReprint.addPrivilege(new PrivilegeInfo(
                "Admin",
                "Administrative access to configuration interface",
                "Controls visibility of the Config button"
        ));
        opdDoctorPaymentBillReprint.addPrivilege(new PrivilegeInfo(
                "ChangeReceiptPrintingPaperTypes",
                "Access to receipt printing configuration settings",
                "Controls visibility of the Settings button in print preview"
        ));
        registerPage(opdDoctorPaymentBillReprint);

        PageMetadata bhtIssueReprintMetadata = new PageMetadata(
                "ward/ward_pharmacy_reprint_bht_issue_bill_reprint",
                "Inward Pharmacy BHT Issue Bill Reprint",
                "Reprint an inward pharmacy BHT issue bill in various paper formats, with rate/value and discount amounts gated by privilege",
                "PharmacyBillSearch"
        );
        bhtIssueReprintMetadata.addPrivilege(new PrivilegeInfo(
                "Admin",
                "Administrative access to configuration interface",
                "Controls visibility of the Config button"
        ));
        bhtIssueReprintMetadata.addPrivilege(new PrivilegeInfo(
                "NursingIPBillingViewRates",
                "View drug rates, net values, and totals on the reprinted bill and its print formats",
                "Rate radio selector; showRate attribute passed to all 5 print composites (issueBill, saleBill_prabodha, saleBill_five_five, A4_paper_with_headings, saleBill_Header_Inward); Gross Value/Net Value columns and Total/NetTotal footer in the on-page summary table"
        ));
        bhtIssueReprintMetadata.addPrivilege(new PrivilegeInfo(
                "IPBillingViewDiscount",
                "View discount amounts and margin/matrix-value (service charge equivalent) on the reprinted bill and its print formats",
                "showDiscount attribute passed to all 5 print composites; Matrix Value column in the on-page summary table"
        ));
        registerPage(bhtIssueReprintMetadata);
    }

    public void registerPage(PageMetadata metadata) {
        if ((metadata != null) && (metadata.getPagePath() != null)) {
            registry.put(metadata.getPagePath(), metadata);
        }
    }

    public PageMetadata getMetadata(String pagePath) {
        return registry.get(pagePath);
    }

    public List<PageMetadata> getAllPages() {
        return new ArrayList<>(registry.values());
    }

    public boolean isPageRegistered(String pagePath) {
        return registry.containsKey(pagePath);
    }

    public int getRegisteredPageCount() {
        return registry.size();
    }
}
