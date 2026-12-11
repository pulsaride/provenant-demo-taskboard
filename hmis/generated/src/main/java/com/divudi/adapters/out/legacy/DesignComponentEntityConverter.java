package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.web.DesignComponentController;
import com.divudi.core.entity.web.DesignComponent;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of DesignComponent, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class DesignComponentEntityConverter {

    private DesignComponentEntityConverter() {
    }

    public static String asText(DesignComponent value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static DesignComponent asObject(String text, DesignComponentController bean) {
        if (text == null || text.length() == 0) {
            return null;
        }
        Long key;
        try {
            key = Long.valueOf(text);
        } catch (NumberFormatException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The posted text is not an identifier");
        }
        return bean.getFacade().find(key);
    }
}
