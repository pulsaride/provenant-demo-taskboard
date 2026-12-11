package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import static com.divudi.core.data.BillTypeAtomic.OPD_BILL_WITH_PAYMENT;
import static com.divudi.domain.core.data.RequestType.PETTYCASH_APROVEL;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.PettyCashType;
import com.divudi.domain.core.data.RequestStatus;
import com.divudi.domain.core.data.RequestType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Request;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.RequestFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.RequestService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.PettyCashBillController;

// TODO(field: ejb_reference_not_carried: drawerService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class RequestController implements Serializable {

    public RequestController() {
    }

    @Autowired
    @Lazy
    private RequestFacade requestFacade;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberGenerator;

    @Inject
    SessionController sessionController;

    @Inject
    BillController billController;

    @Inject
    RequestService requestService;

    @Inject
    WebUserController webUserController;

    private static final long serialVersionUID = 1L;

    private Patient patient;

    private Bill batchBill;

    private List<Bill> bills;

    private String comment;

    private boolean printPreview;

    private Date fromDate;

    private Date toDate;

    private List<Request> requests;

    private Request currentRequest;

    private String billNo;

    private String bhtNo;

    private String requestNo;

    private RequestType requestType;

    private RequestStatus status;

    private String visitType;

    private PatientEncounter patientEncounter;

    private PettyCashType pettyCashPayeeType;

    private String pettyCashFinancialYear;

    private String pettyCashReceiptNo;

    @Inject
    PettyCashBillController pettyCashBillController;

    @Inject
    DrawerController drawerController;

    public String navigateToSearchRequest() {
        requests = new ArrayList<>();
        return "/common/request/view_request?faces-redirect=true";
    }

    public String navigateToPendingPettyCashRequests() {
        requestType = null;
        List<RequestType> types = new ArrayList<>();
        types.add(RequestType.PETTYCASH_APROVEL);
        types.add(RequestType.PETTYCASH_CANCELLATION);
        status = null;
        List<RequestStatus> sts = new ArrayList<>();
        sts.add(RequestStatus.PENDING);
        sts.add(RequestStatus.UNDER_REVIEW);
        fromDate = null;
        toDate = null;
        requests = new ArrayList<>();
        requests = requestService.fillAllRequest(fromDate, toDate, billNo, bhtNo, requestNo, types, sts, null);
        return "/common/request/view_request?faces-redirect=true";
    }

    public long getPendingPettyCashApprovalCount() {
        String jpql = "SELECT COUNT(r) FROM Request r"
                + " WHERE r.retired = :ret"
                + " AND r.requestType = :type"
                + " AND r.status IN :statuses";
        java.util.Map<String, Object> params = new java.util.HashMap<>();
        params.put("ret", false);
        params.put("type", RequestType.PETTYCASH_APROVEL);
        params.put("statuses", java.util.Arrays.asList(RequestStatus.PENDING, RequestStatus.UNDER_REVIEW));
        return requestFacade.findLongByJpql(jpql, params);
    }

    // TODO(body: retained_name_unbound)
    public String navigateToBackSearchBillList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToBackSearchBillList — see lower::lir's module docs");
    }

    public String navigateToBackSearchRequest() {
        return "/common/request/view_request?faces-redirect=true";
    }

    public String navigateToDrawerAdjustmentApproveByBill(Bill billParam) {
        if (billParam == null) {
            JsfUtil.addErrorMessage("No bill selected.");
            return null;
        }
        if (!webUserController.hasPrivilege("DrawerAdjustmentRequestApproval")) {
            JsfUtil.addErrorMessage("You are not authorized to approve drawer adjustment requests.");
            return null;
        }
        Map<String, Object> params = new java.util.HashMap<>();
        params.put("bill", billParam);
        params.put("type", RequestType.DRAWER_ADJUSTMENT);
        String jpql = "SELECT r FROM Request r WHERE r.bill = :bill AND r.requestType = :type ORDER BY r.id DESC";
        List<Request> found = requestFacade.findByJpql(jpql, params);
        if (found == null || found.isEmpty()) {
            JsfUtil.addErrorMessage("No drawer adjustment request found for this bill.");
            return null;
        }
        currentRequest = found.get(0);
        return "/cashier/drawer_adjustment_approve?faces-redirect=true";
    }

    public String navigateToCreateRequest(Bill bill) {
        if (bill == null || bill.getId() == null) {
            JsfUtil.addErrorMessage("Bill not found for request Cancel");
            return "";
        }

        if (bill.getDepartment() == null || bill.getDepartment().getId() == null || sessionController.getDepartment() == null || sessionController.getDepartment().getId() == null) {
            JsfUtil.addErrorMessage("Department information missing.");
            return "";
        }

        if (!bill.getDepartment().getId().equals(sessionController.getDepartment().getId())) {
            JsfUtil.addErrorMessage("You must log in to " + bill.getDepartment().getName() + " to cancel this bill.");
            return "";
        }

        String navigation = "";
        Bill originalBill = billFacade.find(bill.getId());

        Request req = requestService.findRequest(originalBill);

        if (req != null) {
            JsfUtil.addErrorMessage("There is already a " + req.getRequestType().getDisplayName() + " requesr for this bill.");
            return "";
        } else {
            printPreview = false;
            bills = new ArrayList<>();

            switch (originalBill.getBillTypeAtomic()) {
                case OPD_BATCH_BILL_WITH_PAYMENT:
                    setBatchBill(originalBill);
                    bills = billController.billsOfBatchBill(batchBill);
                    patient = batchBill.getPatient();
                    comment = null;

                    navigation = "/common/request/opd_bill_cancel_request?faces-redirect=true";
                    break;
                case OPD_BILL_WITH_PAYMENT:
                    navigation = "";
                    break;
                case CC_BILL:
                    patient = bill.getPatient();
                    setBatchBill(originalBill);
                    comment = null;
                    navigation = "/common/request/cc_bill_cancel_request?faces-redirect=true";
                    break;
                case INWARD_SERVICE_BILL:
                    setBatchBill(originalBill);
                    bills.add(originalBill);
                    patient = originalBill.getPatient();
                    patientEncounter = originalBill.getPatientEncounter();
                    comment = null;
                    navigation = "/common/request/inward_bill_cancel_request?faces-redirect=true";
                    break;
                default:
                    navigation = "";
            }
        }
        return navigation;
    }

    // TODO(body: retained_name_unbound)
    public String navigateToApproveRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToApproveRequest — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public String navigateToCancelRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCancelRequest — see lower::lir's module docs");
    }

    public void makeNull() {
        patient = null;
        batchBill = null;
        bills = null;
        comment = null;
        printPreview = false;
        requests = null;
        billNo = null;
        bhtNo = null;
        requestNo = null;
        requestType = null;
        status = null;
        patientEncounter = null;
    }

    public void createRequestforOPDBatchBill() {
        if (batchBill == null) {
            JsfUtil.addErrorMessage("Bill not found for Create Request ");
            return;
        }
        if (comment == null || comment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Comment is mandatory.");
            return;
        }

        if (batchBill.getDepartment() == null || batchBill.getDepartment().getId() == null || sessionController.getDepartment() == null || sessionController.getDepartment().getId() == null) {
            JsfUtil.addErrorMessage("Department information missing.");
            return;
        }

        if (!batchBill.getDepartment().getId().equals(sessionController.getDepartment().getId())) {
            JsfUtil.addErrorMessage("You must log in to " + batchBill.getDepartment().getName() + " to cancel this bill.");
            return;
        }

        Request req = requestService.findRequest(batchBill);

        if (req != null) {
            JsfUtil.addErrorMessage("There is already a " + req.getRequestType().getDisplayName() + " requesr for this bill.");
            return;
        } else {
            for (Bill b : bills) {
                if (b.getCurrentRequest() != null) {
                    JsfUtil.addErrorMessage("There is already a " + b.getCurrentRequest().getRequestType().getDisplayName() + " requesr for this bill.");
                    return;
                }
            }

            Request newlyRequest = new Request();

            newlyRequest.setBill(batchBill);
            newlyRequest.setRequester(sessionController.getLoggedUser());
            newlyRequest.setRequestAt(new Date());
            newlyRequest.setRequestReason(comment);
            newlyRequest.setRequestType(RequestType.BILL_CANCELLATION);
            newlyRequest.setStatus(RequestStatus.PENDING);

            newlyRequest.setInstitution(sessionController.getInstitution());
            newlyRequest.setDepartment(sessionController.getDepartment());

            String reqNo = billNumberGenerator.departmentRequestNumberGeneratorYearly(sessionController.getDepartment(), RequestType.BILL_CANCELLATION);
            newlyRequest.setRequestNo(reqNo);

            requestService.save(newlyRequest, sessionController.getLoggedUser());

            //Update Batch Bill
            batchBill.setCurrentRequest(newlyRequest);
            billFacade.edit(batchBill);

            //Update Induvidual Bills of Batch Bil
            for (Bill b : bills) {
                b.setCurrentRequest(newlyRequest);
                billFacade.edit(b);
            }
            setCurrentRequest(newlyRequest);
        }
        printPreview = true;
    }

    public void createRequestforCCBill() {
        if (batchBill == null) {
            JsfUtil.addErrorMessage("Bill not found for Create Request ");
            return;
        }
        if (comment == null || comment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Comment is mandatory.");
            return;
        }

        if (!batchBill.getDepartment().getId().equals(sessionController.getDepartment().getId())) {
            JsfUtil.addErrorMessage("You must log in to " + batchBill.getDepartment().getName() + " to cancel this bill.");
            return;
        }

        Request req = requestService.findRequest(batchBill);

        if (req != null) {
            JsfUtil.addErrorMessage("There is already a " + req.getRequestType().getDisplayName() + " request for this bill.");
            return;
        } else {
            Request newlyRequest = new Request();

            newlyRequest.setBill(batchBill);
            newlyRequest.setRequester(sessionController.getLoggedUser());
            newlyRequest.setRequestAt(new Date());
            newlyRequest.setRequestReason(comment);
            newlyRequest.setRequestType(RequestType.BILL_CANCELLATION);
            newlyRequest.setStatus(RequestStatus.PENDING);

            newlyRequest.setInstitution(sessionController.getInstitution());
            newlyRequest.setDepartment(sessionController.getDepartment());

            String reqNo = billNumberGenerator.departmentRequestNumberGeneratorYearly(sessionController.getDepartment(), RequestType.BILL_CANCELLATION);
            newlyRequest.setRequestNo(reqNo);

            requestService.save(newlyRequest, sessionController.getLoggedUser());

            //Update Batch Bill
            batchBill.setCurrentRequest(newlyRequest);
            billFacade.edit(batchBill);

            setCurrentRequest(newlyRequest);
        }
        printPreview = true;
    }

    public void createRequestforPettyCashBillCancellation(Bill pettyCashBill) {
        if (pettyCashBill == null) {
            JsfUtil.addErrorMessage("Bill not found for Create Request ");
            return;
        }
        if (comment == null || comment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Comment is mandatory.");
            return;
        }

        if (!pettyCashBill.getDepartment().getId().equals(sessionController.getDepartment().getId())) {
            JsfUtil.addErrorMessage("You must log in to " + pettyCashBill.getDepartment().getName() + " to cancel this bill.");
            return;
        }

        Request req = requestService.findRequest(pettyCashBill);

        if (req != null) {
            JsfUtil.addErrorMessage("There is already a " + req.getRequestType().getDisplayName() + " requesr for this bill.");
            return;
        } else {

            Request newlyRequest = new Request();

            newlyRequest.setBill(pettyCashBill);
            newlyRequest.setRequester(sessionController.getLoggedUser());
            newlyRequest.setRequestAt(new Date());
            newlyRequest.setRequestReason(comment);
            newlyRequest.setRequestType(RequestType.PETTYCASH_CANCELLATION);
            newlyRequest.setStatus(RequestStatus.PENDING);

            newlyRequest.setInstitution(sessionController.getInstitution());
            newlyRequest.setDepartment(sessionController.getDepartment());

            String reqNo = billNumberGenerator.departmentRequestNumberGeneratorYearly(sessionController.getDepartment(), RequestType.PETTYCASH_CANCELLATION);
            newlyRequest.setRequestNo(reqNo);

            requestService.save(newlyRequest, sessionController.getLoggedUser());

            //Update PettyCash Bill
            pettyCashBill.setCurrentRequest(newlyRequest);
            billFacade.edit(pettyCashBill);

            setCurrentRequest(newlyRequest);
        }
        printPreview = true;
    }

    public void createRequestForPharmacyRetailSaleReturn(Bill saleBill) {
        if (saleBill == null) {
            JsfUtil.addErrorMessage("Bill not found for Create Request");
            return;
        }
        if ((comment == null) || comment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a comment explaining the return request.");
            return;
        }
        Request existing = requestService.findActiveRequestByBillAndType(saleBill, RequestType.PHARMACY_RETAIL_SALE_RETURN_APPROVAL);
        if (existing != null) {
            JsfUtil.addErrorMessage("There is already a pending or approved return request for this bill.");
            return;
        }
        Request newlyRequest = new Request();
        newlyRequest.setBill(saleBill);
        newlyRequest.setRequester(sessionController.getLoggedUser());
        newlyRequest.setRequestAt(new Date());
        newlyRequest.setRequestReason(comment);
        newlyRequest.setRequestType(RequestType.PHARMACY_RETAIL_SALE_RETURN_APPROVAL);
        newlyRequest.setStatus(RequestStatus.PENDING);
        newlyRequest.setInstitution(sessionController.getInstitution());
        newlyRequest.setDepartment(sessionController.getDepartment());
        String reqNo = billNumberGenerator.departmentRequestNumberGeneratorYearly(sessionController.getDepartment(), RequestType.PHARMACY_RETAIL_SALE_RETURN_APPROVAL);
        newlyRequest.setRequestNo(reqNo);
        requestService.save(newlyRequest, sessionController.getLoggedUser());
        saleBill.setCurrentRequest(newlyRequest);
        billFacade.edit(saleBill);
        comment = null;
        JsfUtil.addSuccessMessage("Approval request submitted.");
    }

    public void createRequestForPharmacyRetailSaleReturnById(Long saleBillId) {
        if (saleBillId == null) {
            JsfUtil.addErrorMessage("No Bill ID provided.");
            return;
        }
        createRequestForPharmacyRetailSaleReturn(billFacade.find(saleBillId));
    }

    public void createRequestforInpatientServiceBill() {
        if (batchBill == null) {
            JsfUtil.addErrorMessage("Bill not found for Create Request ");
            return;
        }
        if (comment == null || comment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Comment is mandatory.");
            return;
        }

        if (batchBill.getDepartment() == null || batchBill.getDepartment().getId() == null || sessionController.getDepartment() == null || sessionController.getDepartment().getId() == null) {
            JsfUtil.addErrorMessage("Department information missing.");
            return;
        }

        if (!batchBill.getDepartment().getId().equals(sessionController.getDepartment().getId())) {
            JsfUtil.addErrorMessage("You must log in to " + batchBill.getDepartment().getName() + " to cancel this bill.");
            return;
        }

        Request req = requestService.findRequest(batchBill);

        if (req != null) {
            JsfUtil.addErrorMessage("There is already a " + req.getRequestType().getDisplayName() + " requesr for this bill.");
            return;
        } else {

            Request newlyRequest = new Request();

            newlyRequest.setBill(batchBill);
            newlyRequest.setRequester(sessionController.getLoggedUser());
            newlyRequest.setRequestAt(new Date());
            newlyRequest.setRequestReason(comment);
            newlyRequest.setRequestType(RequestType.BILL_CANCELLATION);
            newlyRequest.setStatus(RequestStatus.PENDING);

            newlyRequest.setInstitution(sessionController.getInstitution());
            newlyRequest.setDepartment(sessionController.getDepartment());

            String reqNo = billNumberGenerator.departmentRequestNumberGeneratorYearly(sessionController.getDepartment(), RequestType.BILL_CANCELLATION);
            newlyRequest.setRequestNo(reqNo);

            requestService.save(newlyRequest, sessionController.getLoggedUser());

            //Update Batch Bill
            batchBill.setCurrentRequest(newlyRequest);
            billFacade.edit(batchBill);

            setCurrentRequest(newlyRequest);
        }

        printPreview = true;
    }

    public void searchRequest() {
        requests = new ArrayList<>();
        requests = requestService.fillAllRequest(fromDate, toDate, billNo, bhtNo, requestNo, requestType, status, null, visitType);
    }

    public void approveRequest() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Request not found for approval");
            return;
        }

        if (!webUserController.hasPrivilege("BillCancelRequestApproval")) {
            JsfUtil.addErrorMessage("You have not authorize to Approval this.");
            return;
        }

        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request Cancel");
            return;
        }

        currentRequest.setApproved(true);
        currentRequest.setApprovedAt(new Date());
        currentRequest.setApprovedBy(sessionController.getLoggedUser());
        currentRequest.setStatus(RequestStatus.APPROVED);
        requestService.save(currentRequest, sessionController.getLoggedUser());

        JsfUtil.addSuccessMessage("Successfully Approved");
    }

    // TODO(body: retention_calls_stubbed_member:settleBill)
    public String approvePettyCashRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approvePettyCashRequest — see lower::lir's module docs");
    }

    public void approvePettyCashCancellationRequest() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Request not found for approval");
            return;
        }
        if (currentRequest.getStatus() == RequestStatus.APPROVED) {
            JsfUtil.addErrorMessage("This Request is Already Approval");
            return;
        }
        if (currentRequest.getStatus() == RequestStatus.REJECTED) {
            JsfUtil.addErrorMessage("This Request is Already Rejected");
            return;
        }
        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request Cancel");
            return;
        }
        if (currentRequest.getBill().getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Select the PaymentMethod");
            return;
        }
        currentRequest.setApproved(true);
        currentRequest.setApprovedAt(new Date());
        currentRequest.setApprovedBy(sessionController.getLoggedUser());
        currentRequest.setStatus(RequestStatus.APPROVED);
        requestService.save(currentRequest, sessionController.getLoggedUser());
        JsfUtil.addSuccessMessage("Successfully Approve");
    }

    public void approvePharmacyRetailSaleReturnRequest() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Request not found for approval");
            return;
        }

        if (currentRequest.getRequestType() != RequestType.PHARMACY_RETAIL_SALE_RETURN_APPROVAL) {
            JsfUtil.addErrorMessage("Invalid request type for pharmacy retail sale return approval.");
            return;
        }

        if (currentRequest.getStatus() != RequestStatus.PENDING && currentRequest.getStatus() != RequestStatus.UNDER_REVIEW) {
            JsfUtil.addErrorMessage("Only pending or under-review requests can be approved.");
            return;
        }

        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request");
            return;
        }

        if (!webUserController.hasPrivilege("PharmacyRetailSaleReturnApproval")) {
            JsfUtil.addErrorMessage("You are not authorized to approve this request.");
            return;
        }

        currentRequest.setApproved(true);
        currentRequest.setApprovedAt(new Date());
        currentRequest.setApprovedBy(sessionController.getLoggedUser());
        currentRequest.setStatus(RequestStatus.APPROVED);
        requestService.save(currentRequest, sessionController.getLoggedUser());

        JsfUtil.addSuccessMessage("Successfully Approved");
    }

    public void approvePharmacyStockQtyAdjustmentRequest() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Request not found for approval");
            return;
        }

        if (currentRequest.getRequestType() != RequestType.PHARMACY_STOCK_QTY_ADJUSTMENT_APPROVAL) {
            JsfUtil.addErrorMessage("Invalid request type for pharmacy stock quantity adjustment approval.");
            return;
        }

        if (currentRequest.getStatus() != RequestStatus.PENDING && currentRequest.getStatus() != RequestStatus.UNDER_REVIEW) {
            JsfUtil.addErrorMessage("Only pending or under-review requests can be approved.");
            return;
        }

        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request");
            return;
        }

        if (!webUserController.hasPrivilege("PharmacyStockAdjustmentApproval")) {
            JsfUtil.addErrorMessage("You are not authorized to approve this request.");
            return;
        }

        currentRequest.setApproved(true);
        currentRequest.setApprovedAt(new Date());
        currentRequest.setApprovedBy(sessionController.getLoggedUser());
        currentRequest.setStatus(RequestStatus.APPROVED);
        requestService.save(currentRequest, sessionController.getLoggedUser());

        JsfUtil.addSuccessMessage("Successfully Approved");
    }

    public void approvePharmacyPriceAdjustmentRequest() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Request not found for approval");
            return;
        }

        if (currentRequest.getRequestType() != RequestType.PHARMACY_PRICE_ADJUSTMENT_APPROVAL) {
            JsfUtil.addErrorMessage("Invalid request type for pharmacy price adjustment approval.");
            return;
        }

        if (currentRequest.getStatus() != RequestStatus.PENDING && currentRequest.getStatus() != RequestStatus.UNDER_REVIEW) {
            JsfUtil.addErrorMessage("Only pending or under-review requests can be approved.");
            return;
        }

        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request");
            return;
        }

        if (!webUserController.hasPrivilege("PharmacyPriceAdjustmentApproval")) {
            JsfUtil.addErrorMessage("You are not authorized to approve this request.");
            return;
        }

        currentRequest.setApproved(true);
        currentRequest.setApprovedAt(new Date());
        currentRequest.setApprovedBy(sessionController.getLoggedUser());
        currentRequest.setStatus(RequestStatus.APPROVED);
        requestService.save(currentRequest, sessionController.getLoggedUser());

        JsfUtil.addSuccessMessage("Successfully Approved");
    }

    public void approvePharmacyExpiryDateAdjustmentRequest() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Request not found for approval");
            return;
        }

        if (currentRequest.getRequestType() != RequestType.PHARMACY_EXPIRY_DATE_ADJUSTMENT_APPROVAL) {
            JsfUtil.addErrorMessage("Invalid request type for pharmacy expiry date adjustment approval.");
            return;
        }

        if (currentRequest.getStatus() != RequestStatus.PENDING && currentRequest.getStatus() != RequestStatus.UNDER_REVIEW) {
            JsfUtil.addErrorMessage("Only pending or under-review requests can be approved.");
            return;
        }

        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request");
            return;
        }

        if (!webUserController.hasPrivilege("PharmacyExpiryDateAdjustmentApproval")) {
            JsfUtil.addErrorMessage("You are not authorized to approve this request.");
            return;
        }

        currentRequest.setApproved(true);
        currentRequest.setApprovedAt(new Date());
        currentRequest.setApprovedBy(sessionController.getLoggedUser());
        currentRequest.setStatus(RequestStatus.APPROVED);
        requestService.save(currentRequest, sessionController.getLoggedUser());

        JsfUtil.addSuccessMessage("Successfully Approved");
    }

    // TODO(body: retention_calls_stubbed_member:drawerService)
    public void approveDrawerAdjustmentRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveDrawerAdjustmentRequest — see lower::lir's module docs");
    }

    public void cancelApprovel() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Not found for a request for Approvel");
            return;
        }

        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request Cancel");
            return;
        }

        if (currentRequest.getStatus() != RequestStatus.APPROVED) {
            JsfUtil.addErrorMessage("Can't Cancel Approvel");
            return;
        }

        if (currentRequest.getRequestType() == RequestType.BILL_CANCELLATION) {
            if (!webUserController.hasPrivilege("BillCancelRequestApproval")) {
                JsfUtil.addErrorMessage("You have not authorize to Approval this.");
                return;
            }
        } else if (currentRequest.getRequestType() == RequestType.PETTYCASH_CANCELLATION) {
            if (!webUserController.hasPrivilege("PettyCashCancellationApproval")) {
                JsfUtil.addErrorMessage("You have not authorize to Approval this.");
                return;
            }
        }

        currentRequest.setApproved(false);
        currentRequest.setApprovedAt(null);
        currentRequest.setApprovedBy(null);
        currentRequest.setStatus(RequestStatus.UNDER_REVIEW);
        requestService.save(currentRequest, sessionController.getLoggedUser());

        JsfUtil.addSuccessMessage("Approval cancelled");
    }

    public void rejectRequest() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Not found for a request for Approvel");
            return;
        }
        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request Cancel");
            return;
        }

        if (comment == null || comment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Comment is Missing");
            return;
        }

        boolean canReject;
        if (currentRequest.getRequestType() == RequestType.DRAWER_ADJUSTMENT) {
            canReject = webUserController.hasPrivilege("DrawerAdjustmentRequestApproval");
        } else if (currentRequest.getRequestType() == RequestType.PETTYCASH_APROVEL) {
            canReject = true;
        } else if (currentRequest.getRequestType() == RequestType.PETTYCASH_CANCELLATION) {
            canReject = webUserController.hasPrivilege("PettyCashCancellationApproval");
        } else if (currentRequest.getRequestType() == RequestType.PHARMACY_RETAIL_SALE_RETURN_APPROVAL) {
            canReject = webUserController.hasPrivilege("PharmacyRetailSaleReturnApproval");
        } else if (currentRequest.getRequestType() == RequestType.PHARMACY_STOCK_QTY_ADJUSTMENT_APPROVAL) {
            canReject = webUserController.hasPrivilege("PharmacyStockAdjustmentApproval");
        } else if (currentRequest.getRequestType() == RequestType.PHARMACY_PRICE_ADJUSTMENT_APPROVAL) {
            canReject = webUserController.hasPrivilege("PharmacyPriceAdjustmentApproval");
        } else if (currentRequest.getRequestType() == RequestType.PHARMACY_EXPIRY_DATE_ADJUSTMENT_APPROVAL) {
            canReject = webUserController.hasPrivilege("PharmacyExpiryDateAdjustmentApproval");
        } else {
            canReject = webUserController.hasPrivilege("BillCancelRequestApproval");
        }
        if (!canReject) {
            JsfUtil.addErrorMessage("You have not authorize to Cancel this.");
            return;
        }

        currentRequest.setRejected(true);
        currentRequest.setRejectedAt(new Date());
        currentRequest.setRejectedBy(sessionController.getLoggedUser());
        currentRequest.setRejectionReason(comment);
        currentRequest.setStatus(RequestStatus.REJECTED);
        requestService.save(currentRequest, sessionController.getLoggedUser());

        if (currentRequest.getRequestType() != RequestType.PETTYCASH_APROVEL) {
            // Only update currentRequest on the bill if it has one set
            if (currentRequest.getBill().getCurrentRequest() != null) {
                currentRequest.getBill().setCurrentRequest(null);
                billFacade.edit(currentRequest.getBill());
            }
        }

        //Update Individual Bills
        if (bills != null) {
            for (Bill b : bills) {
                b.setCurrentRequest(null);
                billFacade.edit(b);
            }
        }

        JsfUtil.addSuccessMessage("Rejected successfully");
    }

    public void complteRequest(Request req) {
        req.setCompletedBy(sessionController.getLoggedUser());
        req.setCompletedAt(new Date());
        req.setStatus(RequestStatus.COMPLETED);

        requestService.save(req, sessionController.getLoggedUser());

        //Update Batch Bill
        req.getBill().setCurrentRequest(null);
        billFacade.edit(req.getBill());

        //Update Induvidual Bills
        if (bills != null) {
            for (Bill b : bills) {
                b.setCurrentRequest(null);
                billFacade.edit(b);
            }
        }

        JsfUtil.addSuccessMessage("Request Process Completed.");
    }

    public void cancelRequestbyUser() {
        if (currentRequest == null) {
            JsfUtil.addErrorMessage("Not found for a request for Approvel");
            return;
        }
        if (currentRequest.getBill() == null) {
            JsfUtil.addErrorMessage("Bill not found for request Cancel");
            return;
        }
        
        if (comment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Comment is Missing...");
            return;
        }

        currentRequest.setCancelled(true);
        currentRequest.setCancelledAt(new Date());
        currentRequest.setCancelledBy(sessionController.getLoggedUser());
        currentRequest.setCancellationReason(comment);
        currentRequest.setStatus(RequestStatus.CANCELLED);
        requestService.save(currentRequest, sessionController.getLoggedUser());

        if (currentRequest.getRequestType() != PETTYCASH_APROVEL) {
            //Update Batch Bill
            currentRequest.getBill().setCurrentRequest(null);
            billFacade.edit(currentRequest.getBill());

        }

        //Update Induvidual Bills of Batch Bil
        if (bills != null) {
            for (Bill b : bills) {
                b.setCurrentRequest(null);
                billFacade.edit(b);
            }
        }

        JsfUtil.addSuccessMessage("Cancelled successfully");
    }

    public String getBillNo() {
        return billNo;
    }

    public void setBillNo(String billNo) {
        this.billNo = billNo;
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public String getRequestNo() {
        return requestNo;
    }

    public void setRequestNo(String requestNo) {
        this.requestNo = requestNo;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public PettyCashType getPettyCashPayeeType() {
        return pettyCashPayeeType;
    }

    public void setPettyCashPayeeType(PettyCashType pettyCashPayeeType) {
        this.pettyCashPayeeType = pettyCashPayeeType;
    }

    public String getPettyCashFinancialYear() {
        return pettyCashFinancialYear;
    }

    public void setPettyCashFinancialYear(String pettyCashFinancialYear) {
        this.pettyCashFinancialYear = pettyCashFinancialYear;
    }

    public String getPettyCashReceiptNo() {
        return pettyCashReceiptNo;
    }

    public void setPettyCashReceiptNo(String pettyCashReceiptNo) {
        this.pettyCashReceiptNo = pettyCashReceiptNo;
    }

    private void splitPettyCashInvoiceNumber(String invoiceNumber) {
        pettyCashFinancialYear = null;
        pettyCashReceiptNo = null;
        if (invoiceNumber == null) {
            return;
        }
        int dashIndex = invoiceNumber.indexOf('-');
        if (dashIndex < 0) {
            pettyCashReceiptNo = invoiceNumber;
            return;
        }
        pettyCashFinancialYear = invoiceNumber.substring(0, dashIndex);
        pettyCashReceiptNo = invoiceNumber.substring(dashIndex + 1);
    }

    private String joinPettyCashInvoiceNumber() {
        String year = pettyCashFinancialYear == null ? "" : pettyCashFinancialYear.trim();
        String receipt = pettyCashReceiptNo == null ? "" : pettyCashReceiptNo.trim();
        if (year.isEmpty() && receipt.isEmpty()) {
            return null;
        }
        if (year.isEmpty()) {
            return receipt;
        }
        return year + "-" + receipt;
    }

    private boolean isPettyCashFinancialYearValid() {
        if (pettyCashFinancialYear == null || pettyCashFinancialYear.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Financial Year is Missing");
            return false;
        }
        String year = pettyCashFinancialYear.trim();
        if (!year.matches("\\d{4}")) {
            JsfUtil.addErrorMessage("Financial Year must be 4 digits.");
            return false;
        }
        int firstYear = Integer.parseInt(year.substring(0, 2));
        int secondYear = Integer.parseInt(year.substring(2, 4));
        if (secondYear != (firstYear + 1) % 100) {
            JsfUtil.addErrorMessage("Invalid Financial Year. The two halves must be consecutive years.");
            return false;
        }
        pettyCashFinancialYear = year;
        return true;
    }

    private PettyCashType resolvePettyCashPayeeType(Bill bill) {
        if (bill.getStaff() != null) {
            return PettyCashType.STAFF;
        }
        if (bill.getToDepartment() != null) {
            return PettyCashType.DEPARTMENT;
        }
        if (bill.getPerson() != null) {
            return PettyCashType.PERSON;
        }
        return PettyCashType.NEWPERSON;
    }

    public void savePettyCashBillDetails() {
        if ((currentRequest == null) || (currentRequest.getBill() == null)) {
            JsfUtil.addErrorMessage("Bill not found.");
            return;
        }
        billFacade.edit(currentRequest.getBill());
        JsfUtil.addSuccessMessage("Bill details saved successfully.");
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public Request getCurrentRequest() {
        return currentRequest;
    }

    public void setCurrentRequest(Request currentRequest) {
        this.currentRequest = currentRequest;
    }

    public RequestFacade getRequestFacade() {
        return requestFacade;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Bill getBatchBill() {
        return batchBill;
    }

    public void setBatchBill(Bill batchBill) {
        this.batchBill = batchBill;
    }

    public List<Bill> getBills() {
        if (bills == null) {
            bills = new ArrayList<>();
        }
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public List<Request> getRequests() {
        if (requests == null) {
            requests = new ArrayList<>();
        }
        return requests;
    }

    public void setRequests(List<Request> requests) {
        this.requests = requests;
    }

    public RequestType getRequestType() {
        return requestType;
    }

    public void setRequestType(RequestType requestType) {
        this.requestType = requestType;
    }

    public RequestStatus getStatus() {
        return status;
    }

    public void setStatus(RequestStatus status) {
        this.status = status;
    }

    public String getVisitType() {
        return visitType;
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class RequestConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
