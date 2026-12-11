package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.data.dto.UserLoginDto;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Logins;
import com.divudi.adapters.out.legacy.core.facade.LoginsFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.UserDashboardController;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named(value = "loginController")
@SessionScope
public class LoginController implements Serializable {

    public LoginController() {
    }

    Department department;

    Institution institution;

    Date fromDate;

    Date toDate;

    Logins longin;

    List<Logins> logins;

    private String usernameFilter;

    private List<UserLoginDto> loginDtos;

    @Autowired
    @Lazy
    LoginsFacade facade;

    @Inject
    SessionController sessionController;

    @Inject
    UserDashboardController userDashboardController;

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    private LoginsFacade getFacade() {
        return facade;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Logins getLongin() {
        return longin;
    }

    public void setLongin(Logins longin) {
        this.longin = longin;
    }

    public String navigateToViewLogins() {
        fillLogins();
        return "/admin/users/user_logins?faces-redirect=true";
    }

    public void fillLogins() {
        String sql;
        Map m = new HashMap();
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        sql = "select l from Logins l where l.logedAt between :fromDate and :toDate or l.logoutAt between :fromDate and :toDate  order by l.logedAt, l.logoutAt";
        logins = getFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
    }

    public List<Logins> getLogins() {
        return logins;
    }

    public void setLogins(List<Logins> logins) {
        this.logins = logins;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public void fillLoginDtos() {
        String jpql = "SELECT new com.divudi.core.data.dto.UserLoginDto("
                + "l.id, l.webUser.id, l.webUser.name, l.webUser.code, "
                + "l.webUser.webUserPerson.name, l.institution.name, "
                + "l.department.name, l.logedAt, l.logoutAt, l.ipaddress, "
                + "l.browser, l.operatingSystem, l.screenResolution, l.computerName) "
                + "FROM Logins l WHERE ";

        Map<String, Object> params = new HashMap<>();

        // Date range filter
        jpql += "(l.logedAt BETWEEN :fromDate AND :toDate "
                + "OR l.logoutAt BETWEEN :fromDate AND :toDate) ";
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());

        // Username filter
        if (usernameFilter != null && !usernameFilter.trim().isEmpty()) {
            jpql += "AND LOWER(l.webUser.name) LIKE :username ";
            params.put("username", "%" + usernameFilter.toLowerCase() + "%");
        }

        jpql += "ORDER BY l.logedAt DESC, l.logoutAt DESC";

        @SuppressWarnings("unchecked")
        List<UserLoginDto> results = (List<UserLoginDto>) getFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);
        loginDtos = results != null ? results : new ArrayList<>();
    }

    public String navigateToUserDashboard(UserLoginDto loginDto) {
        System.out.println("navigateToUserDashboard called for: " + loginDto.getUsername());
        System.out.println("WebUserId: " + loginDto.getWebUserId());
        userDashboardController.prepareUserDashboard(loginDto.getWebUserId());
        System.out.println("About to navigate to user dashboard");
        return "/admin/users/user_dashboard?faces-redirect=true";
    }

    public void resetFilters() {
        usernameFilter = null;
        fromDate = CommonFunctions.getStartOfDay();
        toDate = CommonFunctions.getEndOfDay();
        loginDtos = null;
    }

    public String getUsernameFilter() {
        return usernameFilter;
    }

    public void setUsernameFilter(String usernameFilter) {
        this.usernameFilter = usernameFilter;
    }

    public List<UserLoginDto> getLoginDtos() {
        return loginDtos;
    }

    public void setLoginDtos(List<UserLoginDto> loginDtos) {
        this.loginDtos = loginDtos;
    }
}
