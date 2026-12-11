package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.hr.StaffController;
import com.divudi.core.data.InstitutionType;
import com.divudi.domain.core.data.StaffMappingType;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Route;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.StaffMapping;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffMappingFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;

@Named(value = "staffMappingController")
@SessionScope
public class StaffMappingController implements Serializable {

    private static final long serialVersionUID = 1L;

    static final String SAMPLE_TRANSPORTER_LIMITED_KEY = "Sample Transporter List Is Limited To Staff Mapped As Sample Transporters";

    @Autowired
    @Lazy
    private StaffMappingFacade ejbFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    private final SessionController sessionController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final StaffController staffController;

    private final WebUserController webUserController;

    private StaffMappingType mappingType = StaffMappingType.SAMPLE_TRANSPORTER;

    private Staff staff;

    private Route route;

    private Institution institution;

    private List<StaffMapping> mappings;

    public StaffMappingController(SessionController sessionController, ConfigOptionApplicationController configOptionApplicationController, StaffController staffController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.staffController = staffController;
        this.webUserController = webUserController;
    }

    public String navigateToManageStaffMappings() {
        staff = null;
        route = null;
        institution = null;
        fillMappings();
        return "/admin/staff/manage_staff_mappings?faces-redirect=true";
    }

    public void fillMappings() {
        String jpql = (("select m from StaffMapping m " + " where m.retired=false ") + " and m.mappingType=:t ") + " order by m.staff.person.name";
        Map<String, Object> params = new HashMap<>();
        params.put("t", mappingType);
        mappings = ejbFacade.findByJpql(jpql, params);
    }

    public void addMapping() {
        if (!webUserController.hasPrivilege("AdminStaff")) {
            JsfUtil.addErrorMessage("You are not authorized to manage staff mappings");
            return;
        }
        if (staff == null) {
            JsfUtil.addErrorMessage("Select a staff member to map");
            return;
        }
        if (mappingType == null) {
            JsfUtil.addErrorMessage("Select a mapping type");
            return;
        }
        if ((route == null) == (institution == null)) {
            JsfUtil.addErrorMessage("Select either a route (for a collecting centre) or an institution (for any other institution)");
            return;
        }
        String jpql = "select m from StaffMapping m "
                + " where m.retired=false "
                + " and m.mappingType=:t "
                + " and m.staff=:s ";
        Map<String, Object> params = new HashMap<>();
        params.put("t", mappingType);
        params.put("s", staff);
        if (route != null) {
            jpql += " and m.route=:r";
            params.put("r", route);
        } else {
            jpql += " and m.institution=:i";
            params.put("i", institution);
        }
        if (ejbFacade.findFirstByJpql(jpql, params) != null) {
            JsfUtil.addErrorMessage("This staff member is already mapped as " + mappingType.getLabel() + " there");
            return;
        }
        StaffMapping m = new StaffMapping();
        m.setStaff(staff);
        m.setMappingType(mappingType);
        m.setRoute(route);
        m.setInstitution(institution);
        m.setCreatedAt(new Date());
        m.setCreater(sessionController.getLoggedUser());
        ejbFacade.create(m);
        staff = null;
        fillMappings();
        JsfUtil.addSuccessMessage("Mapped");
    }

    public void removeMapping(StaffMapping m) {
        if (!webUserController.hasPrivilege("AdminStaff")) {
            JsfUtil.addErrorMessage("You are not authorized to manage staff mappings");
            return;
        }
        if (m == null) {
            return;
        }
        m.setRetired(true);
        m.setRetiredAt(new Date());
        m.setRetirer(sessionController.getLoggedUser());
        ejbFacade.edit(m);
        fillMappings();
        JsfUtil.addSuccessMessage("Mapping removed");
    }

    public List<Staff> completeSampleTransporter(String query) {
        if (!configOptionApplicationController.getBooleanValueByKey(SAMPLE_TRANSPORTER_LIMITED_KEY, false)) {
            return staffController.completeStaff(query);
        }
        Institution loggedInstitution = sessionController.getInstitution();
        if (query == null || loggedInstitution == null) {
            return new ArrayList<>();
        }
        Map<String, Object> params = new HashMap<>();
        String scope;
        if (loggedInstitution.getInstitutionType() == InstitutionType.CollectingCentre
                && loggedInstitution.getRoute() != null) {
            scope = " m.route=:route ";
            params.put("route", loggedInstitution.getRoute());
        } else {
            scope = " m.institution=:ins ";
            params.put("ins", loggedInstitution);
        }
        String jpql = "select m.staff from StaffMapping m "
                + " where m.retired=false "
                + " and m.mappingType=:t "
                + " and m.staff.retired=false "
                + " and " + scope
                + " and ((m.staff.person.name) like :q "
                + " or (m.staff.staffCode) like :q "
                + " or (m.staff.code) like :q "
                + " or (m.staff.epfNo) like :q) "
                + " order by m.staff.person.name";
        params.put("t", StaffMappingType.SAMPLE_TRANSPORTER);
        params.put("q", "%" + query.toUpperCase() + "%");
        return staffFacade.findByJpql(jpql, params, 20);
    }

    public StaffMappingType[] getMappingTypes() {
        return StaffMappingType.values();
    }

    public StaffMappingType getMappingType() {
        return mappingType;
    }

    public void setMappingType(StaffMappingType mappingType) {
        this.mappingType = mappingType;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Route getRoute() {
        return route;
    }

    public void setRoute(Route route) {
        this.route = route;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<StaffMapping> getMappings() {
        if (mappings == null) {
            fillMappings();
        }
        return mappings;
    }
}
