package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.ItemController;
import com.divudi.core.entity.Item;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of Item, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class ItemEntityConverter {

    private ItemEntityConverter() {
    }

    public static String asText(Item value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static Item asObject(String text, ItemController bean) {
        if (text == null || text.length() == 0) {
            return null;
        }
        Long key;
        try {
            key = Long.valueOf(text);
        } catch (NumberFormatException e) {
            key = 0L;
        }
        return bean.getItemFacade().find(key);
    }
}
