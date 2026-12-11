package com.divudi.adapters.out.legacy.service.pharmacy;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PurchaseOrderOpenItemService {

    private static final int MAX_RESULTS_PER_QUERY = 5;

    private static final int MAX_ITEM_NAMES = 10;

    private static final List<BillTypeAtomic> GRN_BILL_TYPES = Arrays.asList(
            BillTypeAtomic.PHARMACY_GRN,
            BillTypeAtomic.PHARMACY_GRN_PRE);

    private static final String NOT_FULLY_RECEIVED = " and (select coalesce(sum(abs(g.pharmaceuticalBillItem.qty) + abs(g.pharmaceuticalBillItem.freeQty)), 0) "
            + "        from BillItem g "
            + "        where g.referanceBillItem = bi "
            + "          and g.retired = false "
            + "          and g.bill.retired = false "
            + "          and g.bill.cancelled = false "
            + "          and g.bill.billTypeAtomic in :grnTypes) "
            + "      < (abs(bi.pharmaceuticalBillItem.qty) + abs(bi.pharmaceuticalBillItem.freeQty)) ";

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    // TODO(body: retention_calls_stubbed_member:findApprovedOpenPurchaseOrderNumbers)
    public List<String> findOpenPurchaseOrderNumbersForItem(Item item, Institution institution, Long excludeRequestBillId, Long excludeApprovalBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findOpenPurchaseOrderNumbersForItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findApprovedOpenItemNames)
    public List<String> findItemNamesOnOpenPurchaseOrders(List<Item> items, Institution institution, Long excludeRequestBillId, Long excludeApprovalBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findItemNamesOnOpenPurchaseOrders — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findStringListByJpql)
    private List<String> findApprovedOpenPurchaseOrderNumbers(Item item, Institution institution, Long excludeApprovalBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findApprovedOpenPurchaseOrderNumbers — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findStringListByJpql)
    private List<String> findApprovedOpenItemNames(List<Item> items, Institution institution, Long excludeApprovalBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findApprovedOpenItemNames — see lower::lir's module docs");
    }

    private void appendExcludedApprovalBill(StringBuilder jpql, Map<String, Object> params, Long excludeApprovalBillId) {
        if (excludeApprovalBillId != null) {
            jpql.append(" and bi.bill.id <> :excludeApprovalBillId ");
            params.put("excludeApprovalBillId", excludeApprovalBillId);
        }
    }

    private String approvedOpenConditions() {
        return (((" and bi.retired = false " + " and bi.bill.retired = false ") + " and bi.bill.cancelled = false ") + " and bi.bill.billClosed = false ") + " and bi.bill.institution = :ins ";
    }

    private Map<String, Object> approvedOpenParams(Institution institution) {
        Map<String, Object> params = new HashMap<>();
        params.put("approvalType", BillTypeAtomic.PHARMACY_ORDER_APPROVAL);
        params.put("ins", institution);
        params.put("grnTypes", GRN_BILL_TYPES);
        return params;
    }

    // TODO(body: retention_calls_stubbed_member:findStringListByJpql)
    private List<String> findFinalizedNotApprovedPurchaseOrderNumbers(Item item, Institution institution, Long excludeBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findFinalizedNotApprovedPurchaseOrderNumbers — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findStringListByJpql)
    private List<String> findFinalizedNotApprovedItemNames(List<Item> items, Institution institution, Long excludeBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findFinalizedNotApprovedItemNames — see lower::lir's module docs");
    }

    private String finalizedNotApprovedConditions() {
        return ((((" where bi.bill.billTypeAtomic = :requestType " + " and bi.retired = false ") + " and bi.bill.retired = false ") + " and bi.bill.cancelled = false ") + " and bi.bill.referenceBill is null ") + " and bi.bill.institution = :ins ";
    }

    private Map<String, Object> finalizedNotApprovedParams(Institution institution) {
        Map<String, Object> params = new HashMap<>();
        params.put("requestType", BillTypeAtomic.PHARMACY_ORDER);
        params.put("ins", institution);
        return params;
    }

    private void appendExcludedBill(StringBuilder jpql, Map<String, Object> params, Long excludeBillId) {
        if (excludeBillId != null) {
            jpql.append(" and bi.bill.id <> :excludeBillId ");
            params.put("excludeBillId", excludeBillId);
        }
    }

    private void addAll(List<String> target, List<String> found) {
        if (found == null) {
            return;
        }
        for (String value : found) {
            if (value != null && !value.trim().isEmpty() && !target.contains(value)) {
                target.add(value);
            }
        }
    }

    private List<String> capped(List<String> list, int max) {
        if (list == null) {
            return new ArrayList<>();
        }
        if (list.size() > max) {
            return new ArrayList<>(list.subList(0, max));
        }
        return list;
    }
}
