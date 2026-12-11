package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.WebUser;
import java.util.List;

public class WebUserBillsTotal {

    private WebUser webUser;

    private List<BillsTotals> billsTotals;

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public List<BillsTotals> getBillsTotals() {
        return billsTotals;
    }

    public void setBillsTotals(List<BillsTotals> billsTotals) {
        this.billsTotals = billsTotals;
    }
}
