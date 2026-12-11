package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.UserFavoriteReport;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.UserFavoriteReportFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.SessionController;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class UserFavoriteReportController implements Serializable {

    public UserFavoriteReportController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private UserFavoriteReportFacade ejbFacade;

    private List<UserFavoriteReport> favorites;

    public boolean isFavorite(String reportKey) {
        if (sessionController == null || sessionController.getLoggedUser() == null) {
            return false;
        }
        if (reportKey == null) {
            return false;
        }
        for (UserFavoriteReport f : getCachedFavorites()) {
            if (reportKey.equals(f.getReportKey())) {
                return true;
            }
        }
        return false;
    }

    public boolean hasAnyFavoriteWithKeyPrefix(String prefix) {
        if (sessionController == null || sessionController.getLoggedUser() == null) {
            return false;
        }
        if (prefix == null) {
            return false;
        }
        for (UserFavoriteReport f : getCachedFavorites()) {
            if (f.getReportKey() != null && f.getReportKey().startsWith(prefix)) {
                return true;
            }
        }
        return false;
    }

    public void toggleFavorite(String reportKey, String reportLabel, String category) {
        WebUser u = sessionController == null ? null : sessionController.getLoggedUser();
        if (u == null || reportKey == null) {
            return;
        }
        UserFavoriteReport existing = null;
        for (UserFavoriteReport f : getCachedFavorites()) {
            if (reportKey.equals(f.getReportKey())) {
                existing = f;
                break;
            }
        }
        if (existing != null) {
            existing.setRetired(true);
            save(existing);
        } else {
            UserFavoriteReport nf = new UserFavoriteReport();
            nf.setWebUser(u);
            nf.setReportKey(reportKey);
            nf.setReportLabel(reportLabel);
            nf.setCategory(category);
            nf.setOrderNumber(getCachedFavorites().size() + 1);
            nf.setRetired(false);
            save(nf);
        }
        loadFavorites();
    }

    public List<UserFavoriteReport> getFavorites() {
        if ((sessionController == null) || (sessionController.getLoggedUser() == null)) {
            return new ArrayList<>();
        }
        return getCachedFavorites();
    }

    private List<UserFavoriteReport> getCachedFavorites() {
        if (favorites == null) {
            loadFavorites();
        }
        return favorites;
    }

    private void loadFavorites() {
        WebUser u = sessionController == null ? null : sessionController.getLoggedUser();
        if (u == null) {
            favorites = new ArrayList<>();
            return;
        }
        String jpql = "select f from UserFavoriteReport f where f.webUser=:u and f.retired=:ret order by f.orderNumber";
        Map<String, Object> m = new HashMap<>();
        m.put("u", u);
        m.put("ret", false);
        List<UserFavoriteReport> result = getFacade().findByJpql(jpql, m);
        favorites = result == null ? new ArrayList<>() : result;
    }

    private void save(UserFavoriteReport f) {
        if (f == null) {
            return;
        }
        if (f.getId() != null) {
            getFacade().edit(f);
        } else {
            getFacade().create(f);
        }
    }

    private UserFavoriteReportFacade getFacade() {
        return ejbFacade;
    }
}
