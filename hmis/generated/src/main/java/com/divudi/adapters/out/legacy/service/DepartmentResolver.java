package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.Category;
import com.divudi.core.entity.DefaultServiceDepartment;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.adapters.out.legacy.core.facade.DefaultServiceDepartmentFacade;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class DepartmentResolver {

    @Autowired
    @Lazy
    private DefaultServiceDepartmentFacade defaultServiceDepartmentFacade;

    public Department resolvePerformingDepartment(Department billingDept, Item item) {
        if ((billingDept == null) || (item == null)) {
            return null;
        }
        Category category = item.getCategory();
        Department dept = findDepartment(billingDept, null, item);
        if (dept != null) {
            return dept;
        }
        if (category != null) {
            dept = findDepartment(billingDept, category, null);
            if (dept != null) {
                return dept;
            }
        }
        dept = findDepartment(billingDept, null, null);
        if (dept != null) {
            return dept;
        }
        return item.getDepartment();
    }

    private Department findDepartment(Department billingDept, Category category, Item item) {
        String jpql = "SELECT d FROM DefaultServiceDepartment d WHERE d.retired = false AND d.billingDepartment = :bd";
        Map<String, Object> params = new HashMap<>();
        params.put("bd", billingDept);

        if (category != null) {
            jpql += " AND d.category = :cat";
            params.put("cat", category);
        } else {
            jpql += " AND d.category IS NULL";
        }

        if (item != null) {
            jpql += " AND d.item = :itm";
            params.put("itm", item);
        } else {
            jpql += " AND d.item IS NULL";
        }

        DefaultServiceDepartment dsd = defaultServiceDepartmentFacade.findFirstByJpql(jpql, params);
        return dsd != null ? dsd.getPerformingDepartment() : null;
    }
}
