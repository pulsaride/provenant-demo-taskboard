package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillSearch;
import com.divudi.domain.core.data.dto.pharmacy.GrnPrintHeaderDto;
import com.divudi.domain.core.data.dto.pharmacy.GrnPrintItemDto;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

// TODO(field: ejb_reference_not_carried: nativeSqlService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class GrnNativeSqlController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final String NATIVE_VIEW_PAGE = "/pharmacy/pharmacy_grn_native?faces-redirect=true";

    private static final String DEFAULT_RETURN_PAGE = "/pharmacy/pharmacy_search?faces-redirect=true";

    @Inject
    private BillSearch billSearch;

    private GrnPrintHeaderDto header;

    private List<GrnPrintItemDto> items = new ArrayList<>();

    private Long currentBillId;

    private String returnPage;

    // TODO(body: retention_calls_stubbed_member:nativeSqlService)
    public String viewByBillId(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for viewByBillId — see lower::lir's module docs");
    }

    public String navigateBack() {
        String dest = returnPage != null ? returnPage : DEFAULT_RETURN_PAGE;
        returnPage = null;
        return dest;
    }

    public String navigateToManageBill() {
        if (currentBillId == null) {
            JsfUtil.addErrorMessage("No GRN bill selected");
            return null;
        }
        return billSearch.navigateToManageBillByAtomicBillTypeByBillId(currentBillId);
    }

    public void makeNull() {
        header = null;
        items = new ArrayList<>();
        currentBillId = null;
    }

    public GrnPrintHeaderDto getHeader() {
        return header;
    }

    public void setHeader(GrnPrintHeaderDto header) {
        this.header = header;
    }

    public List<GrnPrintItemDto> getItems() {
        return items;
    }

    public void setItems(List<GrnPrintItemDto> items) {
        this.items = items;
    }

    public Long getCurrentBillId() {
        return currentBillId;
    }

    public void setCurrentBillId(Long currentBillId) {
        this.currentBillId = currentBillId;
    }

    public String getReturnPage() {
        return returnPage;
    }

    public void setReturnPage(String returnPage) {
        this.returnPage = returnPage;
    }
}
