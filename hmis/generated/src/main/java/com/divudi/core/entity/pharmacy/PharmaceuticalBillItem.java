package com.divudi.core.entity.pharmacy;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;
import jakarta.persistence.Column;

@Entity
public class PharmaceuticalBillItem implements Serializable {

    @OneToOne(mappedBy = "pbItem")
    private StockHistory stockHistory;

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    private BillItem billItem;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date doe;

    @ManyToOne
    private ItemBatch itemBatch;

    @ManyToOne
    private ItemBatchArchive archivedItemBatch;

    private String stringValue;

    private double qty;

    private double qtyPacks;

    private double freeQty;

    private double freeQtyPacks;

    private double remainingFreeQty;

    private double remainingFreeQtyPack;

    private double remainingQty;

    private double remainingQtyPack;

    private double purchaseRate;

    private double purchaseRatePack;

    private double retailRate;

    private double retailRatePack;

    private double completedQty;

    private double completedFreeQty;

    private double wholesaleRate;

    private double wholesaleRatePack;

    private double costRate;

    private double costRatePack;

    private double purchaseValue;

    @Deprecated
    private double purchaseRatePackValue;

    private double retailValue;

    @Deprecated
    private double retailPackValue;

    private double costValue;

    private double lastPurchaseRate;

    private double lastPurchaseRatePack;

    private double beforeAdjustmentValue;

    private double afterAdjustmentValue;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date beforeAdjustmentExpiry;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date afterAdjustmentExpiry;

    @ManyToOne
    private Stock stock;

    @ManyToOne
    private Stock staffStock;

    @ManyToOne
    private Category make;

    private String model;

    private String code;

    private String serialNo;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PharmaceuticalBillItem.description
    private String description;

    private String barcode;

    private String registrationNo;

    private String chassisNo;

    private String engineNo;

    private String colour;

    private int numberOfAccessories;

    private String warrentyCertificateNumber;

    private long warrentyDuration;

    private double totalAcquicitionCost;

    private double deprecitionRate;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PharmaceuticalBillItem.otherNotes
    private String otherNotes;

    @ManyToOne
    private Institution manufacturer;

    @ManyToOne
    private WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date createdAt;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PharmaceuticalBillItem.retireComments
    private String retireComments;

    @Transient
    private double transQtyPlusFreeQty;

    @Transient
    private double transAbsoluteQtyPlusFreeQty;

    @Transient
    private boolean transThisIsStockOut;

    @Transient
    private boolean transThisIsStockIn;

    @Transient
    private String transDisplayItemName;

    public String getTransDisplayItemName() {
        return transDisplayItemName;
    }

    public void setTransDisplayItemName(String transDisplayItemName) {
        this.transDisplayItemName = transDisplayItemName;
    }

    public String getSerialNo() {
        return serialNo;
    }

    public void setSerialNo(String serialNo) {
        this.serialNo = serialNo;
    }

    public String getWarrentyCertificateNumber() {
        return warrentyCertificateNumber;
    }

    public void setWarrentyCertificateNumber(String warrentyCertificateNumber) {
        this.warrentyCertificateNumber = warrentyCertificateNumber;
    }

    public long getWarrentyDuration() {
        return warrentyDuration;
    }

    public void setWarrentyDuration(long warrentyDuration) {
        this.warrentyDuration = warrentyDuration;
    }

    public double getTotalAcquicitionCost() {
        return totalAcquicitionCost;
    }

    public void setTotalAcquicitionCost(double totalAcquicitionCost) {
        this.totalAcquicitionCost = totalAcquicitionCost;
    }

    public double getDeprecitionRate() {
        return deprecitionRate;
    }

    public void setDeprecitionRate(double deprecitionRate) {
        this.deprecitionRate = deprecitionRate;
    }

    public String getOtherNotes() {
        return otherNotes;
    }

    public void setOtherNotes(String otherNotes) {
        this.otherNotes = otherNotes;
    }

