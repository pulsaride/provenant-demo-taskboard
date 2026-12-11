package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.CreditCompanyAllocation;
import com.divudi.domain.core.data.dto.FinalBillPrintRowDTO;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.util.InwardFinalBillTextRenderer;
import com.divudi.adapters.out.legacy.core.util.InwardFinalBillTextRenderer.Data;
import com.divudi.adapters.out.legacy.core.util.InwardFinalBillTextRenderer.Row;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.nio.charset.Charset;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.TimeZone;

@Named
@RequestScope
public class InwardRawTextFinalBillController implements Serializable {

    private static final long serialVersionUID = 1L;

    public static final String KEY_TOP_MARGIN = "Inward Raw Text Final Bill Top Margin Lines";

    public static final String KEY_LINE_WIDTH = "Inward Raw Text Final Bill Line Width";

    public static final String KEY_BOTTOM_MARGIN = "Inward Raw Text Final Bill Bottom Margin Lines";

    public static final String KEY_FORM_LENGTH = "Inward Raw Text Final Bill Form Length Lines";

    public static final String KEY_INTERIM_TITLE = "Inward Raw Text Interim Bill Title";

    private static final long DEFAULT_TOP_MARGIN = 8L;

    private static final long DEFAULT_BOTTOM_MARGIN = 3L;

    private static final long DEFAULT_FORM_LENGTH = 33L;

    private static final String DEFAULT_INTERIM_TITLE = "INTERIM BILL";

    private static final TimeZone COLOMBO = TimeZone.getTimeZone("Asia/Colombo");

    private final SessionController sessionController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final BhtSummeryController bhtSummeryController;

    private static final String KEY_SUM_PER_DOCTOR = "Display All Doctor Chargers as a One and Show Sum Value of a Doctor";

    private static final String KEY_ORGANIZED = "Organized Final Bill Charge Types";

    private static final String KEY_SEPARATE_MEDICINES = "Separate Medicines and Surgical Supplies Tab";

    public InwardRawTextFinalBillController(SessionController sessionController, ConfigOptionApplicationController configOptionApplicationController, BhtSummeryController bhtSummeryController) {
        this.sessionController = sessionController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.bhtSummeryController = bhtSummeryController;
    }

    // TODO(body: retention_calls_stubbed_member:stream)
    public void streamFinalBill(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamFinalBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:stream)
    public void streamInterimBill(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for streamInterimBill — see lower::lir's module docs");
    }

    public String previewText(Bill bill, boolean interim) {
        if (bill == null) {
            return "";
        }
        return render(bill, interim, false);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    private void stream(Bill bill, boolean interim, String fileNamePrefix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for stream — see lower::lir's module docs");
    }

    private String render(Bill bill, boolean interim, boolean emitEscP) {
        Department dept = sessionController.getDepartment();
        int topMargin = (int) (longValue(KEY_TOP_MARGIN, dept, DEFAULT_TOP_MARGIN));
        int width = InwardFinalBillTextRenderer.clampWidth(longValue(KEY_LINE_WIDTH, dept, InwardFinalBillTextRenderer.DEFAULT_WIDTH));
        int formLength = (int) (longValue(KEY_FORM_LENGTH, dept, DEFAULT_FORM_LENGTH));
        int bottomMargin = (int) (longValue(KEY_BOTTOM_MARGIN, dept, DEFAULT_BOTTOM_MARGIN));
        return InwardFinalBillTextRenderer.render(buildData(bill, interim), width, topMargin, bottomMargin, formLength, emitEscP);
    }

    // TODO(body: retention_calls_stubbed_member:newMoneyFormat)
    Data buildData(Bill bill, boolean interim) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildData — see lower::lir's module docs");
    }

    private static boolean isOneOf(InwardChargeType t, InwardChargeType... types) {
        for (InwardChargeType x : types) {
            if (x == t) {
                return true;
            }
        }
        return false;
    }

