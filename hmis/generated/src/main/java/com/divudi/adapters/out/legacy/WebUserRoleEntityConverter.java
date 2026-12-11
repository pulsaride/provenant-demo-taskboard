package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.WebUserRoleController;
import com.divudi.core.entity.WebUserRole;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of WebUserRole, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class WebUserRoleEntityConverter {

    private WebUserRoleEntityConverter() {
    }

    public static String asText(WebUserRole value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static WebUserRole asObject(String text, WebUserRoleController bean) {
        if (text == null || text.length() == 0) {
            return null;
        }
        Long key;
        try {
            key = Long.valueOf(text);
        } catch (NumberFormatException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The posted text is not an identifier");
        }
        return bean.getEjbFacade().find(key);
    }
}
