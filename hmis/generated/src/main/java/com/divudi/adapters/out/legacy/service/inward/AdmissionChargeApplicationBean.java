package com.divudi.adapters.out.legacy.service.inward;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ItemFeeManager;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillEntry;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.ItemFee;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.AdmissionChargeItem;
import com.divudi.adapters.out.legacy.core.facade.AdmissionChargeItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
public class AdmissionChargeApplicationBean implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger logger = Logger.getLogger(AdmissionChargeApplicationBean.class.getName());

    @Inject
    private InwardServiceBillService inwardServiceBillService;

    @Inject
    private BillBeanController billBean;

    @Inject
    private ItemFeeManager itemFeeManager;

    @Autowired
    @Lazy
    private AdmissionChargeItemFacade admissionChargeItemFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    public Bill applyAdmissionChargesToAdmission(PatientEncounter encounter, WebUser loggedUser, Department loggedDepartment) {
        if (encounter == null || encounter.getId() == null) {
            return null;
        }
        if (encounter.getAdmissionChargeBatchBill() != null) {
            return null;
        }

        List<AdmissionChargeItem> resolved = resolveChargesForEncounter(encounter);
        if (resolved.isEmpty()) {
            return null;
        }

        List<BillEntry> entries = new ArrayList<>();
        for (AdmissionChargeItem config : resolved) {
            BillEntry entry = buildEntry(config, encounter);
            if (entry != null) {
                entries.add(entry);
            }
        }
        if (entries.isEmpty()) {
            return null;
        }

        InwardServiceBillRequest request = new InwardServiceBillRequest();
        request.setBillEntries(entries);
        request.setPatientEncounter(encounter);
        request.setMatrixDepartment(feeDepartment(encounter));
        request.setMarginPaymentMethod(encounter.getPaymentMethod());
        request.setBillPaymentMethod(encounter.getPaymentMethod());
        request.setPaymentScheme(encounter.getPaymentScheme());
        request.setLoggedUser(loggedUser);
        request.setLoggedDepartment(loggedDepartment);
        request.setCreatingDepartment(loggedUser.getDepartment());
        // The price comes from the configuration, so it is neither marked up by
        // the inward price matrix nor marked down by the inward discount matrix.
        request.setApplyInwardMargin(false);

        List<Bill> createdBills = new ArrayList<>();
        request.setBillCollector(createdBills);

        // The facades are stateless, so every bill this run creates is already
        // committed by the time the next one is built. A failure part-way through
        // therefore leaves live charge bills behind, and until the encounter
        // carries its batch bill they are invisible to the reversal path in
        // BhtEditController - which looks them up by that very field. Retire what
        // was actually created before letting the failure propagate.
        InwardServiceBillResult result;
        try {
            result = inwardServiceBillService.createServiceBills(request);
        } catch (RuntimeException ex) {
            // getCreatedBatchBill() rather than a null: saveBatchBill() may have
            // committed the batch bill and then failed while linking the children.
            retireCreatedBills(createdBills, request.getCreatedBatchBill(), loggedUser, ex);
            throw ex;
        }

        // Claim the encounter atomically rather than with a plain edit(). The
        // guard at the top of this method is a check-then-act: two concurrent
        // saves of the same admission (a fast double-submit - the controller is
        // @SessionScoped, so both would act on the same encounter) can both read
        // a null batch bill and both charge the patient. This conditional update
        // lets exactly one of them win, at the database, with no extra locking.
        int claimed;
        try {
            Map<String, Object> claim = new HashMap<>();
            claim.put("batch", result.getBatchBill());
            claim.put("enc", encounter.getId());
            claimed = patientEncounterFacade.updateByJpql(
                    "update PatientEncounter pe "
                    + " set pe.admissionChargeBatchBill = :batch "
                    + " where pe.id = :enc "
                    + " and pe.admissionChargeBatchBill is null", claim);
        } catch (RuntimeException ex) {
            retireCreatedBills(createdBills, result.getBatchBill(), loggedUser, ex);
            throw ex;
        }

        if (claimed == 0) {
            // Another run got there first. Undo everything this one created so the
            // patient is charged once, and say nothing to the caller - the charges
            // exist, they are just not ours.
            logger.log(Level.WARNING,
                    "Automatic admission charges were already applied to admission {0} by a concurrent save; "
                    + "retiring the duplicate bills this run created.", encounter.getId());
            retireCreatedBills(createdBills, result.getBatchBill(), loggedUser, null);
            return null;
        }

        // A bulk update bypasses the persistence context and the shared cache, so
        // the claim alone would leave a cached encounter still reporting a null
        // batch bill - and BhtEditController reads exactly that field to find the
        // charges when an admission is cancelled. Merge the same value back so the
        // in-memory copy, the persistence context and the L2 cache all agree. The
        // conditional update above is what decided the winner; this only restores
        // coherence, so writing the same value again is harmless.
        encounter.setAdmissionChargeBatchBill(result.getBatchBill());
        patientEncounterFacade.edit(encounter);

        return result.getBatchBill();
    }

    private void retireCreatedBills(List<Bill> bills, Bill batchBill, WebUser loggedUser, RuntimeException cause) {
        String reason = cause != null
                ? "Auto-retired: automatic admission charges failed - " + cause.getMessage()
                : "Auto-retired: duplicate automatic admission charges from a concurrent save";
        Date now = new Date();

        List<Bill> toRetire = new ArrayList<>(bills);
        if (batchBill != null) {
            toRetire.add(batchBill);
        }

        for (Bill bill : toRetire) {
            if (bill == null || bill.getId() == null) {
                continue;
            }
            try {
                Map<String, Object> params = new HashMap<>();
                params.put("b", bill);

                bill.setRetired(true);
                bill.setRetirer(loggedUser);
                bill.setRetiredAt(now);
                bill.setRetireComments(reason);
                billFacade.edit(bill);

                for (BillItem bi : billItemFacade.findByJpql(
                        "select bi from BillItem bi where bi.retired = false and bi.bill = :b", params)) {
                    bi.setRetired(true);
                    bi.setRetirer(loggedUser);
                    bi.setRetiredAt(now);
                    bi.setRetireComments(reason);
                    billItemFacade.edit(bi);
                }

                for (BillFee bf : billFeeFacade.findByJpql(
                        "select bf from BillFee bf where bf.retired = false and bf.bill = :b", params)) {
                    bf.setRetired(true);
                    bf.setRetirer(loggedUser);
                    bf.setRetiredAt(now);
                    bf.setRetireComments(reason);
                    billFeeFacade.edit(bf);
                }
            } catch (RuntimeException cleanupFailure) {
                logger.log(Level.SEVERE,
                        "Could not retire admission charge bill " + bill.getId()
                        + " after a failed run; it needs cancelling by hand.", cleanupFailure);
            }
        }
    }

    public List<AdmissionChargeItem> resolveChargesForEncounter(PatientEncounter encounter) {
        List<AdmissionChargeItem> resolved = new ArrayList<>();
        if (encounter == null) {
            return resolved;
        }

        List<AdmissionChargeItem> all = admissionChargeItemFacade.findByJpql(
                "select a from AdmissionChargeItem a "
                + " where a.retired = false "
                + " and a.item is not null "
                + " order by a.orderNo, a.id");
        if (all == null || all.isEmpty()) {
            return resolved;
        }

        Map<Item, List<AdmissionChargeItem>> byItem = new LinkedHashMap<>();
        for (AdmissionChargeItem row : all) {
            byItem.computeIfAbsent(row.getItem(), k -> new ArrayList<>()).add(row);
        }

        for (Map.Entry<Item, List<AdmissionChargeItem>> perItem : byItem.entrySet()) {
            AdmissionChargeItem match = resolveForItem(perItem.getValue(), encounter);
            if (match != null) {
                resolved.add(match);
            }
        }
        return resolved;
    }

    private AdmissionChargeItem resolveForItem(List<AdmissionChargeItem> rows, PatientEncounter encounter) {
        List<AdmissionChargeItem> byType = new ArrayList<>();
        if (encounter.getAdmissionType() != null) {
            for (AdmissionChargeItem row : rows) {
                if (encounter.getAdmissionType().equals(row.getAdmissionType())) {
                    byType.add(row);
                }
            }
        }
        if (byType.isEmpty()) {
            for (AdmissionChargeItem row : rows) {
                if (row.getAdmissionType() == null) {
                    byType.add(row);
                }
            }
        }
        if (byType.isEmpty()) {
            return null;
        }

        List<AdmissionChargeItem> byPaymentMethod = new ArrayList<>();
        PaymentMethod encounterPaymentMethod = encounter.getPaymentMethod();
        if (encounterPaymentMethod != null) {
            for (AdmissionChargeItem row : byType) {
                if (encounterPaymentMethod == row.getPaymentMethod()) {
                    byPaymentMethod.add(row);
                }
            }
        }
        if (byPaymentMethod.isEmpty()) {
            // A null encounter payment method (older records) and any legacy value
            // that is neither Cash nor Credit both fall through to the null row,
            // which is the correct default.
            for (AdmissionChargeItem row : byType) {
                if (row.getPaymentMethod() == null) {
                    byPaymentMethod.add(row);
                }
            }
        }
        if (byPaymentMethod.isEmpty()) {
            return null;
        }
        return byPaymentMethod.get(0);
    }

    private BillEntry buildEntry(AdmissionChargeItem config, PatientEncounter encounter) {
        Item item = config.getItem();

        // putToBills() groups on item.getDepartment() and createBillFee() reads
        // the item's institution, so both are required. A row that fails this is
        // a configuration error the management page rejects; skip rather than
        // fail the whole admission.
        if (item.getDepartment() == null || item.getInstitution() == null) {
            logger.log(Level.WARNING, "Automatic admission charge skipped: item {0} has no department or institution.", item.getName());
            return null;
        }

        ItemFee fee = resolveFee(item);
        if (fee == null) {
            logger.log(Level.WARNING, "Automatic admission charge skipped: item {0} has no fee configured.", item.getName());
            return null;
        }

        double qty = (config.getQty() != null && config.getQty() > 0) ? config.getQty() : 1.0;
        double price = config.getPrice();

        BillItem billItem = new BillItem();
        billItem.setItem(item);
        billItem.setQty(qty);
        billItem.setRate(price);
        // The existing signal that this price is fixed and must not be re-derived
        // from the item's ItemFee rows.
        billItem.setOverriddenRate(price);
        billItem.setPatientEncounter(encounter);
        billItem.setInwardChargeType(item.getInwardChargeType());

        BillFee billFee = billBean.createBillFee(billItem, fee, encounter);
        billFee.setFeeUnitGrossValue(price);
        billFee.setFeeUnitValue(price);
        billFee.setFeeGrossValue(price * qty);
        billFee.setFeeValue(price * qty);
        billFee.setFeeUnitMargin(0.0);
        billFee.setFeeMargin(0.0);
        billFee.setFeeUnitDiscount(0.0);
        billFee.setFeeDiscount(0.0);
        applyFeeVat(billFee, item);

        List<BillFee> billFees = new ArrayList<>();
        billFees.add(billFee);

        BillEntry entry = new BillEntry();
        entry.setBillItem(billItem);
        entry.setLstBillFees(billFees);
        entry.setLstBillComponents(billBean.billComponentsFromBillItem(billItem));
        entry.setLstBillSessions(billBean.billSessionsfromBillItem(billItem));

        return entry;
    }

    private ItemFee resolveFee(Item item) {
        List<ItemFee> fees = itemFeeManager.fillFees(item);
        if (fees == null || fees.isEmpty()) {
            return null;
        }
        for (ItemFee f : fees) {
            if (f.getFeeType() != FeeType.Staff) {
                return f;
            }
        }
        return fees.get(0);
    }

    private void applyFeeVat(BillFee billFee, Item item) {
        if (item.isVatable() && (item.getVatPercentage() > 0)) {
            billFee.setFeeVat(Math.round(((billFee.getFeeValue() * item.getVatPercentage()) / 100) * 100.0) / 100.0);
        } else {
            billFee.setFeeVat(0.0);
        }
        billFee.setFeeVatPlusValue(billFee.getFeeValue() + billFee.getFeeVat());
    }

    private Department feeDepartment(PatientEncounter encounter) {
        if ((encounter.getCurrentPatientRoom() != null) && (encounter.getCurrentPatientRoom().getRoomFacilityCharge() != null)) {
            return encounter.getCurrentPatientRoom().getRoomFacilityCharge().getDepartment();
        }
        return encounter.getDepartment();
    }
}