    private void addFinalBillCharges(Data d, Bill bill, DecimalFormat money) {
        List<BillItem> items = bill.getBillItems();
        boolean sumPerDoctor = configOptionApplicationController.getBooleanValueByKey(KEY_SUM_PER_DOCTOR, false);
        if (bhtSummeryController.isBundleGroupedChargeTypesOnFinalBill()) {
            for (FinalBillPrintRowDTO r : bhtSummeryController.getBundledFinalBillRows(bill)) {
                d.charges.add(new Row(r.getLabel(), money.format(r.getAmount())));
            }
            if (!sumPerDoctor) {
                for (BillItem bi : items) {
                    if (bi.getInwardChargeType() == InwardChargeType.DoctorAndNurses && bi.getAdjustedValue() != 0) {
                        d.charges.add(new Row(typeLabel(bi.getInwardChargeType()), money.format(bi.getAdjustedValue())));
                    }
                }
                for (BillItem bi : items) {
                    if (bi.getInwardChargeType() == InwardChargeType.ProfessionalCharge && hasProfessionalLine(bi)) {
                        addFeeBlock(d, bi, typeLabel(bi.getInwardChargeType()), false, money);
                    }
                }
            }
            for (BillItem bi : items) {
                if (bi.getInwardChargeType() == InwardChargeType.TechnicianAndParamedicalCharge
                        && hasProfessionalLine(bi)) {
                    addFeeBlock(d, bi, typeLabel(bi.getInwardChargeType()), false, money);
                }
            }
            if (sumPerDoctor) {
                addDoctorSummary(d, bill, typeLabel(InwardChargeType.ProfessionalCharge), money);
            }
        } else if (!configOptionApplicationController.getBooleanValueByKey(KEY_ORGANIZED, false)) {
            for (BillItem bi : items) {
                InwardChargeType t = bi.getInwardChargeType();
                if (t == InwardChargeType.ProfessionalCharge) {
                    if (hasProfessionalLine(bi)) {
                        addFeeBlock(d, bi, t.getName(), false, money);
                    }
                } else if (bi.getAdjustedValue() != 0) {
                    d.charges.add(new Row(t == null ? "" : t.getName(), money.format(bi.getAdjustedValue())));
                }
            }
        } else {
            addOrganized(d, bill, sumPerDoctor, money);
        }
    }

    private void addOrganized(Data d, Bill bill, boolean sumPerDoctor, DecimalFormat money) {
        List<BillItem> items = bill.getBillItems();
        boolean separateMedicines = configOptionApplicationController.getBooleanValueByKey(KEY_SEPARATE_MEDICINES, false);
        InwardChargeType[] early = {InwardChargeType.AdmissionFee, InwardChargeType.RoomCharges,
            InwardChargeType.NursingCharges, InwardChargeType.MOCharges, InwardChargeType.LinenCharges,
            InwardChargeType.MedicalCareICU, InwardChargeType.AdministrationCharge};
        for (InwardChargeType t : early) {
            for (BillItem bi : items) {
                if (bi.getInwardChargeType() == t && bi.getAdjustedValue() != 0) {
                    d.charges.add(new Row(t.getName(), money.format(bi.getAdjustedValue())));
                }
            }
        }
        for (BillItem bi : items) {
            InwardChargeType t = bi.getInwardChargeType();
            if (t == null || bi.getAdjustedValue() == 0
                    || isOneOf(t, InwardChargeType.RoomCharges, InwardChargeType.ProfessionalCharge,
                            InwardChargeType.DoctorAndNurses, InwardChargeType.AdmissionFee,
                            InwardChargeType.NursingCharges, InwardChargeType.MOCharges,
                            InwardChargeType.LinenCharges, InwardChargeType.MedicalCareICU,
                            InwardChargeType.AdministrationCharge, InwardChargeType.Medicine,
                            InwardChargeType.Laboratory)
                    || (t == InwardChargeType.MedicinesAndSurgicalSupplies && separateMedicines)) {
                continue;
            }
            addFeeBlock(d, bi, t.getName(), false, money);
        }
        InwardChargeType[] late = {InwardChargeType.Medicine, InwardChargeType.MedicinesAndSurgicalSupplies,
            InwardChargeType.Laboratory};
        for (InwardChargeType t : late) {
            if (t == InwardChargeType.MedicinesAndSurgicalSupplies && !separateMedicines) {
                continue;
            }
            for (BillItem bi : items) {
                if (bi.getInwardChargeType() == t && bi.getAdjustedValue() != 0) {
                    d.charges.add(new Row(t.getName(), money.format(bi.getAdjustedValue())));
                }
            }
        }
        if (sumPerDoctor) {
            addDoctorSummary(d, bill, InwardChargeType.ProfessionalCharge.getName(), money);
            return;
        }
        for (BillItem bi : items) {
            if (bi.getInwardChargeType() == InwardChargeType.DoctorAndNurses && bi.getAdjustedValue() != 0) {
                d.charges.add(new Row(bi.getInwardChargeType().getName(), money.format(bi.getAdjustedValue())));
            }
        }
        for (BillItem bi : items) {
            if (bi.getInwardChargeType() == InwardChargeType.ProfessionalCharge && hasProfessionalLine(bi)) {
                addFeeBlock(d, bi, bi.getInwardChargeType().getName(), false, money);
            }
        }
    }

