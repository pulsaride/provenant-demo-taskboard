package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.RequestStatus;
import com.divudi.domain.core.data.RequestType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Request;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.RequestFacade;
import jakarta.persistence.TemporalType;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class RequestService {

    @Autowired
    @Lazy
    RequestFacade requestFacade;

    public void save(Request req, WebUser user) {
        if (req == null) {
            return;
        }
        if (req.getId() == null) {
            req.setCreator(user);
            req.setCreatedAt(new Date());
            requestFacade.create(req);
        } else {
            requestFacade.edit(req);
        }
    }

    public Request findRequest(Bill bill) {
        if (bill == null) {
            return null;
        }
        List<RequestStatus> availableStatus = new ArrayList<>();
        availableStatus.add(RequestStatus.PENDING);
        availableStatus.add(RequestStatus.UNDER_REVIEW);
        availableStatus.add(RequestStatus.APPROVED);
        String jpql = (("Select q from Request q " + " where q.retired =:ret ") + " and q.bill =:bill ") + " and q.status in :status ";
        HashMap params = new HashMap();
        params.put("ret", false);
        params.put("bill", bill);
        params.put("status", availableStatus);
        Request req = requestFacade.findFirstByJpql(jpql, params);
        return req;
    }

    public Request findApprovedRequestByBillAndType(Bill bill, RequestType type) {
        if ((bill == null) || (type == null)) {
            return null;
        }
        String jpql = (((("Select q from Request q " + " where q.retired =:ret ") + " and q.bill =:bill ") + " and q.requestType =:type ") + " and q.status =:status ") + " order by q.id desc";
        HashMap params = new HashMap();
        params.put("ret", false);
        params.put("bill", bill);
        params.put("type", type);
        params.put("status", RequestStatus.APPROVED);
        Request req = requestFacade.findFirstByJpql(jpql, params);
        return req;
    }

    public Request findActiveRequestByBillAndType(Bill bill, RequestType type) {
        if ((bill == null) || (type == null)) {
            return null;
        }
        List<RequestStatus> availableStatus = new ArrayList<>();
        availableStatus.add(RequestStatus.PENDING);
        availableStatus.add(RequestStatus.UNDER_REVIEW);
        availableStatus.add(RequestStatus.APPROVED);
        String jpql = (((("Select q from Request q " + " where q.retired =:ret ") + " and q.bill =:bill ") + " and q.requestType =:type ") + " and q.status in :status ") + " order by q.id desc";
        HashMap params = new HashMap();
        params.put("ret", false);
        params.put("bill", bill);
        params.put("type", type);
        params.put("status", availableStatus);
        Request req = requestFacade.findFirstByJpql(jpql, params);
        return req;
    }

    public boolean hasPendingDrawerAdjustmentRequest(WebUser requester) {
        if (requester == null) {
            return false;
        }
        String jpql = ((("Select count(q) from Request q " + " where q.retired = :ret ") + " and q.requester = :requester ") + " and q.requestType = :type ") + " and q.status = :status ";
        HashMap params = new HashMap();
        params.put("ret", false);
        params.put("requester", requester);
        params.put("type", RequestType.DRAWER_ADJUSTMENT);
        params.put("status", RequestStatus.PENDING);
        Long count = requestFacade.countByJpql(jpql, params);
        return (count != null) && (count > 0);
    }

    public List<Request> fillAllRequest(Date fromDate, Date toDate, String billNo, String bhtNo, String requestNo, RequestType requestType, RequestStatus requestStatus, DepartmentType departmentType) {
        return fillAllRequest(fromDate, toDate, billNo, bhtNo, requestNo, requestType, requestStatus, departmentType, null);
    }

    public List<Request> fillAllRequest(Date fromDate, Date toDate, String billNo, String bhtNo, String requestNo, RequestType requestType, RequestStatus requestStatus, DepartmentType departmentType, String visitType) {
        HashMap params = new HashMap();

        String jpql = "Select q from Request q "
                + " where q.retired =:ret "
                + " and q.id is not null "
                + " and q.createdAt between :frm and :to";

        if (visitType != null && !visitType.trim().equals("")) {
            jpql += " and q.bill.ipOpOrCc = :visitType ";
            params.put("visitType", visitType.trim());
        }

        if (requestNo != null && !requestNo.trim().equals("")) {
            jpql += " and q.requestNo like :reqNo ";
            params.put("reqNo", "%" + requestNo.trim() + "%");
        }

        if (billNo != null && !billNo.trim().equals("")) {
            jpql += " and  q.bill.deptId like :billNo ";
            params.put("billNo", "%" + billNo.trim() + "%");
        }

        if (bhtNo != null && !bhtNo.trim().equals("")) {
            jpql += " and  q.bill.patientEncounter.bhtNo like :bht ";
            params.put("bht", "%" + bhtNo.trim() + "%");
        }

        if (requestStatus != null) {
            jpql += " and q.status = :status ";
            params.put("status", requestStatus);
        }

        if (requestType != null) {
            jpql += " and q.requestType = :type ";
            params.put("type", requestType);
        }

        jpql += " order by q.id desc ";

        params.put("ret", false);
        params.put("frm", fromDate);
        params.put("to", toDate);

        List<Request> req = requestFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);


        return req;
    }

    public List<Request> fillAllRequest(Date fromDate, Date toDate, String billNo, String bhtNo, String requestNo, List<RequestType> requestTypes, List<RequestStatus> status, DepartmentType departmentType) {
        HashMap params = new HashMap();

        String jpql = "Select q from Request q "
                + " where q.retired =:ret "
                + " and q.id is not null ";
                

        if (fromDate != null && toDate != null) {
            jpql += " and q.createdAt between :frm and :to";
            params.put("frm", fromDate);
            params.put("to", toDate);
        }
        
        if (requestNo != null && !requestNo.trim().equals("")) {
            jpql += " and q.requestNo like :reqNo ";
            params.put("reqNo", "%" + requestNo.trim() + "%");
        }

        if (billNo != null && !billNo.trim().equals("")) {
            jpql += " and  q.bill.deptId like :billNo ";
            params.put("billNo", "%" + billNo.trim() + "%");
        }

        if (bhtNo != null && !bhtNo.trim().equals("")) {
            jpql += " and  q.bill.patientEncounter.bhtNo like :bht ";
            params.put("bht", "%" + bhtNo.trim() + "%");
        }

        if (status != null) {
            jpql += " and q.status in :status ";
            params.put("status", status);
        }

        if (requestTypes != null) {
            jpql += " and q.requestType in :type ";
            params.put("type", requestTypes);
        }

        jpql += " order by q.id desc ";

        params.put("ret", false);
        

        List<Request> req = requestFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);

        return req;
    }
}
