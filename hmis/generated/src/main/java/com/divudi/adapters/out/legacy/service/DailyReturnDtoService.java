package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.ServiceType;
import com.divudi.core.data.dto.BillItemDetailDTO;
import com.divudi.core.data.dto.DailyReturnDTO;
import com.divudi.core.data.dto.DailyReturnDetailDTO;
import com.divudi.core.data.dto.DailyReturnItemDTO;
import com.divudi.core.data.dto.PaymentDetailDTO;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import jakarta.persistence.TemporalType;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class DailyReturnDtoService {

    @Autowired
    @Lazy
    private BillFacade billFacade;

    public List<DailyReturnDTO> fetchDailyReturnByPaymentMethod(Date fromDate, Date toDate) {
        String jpql = ((("select new com.divudi.core.data.dto.DailyReturnDTO(b.paymentMethod, sum(b.netTotal)) " + "from Bill b ") + "where b.retired=false ") + "and b.createdAt between :fd and :td ") + "group by b.paymentMethod";
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        return (List<DailyReturnDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, true));
    }

    public List<DailyReturnItemDTO> fetchDailyReturnItems(Date fromDate, Date toDate) {
        String jpql = (((("select new com.divudi.core.data.dto.DailyReturnItemDTO(d.name, sum(b.netTotal)) " + "from Bill b ") + "left join b.department d ") + "where b.retired=false ") + "and b.createdAt between :fd and :td ") + "group by d.name";
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        return (List<DailyReturnItemDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, true));
    }

    public List<DailyReturnDetailDTO> fetchDetailedDailyReturnBills(Date fromDate, Date toDate) {
        String jpql = (((((((("select new com.divudi.core.data.dto.DailyReturnDetailDTO(" + "b.deptId, b.billType, b.billClassType, b.netTotal, b.createdAt, ") + "b.paymentMethod, coalesce(d.name, ''), ") + "coalesce(fd.name, '')) ") + "from Bill b ") + "left join b.department d ") + "left join b.fromDepartment fd ") + "where b.retired=false ") + "and b.createdAt between :fd and :td ") + "order by b.createdAt";
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        return (List<DailyReturnDetailDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, true));
    }

    // TODO(body: retention_unresolved_type_name)
    public List<BillItemDetailDTO> fetchOpdBillItemsForDailyReturn(Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchOpdBillItemsForDailyReturn — see lower::lir's module docs");
    }

    public List<BillItemDetailDTO> fetchCcCollectionBillItemsForDailyReturn(Date fromDate, Date toDate) {
        String jpql = ((((((((((((("select new com.divudi.core.data.dto.BillItemDetailDTO(" + "ic.name, i.name, ic.id, i.id, ") + "bi.grossValue, bi.hospitalFee, bi.discount, bi.staffFee, ") + "bi.netValue, bi.qty, b.paymentMethod, b.billTypeAtomic, ") + "b.billClassType, coalesce(d.name, ''), b.createdAt) ") + "from BillItem bi ") + "left join bi.bill b ") + "left join b.department d ") + "left join bi.item i ") + "left join i.category ic ") + "where b.retired = false ") + "and bi.retired = false ") + "and b.createdAt between :fd and :td ") + "and b.billTypeAtomic in :bts ") + "order by ic.name, i.name";
        List<BillTypeAtomic> ccBillTypes = new ArrayList<>();
        ccBillTypes.add(BillTypeAtomic.CC_PAYMENT_RECEIVED_BILL);
        ccBillTypes.add(BillTypeAtomic.CC_PAYMENT_CANCELLATION_BILL);
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bts", ccBillTypes);
        List<BillItemDetailDTO> result = (List<BillItemDetailDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, true));
        return result;
    }

    public List<DailyReturnDetailDTO> fetchCcCollectionBillsForDailyReturn(Date fromDate, Date toDate) {
        String countJpql = "select count(b) from Bill b where b.retired = false and b.createdAt between :fd and :td";
        Map<String, Object> countParams = new HashMap<>();
        countParams.put("fd", fromDate);
        countParams.put("td", toDate);
        Long totalBills = (Long) (billFacade.findSingleScalar(countJpql, countParams));
        String ccCountJpql = "select count(b) from Bill b where b.retired = false and b.createdAt between :fd and :td and b.billTypeAtomic in :bts";
        List<BillTypeAtomic> ccBillTypes = new ArrayList<>();
        ccBillTypes.add(BillTypeAtomic.CC_PAYMENT_RECEIVED_BILL);
        ccBillTypes.add(BillTypeAtomic.CC_PAYMENT_CANCELLATION_BILL);
        Map<String, Object> ccCountParams = new HashMap<>();
        ccCountParams.put("fd", fromDate);
        ccCountParams.put("td", toDate);
        ccCountParams.put("bts", ccBillTypes);
        Long ccBills = (Long) (billFacade.findSingleScalar(ccCountJpql, ccCountParams));
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bts", ccBillTypes);
        String testJpql = ((((((("select new com.divudi.core.data.dto.DailyReturnDetailDTO(" + "b.deptId, b.billType, b.billClassType, b.netTotal, b.createdAt, ") + "b.paymentMethod, coalesce(d.name, ''), '') ") + "from Bill b ") + "left join b.department d ") + "where b.retired = false ") + "and b.createdAt between :fd and :td ") + "and b.billTypeAtomic in :bts ") + "order by b.createdAt";
        List<DailyReturnDetailDTO> testResult = (List<DailyReturnDetailDTO>) (billFacade.findLightsByJpql(testJpql, params, TemporalType.TIMESTAMP, true));
        if ((testResult != null) && (testResult.size() > 0)) {
            return testResult;
        }
        String jpql = ((((((((("select new com.divudi.core.data.dto.DailyReturnDetailDTO(" + "b.deptId, b.billType, b.billClassType, b.netTotal, b.createdAt, ") + "b.paymentMethod, coalesce(d.name, ''), ") + "coalesce(fd.name, '')) ") + "from Bill b ") + "left join b.department d ") + "left join b.fromDepartment fd ") + "where b.retired = false ") + "and b.createdAt between :fd and :td ") + "and b.billTypeAtomic in :bts ") + "order by b.createdAt";
        List<DailyReturnDetailDTO> result = (List<DailyReturnDetailDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, true));
        return result;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentDetailDTO> fetchCreditCardPaymentsForDailyReturn(Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchCreditCardPaymentsForDailyReturn — see lower::lir's module docs");
    }

    public List<PaymentDetailDTO> fetchPatientDepositPaymentsForDailyReturn(Date fromDate, Date toDate) {
        String jpql = (((((((((((("select new com.divudi.core.data.dto.PaymentDetailDTO(" + "b.deptId, b.billType, b.paymentMethod, b.netTotal, b.createdAt, ") + "'', ") + "coalesce(p.name, ''), ") + "'', ") + "coalesce(d.name, '')) ") + "from Bill b ") + "left join b.patient pt ") + "left join pt.person p ") + "left join b.department d ") + "where b.retired = false ") + "and b.createdAt between :fd and :td ") + "and b.billTypeAtomic in :bts ") + "order by b.createdAt";
        List<BillTypeAtomic> patientDepositBillTypes = BillTypeAtomic.findByServiceType(ServiceType.PATIENT_DEPOSIT);
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bts", patientDepositBillTypes);
        List<PaymentDetailDTO> result = (List<PaymentDetailDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, true));
        return result;
    }

    public List<PaymentDetailDTO> fetchInwardPaymentsForDailyReturn(Date fromDate, Date toDate) {
        String jpql = (((((((((((("select new com.divudi.core.data.dto.PaymentDetailDTO(" + "b.deptId, b.billType, b.paymentMethod, b.netTotal, b.createdAt, ") + "'', ") + "coalesce(p.name, ''), ") + "'', ") + "coalesce(d.name, '')) ") + "from Bill b ") + "left join b.patient pt ") + "left join pt.person p ") + "left join b.department d ") + "where b.retired = false ") + "and b.createdAt between :fd and :td ") + "and b.billTypeAtomic in :bts ") + "order by b.createdAt";
        List<BillTypeAtomic> inwardPaymentBillTypes = new ArrayList<>();
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_PAYMENT);
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_PAYMENT_CANCELLATION);
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_PAYMENT_REFUND);
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_DEPOSIT);
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_DEPOSIT_CANCELLATION);
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_DEPOSIT_REFUND);
        inwardPaymentBillTypes.add(BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT);
        inwardPaymentBillTypes.add(BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_CANCELLATION);
        inwardPaymentBillTypes.add(BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_REFUND);
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bts", inwardPaymentBillTypes);
        return (List<PaymentDetailDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, true));
    }
}
