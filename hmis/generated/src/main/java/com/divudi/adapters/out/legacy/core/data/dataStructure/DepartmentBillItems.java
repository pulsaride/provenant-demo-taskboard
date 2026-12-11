package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import java.util.List;

public class DepartmentBillItems {

    private Department department;

    private List<Item> items;

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<Item> getItems() {
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }
}