    private String typeLabel(InwardChargeType type) {
        return configOptionApplicationController.getInwardChargeTypeFinalBillLabel(type);
    }

    private static boolean hasProfessionalLine(BillItem bi) {
        return (bi.getAdjustedValue() != 0) || bi.isHasFreeOfChargeProFee();
    }

    private void addDoctorSummary(Data d, Bill bill, String label, DecimalFormat money) {
        for (BillItem bi : bhtSummeryController.getSummaryOfDoctorChargers(
                bill.getBillItems(), bill.getPatientEncounter(), true)) {
            if (hasProfessionalLine(bi)) {
                addFeeBlock(d, bi, label, true, money);
            }
        }
    }

    private void addFeeBlock(Data d, BillItem bi, String label, boolean summary, DecimalFormat money) {
        List<Row> rows = new ArrayList<>();
        if (bi.getProFees() != null) {
            for (BillFee fe : bi.getProFees()) {
                boolean shown;
                double value;
                if (summary) {
                    shown = fe.getFeeAdjusted() > 0 || fe.getFeeValue() > 0 || fe.isFreeOfCharge();
                    value = fe.getFeeAdjusted() != 0 ? fe.getFeeAdjusted() : fe.getFeeValue();
                } else {
                    shown = (fe.getFeeAdjusted() != 0 || fe.isFreeOfCharge()) && fe.getBill() != null
                            && !fe.getBill().isCancelled()
                            && "class com.divudi.core.entity.BilledBill".equals(fe.getBill().getBillClass());
                    value = fe.getFeeAdjusted();
                }
                if (!shown) {
                    continue;
                }
                String name = fe.getStaff() == null || fe.getStaff().getPerson() == null ? ""
                        : fe.getStaff().getPerson().getNameWithTitle();
                if (fe.getStaff() != null && fe.getStaff().getSpeciality() != null) {
                    name = name + " (" + fe.getStaff().getSpeciality().getName() + ")";
                }
                String amount = fe.isFreeOfCharge() && fe.getFeeAdjusted() == 0
                        ? configOptionApplicationController.getShortTextValueByKey(
                                "Inward Final Bill - Label For Free Professional Fee", "Free of Charge")
                        : money.format(value);
                rows.add(Row.detail(name, amount));
            }
        }
        if (bi.getUnattributedProfessionalFeeValue() >= 0.01) {
            rows.add(Row.detail(configOptionApplicationController.getShortTextValueByKey(
                    "Inward Final Bill - Label For Other Professional Charges", "Other Professional Charges"),
                    money.format(bi.getUnattributedProfessionalFeeValue())));
        }
        if (rows.isEmpty()) {
            d.charges.add(new Row(label, money.format(bi.getAdjustedValue())));
            return;
        }
        d.charges.add(Row.heading(label));
        d.charges.addAll(rows);
        d.charges.add(Row.subtotal(money.format(bi.getAdjustedValue())));
    }

    private void addPayments(Data d, Bill bill, DecimalFormat money) {
        Map<String, Double> byMethod = new LinkedHashMap<>();
        List<Bill> paid = bhtSummeryController.getPatientPaymentBillsForFinalBill(bill);
        for (Bill b : paid) {
            if (b.getNetTotal() == 0) {
                continue;
            }
            PaymentMethod pm = b.getPaymentMethod();
            byMethod.merge(pm == null ? "Other" : pm.getLabel(), b.getNetTotal(), Double::sum);
        }
        for (Map.Entry<String, Double> e : byMethod.entrySet()) {
            d.payments.add(new Row(e.getKey(), money.format(e.getValue())));
        }
    }

    private long longValue(String key, Department dept, long def) {
        Long v = configOptionApplicationController.getLongValueByKeyForDepartment(key, dept, def);
        return v == null ? def : v;
    }
}
