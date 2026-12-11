package com.divudi.adapters.out.legacy.ejb;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.ItemsDistributors;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.PharmaceuticalItem;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.core.entity.pharmacy.Vmpp;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
public class PharmacyCalculation implements Serializable {

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private AmpFacade ampFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private ItemsDistributorsFacade itemsDistributorsFacade;

    @Autowired
    @Lazy
    private CategoryFacade categoryFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private static final int PRICE_SCALE = 6;

    public PharmacyCalculation(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public List<Item> getSuggessionOnly(Item item) {
        List<Item> suggessions = new ArrayList<>();

        if (item instanceof Amp) {
            suggessions = findPack((Amp) item);
            suggessions.add(item);
        } else if (item instanceof Ampp) {
            Amp amp = ((Ampp) item).getAmp();
            suggessions = findPack(amp);
            suggessions.add(amp);
        }

        return suggessions;
    }

    public List<Item> getItemsForDealor(Institution i) {
        String jpql;
        HashMap params = new HashMap();
        List<Item> dealerItems;
        params.put("ins", i);
        jpql = ((("SELECT i.item FROM ItemsDistributors i " + " where i.retired=false ") + " and i.item.retired=false") + " and i.institution=:ins ") + " order by i.item.name ";
        dealerItems = getItemFacade().findByJpql(jpql, params);
        if (dealerItems == null) {
            dealerItems = new ArrayList<>();
        }
        return dealerItems;
    }

    public boolean checkItem(Institution ins, Item i) {
        String sql = (("Select i from ItemsDistributors i where i.retired=false and i.institution.id= " + ins.getId()) + " and i.item.id=") + i.getId();
        ItemsDistributors tmp = getItemsDistributorsFacade().findFirstByJpql(sql);
        if (tmp != null) {
            return true;
        }
        return false;
    }

    public double calRetailRate(PharmaceuticalBillItem ph) {
        PharmaceuticalItem i = (PharmaceuticalItem) ph.getBillItem().getItem();
        double margin = 0.0;
        String sql;
        Category cat;

        if (i instanceof Amp) {
            sql = "Select p.category from Vmp p where p.retired=false and p.id in (Select a.vmp.id from Amp a where a.retired=false and a.id=" + i.getId() + ")";
        } else if (i instanceof Ampp) {
            sql = "Select p.category from Vmp p where p.retired=false and p.id in (Select a.amp.vmp.id from Ampp a where a.retired=false and a.id=" + i.getId() + ")";

        } else {
            return 0.0f;
        }

        cat = getCategoryFacade().findFirstByJpql(sql);

        if (cat != null) {
            margin = cat.getSaleMargin();
        }

        double retailPrice = ph.getPurchaseRate() + (ph.getPurchaseRate() * (margin / 100));

        return retailPrice;
    }

    public double getTotalQty(BillItem b, BillType billType, Bill bill) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where" + "  type(p.bill)=:class and p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", bill.getClass());
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getQtyPlusFreeQtyInUnits(BillItem b, BillType billType, Bill bill) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty+p.pharmaceuticalBillItem.freeQty) from BillItem p where" + "  type(p.bill)=:class and p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", bill.getClass());
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getQtyPlusFreeQtyInUnits(BillItem b, BillTypeAtomic billTypeAtomic) {
        String sql = ((("Select sum(p.pharmaceuticalBillItem.qty+p.pharmaceuticalBillItem.freeQty) " + " from BillItem p ") + " where p.retired=false ") + " and p.referanceBillItem=:bt ") + " and p.bill.billTypeAtomic=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billTypeAtomic);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getFreeQtyInUnits(BillItem b, BillTypeAtomic billTypeAtomic) {
        String sql = ((("Select sum(p.pharmaceuticalBillItem.freeQty) " + " from BillItem p ") + " where p.retired=false ") + " and p.referanceBillItem=:bt ") + " and p.bill.billTypeAtomic=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billTypeAtomic);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getQtyInUnits(BillItem b, BillTypeAtomic billTypeAtomic) {
        String sql = ((("Select sum(p.pharmaceuticalBillItem.qty) " + " from BillItem p ") + " where p.retired=false ") + " and p.referanceBillItem=:bt ") + " and p.bill.billTypeAtomic=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billTypeAtomic);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getTotalFreeQty(BillItem b, BillType billType, Bill bill) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.freeQty) from BillItem p where" + "  type(p.bill)=:class and p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", bill.getClass());
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getTotalQty(BillItem b, BillType billType) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where" + "  p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getTotalQty(BillItem b, List<BillTypeAtomic> btas) {
        if ((btas == null) || btas.isEmpty()) {
            return 0.0;
        }
        String sql = (((("Select sum(p.pharmaceuticalBillItem.qty) " + " from BillItem p ") + " where (p.bill.retired is null or p.bill.retired=false)") + " and (p.retired is null or p.retired=false) ") + " and p.referanceBillItem=:bt ") + " and p.bill.billTypeAtomic in :btas";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btas", btas);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getTotalFreeQty(BillItem b, BillType billType) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.freeQty) from BillItem p where" + "  p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getBilledIssuedByRequestedItem(BillItem b, BillType billType) {
        String sql = "Select sum(p.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem=:bt and p.bill.billType=:btp";

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("class", BilledBill.class);
        hm.put("btp", billType);

        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getBilledIssuedByRequestedItemBatch(BillItem b, BillType billType, ItemBatch batch) {
        String sql = "Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem=:bt and p.bill.billType=:btp "
                + " and p.pharmaceuticalBillItem.itemBatch = :batch";

        BillItem bb = new BillItem();
        bb.getPharmaceuticalBillItem().getItemBatch();

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("batch", batch);
        hm.put("class", BilledBill.class);
        hm.put("btp", billType);

        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getBilledInwardPharmacyRequest(BillItem b, BillType billType) {
        String sql = "Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem=:bt and p.bill.billType=:btp";

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("class", PreBill.class);
        hm.put("btp", billType);

        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getCancelledIssuedByRequestedItem(BillItem b, BillType billType) {
        String sql = "Select sum(p.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp";

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("class", CancelledBill.class);
        hm.put("btp", billType);

        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getCancelledIssuedByRequestedItemBatch(BillItem b, BillType billType, ItemBatch batch) {
        String sql = "Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp "
                + " and p.pharmaceuticalBillItem.itemBatch = :batch ";

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("batch", batch);
        hm.put("class", CancelledBill.class);
        hm.put("btp", billType);

        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getCancelledInwardPharmacyRequest(BillItem b, BillType billType) {
        String sql = "Select sum(p.pharmaceuticalBillItem.qty) "
                + " from BillItem p where p.creater is not null "
                + " and type(p.bill)=:class "
                + " and p.referanceBillItem=:bt "
                + " and p.bill.billType=:btp "
                + " and p.bill.cancelled=true ";

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("class", PreBill.class);
        hm.put("btp", billType);

        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getRefundedInwardPharmacyRequest(BillItem b, BillType billType) {
        String sql = "Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp";

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("class", RefundBill.class);
        hm.put("btp", billType);

        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public Map<Long, Double> getBilledInwardPharmacyRequestBatch(List<BillItem> billItems, BillType billType) {
        if (billItems == null || billItems.isEmpty()) {
            return new HashMap<>();
        }
        String sql = "Select p.referanceBillItem.id, sum(p.pharmaceuticalBillItem.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem in :bts and p.bill.billType=:btp"
                + " group by p.referanceBillItem.id";

        Map<String, Object> hm = new HashMap<>();
        hm.put("bts", billItems);
        hm.put("class", PreBill.class);
        hm.put("btp", billType);

        Map<Long, Double> result = new HashMap<>();
        List<Object[]> rows = getPharmaceuticalBillItemFacade().findObjectArrayByJpql(sql, hm, TemporalType.TIMESTAMP);
        for (Object[] row : rows) {
            if (row[0] == null) {
                continue;
            }
            Long billItemId = ((Number) row[0]).longValue();
            Double qty = row[1] == null ? 0.0 : ((Number) row[1]).doubleValue();
            result.put(billItemId, qty);
        }
        return result;
    }

    public Map<Long, Double> getCancelledInwardPharmacyRequestBatch(List<BillItem> billItems, BillType billType) {
        if (billItems == null || billItems.isEmpty()) {
            return new HashMap<>();
        }
        String sql = "Select p.referanceBillItem.id, sum(p.pharmaceuticalBillItem.qty) "
                + " from BillItem p where p.creater is not null "
                + " and type(p.bill)=:class "
                + " and p.referanceBillItem in :bts "
                + " and p.bill.billType=:btp "
                + " and p.bill.cancelled=true "
                + " group by p.referanceBillItem.id";

        Map<String, Object> hm = new HashMap<>();
        hm.put("bts", billItems);
        hm.put("class", PreBill.class);
        hm.put("btp", billType);

        Map<Long, Double> result = new HashMap<>();
        List<Object[]> rows = getPharmaceuticalBillItemFacade().findObjectArrayByJpql(sql, hm, TemporalType.TIMESTAMP);
        for (Object[] row : rows) {
            if (row[0] == null) {
                continue;
            }
            Long billItemId = ((Number) row[0]).longValue();
            Double qty = row[1] == null ? 0.0 : ((Number) row[1]).doubleValue();
            result.put(billItemId, qty);
        }
        return result;
    }

    public Map<Long, Double> getRefundedInwardPharmacyRequestBatch(List<BillItem> billItems, BillType billType) {
        if (billItems == null || billItems.isEmpty()) {
            return new HashMap<>();
        }
        String sql = "Select p.referanceBillItem.referanceBillItem.id, sum(p.pharmaceuticalBillItem.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem.referanceBillItem in :bts and p.bill.billType=:btp"
                + " group by p.referanceBillItem.referanceBillItem.id";

        Map<String, Object> hm = new HashMap<>();
        hm.put("bts", billItems);
        hm.put("class", RefundBill.class);
        hm.put("btp", billType);

        Map<Long, Double> result = new HashMap<>();
        List<Object[]> rows = getPharmaceuticalBillItemFacade().findObjectArrayByJpql(sql, hm, TemporalType.TIMESTAMP);
        for (Object[] row : rows) {
            if (row[0] == null) {
                continue;
            }
            Long billItemId = ((Number) row[0]).longValue();
            Double qty = row[1] == null ? 0.0 : ((Number) row[1]).doubleValue();
            result.put(billItemId, qty);
        }
        return result;
    }

    public double getTotalQty(BillItem b, BillType billType, Bill refund, Bill cancel) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where" + "  (type(p.bill)=:class or type(p.bill)=:class2)and p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", refund.getClass());
        hm.put("class2", cancel.getClass());
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getReturnedTotalQty(BillItem b, BillType billType, Bill bill) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where" + "  type(p.bill)=:class and p.bill.creater is not null and") + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", bill.getClass());
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getReturnedTotalQtyWithFreeQty(BillItem b, BillType billType, Bill bill) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty+p.pharmaceuticalBillItem.freeQty) from BillItem p where" + "  type(p.bill)=:class and p.bill.creater is not null and") + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", bill.getClass());
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getReturnedTotalFreeQty(BillItem b, BillType billType, Bill bill) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.freeQty) from BillItem p where" + "  type(p.bill)=:class and p.bill.creater is not null and") + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", bill.getClass());
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getReturnedTotalQty(BillItem b, BillType billType) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where" + "  p.bill.creater is not null and") + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double getReturnedTotalFreeQty(BillItem b, BillType billType) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.freeQty) from BillItem p where" + "  p.bill.creater is not null and") + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public double calculateRemainigQtyFromOrder(PharmaceuticalBillItem po) {
        double billed = getTotalQty(po.getBillItem(), BillType.PharmacyGrnBill, new BilledBill());
        double cancelled = getTotalQty(po.getBillItem(), BillType.PharmacyGrnBill, new CancelledBill());
        double recieveNet = Math.abs(billed) - Math.abs(cancelled);
        return Math.abs(recieveNet);
    }

    public double calculateRemainingFreeQtyFromOrder(PharmaceuticalBillItem po) {
        double billed = getTotalFreeQty(po.getBillItem(), BillType.PharmacyGrnBill, new BilledBill());
        double cancelled = getTotalFreeQty(po.getBillItem(), BillType.PharmacyGrnBill, new CancelledBill());
        double recieveNet = Math.abs(billed) - Math.abs(cancelled);
        return Math.abs(recieveNet);
    }

    @Deprecated
    public double calQtyInTwoSql(PharmaceuticalBillItem po) {
        double grns = getTotalQty(po.getBillItem(), BillType.PharmacyGrnBill);
        double grnReturn = getReturnedTotalQty(po.getBillItem(), BillType.PharmacyGrnReturn);
        return Math.abs(grns) - Math.abs(grnReturn);
    }

    @Deprecated
    public double calFreeQtyInTwoSql(PharmaceuticalBillItem po) {
        double grnsFree = getTotalFreeQty(po.getBillItem(), BillType.PharmacyGrnBill);
        double grnReturnFree = getReturnedTotalFreeQty(po.getBillItem(), BillType.PharmacyGrnReturn);
        return grnsFree - grnReturnFree;
    }

    public double calQty2(BillItem bil) {
        double returnBill = getTotalQty(bil, BillType.PharmacySale, new RefundBill());
        return bil.getQty() - returnBill;
    }

    public double calQty3(BillItem bil) {
        double returnBill = getTotalQty(bil, BillType.PharmacyPre, new RefundBill());
        return bil.getQty() - returnBill;
    }

    public double calQty4(BillItem bil) {
        double returnBill = getTotalQty(bil, BillType.PharmacyBhtPre, new RefundBill());
        return bil.getQty() - returnBill;
    }

    public double getRemainingQty(PharmaceuticalBillItem ph) {
        String sql = "Select p from PharmaceuticalBillItem p where p.billItem.id = " + ph.getBillItem().getReferanceBillItem().getId();
        PharmaceuticalBillItem po = getPharmaceuticalBillItemFacade().findFirstByJpql(sql);
        double poQty;
        double grnQty;
        double remainsFree;
        poQty = po.getQtyInUnit();
        remainsFree = poQty - calculateRemainingFreeQtyFromOrder(po);
        return remainsFree;
    }

    public double getRemainingFreeQty(PharmaceuticalBillItem ph) {
        String sql = "Select p from PharmaceuticalBillItem p where p.billItem.id = " + ph.getBillItem().getReferanceBillItem().getId();
        PharmaceuticalBillItem po = getPharmaceuticalBillItemFacade().findFirstByJpql(sql);
        double poQty;
        double grnQty;
        double remains;
        poQty = po.getFreeQtyInUnit();
        remains = poQty - calculateRemainingFreeQtyFromOrder(po);
        return remains;
    }

    public boolean checkQty(PharmaceuticalBillItem ph) {
        String sql = "Select p from PharmaceuticalBillItem p where p.billItem.id=" + ph.getBillItem().getReferanceBillItem().getId();
        PharmaceuticalBillItem po = getPharmaceuticalBillItemFacade().findFirstByJpql(sql);
        double poQty;
        double grnQty;
        double remains;
        poQty = Math.abs(po.getQtyInUnit());
        remains = Math.abs(poQty) - calculateRemainigQtyFromOrder(po);
        grnQty = Math.abs(ph.getQtyInUnit());
        return remains < grnQty;
    }

    public boolean checkPurchasePrice(PharmaceuticalBillItem i) {
        double oldPrice;
        double newPrice = 0.0;
        String sql = "Select p from PharmaceuticalBillItem p where p.billItem.id=" + i.getBillItem().getReferanceBillItem().getId();
        PharmaceuticalBillItem tmp = getPharmaceuticalBillItemFacade().findFirstByJpql(sql);
        oldPrice = tmp.getPurchaseRate();
        newPrice = i.getPurchaseRate();
        double max = oldPrice + (oldPrice * (getPharmacyBean().getMaximumPurchasePriceChange() / 100.0));
        return max < newPrice;
    }

    public boolean checkRetailPrice(PharmaceuticalBillItem i) {
        double max = i.getPurchaseRate() + (i.getPurchaseRate() * (getPharmacyBean().getMaximumRetailPriceChange() / 100));
        return max < i.getRetailRate();
    }

    public ItemBatch saveItemBatch(BillItem tmp) {
        //System.err.println("Save Item Batch");
        ItemBatch itemBatch = new ItemBatch();
        Item itm = tmp.getItem();

        if (itm instanceof Ampp) {
            itm = ((Ampp) itm).getAmp();
        }

        double purchase = tmp.getPharmaceuticalBillItem().getPurchaseRateInUnit();
        double retail = tmp.getPharmaceuticalBillItem().getRetailRateInUnit();
        double wholesale = tmp.getPharmaceuticalBillItem().getWholesaleRate();
        ////// // System.out.println("wholesale = " + wholesale);
        itemBatch.setDateOfExpire(tmp.getPharmaceuticalBillItem().getDoe());
        itemBatch.setBatchNo(tmp.getPharmaceuticalBillItem().getStringValue());
        itemBatch.setPurcahseRate(purchase);
        itemBatch.setRetailsaleRate(retail);
        itemBatch.setWholesaleRate(wholesale);
        itemBatch.setLastPurchaseBillItem(tmp);
        HashMap hash = new HashMap();
        String sql;

        itemBatch.setItem(itm);
        sql = "Select p from ItemBatch p where  p.item=:itm "
                + " and p.dateOfExpire= :doe and p.retailsaleRate=:ret "
                + " and p.purcahseRate=:pur";

        hash.put("doe", itemBatch.getDateOfExpire());
        hash.put("itm", itemBatch.getItem());
        hash.put("ret", itemBatch.getRetailsaleRate());
        hash.put("pur", itemBatch.getPurcahseRate());
        List<ItemBatch> i = getItemBatchFacade().findByJpql(sql, hash, TemporalType.TIMESTAMP);
        //System.err.println("Size " + i.size());
        if (!i.isEmpty()) {
//            //System.err.println("Edit");
//            i.get(0).setBatchNo(i.get(0).getBatchNo());
//            i.get(0).setDateOfExpire(i.get(0).getDateOfExpire());
            itemBatch.setMake(tmp.getPharmaceuticalBillItem().getMake());
            itemBatch.setModal(tmp.getPharmaceuticalBillItem().getModel());
            ItemBatch ib = i.get(0);
            ib.setWholesaleRate(wholesale);
            getItemBatchFacade().edit(ib);
            return ib;
        } else {
            //System.err.println("Create");
            itemBatch.setMake(tmp.getPharmaceuticalBillItem().getMake());
            itemBatch.setModal(tmp.getPharmaceuticalBillItem().getModel());
            getItemBatchFacade().create(itemBatch);
        }

        //System.err.println("ItemBatc Id " + itemBatch.getId());
        return itemBatch;
    }

    private ItemBatch fetchItemBatchWithCosting(Item item, double purchaseRate, double retailRate, double costRate, Date dateOfExpiry) {
        String jpql = ((((("SELECT p FROM ItemBatch p " + "WHERE p.retired = false ") + "AND p.item = :itm ") + "AND p.dateOfExpire = :doe ") + "AND p.retailsaleRate = :ret ") + "AND p.costRate = :cr ") + "AND p.purcahseRate = :pur";
        Map<String, Object> params = new HashMap<>();
        params.put("itm", item);
        params.put("doe", dateOfExpiry);
        params.put("ret", retailRate);
        params.put("cr", costRate);
        params.put("pur", purchaseRate);
        return getItemBatchFacade().findFirstByJpql(jpql, params, TemporalType.DATE);
    }

    private ItemBatch fetchItemBatchWithoutCosting(Item item, double purchaseRate, double retailRate, Date dateOfExpiry) {
        String jpql = (((("SELECT p FROM ItemBatch p " + "WHERE p.retired = false ") + "AND p.item = :itm ") + "AND p.dateOfExpire = :doe ") + "AND p.retailsaleRate = :ret ") + "AND p.purcahseRate = :pur";
        Map<String, Object> params = new HashMap<>();
        params.put("itm", item);
        params.put("doe", dateOfExpiry);
        params.put("ret", retailRate);
        params.put("pur", purchaseRate);
        return getItemBatchFacade().findFirstByJpql(jpql, params, TemporalType.DATE);
    }

    public ItemBatch saveItemBatchWithCosting(BillItem inputBillItem) {
        if (inputBillItem == null || inputBillItem.getItem() == null || inputBillItem.getPharmaceuticalBillItem() == null) {
            return null;
        }

        // Extract AMP (Actual Medicinal Product) even if input is AMPP (Pack)
        Item originalItem = inputBillItem.getItem();
        Item amp = originalItem;
        if (amp instanceof Ampp) {
            amp = ((Ampp) amp).getAmp();
        } else {
        }

        Date expiryDate = inputBillItem.getPharmaceuticalBillItem().getDoe();
        if (expiryDate == null || amp == null) {
            return null;
        }

        ItemBatch itemBatch = null;

        double purchaseRatePerUnit;
        double retailRatePerUnit;
        double wholesaleRate = 0.0;
        double costRatePerUnit = 0.0;

        boolean manageCosting = configOptionApplicationController.getBooleanValueByKey("Manage Costing", true);

        if (manageCosting) {
            // Use finance details when costing is enabled
            if (inputBillItem.getBillItemFinanceDetails() == null) {
                return null;
            }

            BigDecimal prGiven = inputBillItem.getBillItemFinanceDetails().getLineNetRate();

            BigDecimal unitsPerPack = inputBillItem.getBillItemFinanceDetails().getUnitsPerPack();
            if (unitsPerPack.compareTo(BigDecimal.ZERO) <= 0) {
                unitsPerPack = BigDecimal.ONE;
            }

            BigDecimal prPerUnit = prGiven.divide(
                    unitsPerPack,
                    PRICE_SCALE,
                    RoundingMode.HALF_EVEN
            );

            purchaseRatePerUnit = prPerUnit.doubleValue();
            retailRatePerUnit = inputBillItem.getBillItemFinanceDetails().getRetailSaleRatePerUnit().doubleValue();
            BigDecimal wholesaleRatePerUnit = inputBillItem.getBillItemFinanceDetails().getWholesaleRatePerUnit();
            wholesaleRate = wholesaleRatePerUnit != null ? wholesaleRatePerUnit.doubleValue() : 0.0;
            costRatePerUnit = inputBillItem.getBillItemFinanceDetails().getTotalCostRate().doubleValue();

            System.out.println("@@@ PharmacyCalculation.saveItemBatchWithCosting @@@");
            System.out.println("Item: " + (inputBillItem.getItem() != null ? inputBillItem.getItem().getName() : "null"));
            System.out.println("costRatePerUnit FROM BillItemFinanceDetails.getTotalCostRate(): " + costRatePerUnit);
            System.out.println("purchaseRatePerUnit: " + purchaseRatePerUnit);
            System.out.println("retailRatePerUnit: " + retailRatePerUnit);

            itemBatch = fetchItemBatchWithCosting(amp, purchaseRatePerUnit, retailRatePerUnit, costRatePerUnit, expiryDate);

            System.out.println("ItemBatch fetched/created with costRate: " + (itemBatch != null ? itemBatch.getCostRate() : "null"));
        } else {
            // Use values from PharmaceuticalBillItem when costing is not enabled
            purchaseRatePerUnit = inputBillItem.getPharmaceuticalBillItem().getPurchaseRate();
            retailRatePerUnit = inputBillItem.getPharmaceuticalBillItem().getRetailRateInUnit();
            wholesaleRate = inputBillItem.getPharmaceuticalBillItem().getWholesaleRate();

            itemBatch = fetchItemBatchWithoutCosting(amp, purchaseRatePerUnit, retailRatePerUnit, expiryDate);
        }

        // If no matching batch found, create a new one
        if (itemBatch == null) {
            itemBatch = new ItemBatch();
            itemBatch.setItem(amp);
            itemBatch.setDateOfExpire(expiryDate);
            itemBatch.setBatchNo(inputBillItem.getPharmaceuticalBillItem().getStringValue());
            itemBatch.setPurcahseRate(purchaseRatePerUnit);
            itemBatch.setRetailsaleRate(retailRatePerUnit);
            itemBatch.setWholesaleRate(wholesaleRate);
            itemBatch.setCostRate(costRatePerUnit);
            itemBatch.setLastPurchaseBillItem(inputBillItem);
            itemBatch.setMake(inputBillItem.getPharmaceuticalBillItem().getMake());
            itemBatch.setModal(inputBillItem.getPharmaceuticalBillItem().getModel());

            getItemBatchFacade().create(itemBatch);
        } else {
            itemBatch.setWholesaleRate(wholesaleRate);
            getItemBatchFacade().edit(itemBatch);
        }

        return itemBatch;
    }

    public List<Item> findItem(Amp tmp, List<Item> items) {
        String sql;
        sql = (("SELECT i from Amp i where i.retired=false and " + "i.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=") + tmp.getVmp().getId()) + ")";
        items = getItemFacade().findByJpql(sql);
        sql = (("SELECT i from Ampp i where i.retired=false and " + "i.amp.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=") + tmp.getVmp().getId()) + ")";
        List<Item> amppList = getItemFacade().findByJpql(sql);
        items.addAll(amppList);
        return items;
    }

    public List<Item> findPack(Amp amp) {
        String sql;
        HashMap hm = new HashMap();
        sql = "SELECT i from Ampp i where i.retired=false and " + " i.amp=:am";
        hm.put("am", amp);
        return getItemFacade().findByJpql(sql, hm);
    }

    public List<Item> findItem(Ampp tmp, List<Item> items) {
        String sql;
        sql = (("SELECT i from Amp i where i.retired=false and " + "i.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=") + tmp.getAmp().getVmp().getId()) + ")";
        items = getItemFacade().findByJpql(sql);
        sql = (("SELECT i from Ampp i where i.retired=false and " + "i.amp.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=") + tmp.getAmp().getVmp().getId()) + ")";
        List<Item> amppList = getItemFacade().findByJpql(sql);
        items.addAll(amppList);
        return items;
    }

    public List<Item> findItem(Vmp tmp, List<Item> items) {
        String sql;
        sql = (("SELECT i from Amp i where i.retired=false and " + "i.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=") + tmp.getId()) + ")";
        items = getItemFacade().findByJpql(sql);
        sql = (("SELECT i from Ampp i where i.retired=false and " + "i.amp.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=") + tmp.getId()) + ")";
        List<Item> amppList = getItemFacade().findByJpql(sql);
        items.addAll(amppList);
        return items;
    }

    public List<Item> findItem(Vmpp tmp, List<Item> items) {
        String sql;
        sql = (("SELECT i from Amp i where i.retired=false and " + "i.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=") + tmp.getVmp().getId()) + ")";
        items = getItemFacade().findByJpql(sql);
        sql = (("SELECT i from Ampp i where i.retired=false and " + "i.amp.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=") + tmp.getVmp().getId()) + ")";
        List<Item> amppList = getItemFacade().findByJpql(sql);
        items.addAll(amppList);
        return items;
    }

    public void editBillItem(PharmaceuticalBillItem i, WebUser w) {
        i.getBillItem().setNetValue(0 - (i.getQty() * i.getPurchaseRate()));

        i.getBillItem().setCreatedAt(Calendar.getInstance().getTime());
        i.getBillItem().setCreater(w);
        i.getBillItem().setPharmaceuticalBillItem(i);

        getBillItemFacade().edit(i.getBillItem());
//
//        double consumed = calculateRemainigQtyFromOrder(i.getBillItem().getReferanceBillItem().getPharmaceuticalBillItem());
//        i.getBillItem().setRemainingQty(i.getBillItem().getReferanceBillItem().getPharmaceuticalBillItem().getQty() - consumed);
//        getBillItemFacade().edit(i.getBillItem());
    }

    public String errorCheck(Bill b, List<BillItem> billItems) {
        String msg = "";
        if ((b.getInvoiceNumber() == null) || b.getInvoiceNumber().trim().isEmpty()) {
            msg = "Please Fill invoice number";
        }
        if ((b.getPaymentMethod() != null) && (b.getPaymentMethod() == PaymentMethod.Cheque)) {
            if (((b.getBank() == null) || (b.getBank().getId() == null)) || (b.getChequeRefNo() == null)) {
                msg = "Please select Cheque Number and Bank";
            }
        }
        if ((b.getPaymentMethod() != null) && (b.getPaymentMethod() == PaymentMethod.Slip)) {
            if (((b.getBank() == null) || (b.getBank().getId() == null)) || (b.getComments() == null)) {
                msg = "Please Fill Memo and Bank";
            }
        }
        if (billItems.isEmpty()) {
            msg = "There is no Item to receive";
        }
        if (checkItemBatch(billItems)) {
            msg = "Please Fill Batch deatail and Sale Price to All Item";
        }
        if (b.getReferenceInstitution() == null) {
            msg = "Please Fill Reference Institution";
        }
        return msg;
    }

    public void calculateRetailSaleValueAndFreeValueAtPurchaseRate(Bill b) {
        double sale = 0.0;
        double free = 0.0;

        for (BillItem i : b.getBillItems()) {
            PharmaceuticalBillItem ph = i.getPharmaceuticalBillItem();
            if (ph == null) {
                continue;
            }
            sale += (ph.getQty() + ph.getFreeQty()) * ph.getRetailRate();
            free += ph.getFreeQty() * ph.getPurchaseRate();
        }
        if (b.getBillType() == BillType.PharmacyGrnReturn || b.getBillType() == BillType.PurchaseReturn || b.getClass().equals(CancelledBill.class) || b.getClass().equals(RefundBill.class)) {
            b.setSaleValue(0.0 - Math.abs(sale));
            b.setFreeValue(0.0 - Math.abs(free));
        } else {
            b.setSaleValue(Math.abs(sale));
            b.setFreeValue(Math.abs(free));
        }
    }

    public boolean checkItemBatch(List<BillItem> list) {
        for (BillItem i : list) {
            PharmaceuticalBillItem ph = i.getPharmaceuticalBillItem();
            if (ph == null) {
                continue;
            }
            if (ph.getQty() != 0.0) {
                if (ph.getDoe() == null || ph.getStringValue().trim().isEmpty()) {
                    return true;
                }
                if (ph.getPurchaseRate() > ph.getRetailRate()) {
                    return true;
                }

            }

        }
        return false;
    }

    public void updatePharmacyPurchaseGrnCancelRefundBilledBills() {
        BillType[] bts = {BillType.PharmacyGrnReturn, BillType.PharmacyGrnBill, BillType.PharmacyPurchaseBill, BillType.PurchaseReturn};
        List<BillType> billTypes = Arrays.asList(bts);

        String sql;
        Map m = new HashMap();

        sql = "select b from Bill b "
                + " where b.billType in :bts "
                + " and b.saleValue=:sv ";

        m.put("bts", billTypes);
        m.put("sv", 0.0);
        List<Bill> bills = getBillFacade().findByJpql(sql, m, 100);
        for (Bill b : bills) {
            calculateRetailSaleValueAndFreeValueAtPurchaseRate(b);
            getBillFacade().edit(b);
        }
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public AmpFacade getAmpFacade() {
        return ampFacade;
    }

    public void setAmpFacade(AmpFacade ampFacade) {
        this.ampFacade = ampFacade;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public ItemBatchFacade getItemBatchFacade() {
        return itemBatchFacade;
    }

    public void setItemBatchFacade(ItemBatchFacade itemBatchFacade) {
        this.itemBatchFacade = itemBatchFacade;
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public ItemsDistributorsFacade getItemsDistributorsFacade() {
        return itemsDistributorsFacade;
    }

    public void setItemsDistributorsFacade(ItemsDistributorsFacade itemsDistributorsFacade) {
        this.itemsDistributorsFacade = itemsDistributorsFacade;
    }

    public CategoryFacade getCategoryFacade() {
        return categoryFacade;
    }

    public void setCategoryFacade(CategoryFacade categoryFacade) {
        this.categoryFacade = categoryFacade;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    // TODO(body: retention_namespace_token)
    public java.util.Map<Long, com.divudi.domain.core.data.dto.BillItemCalculationDTO> getBulkCalculationsForBillItems(java.util.List<com.divudi.core.entity.BillItem> billItems, com.divudi.core.data.BillTypeAtomic billTypeAtomic) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBulkCalculationsForBillItems — see lower::lir's module docs");
    }
}