    public Institution getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(Institution manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getRegistrationNo() {
        return registrationNo;
    }

    public void setRegistrationNo(String registrationNo) {
        this.registrationNo = registrationNo;
    }

    public String getChassisNo() {
        return chassisNo;
    }

    public void setChassisNo(String chassisNo) {
        this.chassisNo = chassisNo;
    }

    public String getEngineNo() {
        return engineNo;
    }

    public void setEngineNo(String engineNo) {
        this.engineNo = engineNo;
    }

    public String getColour() {
        return colour;
    }

    public void setColour(String colour) {
        this.colour = colour;
    }

    public int getNumberOfAccessories() {
        return numberOfAccessories;
    }

    public void setNumberOfAccessories(int numberOfAccessories) {
        this.numberOfAccessories = numberOfAccessories;
    }

    public String getBarcode() {
        return barcode;
    }

    public void setBarcode(String barcode) {
        this.barcode = barcode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public void copy(PharmaceuticalBillItem ph) {
        if (ph == null) {
            return;
        }
        qty = ph.qty;
        qtyPacks = ph.qtyPacks;
        freeQty = ph.freeQty;
        freeQtyPacks = ph.freeQtyPacks;
        purchaseRate = ph.purchaseRate;
        purchaseRatePack = ph.purchaseRatePack;
        retailRate = ph.retailRate;
        retailRatePack = ph.retailRatePack;
        lastPurchaseRate = ph.lastPurchaseRate;
        lastPurchaseRatePack = ph.lastPurchaseRatePack;
        remainingFreeQty = ph.remainingFreeQty;
        remainingFreeQtyPack = ph.remainingFreeQtyPack;
        remainingQty = ph.remainingQty;
        remainingQtyPack = ph.remainingQtyPack;
        completedQty = ph.completedQty;
        completedFreeQty = ph.completedFreeQty;
        wholesaleRate = ph.wholesaleRate;
        wholesaleRatePack = ph.wholesaleRatePack;
        doe = ph.getDoe();
        stringValue = ph.getStringValue();
        itemBatch = ph.getItemBatch();
        stock = ph.getStock();
        staffStock = ph.getStaffStock();
        stringValue = ph.getStringValue();
        make = ph.getMake();
        model = ph.getModel();
        code = ph.getCode();
        description = ph.getDescription();
        barcode = ph.getBarcode();
        serialNo = ph.getSerialNo();
        registrationNo = ph.getRegistrationNo();
        chassisNo = ph.getChassisNo();
        engineNo = ph.getEngineNo();
        colour = ph.getColour();
        warrentyCertificateNumber = ph.getWarrentyCertificateNumber();
        warrentyDuration = ph.getWarrentyDuration();
        deprecitionRate = ph.getDeprecitionRate();
        manufacturer = ph.getManufacturer();
        otherNotes = ph.getOtherNotes();
    }

    public void invertValue(PharmaceuticalBillItem ph) {
        if (ph == null) {
            return;
        }
        qty = 0 - ph.qty;
        qtyPacks = 0 - ph.qtyPacks;
        freeQty = 0 - ph.freeQty;
        freeQtyPacks = 0 - ph.freeQtyPacks;
        completedQty = 0 - ph.completedQty;
        completedFreeQty = 0 - ph.completedFreeQty;
        purchaseValue = 0 - ph.purchaseValue;
        retailValue = 0 - ph.retailValue;
        costValue = 0 - ph.costValue;
        purchaseRate = ph.purchaseRate;
        retailRate = ph.retailRate;
        costRate = ph.costRate;
        purchaseRatePack = ph.purchaseRatePack;
        retailRatePack = ph.retailRatePack;
        costRatePack = ph.costRatePack;
        wholesaleRate = ph.wholesaleRate;
        wholesaleRatePack = ph.wholesaleRatePack;
        lastPurchaseRate = ph.lastPurchaseRate;
        lastPurchaseRatePack = ph.lastPurchaseRatePack;
    }

    public void invertValue() {
        qty = 0 - qty;
        qtyPacks = 0 - qtyPacks;
        freeQty = 0 - freeQty;
        freeQtyPacks = 0 - freeQtyPacks;
        completedQty = 0 - completedQty;
        completedFreeQty = 0 - completedFreeQty;
        purchaseValue = 0 - purchaseValue;
        retailValue = 0 - retailValue;
        costValue = 0 - costValue;
    }

    public Stock getStock() {
        return stock;
    }

    public void setStock(Stock stock) {
        this.stock = stock;
    }

    public StockHistory getStockHistory() {
        return stockHistory;
    }

    public void setStockHistory(StockHistory stockHistory) {
        this.stockHistory = stockHistory;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public BillItem getBillItem() {
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    public Date getDoe() {
        return doe;
    }

    public void setDoe(Date doe) {
        this.doe = doe;
    }

    public ItemBatch getItemBatch() {
        return itemBatch;
    }

    public void setItemBatch(ItemBatch itemBatch) {
        this.itemBatch = itemBatch;
        if (itemBatch != null) {
            retailRate = itemBatch.getRetailsaleRate();
            purchaseRate = itemBatch.getPurcahseRate();
        }
    }

    public void setItemBatchWithRates(ItemBatch itemBatch, double retailRate, double purchaseRate) {
        this.itemBatch = itemBatch;
        this.retailRate = retailRate;
        this.purchaseRate = purchaseRate;
    }

    public ItemBatchArchive getArchivedItemBatch() {
        return archivedItemBatch;
    }

    public void setArchivedItemBatch(ItemBatchArchive archivedItemBatch) {
        this.archivedItemBatch = archivedItemBatch;
    }

    public double getQty() {
        return qty;
    }

    public void setQty(double qty) {
        this.qty = qty;
    }

    @Deprecated
    public double getQtyInUnit() {
        return qty;
    }

    @Deprecated
    public void setQtyInUnit(double qty) {
        this.qty = qty;
    }

    @Deprecated
    public double getFreeQtyInUnit() {
        return freeQty;
    }

    @Deprecated
    public void setFreeQtyInUnit(double freeQty) {
        this.freeQty = freeQty;
    }

    public double getFreeQty() {
        return freeQty;
    }

    public void setFreeQty(double freeQty) {
        this.freeQty = freeQty;
    }

    public double getPurchaseRate() {
        return purchaseRate;
    }

    @Deprecated
    public double getPurchaseRateInUnit() {
        return purchaseRate;
    }

    @Deprecated
    public void setPurchaseRateInUnit(double purchaseRate) {
        this.purchaseRate = purchaseRate;
    }

    public void setPurchaseRate(double purchaseRate) {
        this.purchaseRate = purchaseRate;
    }

    public double getRetailRateInUnit() {
        return retailRate;
    }

    public void setRetailRateInUnit(double retailRate) {
        this.retailRate = retailRate;
    }

    public double getRetailRate() {
        return retailRate;
    }

    public void setRetailRate(double retailRate) {
        this.retailRate = retailRate;
    }

    public double getWholesaleRate() {
        return wholesaleRate;
    }

    public void setWholesaleRate(double wholesaleRate) {
        this.wholesaleRate = wholesaleRate;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        if (!(object instanceof PharmaceuticalBillItem)) {
            return false;
        }
        PharmaceuticalBillItem other = (PharmaceuticalBillItem) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.pharmacy.PharmaceuticalBillItem[ id=" + id) + " ]";
    }

    public String getStringValue() {
        return stringValue;
    }

    public void setStringValue(String stringValue) {
        this.stringValue = stringValue;
    }

    public double getLastPurchaseRateInUnit() {
        return lastPurchaseRate;
    }

    public void setLastPurchaseRateInUnit(double lastPurchaseRate) {
        this.lastPurchaseRate = lastPurchaseRate;
    }

    public double getLastPurchaseRate() {
        return lastPurchaseRate;
    }

    public void setLastPurchaseRate(double lastPurchaseRate) {
        this.lastPurchaseRate = lastPurchaseRate;
    }

    public Stock getStaffStock() {
        return staffStock;
    }

    public void setStaffStock(Stock staffStock) {
        this.staffStock = staffStock;
    }

    public Category getMake() {
        return make;
    }

    public void setMake(Category make) {
        this.make = make;
    }

    public double getRemainingFreeQty() {
        return remainingFreeQty;
    }

    public void setRemainingFreeQty(double remainingFreeQty) {
        this.remainingFreeQty = remainingFreeQty;
    }

    public double getTransQtyPlusFreeQty() {
        transQtyPlusFreeQty = getQtyInUnit() + getFreeQtyInUnit();
        return transQtyPlusFreeQty;
    }

    public double getTransAbsoluteQtyPlusFreeQty() {
        transAbsoluteQtyPlusFreeQty = Math.abs(getTransQtyPlusFreeQty());
        return transAbsoluteQtyPlusFreeQty;
    }

    public boolean isTransThisIsStockOut() {
        if (getTransQtyPlusFreeQty() < 0) {
            transThisIsStockOut = true;
        }
        return transThisIsStockOut;
    }

    public boolean isTransThisIsStockIn() {
        if (getTransQtyPlusFreeQty() > 0) {
            transThisIsStockIn = true;
        }
        return transThisIsStockIn;
    }

    public double getQtyPacks() {
        return qtyPacks;
    }

    public void setQtyPacks(double qtyPacks) {
        this.qtyPacks = qtyPacks;
    }

    public double getFreeQtyPacks() {
        return freeQtyPacks;
    }

    public void setFreeQtyPacks(double freeQtyPacks) {
        this.freeQtyPacks = freeQtyPacks;
    }

    public double getPurchaseRatePack() {
        return purchaseRatePack;
    }

    public void setPurchaseRatePack(double purchaseRatePack) {
        this.purchaseRatePack = purchaseRatePack;
    }

    public double getRetailRatePack() {
        return retailRatePack;
    }

    public void setRetailRatePack(double retailRatePack) {
        this.retailRatePack = retailRatePack;
    }

    public double getRemainingFreeQtyPack() {
        return remainingFreeQtyPack;
    }

    public void setRemainingFreeQtyPack(double remainingFreeQtyPack) {
        this.remainingFreeQtyPack = remainingFreeQtyPack;
    }

    public double getRemainingQty() {
        return remainingQty;
    }

    public void setRemainingQty(double remainingQty) {
        this.remainingQty = remainingQty;
    }

    public double getRemainingQtyPack() {
        return remainingQtyPack;
    }

    public void setRemainingQtyPack(double remainingQtyPack) {
        this.remainingQtyPack = remainingQtyPack;
    }

    public double getWholesaleRatePack() {
        return wholesaleRatePack;
    }

    public void setWholesaleRatePack(double wholesaleRatePack) {
        this.wholesaleRatePack = wholesaleRatePack;
    }

    public double getLastPurchaseRatePack() {
        return lastPurchaseRatePack;
    }

    public void setLastPurchaseRatePack(double lastPurchaseRatePack) {
        this.lastPurchaseRatePack = lastPurchaseRatePack;
    }

    public double getPurchaseValue() {
        return purchaseValue;
    }

    public void setPurchaseValue(double purchaseValue) {
        this.purchaseValue = purchaseValue;
    }

    public double getPurchaseRatePackValue() {
        return purchaseRatePackValue;
    }

    public void setPurchaseRatePackValue(double purchaseRatePackValue) {
        this.purchaseRatePackValue = purchaseRatePackValue;
    }

    public double getRetailValue() {
        return retailValue;
    }

    public void setRetailValue(double retailValue) {
        this.retailValue = retailValue;
    }

    public double getRetailPackValue() {
        return retailPackValue;
    }

    public void setRetailPackValue(double retailPackValue) {
        this.retailPackValue = retailPackValue;
    }

    public double getBeforeAdjustmentValue() {
        return beforeAdjustmentValue;
    }

    public void setBeforeAdjustmentValue(double beforeAdjustmentValue) {
        this.beforeAdjustmentValue = beforeAdjustmentValue;
    }

    public double getAfterAdjustmentValue() {
        return afterAdjustmentValue;
    }

    public void setAfterAdjustmentValue(double afterAdjustmentValue) {
        this.afterAdjustmentValue = afterAdjustmentValue;
    }

    public Date getBeforeAdjustmentExpiry() {
        return beforeAdjustmentExpiry;
    }

    public void setBeforeAdjustmentExpiry(Date beforeAdjustmentExpiry) {
        this.beforeAdjustmentExpiry = beforeAdjustmentExpiry;
    }

    public Date getAfterAdjustmentExpiry() {
        return afterAdjustmentExpiry;
    }

    public void setAfterAdjustmentExpiry(Date afterAdjustmentExpiry) {
        this.afterAdjustmentExpiry = afterAdjustmentExpiry;
    }

    public WebUser getCreater() {
        return creater;
    }

    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    public Date getRetiredAt() {
        return retiredAt;
    }

    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    public String getRetireComments() {
        return retireComments;
    }

    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public double getCostRate() {
        return costRate;
    }

    public void setCostRate(double costRate) {
        this.costRate = costRate;
    }

    public double getCostRatePack() {
        return costRatePack;
    }

    public void setCostRatePack(double costRatePack) {
        this.costRatePack = costRatePack;
    }

    public double getCostValue() {
        return costValue;
    }

    public void setCostValue(double costValue) {
        this.costValue = costValue;
    }

    public double getCompletedQty() {
        return completedQty;
    }

    public void setCompletedQty(double completedQty) {
        this.completedQty = completedQty;
    }

    public double getCompletedFreeQty() {
        return completedFreeQty;
    }

    public void setCompletedFreeQty(double completedFreeQty) {
        this.completedFreeQty = completedFreeQty;
    }
}
