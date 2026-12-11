package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.entity.Department;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TemporalType;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class DepartmentFacade extends AbstractFacade<Department> {

    public DepartmentFacade() {
        super(Department.class);
    }

    private static final Logger LOGGER = Logger.getLogger(DepartmentFacade.class.getName());

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public List<Department> findRecentToDepartments(BillTypeAtomic billTypeAtomic, Department fromDepartment, int days, int limit) {
        List<Department> recent = new ArrayList<>();
        try {
            String jpql = "select b.toDepartment.id, max(b.id) from Bill b "
                    + "where b.retired=false "
                    + "and b.billTypeAtomic=:bt "
                    + "and b.fromDepartment=:fd "
                    + "and b.createdAt > :since "
                    + "group by b.toDepartment.id "
                    + "order by max(b.id) desc";
            Map<String, Object> m = new HashMap<>();
            m.put("bt", billTypeAtomic);
            m.put("fd", fromDepartment);
            Calendar since = Calendar.getInstance();
            since.add(Calendar.DAY_OF_YEAR, -days);
            m.put("since", since.getTime());
            // Fetch extra ids: retired or inactive departments are skipped below.
            List<Object[]> rows = findObjectsArrayByJpql(jpql, m, TemporalType.TIMESTAMP, limit * 2);
            for (Object[] row : rows) {
                if (recent.size() >= limit) {
                    break;
                }
                if (row[0] == null) {
                    continue;
                }
                Department d = find((Long) row[0]);
                if (d != null && !d.isRetired() && !d.isInactive()) {
                    recent.add(d);
                }
            }
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Could not load recent departments for " + billTypeAtomic, e);
        }
        return recent;
    }
}
