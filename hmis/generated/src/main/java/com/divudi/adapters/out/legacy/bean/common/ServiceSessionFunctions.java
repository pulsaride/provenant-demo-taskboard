package com.divudi.adapters.out.legacy.bean.common;

import com.divudi.domain.core.data.SessionNumberType;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillSession;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.ServiceSession;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "serviceSessionFunctions")
public class ServiceSessionFunctions {

    public ServiceSessionFunctions() {
    }

    @Autowired
    @Lazy
    BillSessionFacade billSessionFacade;

    List<BillSession> billSessions;

    Long countLong;

    public List<BillSession> getBillSessions(Item i, Date d) {
        //   ////// // System.out.println("getting bill sessions");
        if (i == null || i.getSessionNumberType() == null) {
            return null;
        }
        switch (i.getSessionNumberType()) {
            case ByCategory:
                //   ////// // System.out.println("by cat");
                if (i.getCategory().getParentCategory() == null) {
                    //   ////// // System.out.println("by cat 2");
                    billSessions = getBillSessionsByCat(i.getCategory(), d);
                    return billSessions;
                } else {
                    //   ////// // System.out.println("by cat 3");
                    billSessions = getBillSessionsByCat(i.getCategory().getParentCategory(), d);
                    return billSessions;
                }
            case BySubCategory:
                //   ////// // System.out.println("by sc");
                billSessions = getBillSessionsByCat(i.getCategory(), d);
                return billSessions;
            case ByItem:
                //   ////// // System.out.println("by items 3");
                billSessions = getBillSessionsByItem(i, d);
                return billSessions;
            case ByBill:
                billSessions = getBillSessionsByItem(i, d);
                return billSessions;
            default:
                return null;

        }
    }

    public Long calBillSessions(Item i, Date d) {
        //   ////// // System.out.println("getting bill sessions");
        if (i == null || i.getSessionNumberType() == null) {
            return null;
        }
        switch (i.getSessionNumberType()) {
            case ByCategory:
                //   ////// // System.out.println("by cat");
                if (i.getCategory().getParentCategory() == null) {
                    //   ////// // System.out.println("by cat 2");
                    countLong = calBillSessionsByCat(i.getCategory(), d);
                    return countLong;
                } else {
                    //   ////// // System.out.println("by cat 3");
                    countLong = calBillSessionsByCat(i.getCategory().getParentCategory(), d);
                    return countLong;
                }
            case BySubCategory:
                //   ////// // System.out.println("by sc");
                countLong = calBillSessionsByCat(i.getCategory(), d);
                return countLong;
            case ByItem:
                //   ////// // System.out.println("by items 3");
                countLong = calBillSessionsByItem(i, d);
                return countLong;
            case ByBill:
                countLong = calBillSessionsByBill(i, d);
                return countLong;
            default:
                return null;

        }
    }

    public BillSession createBillSession(BillItem bi) {
        if (((bi == null) || (bi.getItem() == null)) || (bi.getItem().getSessionNumberType() == null)) {
            return null;
        }
        Item i = bi.getItem();
        BillSession bs = new BillSession();
        bs.setBillItem(bi);
        bs.setBill(bi.getBill());
        bs.setItem(i);
        bs.setCreatedAt(Calendar.getInstance().getTime());
        Date sessDate;
        if (bi.getSessionDate() == null) {
            sessDate = CommonFunctions.removeTime(new Date());
        } else {
            sessDate = CommonFunctions.removeTime(bi.getSessionDate());
        }
        bi.setSessionDate(sessDate);
        bs.setSessionDate(sessDate);
        Long count = calBillSessions(i, bi.getSessionDate());
        if (count != null) {
            bs.setSerialNo(count.intValue() + 1);
        } else {
            bs.setSerialNo(1);
        }
        return bs;
    }

    public List<BillSession> getBillSessionsByCat(Category c, Date d) {
        if ((c == null) || (c.getId() == null)) {
            return null;
        }
        String s;
        s = (("select b from BillSession b " + " where b.category.id =:catId ") + "and b.sessionDate =:sd ") + " order by b.serialNo";
        Map m = new HashMap();
        m.put("catId", c.getId());
        m.put("sd", d);
        billSessions = getBillSessionFacade().findByJpql(s, m, TemporalType.DATE);
        return billSessions;
    }

    public Long calBillSessionsByCat(Category c, Date d) {
        if ((c == null) || (c.getId() == null)) {
            return null;
        }
        String s;
        s = ("select count(b) from BillSession b " + " where b.category.id =:catId ") + " and b.sessionDate =:sd ";
        Map m = new HashMap();
        m.put("catId", c.getId());
        m.put("sd", d);
        countLong = getBillSessionFacade().findLongByJpql(s, m, TemporalType.DATE);
        return countLong;
    }

    public List<BillSession> getBillSessionsByItem(Item i, Date d) {
        if ((i == null) || (i.getId() == null)) {
            return null;
        }
        String s;
        s = (("select b from BillSession b " + " where b.item=:item") + " and b.sessionDate=:sd ") + " order by b.serialNo";
        Map m = new HashMap();
        m.put("item", i);
        m.put("sd", d);
        billSessions = getBillSessionFacade().findByJpql(s, m, TemporalType.DATE);
        return billSessions;
    }

    public Long calBillSessionsByItem(Item i, Date d) {
        if ((i == null) || (i.getId() == null)) {
            return null;
        }
        String s;
        s = (("select count(b) from BillSession b " + " where b.item=:item") + " and b.sessionDate=:sd ") + " order by b.serialNo";
        Map m = new HashMap();
        m.put("item", i);
        m.put("sd", d);
        countLong = getBillSessionFacade().findLongByJpql(s, m, TemporalType.DATE);
        return countLong;
    }

    public Long calBillSessionsByBill(Item i, Date d) {
        System.out.println("calBillSessionsByBill");
        System.out.println("d = " + d);
        if ((i == null) || (i.getId() == null)) {
            return null;
        }
        String s;
        s = (("select count(b.bill) " + " from BillSession b ") + " where b.item.sessionNumberType=:stp") + " and b.sessionDate=:sd ";
        Map m = new HashMap();
        m.put("stp", SessionNumberType.ByBill);
        m.put("sd", d);
        countLong = getBillSessionFacade().findLongByJpql(s, m, TemporalType.DATE);
        return countLong;
    }

    public BillSessionFacade getBillSessionFacade() {
        return billSessionFacade;
    }

    public void setBillSessionFacade(BillSessionFacade billSessionFacade) {
        this.billSessionFacade = billSessionFacade;
    }

    public int getSessionNumber(ServiceSession serviceSession, Date sessionDate) {
        List<BillSession> tmp;
        String sql = "Select bs From BillSession bs where bs.serviceSession=:ss and bs.sessionDate= :ssDate";
        HashMap hh = new HashMap();
        hh.put("ssDate", sessionDate);
        hh.put("ss", serviceSession);
        tmp = getBillSessionFacade().findByJpql(sql, hh, TemporalType.DATE);
        return tmp.size() + 1;
    }

    public List<BillSession> getBillSessions() {
        return billSessions;
    }

    public void setBillSessions(List<BillSession> billSessions) {
        this.billSessions = billSessions;
    }
}
