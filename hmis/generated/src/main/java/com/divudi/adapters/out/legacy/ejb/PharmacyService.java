package com.divudi.adapters.out.legacy.ejb;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.PharmacyBundle;
import com.divudi.adapters.out.legacy.core.data.PharmacyRow;
import com.divudi.domain.core.data.clinical.ClinicalFindingValueType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.Atm;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade;
import com.divudi.adapters.out.legacy.core.facade.AmppFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import com.divudi.core.light.common.BillLight;
import com.divudi.adapters.out.legacy.service.BillService;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PharmacyService {

    @Autowired
    @Lazy
    private ClinicalFindingValueFacade clinicalFindingValueFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    private AmppFacade amppFacade;

    @Autowired
    @Lazy
    private AmpFacade ampFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    public List<ClinicalFindingValue> getAllergyListForPatient(Patient patient) {
        List<ClinicalFindingValue> allergyListOfPatient = new ArrayList<>();
        if (patient == null) {
            return allergyListOfPatient;
        }
        String jpql = (("Select clinicalValue from ClinicalFindingValue clinicalValue " + " where clinicalValue.patient = :patient ") + " and clinicalValue.clinicalFindingValueType = :type ") + " and clinicalValue.retired = :retireStatus";
        Map paramsForAllergySearch = new HashMap();
        paramsForAllergySearch.put("patient", patient);
        paramsForAllergySearch.put("type", ClinicalFindingValueType.PatientAllergy);
        paramsForAllergySearch.put("retireStatus", false);
        allergyListOfPatient = clinicalFindingValueFacade.findByJpql(jpql, paramsForAllergySearch);
        return allergyListOfPatient;
    }

    public boolean isAllergyForPatient(Patient patient, BillItem billItem, List<ClinicalFindingValue> allergyListOfPatient) {
        return !getAllergyMessageForPatient(patient, billItem, allergyListOfPatient).isEmpty();
    }

    public String getAllergyMessageForPatient(Patient patient, BillItem billItem, List<ClinicalFindingValue> allergyListOfPatient) {
        if (billItem == null) {
            return "";
        }

        if (allergyListOfPatient == null || allergyListOfPatient.isEmpty()) {
            allergyListOfPatient = getAllergyListForPatient(patient);
        }

        if (allergyListOfPatient.isEmpty()) {
            return "";
        }

        Item item = null;
        if (billItem.getPharmaceuticalBillItem() != null && billItem.getPharmaceuticalBillItem().getItemBatch() != null) {
            item = billItem.getPharmaceuticalBillItem().getItemBatch().getItem();
        }
        if (item == null) {
            item = billItem.getItem();
        }
        if (item == null) {
            return "";
        }

        Amp amp = null;
        Vmp vmp = null;
        if (item instanceof Ampp) {
            amp = ((Ampp) item).getAmp();
        } else if (item instanceof Amp) {
            amp = (Amp) item;
        } else if (item instanceof Vmp) {
            vmp = (Vmp) item;
        }

        Atm atm = null;
        Vtm vtm = null;
       

        if (amp != null) {
            atm = amp.getAtm();
            vmp = amp.getVmp();
         
        } else if (amp == null && vmp != null) {
            vtm = (Vtm) vmp.getVtm();
        }

        if (atm != null && vtm == null) {
            vtm = (Vtm) atm.getVtm();
        }

        if (vtm == null && vmp != null) {
            vtm = (Vtm) vmp.getVtm();
            // TODO: Temporarily stopped searching for VTM of VMP - need to remember how to get VTM from VMP
            // vtm = vmp.getVtm(); // Commented out to prevent compilation error
        }
        if (vtm == null) {
            vtm = (Vtm) item.getVtm();
        }

        for (ClinicalFindingValue c : allergyListOfPatient) {
            if (c.getItemValue() == null) {
                continue;
            }
            Item allergyItem = c.getItemValue();
            Vtm allergyVtm = null;

            if (allergyItem instanceof Vtm) {
                allergyVtm = (Vtm) allergyItem;
            } else if (allergyItem instanceof Amp) {
                allergyVtm = allergyItem.getVmp() != null ? (Vtm) allergyItem.getVmp().getVtm() : (Vtm) allergyItem.getVtm();
            } else if (allergyItem instanceof Vmp) {
                allergyVtm = (Vtm) allergyItem.getVtm();
            } else if (allergyItem instanceof Atm) {
                allergyVtm = (Vtm) allergyItem.getVtm();
            } else {
                allergyVtm = (Vtm) allergyItem.getVtm();
            }

            if (vtm != null && allergyVtm != null) {
                if (vtm.equals(allergyVtm)) {
                    return item.getName() + " is not allowed as patient has allergic to " + allergyVtm.getName();
                }
            }

//            if (a.equals(item)
//                    || (amp != null && a.equals(amp))
//                    || (atm != null && a.equals(atm))
//                    || (vmp != null && a.equals(vmp))
//                    || (vtm != null && a.equals(vtm))
//                    || (vtm != null && a.getVtm().equals(vtm))) {
//                return item.getName() + " is not allowed as patient has allergic to " + a.getName();
//            }
        }

        return "";
    }

    public String isAllergyForPatient(Patient patient, List<BillItem> items, List<ClinicalFindingValue> allergyLisForPatient) {
        List<String> allergyMessages = new ArrayList<>();

        if (allergyLisForPatient == null || allergyLisForPatient.isEmpty()) {
            allergyLisForPatient = getAllergyListForPatient(patient);
        }

        if (allergyLisForPatient.isEmpty()) {
            return "";
        }

        for (BillItem billItem : items) {
            String msg = getAllergyMessageForPatient(patient, billItem, allergyLisForPatient);
            if (!msg.isEmpty()) {
                allergyMessages.add(msg);
            }
        }

        if (!allergyMessages.isEmpty()) {
            return String.join(" , ", allergyMessages);
        }

        return "";
    }

    public String getAllergyMessageForItem(Patient patient, Item item, List<ClinicalFindingValue> allergyListOfPatient) {
        if (item == null) {
            return "";
        }
        if (allergyListOfPatient == null || allergyListOfPatient.isEmpty()) {
            allergyListOfPatient = getAllergyListForPatient(patient);
        }
        if (allergyListOfPatient.isEmpty()) {
            return "";
        }

        Amp amp = null;
        Vmp vmp = null;
        if (item instanceof Ampp) {
            amp = ((Ampp) item).getAmp();
        } else if (item instanceof Amp) {
            amp = (Amp) item;
        } else if (item instanceof Vmp) {
            vmp = (Vmp) item;
        }

        Atm atm = null;
        Vtm vtm = null;
        if (amp != null) {
            atm = amp.getAtm();
            vmp = amp.getVmp();
        } else if (vmp != null) {
            vtm = (Vtm) vmp.getVtm();
        }
        if (atm != null && vtm == null) {
            vtm = (Vtm) atm.getVtm();
        }
        if (vtm == null && vmp != null) {
            vtm = (Vtm) vmp.getVtm();
        }
        if (vtm == null) {
            vtm = (Vtm) item.getVtm();
        }

        for (ClinicalFindingValue c : allergyListOfPatient) {
            if (c.getItemValue() == null) continue;
            Item allergyItem = c.getItemValue();
            Vtm allergyVtm = null;
            if (allergyItem instanceof Vtm) {
                allergyVtm = (Vtm) allergyItem;
            } else if (allergyItem instanceof Amp) {
                allergyVtm = allergyItem.getVmp() != null ? (Vtm) allergyItem.getVmp().getVtm() : (Vtm) allergyItem.getVtm();
            } else if (allergyItem instanceof Vmp) {
                allergyVtm = (Vtm) allergyItem.getVtm();
            } else if (allergyItem instanceof Atm) {
                allergyVtm = (Vtm) allergyItem.getVtm();
            } else {
                allergyVtm = (Vtm) allergyItem.getVtm();
            }
            if (vtm != null && allergyVtm != null && vtm.equals(allergyVtm)) {
                return item.getName() + " is not allowed as patient has allergic to " + allergyVtm.getName();
            }
        }
        return "";
    }

    public boolean hasActiveInwardMedicineOrder(PatientEncounter patientEncounter, Item item) {
        if ((((patientEncounter == null) || (patientEncounter.getId() == null)) || (item == null)) || (item.getId() == null)) {
            return false;
        }
        String jpql = ((((("SELECT COUNT(bi) FROM BillItem bi " + "WHERE bi.retired = false ") + "AND bi.bill.retired = false ") + "AND bi.bill.cancelled = false ") + "AND bi.bill.patientEncounter = :pe ") + "AND bi.item = :item ") + "AND bi.bill.billTypeAtomic IN :atomics";
        Map<String, Object> params = new HashMap<>();
        params.put("pe", patientEncounter);
        params.put("item", item);
        params.put("atomics", Arrays.asList(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE, BillTypeAtomic.REQUEST_MEDICINE_INWARD, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD));
        return billItemFacade.findLongByJpql(jpql, params) > 0;
    }

    public String getReorderWarningMessage(PatientEncounter patientEncounter, Item item) {
        if (!hasActiveInwardMedicineOrder(patientEncounter, item)) {
            return "";
        }
        return "NOTE: " + item.getName()
                + " has already been ordered earlier during this admission. "
                + "Re-ordering is allowed if clinically appropriate.";
    }

    public void addBillItemInstructions(BillItem billItem) {
        if (billItem == null) {
            return;
        }
        Item item = billItem.getItem();
        if (item == null) {
            return;
        }
        String instrcutions = item.getInstructions();
        Amp amp = null;
        Vmp vmp = null;
        Vtm vtm = null;
        if (instrcutions == null || instrcutions.trim().isEmpty()) {

            if (item instanceof Ampp) {
                Ampp ampp = (Ampp) item;
                amp = ampp.getAmp();
            } else if (item instanceof Amp) {
                amp = (Amp) item;
            }
            if (amp != null) {
                vmp = amp.getVmp();
                if (vmp != null) {
                    instrcutions = vmp.getInstructions();
                }
            }
        }
        if (instrcutions == null || instrcutions.trim().isEmpty()) {
            if (vmp != null) {
                if (vmp.getVtm() instanceof Vtm) {
                    vtm = (Vtm) vmp.getVtm();
                }
                if (vtm != null) {
                    instrcutions = vtm.getInstructions();
                }
            }

        }
        billItem.setInstructions(instrcutions);
    }

    public List<Item> findRelatedItems(Amp amp) {
        List<Item> items = new ArrayList<>();
        if (amp == null) {
            return items;
        }
        items.add(amp);
        String jpql = "select a from Ampp a where a.retired=:ret and a.amp=:amp";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("amp", amp);
        List<Ampp> ampps = amppFacade.findByJpql(jpql, params);
        if (ampps != null) {
            items.addAll(ampps);
        }
        return items;
    }

    public List<Item> findRelatedItems(Ampp ampp) {
        if (ampp == null) {
            return new ArrayList<>();
        }

        List<Item> items = findRelatedItems(ampp.getAmp());

        if (!items.contains(ampp)) {
            items.add(ampp);
        }

        return items;
    }

    public List<Item> findRelatedItems(Item item) {
        if (item == null) {
            return new ArrayList<>();
        }
        if (item instanceof Amp) {
            return findRelatedItems((Amp) item);
        }
        if (item instanceof Ampp) {
            return findRelatedItems((Ampp) item);
        }
        return new ArrayList<>();
    }

    // TODO(body: retention_calls_stubbed_member:fetchBills)
    public PharmacyBundle fetchPharmacyIncomeByBillTypeAndDiscountTypeAndAdmissionType(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPharmacyIncomeByBillTypeAndDiscountTypeAndAdmissionType — see lower::lir's module docs");
    }

    public PharmacyBundle fetchPharmacyIncomeByBillTypeAndDiscountTypeAndAdmissionTypeDto(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        PharmacyBundle bundle;
        List<BillTypeAtomic> billTypeAtomics = getPharmacyIncomeBillTypes();
        List<BillLight> pharmacyIncomeBillLights = billService.fetchBillLightsWithFinanceDetailsAndPaymentScheme(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new PharmacyBundle(pharmacyIncomeBillLights);
        bundle.generatePaymentDetailsGroupedByBillTypeAndDiscountSchemeAndAdmissionTypeDto();
        return bundle;
    }

    // TODO(body: retention_calls_stubbed_member:new PharmacyBundle)
    public PharmacyBundle fetchPharmacyIncomeByBillTypeAndDiscountTypeAndAdmissionTypeDtoForAtomics(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme, List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPharmacyIncomeByBillTypeAndDiscountTypeAndAdmissionTypeDtoForAtomics — see lower::lir's module docs");
    }

    public PharmacyBundle fetchPharmacyStockPurchaseValueByBillType(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        PharmacyBundle bundle;
        List<BillTypeAtomic> billTypeAtomics = getPharmacyPurchaseBillTypes();
        List<Bill> pharmacyIncomeBills = billService.fetchBills(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new PharmacyBundle(pharmacyIncomeBills);
        bundle.generatePharmacyPurchaseGroupedByBillType();
        return bundle;
    }

    public PharmacyBundle fetchPharmacyStockPurchaseValueByBillTypeDto(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        PharmacyBundle bundle;
        List<BillTypeAtomic> billTypeAtomics = getPharmacyPurchaseBillTypes();
        List<BillLight> pharmacyIncomeBillLights = billService.fetchBillLightsWithFinanceDetails(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new PharmacyBundle(pharmacyIncomeBillLights);
        bundle.generatePharmacyPurchaseGroupedByBillTypeDtos();
        return bundle;
    }

    public PharmacyBundle fetchPharmacyStockPurchaseValueByBillTypeDtoCompleted(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        PharmacyBundle bundle;
        List<BillTypeAtomic> billTypeAtomics = getPharmacyPurchaseBillTypes();
        List<BillLight> pharmacyIncomeBillLights = billService.fetchBillLightsWithFinanceDetailsCompleted(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new PharmacyBundle(pharmacyIncomeBillLights);
        bundle.generatePharmacyPurchaseGroupedByBillTypeDtos();
        return bundle;
    }

    // TODO(body: retention_calls_stubbed_member:new PharmacyBundle)
    public PharmacyBundle fetchPharmacyStockPurchaseValueByBillTypeDtoCompletedForAtomics(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme, List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPharmacyStockPurchaseValueByBillTypeDtoCompletedForAtomics — see lower::lir's module docs");
    }

    public PharmacyBundle fetchPharmacyTransferValueByBillType(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        PharmacyBundle bundle;
        List<BillTypeAtomic> billTypeAtomics = getPharmacyInternalTransferBillTypes();
        List<Bill> pharmacyIncomeBills = billService.fetchBills(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new PharmacyBundle(pharmacyIncomeBills);
        bundle.generatePharmacyPurchaseGroupedByBillType();
        return bundle;
    }

    public PharmacyBundle fetchPharmacyTransferValueByBillTypeDto(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        PharmacyBundle bundle;
        List<BillTypeAtomic> billTypeAtomics = getPharmacyInternalTransferBillTypes();
        List<BillLight> pharmacyIncomeBillLights = billService.fetchBillLightsWithFinanceDetails(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new PharmacyBundle(pharmacyIncomeBillLights);
        bundle.generatePharmacyPurchaseGroupedByBillTypeDtos();
        return bundle;
    }

    // TODO(body: retention_calls_stubbed_member:new PharmacyBundle)
    public PharmacyBundle fetchPharmacyTransferValueByBillTypeDtoForAtomics(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme, List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPharmacyTransferValueByBillTypeDtoForAtomics — see lower::lir's module docs");
    }

    public PharmacyBundle fetchPharmacyAdjustmentValueByBillType(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        PharmacyBundle bundle;
        List<BillTypeAtomic> billTypeAtomics = getPharmacyAdjustmentBillTypes();
        List<Bill> pharmacyIncomeBills = billService.fetchBills(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new PharmacyBundle(pharmacyIncomeBills);
        bundle.generatePharmacyPurchaseGroupedByBillType();
        return bundle;
    }

    public PharmacyBundle fetchPharmacyAdjustmentValueByBillTypeDto(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        PharmacyBundle bundle;
        List<BillTypeAtomic> billTypeAtomics = getPharmacyAdjustmentBillTypes();
        List<BillLight> pharmacyIncomeBillLights = billService.fetchBillLightsForAdjustmentsWithFinanceDetails(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new PharmacyBundle(pharmacyIncomeBillLights);
        bundle.generatePharmacyPurchaseGroupedByBillTypeDtos();
        return bundle;
    }

    // TODO(body: retention_calls_stubbed_member:new PharmacyBundle)
    public PharmacyBundle fetchPharmacyAdjustmentValueByBillTypeDtoForAtomics(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme, List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPharmacyAdjustmentValueByBillTypeDtoForAtomics — see lower::lir's module docs");
    }

    public List<BillLight> fetchPharmacyIncomeBillLightsForLevel2(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme, BillTypeAtomic billTypeAtomic) {
        if (billTypeAtomic == null) {
            return new ArrayList<>();
        }
        return billService.fetchBillLightsWithFinanceDetailsAndPaymentScheme(fromDate, toDate, institution, site, department, webUser, Arrays.asList(billTypeAtomic), admissionType, paymentScheme);
    }

    public List<BillLight> fetchPharmacyPurchaseBillLightsForLevel2(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme, BillTypeAtomic billTypeAtomic) {
        if (billTypeAtomic == null) {
            return new ArrayList<>();
        }
        return billService.fetchBillLightsWithFinanceDetailsCompleted(fromDate, toDate, institution, site, department, webUser, Arrays.asList(billTypeAtomic), admissionType, paymentScheme);
    }

    public List<BillLight> fetchPharmacyTransferBillLightsForLevel2(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme, BillTypeAtomic billTypeAtomic) {
        if (billTypeAtomic == null) {
            return new ArrayList<>();
        }
        return billService.fetchBillLightsWithFinanceDetails(fromDate, toDate, institution, site, department, webUser, Arrays.asList(billTypeAtomic), admissionType, paymentScheme);
    }

    public List<BillLight> fetchPharmacyAdjustmentBillLightsForLevel2(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme, BillTypeAtomic billTypeAtomic) {
        if (billTypeAtomic == null) {
            return new ArrayList<>();
        }
        return billService.fetchBillLightsForAdjustmentsWithFinanceDetails(fromDate, toDate, institution, site, department, webUser, Arrays.asList(billTypeAtomic), admissionType, paymentScheme);
    }

    public List<BillTypeAtomic> getPharmacyIncomeBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_RETAIL_SALE, BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED, BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS, BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER, BillTypeAtomic.PHARMACY_WHOLESALE, BillTypeAtomic.PHARMACY_WHOLESALE_CANCELLED, BillTypeAtomic.PHARMACY_WHOLESALE_PRE, BillTypeAtomic.PHARMACY_WHOLESALE_REFUND, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE_CANCELLATION, BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD, BillTypeAtomic.ACCEPT_RETURN_MEDICINE_THEATRE);
    }

    public List<BillTypeAtomic> getPharmacyF15StockMovementBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER, BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED_PRE);
    }

    public PharmacyBundle fetchPharmacyF15StockMovementBundleDto(Date fromDate, Date toDate, Institution institution, Institution site, Department department, WebUser webUser, AdmissionType admissionType, PaymentScheme paymentScheme) {
        List<BillTypeAtomic> billTypeAtomics = getPharmacyF15StockMovementBillTypes();
        List<BillLight> billLights = billService.fetchBillLightsWithFinanceDetailsAndPaymentScheme(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        PharmacyBundle bundle = new PharmacyBundle(billLights);
        bundle.generatePaymentDetailsGroupedByBillTypeAndDiscountSchemeAndAdmissionTypeDto();
        return bundle;
    }

    public List<BillTypeAtomic> getPharmacyPurchaseBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_REFUND, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_CANCELLED, BillTypeAtomic.PHARMACY_GRN, BillTypeAtomic.PHARMACY_RETURN_WITHOUT_TREASING, BillTypeAtomic.PHARMACY_GRN_RETURN, BillTypeAtomic.PHARMACY_GRN_CANCELLED);
    }

    public List<BillTypeAtomic> getPharmacyInternalTransferBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_ISSUE, BillTypeAtomic.PHARMACY_RECEIVE, BillTypeAtomic.PHARMACY_DIRECT_ISSUE, BillTypeAtomic.PHARMACY_DIRECT_ISSUE_CANCELLED, BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE, BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_CANCELLED, BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_RETURN, BillTypeAtomic.PHARMACY_ISSUE_CANCELLED, BillTypeAtomic.PHARMACY_ISSUE_RETURN, BillTypeAtomic.PHARMACY_RECEIVE_CANCELLED);
    }

    public List<BillTypeAtomic> getPharmacyAdjustmentBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_PURCHASE_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_COST_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_WHOLESALE_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL, BillTypeAtomic.PHARMACY_STOCK_EXPIRY_DATE_AJUSTMENT, BillTypeAtomic.PHARMACY_ADJUSTMENT, BillTypeAtomic.PHARMACY_ADJUSTMENT_CANCELLED);
    }

    public List<BillTypeAtomic> getOrderingOutwardBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER, BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE, BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED_PRE, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS_PREBILL, BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_ADD_TO_STOCK, BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_ADD_TO_STOCK_BATCH_BILL, BillTypeAtomic.PHARMACY_WHOLESALE_PRE, BillTypeAtomic.PHARMACY_WHOLESALE_CANCELLED, BillTypeAtomic.PHARMACY_WHOLESALE_REFUND, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN, BillTypeAtomic.WARD_MEDICINE_ADMINISTRATION_CONSUMPTION, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE_CANCELLATION, BillTypeAtomic.RETURN_MEDICINE_INWARD, BillTypeAtomic.RETURN_MEDICINE_INWARD_CANCELLATION, BillTypeAtomic.RETURN_MEDICINE_THEATRE, BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD, BillTypeAtomic.ACCEPT_RETURN_MEDICINE_THEATRE, BillTypeAtomic.PHARMACY_ISSUE, BillTypeAtomic.PHARMACY_ISSUE_CANCELLED, BillTypeAtomic.PHARMACY_ISSUE_RETURN, BillTypeAtomic.PHARMACY_DIRECT_ISSUE, BillTypeAtomic.PHARMACY_DIRECT_ISSUE_CANCELLED, BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE, BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_CANCELLED, BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_RETURN);
    }

    public List<BillTypeAtomic> getOrderingInboundBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_GRN, BillTypeAtomic.PHARMACY_GRN_CANCELLED, BillTypeAtomic.PHARMACY_GRN_RETURN, BillTypeAtomic.PHARMACY_GRN_RETURN_CANCELLATION, BillTypeAtomic.PHARMACY_GRN_REFUND, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_CANCELLED, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_REFUND, BillTypeAtomic.PHARMACY_RECEIVE, BillTypeAtomic.PHARMACY_RECEIVE_CANCELLED, BillTypeAtomic.PHARMACY_RETURN_WITHOUT_TREASING, BillTypeAtomic.PHARMACY_DONATION_BILL, BillTypeAtomic.PHARMACY_DONATION_BILL_CANCELLED, BillTypeAtomic.PHARMACY_DONATION_BILL_REFUND, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL, BillTypeAtomic.PHARMACY_STAFF_STOCK_ADJUSTMENT, BillTypeAtomic.PHARMACY_ADJUSTMENT, BillTypeAtomic.PHARMACY_ADJUSTMENT_CANCELLED);
    }

    public List<BillTypeAtomic> getOrderingStockMovingBillTypes() {
        List<BillTypeAtomic> all = new ArrayList<>(getOrderingOutwardBillTypes());
        all.addAll(getOrderingInboundBillTypes());
        return all;
    }

    public List<BillTypeAtomic> getOrderingNonStockMovingBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_RETAIL_SALE, BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER, BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED, BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS, BillTypeAtomic.PHARMACY_RETURN_ITEMS_AND_PAYMENTS_CANCELLATION, BillTypeAtomic.PHARMACY_WHOLESALE, BillTypeAtomic.PHARMACY_PURCHASE_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_COST_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_WHOLESALE_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_STOCK_EXPIRY_DATE_AJUSTMENT);
    }
}
