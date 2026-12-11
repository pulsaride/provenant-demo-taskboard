package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.data.dto.InwardBillReceiptDTO;
import com.divudi.core.entity.Bill;
import jakarta.persistence.EntityManager;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class BillFacade extends AbstractFacade<Bill> {

    public BillFacade() {
        super(Bill.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public InwardBillReceiptDTO findInwardBillReceiptDTO(Long billId) {
        if (billId == null) {
            return null;
        }
        // billDate is DATE-only (prints 12:00 AM); the receipt's date and time come from createdAt.
        String jpql = "SELECT NEW com.divudi.core.data.dto.InwardBillReceiptDTO("
                + "b.id, b.deptId, b.createdAt, b.paymentMethod, b.netTotal, b.comments, "
                + "rb.deptId, "
                + "dept.printingName, dept.address, dept.telephone1, dept.telephone2, dept.fax, dept.email, "
                + "per.title, COALESCE(per.name, per2.name), per.dob, per.sex, "
                + "at.name, "
                + "pe.bhtNo, "
                + "cp.title, cp.name, "
                + "b.billTypeAtomic, b.cancelled, b.refunded) "
                + "FROM Bill b "
                + "LEFT JOIN b.referenceBill rb "
                + "LEFT JOIN b.department dept "
                + "LEFT JOIN b.patientEncounter pe "
                + "LEFT JOIN pe.patient pat "
                + "LEFT JOIN pat.person per "
                + "LEFT JOIN b.patient pat2 "
                + "LEFT JOIN pat2.person per2 "
                + "LEFT JOIN pe.admissionType at "
                + "LEFT JOIN b.creater cr "
                + "LEFT JOIN cr.webUserPerson cp "
                + "WHERE b.id = :billId";

        Map<String, Object> params = new HashMap<>();
        params.put("billId", billId);

        List<?> results = findLightsByJpql(jpql, params);
        if (results == null || results.isEmpty()) {
            return null;
        }
        InwardBillReceiptDTO dto = (InwardBillReceiptDTO) results.get(0);

        // The demographics above come from the bill's patient ENCOUNTER. A bill
        // with no encounter - e.g. the appointment-deposit cancel bill produced by
        // the Convert-to-Inward-Deposit flow - therefore shows a blank title / age
        // / sex on its receipt even though the bill's own patient has them.
        // EclipseLink cannot COALESCE/CASE over an @Enumerated path in a
        // constructor query (ConversionException), so fall back with a second
        // lightweight query instead. (#23622)
        if (dto.getPatientDob() == null && dto.getPatientSex() == null && dto.getPatientTitle() == null) {
            List<?> fb = findLightsByJpql(
                    "SELECT p.title, p.dob, p.sex "
                    + "FROM Bill b JOIN b.patient pt JOIN pt.person p WHERE b.id = :billId",
                    params);
            if (fb != null && !fb.isEmpty() && fb.get(0) instanceof Object[]) {
                Object[] row = (Object[]) fb.get(0);
                dto.setPatientTitle((com.divudi.core.data.Title) row[0]);
                dto.setPatientDob((java.util.Date) row[1]);
                dto.setPatientSex((com.divudi.domain.core.data.Sex) row[2]);
            }
        }
        return dto;
    }

    // TODO(body: retention_namespace_token)
    public int correctHistoricalBillFeeAggregation(Date fromDate, Date toDate, boolean dryRun) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctHistoricalBillFeeAggregation — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:correctHistoricalBillFeeAggregation)
    public int correctOpdBillingBugData(boolean dryRun) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctOpdBillingBugData — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public String correctPharmacyDisbursementSignsNative(Date fromDate, Date toDate, boolean dryRun) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctPharmacyDisbursementSignsNative — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String[] detectTableNameCase() throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for detectTableNameCase — see lower::lir's module docs");
    }
}
