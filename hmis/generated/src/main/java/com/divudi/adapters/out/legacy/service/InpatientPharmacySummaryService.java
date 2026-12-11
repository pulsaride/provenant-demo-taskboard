package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.dto.InpatientPharmacyItemMovementDTO;
import com.divudi.domain.core.data.dto.InpatientPharmacyNetSummaryDTO;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InpatientPharmacySummaryService {

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    private static final List<BillTypeAtomic> DIRECT_ISSUE_TYPES = Arrays.asList(
            BillTypeAtomic.PHARMACY_DIRECT_ISSUE,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE
    );

    private static final List<BillTypeAtomic> REQUEST_ISSUE_TYPES = Arrays.asList(
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD
    );

    private static final List<BillTypeAtomic> RETURN_TYPES = Arrays.asList(
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN,
            // Porter-flow return: counted when the pharmacy accepts it (#25509).
            BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN
    );

    private static final List<BillTypeAtomic> CANCELLATION_TYPES = Arrays.asList(
            BillTypeAtomic.PHARMACY_DIRECT_ISSUE_CANCELLED,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION
    );

    public List<InpatientPharmacyItemMovementDTO> fetchItemMovements(PatientEncounter patientEncounter) {
        Map<Long, InpatientPharmacyItemMovementDTO> byItem = new LinkedHashMap<>();
        for (Object[] row : fetchRows(patientEncounter)) {
            Long itemId = (Long) row[0];
            BillTypeAtomic bta = (BillTypeAtomic) row[2];
            double qty = toDouble(row[3]);
            double value = toDouble(row[7]);
            InpatientPharmacyItemMovementDTO dto = byItem.get(itemId);
            if (dto == null) {
                dto = new InpatientPharmacyItemMovementDTO(itemId, (String) row[1]);
                byItem.put(itemId, dto);
            }
            if (DIRECT_ISSUE_TYPES.contains(bta)) {
                dto.addDirectIssue(qty, value);
            } else if (REQUEST_ISSUE_TYPES.contains(bta)) {
                dto.addRequestIssue(qty, value);
            } else if (RETURN_TYPES.contains(bta)) {
                dto.addReturn(qty, value);
            } else if (CANCELLATION_TYPES.contains(bta)) {
                dto.addCancelled(qty, value);
            }
        }
        return new ArrayList<>(byItem.values());
    }

    public List<InpatientPharmacyNetSummaryDTO> fetchNetSummary(PatientEncounter patientEncounter) {
        Map<Long, InpatientPharmacyNetSummaryDTO> byItem = new LinkedHashMap<>();
        for (Object[] row : fetchRows(patientEncounter)) {
            Long itemId = (Long) row[0];
            double sign = signOf((BillTypeAtomic) row[2]);
            InpatientPharmacyNetSummaryDTO dto = byItem.get(itemId);
            if (dto == null) {
                dto = new InpatientPharmacyNetSummaryDTO(itemId, (String) row[1], 0.0, 0.0, 0.0, 0.0, 0.0);
                byItem.put(itemId, dto);
            }
            dto.setNetQty(dto.getNetQty() + sign * toDouble(row[3]));
            dto.setNetGrossValue(dto.getNetGrossValue() + sign * toDouble(row[4]));
            dto.setNetDiscount(dto.getNetDiscount() + sign * toDouble(row[5]));
            dto.setNetServiceCharge(dto.getNetServiceCharge() + sign * toDouble(row[6]));
            dto.setNetValue(dto.getNetValue() + sign * toDouble(row[7]));
        }
        return new ArrayList<>(byItem.values());
    }

    private double signOf(BillTypeAtomic bta) {
        if (DIRECT_ISSUE_TYPES.contains(bta) || REQUEST_ISSUE_TYPES.contains(bta)) {
            return 1.0;
        }
        return -1.0;
    }

    private List<Object[]> fetchRows(PatientEncounter patientEncounter) {
        if (patientEncounter == null) {
            return new ArrayList<>();
        }
        List<BillTypeAtomic> billTypes = new ArrayList<>();
        billTypes.addAll(DIRECT_ISSUE_TYPES);
        billTypes.addAll(REQUEST_ISSUE_TYPES);
        billTypes.addAll(RETURN_TYPES);
        billTypes.addAll(CANCELLATION_TYPES);

        String jpql = "SELECT bi.item.id, bi.item.name, bi.bill.billTypeAtomic, "
                + "SUM(ABS(pbi.qty)), "
                + "SUM(ABS(bi.grossValue)), "
                + "SUM(ABS(bi.discount)), "
                + "SUM(ABS(bi.marginValue)), "
                + "SUM(ABS(bi.netValue)) "
                + "FROM BillItem bi LEFT JOIN bi.pharmaceuticalBillItem pbi "
                + "WHERE bi.bill.patientEncounter = :patientEncounter "
                + "AND bi.bill.billTypeAtomic IN :billTypes "
                + "AND bi.retired = FALSE "
                + "AND bi.bill.retired = FALSE "
                + "GROUP BY bi.item.id, bi.item.name, bi.bill.billTypeAtomic "
                + "ORDER BY bi.item.name";

        Map<String, Object> params = new HashMap<>();
        params.put("patientEncounter", patientEncounter);
        params.put("billTypes", billTypes);

        List<Object[]> rows = billItemFacade.findObjectArrayByJpql(jpql, params, null);
        return rows != null ? rows : new ArrayList<>();
    }

    private double toDouble(Object o) {
        return o instanceof Number ? ((Number) o).doubleValue() : 0.0;
    }
}
