package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.core.entity.Department;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DenominationTransactionFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.google.gson.Gson;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: drawerService: target_not_managed)
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class BillAnalyticsService {

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private DenominationTransactionFacade denominationTransactionFacade;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    private static final Gson gson = new Gson();

    public List<Department> fetchBillItemsItemDepartmentsWithTransactions(List<BillTypeAtomic> billTypes, Date fromDate, Date toDate) {
        if ((billTypes == null) || billTypes.isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = ((((("select distinct bi.item.department " + "from BillItem bi ") + "where bi.retired = false ") + "and bi.bill.retired = false ") + "and bi.bill.createdAt between :fd and :td ") + "and bi.bill.billTypeAtomic in :bts ") + "order by bi.item.department.name";
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bts", billTypes);
        return departmentFacade.findByJpql(jpql, params);
    }

    public List<Department> fetchBilledDepartmentsWithTransactions(List<BillTypeAtomic> billTypes, Date fromDate, Date toDate) {
        if ((billTypes == null) || billTypes.isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = (((("select distinct b.department " + "from Bill b ") + "where b.retired = false ") + "and b.createdAt between :fd and :td ") + "and b.billTypeAtomic in :bts ") + "order by b.department.name";
        Map<String, Object> params = new HashMap<>();
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bts", billTypes);
        return departmentFacade.findByJpql(jpql, params);
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillBundleForOpdServiceCounts(ReportTemplateRowBundle inputBundle, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBundleForOpdServiceCounts — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillBundleForCollectionCentreServiceCounts(ReportTemplateRowBundle inputBundle, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBundleForCollectionCentreServiceCounts — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillBundleForInpatientServiceCounts(ReportTemplateRowBundle inputBundle, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBundleForInpatientServiceCounts — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillBundleForOpdPharmacyCounts(ReportTemplateRowBundle inputBundle, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBundleForOpdPharmacyCounts — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillBundleForInpatientPharmacyCounts(ReportTemplateRowBundle inputBundle, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBundleForInpatientPharmacyCounts — see lower::lir's module docs");
    }

    public long countBillsByBillItemDepartment(Department department, List<BillTypeAtomic> billTypes, Date fromDate, Date toDate) {
        if (department == null || billTypes == null || billTypes.isEmpty()) {
            return 0L;
        }

        String jpql = "select count(distinct bi.bill) "
                + "from BillItem bi "
                + "where bi.retired = false "
                + "and bi.bill.retired = false "
                + "and bi.item.department = :dept "
                + "and bi.bill.createdAt between :fd and :td "
                + "and bi.bill.billTypeAtomic in :bts";

        Map<String, Object> params = new HashMap<>();
        params.put("dept", department);
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bts", billTypes);

        return billItemFacade.findLongByJpql(jpql, params); // or use count method from AbstractFacade
    }

    public long countBillsByBilledDepartment(Department department, List<BillTypeAtomic> billTypes, Date fromDate, Date toDate) {
        if (department == null || billTypes == null || billTypes.isEmpty()) {
            return 0L;
        }

        String jpql = "select count(b) "
                + "from Bill b "
                + "where b.retired = false "
                + "and b.department = :dept "
                + "and b.createdAt between :fd and :td "
                + "and b.billTypeAtomic in :bts";

        Map<String, Object> params = new HashMap<>();
        params.put("dept", department);
        params.put("fd", fromDate);
        params.put("td", toDate);
        params.put("bts", billTypes);

        return billItemFacade.findLongByJpql(jpql, params); // or use count method from AbstractFacade
    }
}
