package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.SalaryCycleController;
import com.divudi.core.entity.hr.SalaryCycle;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of SalaryCycle, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class SalaryCycleEntityConverter {

    private SalaryCycleEntityConverter() {
    }

    public static String asText(SalaryCycle value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static SalaryCycle asObject(String text, SalaryCycleController bean) {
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
