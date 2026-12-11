package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.dto.pharmacy.PurchaseOrderPrintDto;
import com.divudi.core.entity.Bill;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: purchaseOrderNativeSqlService: target_not_managed)
@Named
@RequestScope
public class PublicPurchaseOrderController implements Serializable {

    private static final long serialVersionUID = 1L;

    private final SessionController sessionController;

    private final SecurityController securityController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    private String token;

    private boolean valid;

    private PurchaseOrderPrintDto printDto;

    public PublicPurchaseOrderController(SessionController sessionController, SecurityController securityController) {
        this.sessionController = sessionController;
        this.securityController = securityController;
    }

    // TODO(body: retention_calls_stubbed_member:purchaseOrderNativeSqlService)
    public void loadFromToken() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadFromToken — see lower::lir's module docs");
    }

    public boolean isValid() {
        return valid;
    }

    public PurchaseOrderPrintDto getPrintDto() {
        return printDto;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}
