package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.AreaController;
import com.divudi.core.entity.Area;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of Area, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class AreaEntityConverter {

    private AreaEntityConverter() {
    }

    public static String asText(Area value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static Area asObject(String text, AreaController bean) {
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
