package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.BankAccountController;
import com.divudi.core.entity.hr.BankAccount;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/**
 * The legacy converter of BankAccount, carried across the REST boundary as the
 * text it wrote: its id, and the entity found again through the bean's facade.
 */
public final class BankAccountEntityConverter {

    private BankAccountEntityConverter() {
    }

    public static String asText(BankAccount value) {
        if (value == null) {
            return null;
        }
        return String.valueOf(value.getId());
    }

    public static BankAccount asObject(String text, BankAccountController bean) {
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
