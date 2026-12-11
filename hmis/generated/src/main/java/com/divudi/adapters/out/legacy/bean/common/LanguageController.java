package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Map;

@Named
@SessionScope
// TODO(initializer_block_not_emitted: com.divudi.bean.common.LanguageController)
public class LanguageController implements Serializable {

    public LanguageController() {
    }

    private static final long serialVersionUID = 1L;

    private String localeCode;

    private static Map<String, Object> countries;
    // TODO(methods_dropped_legacy_signature: countryLocaleCodeChanged)

    public Map<String, Object> getCountriesInMap() {
        return countries;
    }

    public String getLocaleCode() {
        return localeCode;
    }

    public void setLocaleCode(String localeCode) {
        this.localeCode = localeCode;
    }

    // countryLocaleCodeChanged() not reproduced: its real signature needs javax.faces.event.ValueChangeEvent — no equivalent in the target stack.
}
