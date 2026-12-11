package com.divudi.core.entity.hr;

import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;

import com.divudi.core.entity.Category;
import com.divudi.core.entity.Staff;
import java.io.Serializable;
import java.util.List;

@Entity
public class StaffCategory extends Category implements Serializable {

    private static final long serialVersionUID = 1L;

    @OneToMany(mappedBy = "staffCategory")
    private List<Staff> staffs;

    // TODO(annotation: XmlTransient)
    public List<Staff> getStaffs() {
        return staffs;
    }

    public void setStaffs(List<Staff> staffs) {
        this.staffs = staffs;
    }
}
