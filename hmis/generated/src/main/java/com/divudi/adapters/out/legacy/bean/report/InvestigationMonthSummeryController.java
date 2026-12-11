package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.adapters.out.legacy.core.data.dataStructure.InvestigationSummeryData;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class InvestigationMonthSummeryController implements Serializable {

    public InvestigationMonthSummeryController() {
    }

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillComponentFacade billComponentFacade;

    @Autowired
    @Lazy
    private InvestigationFacade investigationFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    private Date fromDate;

    private Date toDate;

    private List<InvestigationSummeryData> items;

    private List<InvestigationSummeryData> itemDetails;

    private List<Item> investigations;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    public BillComponentFacade getBillComponentFacade() {
        return billComponentFacade;
    }

    public void setBillComponentFacade(BillComponentFacade billComponentFacade) {
        this.billComponentFacade = billComponentFacade;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public List<InvestigationSummeryData> getItems() {
        items = new ArrayList<InvestigationSummeryData>();

        for (Item w : getInvestigations()) {
            InvestigationSummeryData temp = new InvestigationSummeryData();
            temp.setInvestigation(w);
            setCountTotal(temp, w);
            items.add(temp);
        }

        return items;
    }

    private void setCountTotal(InvestigationSummeryData is, Item w) {
        String sql;
        Map temMap = new HashMap();
        sql = "select bi FROM BillItem bi where type(bi.item) =:ixtype  and bi.bill.createdAt between :fromDate and :toDate order by bi.item.name";

//        sql = "select b from BillItem b where  "
//                + "b.item.id=" + w.getId() + " and  b.bill.createdAt between :fromDate and :toDate";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ixtype", com.divudi.core.entity.lab.Investigation.class);
        //    temMap.put("pactype", com.divudi.core.entity.Packege.class);
        List<BillItem> temps = getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);

        double tot = 0.0;
        int c = 0;
        //TODO: add method to resolve in packages
        for (BillItem b : temps) {
            if (b.getBill() != null && b.getBill().isCancelled() == false) {
                if (!b.isRefunded()) {
//                    if (b.getItem() instanceof Packege) {
//                        sql = "Select i from PackageItem p join p.item i where p.packege.id = " + b.getId();
//                        List<Item> packageItems = getItemFacade().findByJpql(sql);
//                        for (Item i : packageItems) {
//                            if (i.getId() == w.getId()) {
//                                tot += i.getTotal();
//                                c++;
//                            }
//                        }
//                    } else {
                    if (b.getItem().getId() == w.getId()) {
                        tot += b.getNetValue();
                        c++;
                    }
//                    }
                }
            }
        }

        is.setCount(c);
        is.setTotal(tot);
    }

    public void setItems(List<InvestigationSummeryData> items) {
        this.items = items;
    }

    public List<Item> getInvestigations() {
      //  investigations = null;
        String sql;
        Map temMap = new HashMap();

        sql = "select distinct ix from BillItem bi join bi.item ix where type(ix) =:ixtype  and bi.bill.createdAt between :fromDate and :toDate order by ix.name";

        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        temMap.put("ixtype", com.divudi.core.entity.lab.Investigation.class);

        investigations = getItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);

        if (investigations == null) {
            investigations = new ArrayList<Item>();
        }

        return investigations;
    }

    public void setInvestigations(List<Item> investigations) {
        this.investigations = investigations;
    }

    public InvestigationFacade getInvestigationFacade() {
        return investigationFacade;
    }

    public void setInvestigationFacade(InvestigationFacade investigationFacade) {
        this.investigationFacade = investigationFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public List<InvestigationSummeryData> getItemDetails() {
        itemDetails = new ArrayList<InvestigationSummeryData>();

        for (Item w : getInvestigations()) {

            InvestigationSummeryData temp = new InvestigationSummeryData();
            temp.setInvestigation(w);
            setBillItems(temp, w);
            itemDetails.add(temp);
        }

        return itemDetails;
    }

    private void setBillItems(InvestigationSummeryData t, Item w) {
        String sql;
        Map temMap = new HashMap();
        sql = (("select b from BillItem b where " + "b.item.id=") + w.getId()) + "    and b.createdAt between :fromDate and :toDate and (b.refunded is null or b.bill.cancelledBill is null)";
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        List<BillItem> temps = getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        t.setBillItems(temps);
    }

    public void setItemDetails(List<InvestigationSummeryData> itemDetails) {
        this.itemDetails = itemDetails;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }
}
