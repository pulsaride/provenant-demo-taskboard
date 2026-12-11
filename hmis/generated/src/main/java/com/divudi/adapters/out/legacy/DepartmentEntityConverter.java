package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.core.entity.Department;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of Department, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class DepartmentEntityConverter {

    private DepartmentEntityConverter() {
    }

    public static String asText(Department value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static Department asObject(String text, DepartmentController bean) {
        if (text == null || text.length() == 0) {
            return null;
        }
        if (bean == null) {
            return null;
        }
        if (bean.getEjbFacade() == null) {
            return null;
        }
        Long key;
        try {
            key = Long.valueOf(text);
        } catch (NumberFormatException e) {
            key = 0L;
        }
        return bean.getEjbFacade().find(key);
    }
}
