package com.divudi.adapters.out.legacy.bean.store;

import com.divudi.bean.common.ApplicationController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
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
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
public class StoreCalculation {

    @Autowired
    @Lazy
    StoreBean storeBean;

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

    @Inject
    ApplicationController applicationController;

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
        String temSql;
        List<Item> tmp;
        if (i != null) {
            temSql = "SELECT i.item FROM ItemsDistributors i where i.retired=false and i.item.retired=false and i.institution.id = " + i.getId();
            tmp = getItemFacade().findByJpql(temSql);
        } else {
            tmp = null;
        }
        if (tmp == null) {
            tmp = new ArrayList<>();
        }
        return tmp;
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

        return (double) retailPrice;
    }

    public double getTotalQty(BillItem b, BillType billType, Bill bill) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where" + "  type(p.bill)=:class and p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", bill.getClass());
        double value = getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
        return value;
    }

    public double getTotalQty(BillItem b, BillType billType) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where" + "  p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        double value = getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
        return value;
    }

    public double getTotalFreeQty(BillItem b, BillType billType, Bill bill) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.freeQty) from BillItem p where" + "  type(p.bill)=:class and p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        hm.put("class", bill.getClass());
        double value = getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
        return value;
    }

    public double getTotalFreeQty(BillItem b, BillType billType) {
        String sql = ("Select sum(p.pharmaceuticalBillItem.freeQty) from BillItem p where" + "  p.creater is not null and") + " p.referanceBillItem=:bt and p.bill.billType=:btp";
        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("btp", billType);
        double value = getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);
        return value;
    }

    public double getBilledIssuedByRequestedItem(BillItem b, BillType billType) {
        String sql = "Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem=:bt and p.bill.billType=:btp";

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("class", BilledBill.class);
        hm.put("btp", billType);

        double value = getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);

        return value;
    }

    public double getCancelledIssuedByRequestedItem(BillItem b, BillType billType) {
        String sql = "Select sum(p.pharmaceuticalBillItem.qty) from BillItem p where"
                + "  p.creater is not null and type(p.bill)=:class and "
                + " p.referanceBillItem.referanceBillItem=:bt and p.bill.billType=:btp";

        HashMap hm = new HashMap();
        hm.put("bt", b);
        hm.put("class", CancelledBill.class);
        hm.put("btp", billType);

        double value = getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, hm);

        return value;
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

    public double calQty(PharmaceuticalBillItem po) {
        double billed = getTotalQty(po.getBillItem(), BillType.StoreGrnBill, new BilledBill());
        double cancelled = getTotalQty(po.getBillItem(), BillType.StoreGrnBill, new CancelledBill());
        double returnedB = getReturnedTotalQty(po.getBillItem(), BillType.StoreGrnReturn, new BilledBill());
        double returnedC = getReturnedTotalQty(po.getBillItem(), BillType.StoreGrnReturn, new CancelledBill());
        double recieveNet = Math.abs(billed) - Math.abs(cancelled);
        double retuernedNet = Math.abs(returnedB) - Math.abs(returnedC);
        return Math.abs(recieveNet) - Math.abs(retuernedNet);
    }

    public double calFreeQty(PharmaceuticalBillItem po) {
        double billed = getTotalFreeQty(po.getBillItem(), BillType.StoreGrnBill, new BilledBill());
        double cancelled = getTotalFreeQty(po.getBillItem(), BillType.StoreGrnBill, new CancelledBill());
        double returnedB = getTotalFreeQty(po.getBillItem(), BillType.StoreGrnReturn, new BilledBill());
        double returnedC = getTotalFreeQty(po.getBillItem(), BillType.StoreGrnReturn, new CancelledBill());
        double recieveNet = Math.abs(billed) - Math.abs(cancelled);
        double retuernedNet = Math.abs(returnedB) - Math.abs(returnedC);
        return Math.abs(recieveNet) - Math.abs(retuernedNet);
    }

    public double calQtyInTwoSql(PharmaceuticalBillItem po) {
        double grns = getTotalQty(po.getBillItem(), BillType.StoreGrnBill);
        double grnReturn = getReturnedTotalQty(po.getBillItem(), BillType.StoreGrnReturn);
        double netQty = grns - grnReturn;
        return netQty;
    }

    public double calFreeQtyInTwoSql(PharmaceuticalBillItem po) {
        double grns = getTotalFreeQty(po.getBillItem(), BillType.StoreGrnBill);
        double grnReturn = getReturnedTotalFreeQty(po.getBillItem(), BillType.StoreGrnReturn);
        double netQty = grns - grnReturn;
        return netQty;
    }

    public double calQty2(BillItem bil) {
        double returnBill = getTotalQty(bil, BillType.StoreSale, new RefundBill());
        return bil.getQty() - returnBill;
    }

    public double calQty3(BillItem bil) {
        double returnBill = getTotalQty(bil, BillType.StorePre, new RefundBill());
        return bil.getQty() - returnBill;
    }

    public double getRemainingQty(PharmaceuticalBillItem ph) {
        String sql = "Select p from PharmaceuticalBillItem p where p.billItem.id = " + ph.getBillItem().getReferanceBillItem().getId();
        PharmaceuticalBillItem po = getPharmaceuticalBillItemFacade().findFirstByJpql(sql);
        double poQty;
        double grnQty;
        double remains;
        poQty = po.getQtyInUnit();
        remains = poQty - calQty(po);
        return remains;
    }

    public boolean checkQty(PharmaceuticalBillItem ph) {
        String sql = "Select p from PharmaceuticalBillItem p where p.billItem.id=" + ph.getBillItem().getReferanceBillItem().getId();
        PharmaceuticalBillItem po = getPharmaceuticalBillItemFacade().findFirstByJpql(sql);
        double poQty;
        double grnQty;
        double remains;
        poQty = Math.abs(po.getQtyInUnit());
        remains = Math.abs(poQty) - calQty(po);
        grnQty = Math.abs(ph.getQtyInUnit());
        if (remains < grnQty) {
            return true;
        } else {
            return false;
        }
    }

    public boolean checkPurchasePrice(PharmaceuticalBillItem i) {
        double oldPrice;
        double newPrice = 0.0;
        String sql = "Select p from PharmaceuticalBillItem p where p.billItem.id=" + i.getBillItem().getReferanceBillItem().getId();
        PharmaceuticalBillItem tmp = getPharmaceuticalBillItemFacade().findFirstByJpql(sql);
        oldPrice = tmp.getPurchaseRate();
        newPrice = i.getPurchaseRate();
        double max = oldPrice + (oldPrice * (getStoreBean().getMaximumPurchasePriceChange() / 100.0));
        if (max < newPrice) {
            return true;
        } else {
            return false;
        }
    }

    public boolean checkRetailPrice(PharmaceuticalBillItem i) {
        double max = i.getPurchaseRate() + (i.getPurchaseRate() * (getStoreBean().getMaximumRetailPriceChange() / 100));
        if (max < i.getRetailRate()) {
            return true;
        } else {
            return false;
        }
    }

    public ItemBatch saveItemBatch(BillItem tmp) {
        //System.err.println("Save Item Batch");
        ItemBatch ib = new ItemBatch();
        Item itm = tmp.getItem();
        PharmaceuticalBillItem pbi =tmp.getPharmaceuticalBillItem();

        if (itm instanceof Ampp) {
            itm = ((Ampp) itm).getAmp();
        }

        double purchase = pbi.getPurchaseRateInUnit();
        double retail = pbi.getRetailRateInUnit();

        //System.err.println("Puchase :  " + purchase);
        //System.err.println("Puchase :  " + retail);
        ib.setDateOfExpire(pbi.getDoe());
//        ib.setBatchNo(pbi.getStringValue());
        ib.setPurcahseRate(purchase);
        ib.setRetailsaleRate(retail);
        ib.setBatchNo(pbi.getStringValue());

        HashMap hash = new HashMap();
        String sql;

        ib.setItem(itm);
        sql = "Select p from ItemBatch p where  p.item=:itm "
                + " and p.dateOfExpire= :doe and p.retailsaleRate=:ret "
                + " and p.purcahseRate=:pur";

        hash.put("doe", ib.getDateOfExpire());
        hash.put("itm", ib.getItem());
        hash.put("ret", ib.getRetailsaleRate());
        hash.put("pur", ib.getPurcahseRate());
        List<ItemBatch> i = getItemBatchFacade().findByJpql(sql, hash, TemporalType.TIMESTAMP);
        if (i.size() > 0) {
            ib = i.get(0);
        } else {
            getItemBatchFacade().create(ib);
        }
//        ib.setBatchNo(pbi.getCode());
        ib.setMake(pbi.getMake());
        ib.setModal(pbi.getModel());
        ib.setDescription(pbi.getDescription());
        ib.setBarcode(pbi.getBarcode());
        ib.setRegistrationNo(pbi.getRegistrationNo());
        ib.setChassisNo(pbi.getChassisNo());
        ib.setEngineNo(pbi.getEngineNo());
        ib.setColour(pbi.getColour());
        ib.setWarrentyCertificateNumber(pbi.getWarrentyCertificateNumber());
        ib.setWarrentyDuration(pbi.getWarrentyDuration());
        ib.setTotalAcquicitionCost(pbi.getTotalAcquicitionCost());
        ib.setDeprecitionRate(pbi.getDeprecitionRate());
        ib.setOtherNotes(pbi.getOtherNotes());
        ib.setLastPurchaseBillItem(tmp);
        ib.setSerialNo(tmp.getPharmaceuticalBillItem().getSerialNo());
        ib.setManufacturer(pbi.getManufacturer());
        getItemBatchFacade().edit(ib);
        ib.setBatchNo(pbi.getStringValue());

        return ib;
    }

    public List<Item> findItem(Amp tmp, List<Item> items) {
        String sql;

        sql = "SELECT i from Amp i where i.retired=false and "
                + "i.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=" + tmp.getVmp().getId() + ")";
        items = getItemFacade().findByJpql(sql);

        sql = "SELECT i from Ampp i where i.retired=false and "
                + "i.amp.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=" + tmp.getVmp().getId() + ")";
        List<Item> amppList = getItemFacade().findByJpql(sql);
        for (Item i : amppList) {
            items.add(i);
        }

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
        sql = "SELECT i from Amp i where i.retired=false and "
                + "i.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=" + tmp.getAmp().getVmp().getId() + ")";
        items = getItemFacade().findByJpql(sql);

        sql = "SELECT i from Ampp i where i.retired=false and "
                + "i.amp.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=" + tmp.getAmp().getVmp().getId() + ")";
        List<Item> amppList = getItemFacade().findByJpql(sql);
        for (Item i : amppList) {
            items.add(i);
        }
        return items;
    }

    public List<Item> findItem(Vmp tmp, List<Item> items) {
        String sql;
        sql = "SELECT i from Amp i where i.retired=false and "
                + "i.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=" + tmp.getId() + ")";
        items = getItemFacade().findByJpql(sql);

        sql = "SELECT i from Ampp i where i.retired=false and "
                + "i.amp.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=" + tmp.getId() + ")";
        List<Item> amppList = getItemFacade().findByJpql(sql);
        for (Item i : amppList) {
            items.add(i);
        }
        return items;
    }

    public List<Item> findItem(Vmpp tmp, List<Item> items) {
        String sql;
        sql = "SELECT i from Amp i where i.retired=false and "
                + "i.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=" + tmp.getVmp().getId() + ")";
        items = getItemFacade().findByJpql(sql);

        sql = "SELECT i from Ampp i where i.retired=false and "
                + "i.amp.vmp.id in (select vv.vmp.id from VirtualProductIngredient vv where vv.vmp.id=" + tmp.getVmp().getId() + ")";
        List<Item> amppList = getItemFacade().findByJpql(sql);
        for (Item i : amppList) {
            items.add(i);
        }
        return items;
    }

    public void editBillItem(PharmaceuticalBillItem i, WebUser w) {
        if (i.getQty()!=0 && i.getPurchaseRate()!= 0) {
            i.getBillItem().setNetValue(0 - (i.getQty() * i.getPurchaseRate()));
        }


        i.getBillItem().setCreatedAt(Calendar.getInstance().getTime());
        i.getBillItem().setCreater(w);
        i.getBillItem().setPharmaceuticalBillItem(i);

        getBillItemFacade().edit(i.getBillItem());
//
//        double consumed = calQty(i.getBillItem().getReferanceBillItem().getPharmaceuticalBillItem());
//        i.getBillItem().setRemainingQty(i.getBillItem().getReferanceBillItem().getPharmaceuticalBillItem().getQty() - consumed);
//        getBillItemFacade().edit(i.getBillItem());
    }

    public String errorCheck(Bill b, List<BillItem> billItems) {
        String msg = "";
        if ((b.getInvoiceNumber() == null) || "".equals(b.getInvoiceNumber().trim())) {
            msg = "Please Fill invoice number";
        }
        if ((b.getPaymentMethod() != null) && (b.getPaymentMethod() == PaymentMethod.Cheque)) {
            if ((b.getBank().getId() == null) || (b.getChequeRefNo() == null)) {
                msg = "Please select Cheque Number and Bank";
            }
        }
        if ((b.getPaymentMethod() != null) && (b.getPaymentMethod() == PaymentMethod.Slip)) {
            if ((b.getBank().getId() == null) || (b.getComments() == null)) {
                msg = "Please Fill Memo and Bank";
            }
        }
        if (billItems.isEmpty()) {
            msg = "There is no Item to receive";
        }
        if (checkItemBatch(billItems)) {
            msg = "Please Fill Batch deatail and Sale Price to All Item";
        }
        return msg;
    }

    public void calSaleFreeValue(Bill b) {
        double sale = 0.0;
        double free = 0.0;

        for (BillItem i : b.getBillItems()) {
            sale += i.getPharmaceuticalBillItem().getQty() * i.getPharmaceuticalBillItem().getPurchaseRate();
            free += i.getPharmaceuticalBillItem().getFreeQty() * i.getPharmaceuticalBillItem().getPurchaseRate();
        }

        b.setSaleValue(sale);
        b.setFreeValue(free);
    }

    public boolean checkItemBatch(List<BillItem> list) {
        for (BillItem i : list) {
            if (i.getPharmaceuticalBillItem().getQty() != 0.0) {
                if (i.getPharmaceuticalBillItem().getDoe() == null || i.getPharmaceuticalBillItem().getStringValue().trim().equals("")) {

                    i.getPharmaceuticalBillItem().setDoe(getApplicationController().getStoresExpiery());

                    return false;
                }
                if (i.getPharmaceuticalBillItem().getPurchaseRate() > i.getPharmaceuticalBillItem().getRetailRate()) {
                    return true;
                }

            }

        }
        return false;
    }

    public StoreBean getStoreBean() {
        return storeBean;
    }

    public void setStoreBean(StoreBean storeBean) {
        this.storeBean = storeBean;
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

    public ApplicationController getApplicationController() {
        return applicationController;
    }

    public void setApplicationController(ApplicationController applicationController) {
        this.applicationController = applicationController;
    }
}
