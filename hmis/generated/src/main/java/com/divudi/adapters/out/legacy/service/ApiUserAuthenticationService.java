package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ApiUserAuthenticationService {

    @Autowired
    @Lazy
    private WebUserFacade webUserFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    public ApiUserAuthenticationService(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public WebUser authenticate(String userName, String password) {
        return authenticateMachine(userName, password);
    }

    public WebUser authenticateMachine(String userName, String password) {
        if (userName == null || userName.trim().isEmpty() || password == null) {
            return null;
        }
        String jpql = "select u from WebUser u"
                + " where u.retired=:ret"
                + " and u.name=:n"
                + " order by u.id desc";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("n", userName.trim().toLowerCase());
        WebUser u = webUserFacade.findFirstByJpql(jpql, m);
        if (u == null) {
            return null;
        }
        if (!SecurityController.matchPassword(password, u.getWebUserPassword())) {
            return null;
        }
        if (isPasswordOnlyLoginRefused(u)) {
            return null;
        }
        return u;
    }

    public boolean isPasswordOnlyLoginRefused(WebUser u) {
        if (u == null) {
            return true;
        }
        if (u.isTwoFactorLocked()) {
            return true;
        }
        return configOptionApplicationController.doesTwoFactorApplyToServiceLogin(u);
    }
}
