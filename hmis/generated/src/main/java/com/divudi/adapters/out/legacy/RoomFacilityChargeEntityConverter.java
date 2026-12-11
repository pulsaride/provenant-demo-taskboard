package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.RoomFacilityChargeController;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of RoomFacilityCharge, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class RoomFacilityChargeEntityConverter {

    private RoomFacilityChargeEntityConverter() {
    }

    public static String asText(RoomFacilityCharge value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static RoomFacilityCharge asObject(String text, RoomFacilityChargeController bean) {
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
