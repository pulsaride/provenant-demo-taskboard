package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.lab.DepartmentMachine;
import com.divudi.core.entity.lab.Machine;
import com.divudi.adapters.out.legacy.core.facade.DepartmentMachineFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DepartmentMachineController implements Serializable {

    public DepartmentMachineController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private DepartmentMachineFacade ejbFacade;

    private DepartmentMachine current;

    private List<DepartmentMachine> items = null;

    private Institution institution;

    private Department department;

    private Machine machine;

    public void addDepartmentMachine() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return;
        }
        if (current.getName() == null) {
            JsfUtil.addErrorMessage("No Name");
            return;
        }

        if (current.getDepartment() == null) {
            JsfUtil.addErrorMessage("Select Department");
            return;
        }
        if (current.getMachine() == null) {
            JsfUtil.addErrorMessage("Select Machine");
            return;
        }
        save(current);
        current = new DepartmentMachine();
        listDepMachines();
    }

    public void toEdit(DepartmentMachine dm) {
        if (dm == null) {
            JsfUtil.addErrorMessage("Nothing to add");
            return;
        }
        current = dm;
    }

    public void prepareToAddNew() {
        current = new DepartmentMachine();
        current.setDepartment(department);
        current.setMachine(machine);
    }

    public void clearDeptAndDept() {
        department = null;
        institution = null;
    }

    public void save(DepartmentMachine depMachine) {
        if (depMachine == null) {
            return;
        }
        if (depMachine.getDepartment() == null) {
            JsfUtil.addErrorMessage("No Department");
            return;
        }
        if (depMachine.getMachine() == null) {
            JsfUtil.addErrorMessage("No Machine");
            return;
        }
        if (depMachine.getId() != null) {
            getFacade().edit(depMachine);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            depMachine.setCreatedAt(new Date());
            depMachine.setCreater(sessionController.getLoggedUser());
            getFacade().create(depMachine);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
    }

    public DepartmentMachineFacade getFacade() {
        return ejbFacade;
    }

    public DepartmentMachine getCurrent() {
        if (current == null) {
            current = new DepartmentMachine();
        }
        return current;
    }

    public DepartmentMachine findDepartmentMachine(Long id) {
        return ejbFacade.find(id);
    }

    public DepartmentMachine findDepartmentMachine(String strId) {
        if (strId == null) {
            return null;
        }
        Long id;
        try {
            id = Long.valueOf(strId);
        } catch (Exception e) {
            return null;
        }
        return ejbFacade.find(id);
    }

    public DepartmentMachine findDepartmentMachine(Department department, Machine machine, boolean createNewIfNotFound) {
        if (department == null) {
            return null;
        }
        if (machine == null) {
            return null;
        }
        Map parameters = new HashMap();
        String jpql = ((("select dm " + " from DepartmentMachine dm ") + " where dm.retired=:ret ") + " and dm.department=:dep ") + " and dm.setMachine=:ma ";
        parameters.put("dep", department);
        parameters.put("ma", machine);
        DepartmentMachine dm = ejbFacade.findFirstByJpql(jpql, parameters);
        if (dm == null) {
            if (createNewIfNotFound) {
                dm = new DepartmentMachine();
                dm.setDepartment(department);
                dm.setMachine(machine);
                ejbFacade.create(dm);
            }
        }
        return dm;
    }

    public void setCurrent(DepartmentMachine current) {
        this.current = current;
    }

    public void deleteDeptMachine(DepartmentMachine dm) {
        if (dm == null) {
            JsfUtil.addErrorMessage("Nothing to add");
            return;
        }
        current = dm;
        delete();
        listDepMachines();
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(sessionController.getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        getItems();
        current = null;
        getCurrent();
    }

    public List<DepartmentMachine> getItems() {
        return items;
    }

    public void fillItems() {
        String j;
        j = (("select a " + " from DepartmentMachine a ") + " where a.retired=false ") + " order by a.name";
        items = getFacade().findByJpql(j);
    }

    public void listDepMachines() {
        items = fillDepartmentMachines(department, machine);
    }

    public List<DepartmentMachine> fillDepartmentMachines(Department dep) {
        return fillDepartmentMachines(dep, null);
    }

    public List<DepartmentMachine> fillDepartmentMachines(Machine machine) {
        return fillDepartmentMachines(null, machine);
    }

    public List<DepartmentMachine> fillDepartmentMachines(Department dep, Machine machine) {
        String j;
        Map m = new HashMap();
        j = ("select a " + " from DepartmentMachine a ") + " where a.retired=false";
        if (dep != null) {
            j += " and a.department=:dep ";
            m.put("dep", dep);
        }
        if (machine != null) {
            j += " and a.machine=:machine ";
            m.put("machine", machine);
        }
        j += " order by a.name";
        items = getFacade().findByJpql(j, m);
        return items;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Machine getMachine() {
        return machine;
    }

    public void setMachine(Machine machine) {
        this.machine = machine;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DepartmentMachineConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(java.lang.Long value) {
            if (value == null) {
                return null;
            }
            return value.toString();
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
