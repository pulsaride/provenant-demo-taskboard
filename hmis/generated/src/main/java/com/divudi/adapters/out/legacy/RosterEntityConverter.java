package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.RosterController;
import com.divudi.core.entity.hr.Roster;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of Roster, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class RosterEntityConverter {

    private RosterEntityConverter() {
    }

    public static String asText(Roster value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static Roster asObject(String text, RosterController bean) {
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
