package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.RequestStatus;
import com.divudi.domain.core.data.RequestType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.Request;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.CashBook;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.RequestFacade;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.service.NonCashSettlementException;

// TODO(field: ejb_reference_not_carried: drawerService: target_not_managed)
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PaymentSettlementService {

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    private RequestFacade requestFacade;

    @Autowired
    @Lazy
    private RequestService requestService;

    @Autowired
    @Lazy
    private CashbookService cashbookService;

    public static final String REQUEST_NO_PREFIX = "NCSET-";

    private static final List<PaymentMethod> NON_CASH_METHODS = Arrays.asList(
            PaymentMethod.Card,
            PaymentMethod.Cheque,
            PaymentMethod.Slip,
            PaymentMethod.ewallet,
            PaymentMethod.OnlineSettlement
    );

    public List<Department> findPendingSettlementDepartments(WebUser holder) {
        if (holder == null) {
            return new ArrayList<>();
        }
        // Note: ORDER BY p.department.name is illegal under JPA when used with DISTINCT
        // on a projection that does not include the ordered field — EclipseLink throws,
        // and paymentFacade.findObjects swallows the exception and returns null.
        // Sort in Java after the fetch.
        String jpql = "SELECT DISTINCT p.department FROM Payment p"
                + " WHERE p.paymentMethod IN :methods"
                + " AND p.paymentSettled = false"
                + " AND p.paymentSettlementBill IS NULL"
                + " AND p.handingOverStarted = false"
                + " AND p.currentHolder = :holder"
                + " AND p.cashbookEntryCompleted = true"
                + " AND p.retired = false"
                + " AND p.cancelled = false"
                + " AND p.department IS NOT NULL";
        Map<String, Object> params = new HashMap<>();
        params.put("methods", NON_CASH_METHODS);
        params.put("holder", holder);
        List<?> raw = paymentFacade.findObjects(jpql, params);
        List<Department> departments = new ArrayList<>();
        if (raw == null) {
            return departments;
        }
        for (Object o : raw) {
            if (o instanceof Department) {
                departments.add((Department) o);
            }
        }
        departments.sort(Comparator.comparing(
                Department::getName,
                Comparator.nullsLast(Comparator.naturalOrder())));
        return departments;
    }

    public List<Payment> findPendingSettlementPayments(WebUser holder, Department department) {
        if ((holder == null) || (department == null)) {
            return new ArrayList<>();
        }
        String jpql = ((((((((("SELECT p FROM Payment p" + " WHERE p.paymentMethod IN :methods") + " AND p.paymentSettled = false") + " AND p.paymentSettlementBill IS NULL") + " AND p.handingOverStarted = false") + " AND p.currentHolder = :holder") + " AND p.department = :department") + " AND p.cashbookEntryCompleted = true") + " AND p.retired = false") + " AND p.cancelled = false") + " ORDER BY p.paymentMethod, p.createdAt";
        Map<String, Object> params = new HashMap<>();
        params.put("methods", NON_CASH_METHODS);
        params.put("holder", holder);
        params.put("department", department);
        return paymentFacade.findByJpql(jpql, params);
    }

    public Bill requestSettlement(List<Payment> payments, String referenceNumber, String comments, WebUser actor) {
        if (payments == null || payments.isEmpty()) {
            throw new NonCashSettlementException("No payments selected for settlement");
        }
        if (actor == null) {
            throw new NonCashSettlementException("Actor is required");
        }

        // Re-fetch each payment from the DB inside this transaction (addresses CodeRabbit
        // concurrency concern + Codex holder-ownership concern). Validate against the
        // authoritative state, not the request-carried entities.
        List<Payment> authoritativePayments = new ArrayList<>();
        Department settlementDepartment = null;

        double total = 0.0;
        for (Payment incoming : payments) {
            if (incoming == null || incoming.getId() == null) {
                throw new NonCashSettlementException("Invalid payment in selection");
            }
            Payment p = paymentFacade.findWithLock(incoming.getId());
            if (p == null) {
                throw new NonCashSettlementException("Payment " + incoming.getId() + " not found");
            }
            if (!p.getCashbookEntryCompleted()) {
                throw new NonCashSettlementException(
                        "Payment " + p.getId() + " has no cash book entry — cannot settle"
                                + " before it has been through first handover");
            }
            if (p.isPaymentSettled()) {
                throw new NonCashSettlementException("Payment " + p.getId() + " is already settled");
            }
            if (p.getPaymentSettlementBill() != null) {
                throw new NonCashSettlementException(
                        "Payment " + p.getId() + " is already in a settlement request awaiting approval");
            }
            if (p.isHandingOverStarted()) {
                throw new NonCashSettlementException(
                        "Payment " + p.getId() + " is in a handover that has not been accepted yet — cannot settle");
            }
            if (NON_CASH_METHODS.indexOf(p.getPaymentMethod()) < 0) {
                throw new NonCashSettlementException(
                        "Payment " + p.getId() + " is not a non-cash payment — settlement does not apply");
            }
            // Holder ownership: the user submitting the settlement must currently hold each
            // payment. Guards against a race where the payment changed hands between the page
            // load and submit, or against a privileged user manipulating the form payload.
            if (p.getCurrentHolder() == null || !p.getCurrentHolder().equals(actor)) {
                throw new NonCashSettlementException(
                        "Payment " + p.getId() + " is not currently held by you — cannot settle");
            }
            if (p.getDepartment() == null) {
                throw new NonCashSettlementException(
                        "Payment " + p.getId() + " has no department — cannot settle");
            }
            if (settlementDepartment == null) {
                settlementDepartment = p.getDepartment();
            } else if (!p.getDepartment().equals(settlementDepartment)) {
                throw new NonCashSettlementException(
                        "All payments in a settlement must belong to the same department"
                                + " — payment " + p.getId() + " belongs to a different department");
            }
            authoritativePayments.add(p);
            total += p.getPaidValue();
        }

        Institution settlementInstitution = settlementDepartment.getInstitution();

        Bill settlementBill = new Bill();
        settlementBill.setBillType(BillType.PaymentSettlementBill);
        settlementBill.setBillTypeAtomic(BillTypeAtomic.PAYMENT_SETTLEMENT_BILL);
        settlementBill.setBillDate(new Date());
        settlementBill.setBillTime(new Date());
        settlementBill.setCreatedAt(new Date());
        settlementBill.setCreater(actor);
        settlementBill.setFromWebUser(actor);
        settlementBill.setFromDepartment(settlementDepartment);
        settlementBill.setFromInstitution(settlementInstitution);
        settlementBill.setDepartment(settlementDepartment);
        settlementBill.setInstitution(settlementInstitution);
        settlementBill.setReferenceNumber(referenceNumber);
        settlementBill.setComments(comments);
        settlementBill.setTotal(total);
        settlementBill.setNetTotal(total);

        String deptId = billNumberGenerator.departmentBillNumberGeneratorYearlyInNewTransaction(
                settlementDepartment, BillTypeAtomic.PAYMENT_SETTLEMENT_BILL);
        settlementBill.setDeptId(deptId);
        settlementBill.setInsId(deptId);

        billFacade.create(settlementBill);

        for (Payment p : authoritativePayments) {
            p.setPaymentSettlementBill(settlementBill);
            paymentFacade.edit(p);
        }

        Request request = new Request();
        request.setRequestType(RequestType.NON_CASH_SETTLEMENT_APPROVAL);
        request.setStatus(RequestStatus.PENDING);
        request.setBill(settlementBill);
        request.setRequester(actor);
        request.setRequestAt(new Date());
        request.setRequestReason(comments);
        request.setReferenceNumber(referenceNumber);
        request.setTargetWebUser(actor);
        request.setInstitution(settlementInstitution);
        request.setDepartment(settlementDepartment);
        requestService.save(request, actor);
        // Request ids are IDENTITY; flush so getId() is populated before building the request number.
        requestFacade.flush();
        request.setRequestNo(REQUEST_NO_PREFIX + request.getId());
        requestService.save(request, actor);

        return settlementBill;
    }

    // TODO(body: retention_calls_stubbed_member:drawerService)
    public Bill cancelSettlement(Bill settlementBill, String comments, WebUser actor) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelSettlement — see lower::lir's module docs");
    }

    public Request findPendingRequestOf(WebUser requester) {
        if (requester == null) {
            return null;
        }
        String jpql = (((("SELECT q FROM Request q" + " WHERE q.retired = false") + " AND q.requestType = :type") + " AND q.status = :status") + " AND q.requester = :requester") + " ORDER BY q.id";
        Map<String, Object> params = new HashMap<>();
        params.put("type", RequestType.NON_CASH_SETTLEMENT_APPROVAL);
        params.put("status", RequestStatus.PENDING);
        params.put("requester", requester);
        return requestFacade.findFirstByJpql(jpql, params);
    }

    public List<Request> findPendingRequestsOf(WebUser requester) {
        if (requester == null) {
            return new ArrayList<>();
        }
        String jpql = (((("SELECT q FROM Request q" + " WHERE q.retired = false") + " AND q.requestType = :type") + " AND q.status = :status") + " AND q.requester = :requester") + " ORDER BY q.id";
        Map<String, Object> params = new HashMap<>();
        params.put("type", RequestType.NON_CASH_SETTLEMENT_APPROVAL);
        params.put("status", RequestStatus.PENDING);
        params.put("requester", requester);
        return requestFacade.findByJpql(jpql, params);
    }

    public long countPendingRequests() {
        String jpql = (("SELECT COUNT(q) FROM Request q" + " WHERE q.retired = false") + " AND q.requestType = :type") + " AND q.status = :status";
        Map<String, Object> params = new HashMap<>();
        params.put("type", RequestType.NON_CASH_SETTLEMENT_APPROVAL);
        params.put("status", RequestStatus.PENDING);
        return requestFacade.findLongByJpql(jpql, params);
    }

    // TODO(body: retention_namespace_token)
    public List<Request> findRequests(RequestStatus status, Department department, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findRequests — see lower::lir's module docs");
    }

    public List<Payment> findPaymentsOfSettlementBill(Bill settlementBill) {
        if (settlementBill == null) {
            return new ArrayList<>();
        }
        String jpql = "SELECT p FROM Payment p WHERE p.paymentSettlementBill = :b ORDER BY p.paymentMethod, p.createdAt";
        Map<String, Object> params = new HashMap<>();
        params.put("b", settlementBill);
        return paymentFacade.findByJpql(jpql, params);
    }

    private Request loadPendingRequest(Long requestId) {
        if (requestId == null) {
            throw new NonCashSettlementException("Request is required");
        }
        // Row lock so concurrent approve/reject/withdraw serialise and the second sees the non-pending status.
        Request request = requestFacade.findWithLock(requestId);
        if (request == null || request.isRetired()
                || request.getRequestType() != RequestType.NON_CASH_SETTLEMENT_APPROVAL) {
            throw new NonCashSettlementException("Settlement request not found");
        }
        if (request.getStatus() != RequestStatus.PENDING && request.getStatus() != RequestStatus.UNDER_REVIEW) {
            throw new NonCashSettlementException("Request " + request.getRequestNo() + " is no longer pending");
        }
        Bill bill = request.getBill();
        if (bill == null || bill.isRetired() || bill.isCancelled() || bill.getApproveAt() != null) {
            throw new NonCashSettlementException("Request " + request.getRequestNo() + " has no pending settlement bill");
        }
        return request;
    }

    // TODO(body: retention_calls_stubbed_member:drawerService)
    public void approveSettlement(Long requestId, WebUser approver) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveSettlement — see lower::lir's module docs");
    }

    public void rejectSettlement(Long requestId, WebUser actor, String reason) {
        if (actor == null) {
            throw new NonCashSettlementException("Actor is required");
        }
        if (reason == null || reason.trim().isEmpty()) {
            throw new NonCashSettlementException("A reason is required to reject a settlement request");
        }
        Request request = loadPendingRequest(requestId);
        String blocker = NonCashSettlementRules.approvalBlocker(request.getRequester(), actor);
        if (blocker != null) {
            throw new NonCashSettlementException(blocker.replace("approve", "reject"));
        }
        releasePayments(request, actor, reason.trim());
        Date now = new Date();
        request.setRejected(true);
        request.setRejectedBy(actor);
        request.setRejectedAt(now);
        request.setRejectionReason(reason.trim());
        request.setStatus(RequestStatus.REJECTED);
        requestService.save(request, actor);
    }

    public void withdrawSettlement(Long requestId, WebUser actor) {
        if (actor == null) {
            throw new NonCashSettlementException("Actor is required");
        }
        Request request = loadPendingRequest(requestId);
        if (!actor.equals(request.getRequester())) {
            throw new NonCashSettlementException("Only the user who made the request can withdraw it");
        }
        releasePayments(request, actor, "Withdrawn by requester");
        Date now = new Date();
        request.setCancelled(true);
        request.setCancelledBy(actor);
        request.setCancelledAt(now);
        request.setCancellationReason("Withdrawn by requester");
        request.setStatus(RequestStatus.CANCELLED);
        requestService.save(request, actor);
    }

    private void releasePayments(Request request, WebUser actor, String reason) {
        Bill bill = request.getBill();
        for (Payment p : findPaymentsOfSettlementBill(bill)) {
            if (p.isPaymentSettled()) {
                continue;
            }
            p.setPaymentSettlementBill(null);
            paymentFacade.edit(p);
        }
        bill.setRetired(true);
        bill.setRetirer(actor);
        bill.setRetiredAt(new Date());
        bill.setRetireComments(reason);
        billFacade.edit(bill);
    }

    private Request findRequestOfBill(Bill bill) {
        String jpql = "SELECT q FROM Request q WHERE q.retired = false AND q.bill = :b AND q.requestType = :type ORDER BY q.id DESC";
        Map<String, Object> params = new HashMap<>();
        params.put("b", bill);
        params.put("type", RequestType.NON_CASH_SETTLEMENT_APPROVAL);
        return requestFacade.findFirstByJpql(jpql, params);
    }
}
