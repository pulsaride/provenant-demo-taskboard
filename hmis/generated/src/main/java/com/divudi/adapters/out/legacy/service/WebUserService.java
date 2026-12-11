package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.Privileges;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.WebUserPrivilege;
import com.divudi.adapters.out.legacy.core.facade.WebUserPrivilegeFacade;
import java.util.HashMap;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class WebUserService {

    private final WebUserPrivilegeFacade webUserPrivilegeFacade;

    public WebUserService(WebUserPrivilegeFacade webUserPrivilegeFacade) {
        this.webUserPrivilegeFacade = webUserPrivilegeFacade;
    }

    public boolean hasPrivilege(String privilege, WebUser user, Long departmentId) {
        boolean hasPri = false;
        String jpql = "select wup "
                + " from WebUserPrivilege wup "
                + " where wup.retired=false "
                + " and wup.department.id=:deptId"
                + " and wup.webUser=:wu "
                + " and wup.webUser.retired=false "
                + " and wup.privilege=:pri";
        Map m = new HashMap();
        m.put("deptId", departmentId);
        m.put("wu", user);

        try {
            // Convert String privilege to Privileges enum
            m.put("pri", Privileges.valueOf(privilege));
        } catch (IllegalArgumentException e) {
            // If privilege string doesn't match any enum value, deny access
            return false;
        }

        WebUserPrivilege wup = webUserPrivilegeFacade.findFirstByJpql(jpql, m);
        if (wup == null) {
            return false;
        }
        return true;
    }
}
