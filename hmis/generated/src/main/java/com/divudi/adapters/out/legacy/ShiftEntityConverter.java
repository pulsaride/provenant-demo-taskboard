package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.ShiftController;
import com.divudi.core.entity.hr.Shift;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of Shift, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class ShiftEntityConverter {

    private ShiftEntityConverter() {
    }

    public static String asText(Shift value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static Shift asObject(String text, ShiftController bean) {
        if (text == null || text.length() == 0) {
            return null;
        }
        Long key;
        try {
            key = Long.valueOf(text);
        } catch (NumberFormatException e) {
            key = 0L;
        }
        return bean.getFacade().find(key);
    }
}
