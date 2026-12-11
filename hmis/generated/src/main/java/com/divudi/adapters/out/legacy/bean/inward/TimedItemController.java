package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.inward.TimedItem;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.SpecialityFacade;
import com.divudi.adapters.out.legacy.core.facade.TimedItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class TimedItemController implements Serializable {

    public TimedItemController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private TimedItemFacade ejbFacade;

    @Autowired
    @Lazy
    private SpecialityFacade specialityFacade;

    @Inject
    private BillBeanController billBean;

    List<TimedItem> selectedItems;

    private TimedItem current;

    private List<TimedItem> items = null;

    String selectText = "";

    String bulkText = "";

    boolean billedAs;

    boolean reportedAs;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    DepartmentType departmentType;

    public List<Department> getInstitutionDepatrments() {
        List<Department> d;
        if (current == null) {
            return new ArrayList<>();
        }
        if (getCurrent().getInstitution() == null) {
            return new ArrayList<>();
        } else {
            String sql = "Select d From Department d where d.retired=false and d.institution=:ins order by d.name";
            HashMap hm = new HashMap();
            hm.put("ins", getCurrent().getInstitution());
            d = getDepartmentFacade().findByJpql(sql, hm);
        }
        return d;
    }

    public List<TimedItem> completeInvest(String query) {
        List<TimedItem> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<TimedItem>();
        } else {
            sql = ("select c from TimedItem c where c.retired=false and (c.name) like '%" + query.toUpperCase()) + "%' order by c.name";
            suggestions = getFacade().findByJpql(sql);
        }
        return suggestions;
    }

    public DepartmentType getDepartmentType() {
        return departmentType;
    }

    public void setDepartmentType(DepartmentType departmentType) {
        this.departmentType = departmentType;
    }

    public String inwardTimedServiceConsume() {
        departmentType = null;
        return "/inward/inward_timed_service_consume";
    }

    public String addInwardTimedServicesFromInpatientProfile() {
        departmentType = DepartmentType.Inward;
        return "/inward/inward_timed_service_consume";
    }

    public List<TimedItem> completeTimedService(String query) {
        List<TimedItem> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<TimedItem>();
        } else {
            if (departmentType == null) {
                sql = ((("select c from TimedItem c " + " where c.retired=false and (c.name) like '%") + query.toUpperCase()) + "%' ") + " order by c.name";
                suggestions = getFacade().findByJpql(sql);
            } else {
                sql = (((("select c from TimedItem c " + " where c.retired=false and (c.name) like '%") + query.toUpperCase()) + "%' ") + " and c.departmentType=:dt ") + " order by c.name";
                Map m = new HashMap();
                m.put("dt", departmentType);
                suggestions = getFacade().findByJpql(sql, m);
            }
        }
        return suggestions;
    }

    public boolean isBilledAs() {
        return billedAs;
    }

    public void setBilledAs(boolean billedAs) {
        this.billedAs = billedAs;
    }

    public boolean isReportedAs() {
        return reportedAs;
    }

    public void setReportedAs(boolean reportedAs) {
        this.reportedAs = reportedAs;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public String getBulkText() {
        return bulkText;
    }

    public void setBulkText(String bulkText) {
        this.bulkText = bulkText;
    }

    public void prepareAdd() {
        current = new TimedItem();
    }

    public void prepareInwardTimeServiceAdd() {
        current = new TimedItem();
        current.setDepartmentType(DepartmentType.Inward);
    }

    public void prepareTheatreTimeServiceAdd() {
        current = new TimedItem();
        current.setDepartmentType(DepartmentType.Theatre);
    }

    public void bulkUpload() {
        List<String> lstLines = Arrays.asList(getBulkText().split("\\r?\\n"));
        for (String s : lstLines) {
            List<String> w = Arrays.asList(s.split(","));
            try {
                String code = w.get(0);
                String ix = w.get(1);
                String ic = w.get(2);
                String f = w.get(4);
                //////System.out.println(code + " " + ix + " " + ic + " " + f);

                TimedItem tix = new TimedItem();
                tix.setCode(code);
                tix.setName(ix);
                tix.setDepartment(null);

            } catch (Exception e) {
            }

        }
    }

    public void setSelectedItems(List<TimedItem> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public List<TimedItem> getSelectedItems() {
        return selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
        selectedItems = null;
    }

    public void saveSelected() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing to save. Please click add button.");
            return;
        }
        if (getCurrent().getDepartment() == null) {
            JsfUtil.addErrorMessage("Please Select Department");
            return;
        }

        if (getCurrent().getInwardChargeType() == null) {
            JsfUtil.addErrorMessage("Please selelct Inward Charge Type");
            return;
        }

        if (getCurrent().getId() == null) {
//            if (billedAs == false) {
//                //////System.out.println("2");
//                getCurrent().setBilledAs(getCurrent());
//
//            }
//            if (reportedAs == false) {
//                getCurrent().setReportedAs(getCurrent());
//            }
            ////System.out.println("current.getDepartmentType() = " + current.getDepartmentType());
            getCurrent().setCreatedAt(new Date());
            getCurrent().setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Created Successfully");
        } else {
//
//            getFacade().create(getCurrent());
//            if (billedAs == false) {
//                getCurrent().setBilledAs(getCurrent());
//            }
//            if (reportedAs == false) {
//                getCurrent().setReportedAs(getCurrent());
//            }
            getFacade().edit(getCurrent());
            ////System.out.println("current.getDepartmentType() = " + current.getDepartmentType());
            JsfUtil.addSuccessMessage("Updated Successfully");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public TimedItemFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(TimedItemFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public TimedItem getCurrent() {
        if (current == null) {
            current = new TimedItem();
        }
        return current;
    }

    public void setCurrent(TimedItem current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private TimedItemFacade getFacade() {
        return ejbFacade;
    }

    public void fillItems() {
        String jpql = (("Select senula " + "from TimedItem senula ") + "where senula.retired=:pasindu ") + "order by senula.name";
        Map m = new HashMap();
        m.put("pasindu", false);
        items = getFacade().findByJpql(jpql, m);
    }

    public List<TimedItem> getItems() {
        fillItems();
        return items;
    }

    public SpecialityFacade getSpecialityFacade() {
        return specialityFacade;
    }

    public void setSpecialityFacade(SpecialityFacade specialityFacade) {
        this.specialityFacade = specialityFacade;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class TimedItemControllerConverter {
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
