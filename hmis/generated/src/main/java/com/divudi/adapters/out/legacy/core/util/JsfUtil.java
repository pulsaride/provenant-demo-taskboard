package com.divudi.adapters.out.legacy.core.util;

import com.divudi.adapters.out.legacy.UiEffects;

import jakarta.faces.application.FacesMessage;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class JsfUtil {

    public static final String START_SHIFT_FIRST_MESSAGE = "Please start your shift before making payments or billing. Use Start Shift on this page.";
    // TODO(methods_dropped_legacy_signature: getSelectItems, getObjectFromRequestParameter, getAsConvertedString)

    // getSelectItems() not reproduced: its real signature needs javax.faces.model.SelectItem — no equivalent in the target stack.

    public static void addErrorMessages(List<String> messages) {
        for (String message : messages) {
            addErrorMessage(message);
        }
    }

    public static void addErrorMessage(String msg) {
        FacesMessage facesMsg = new FacesMessage(FacesMessage.SEVERITY_ERROR, msg, null);
        UiEffects.current().addMessage(null, facesMsg);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getFlash)
    public static void addErrorMessageForRedirect(String msg) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addErrorMessageForRedirect — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addErrorMessageForRedirect)
    public static void addStartShiftFirstMessageForRedirect() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addStartShiftFirstMessageForRedirect — see lower::lir's module docs");
    }

    public static void addSuccessMessage(String msg) {
        FacesMessage facesMsg = new FacesMessage(FacesMessage.SEVERITY_INFO, msg, null);
        UiEffects.current().addMessage(null, facesMsg);
    }

    public static void addInfoMessage(String string) {
        FacesMessage facesMsg = new FacesMessage(FacesMessage.SEVERITY_INFO, string, null);
        UiEffects.current().addMessage(null, facesMsg);
    }

    public static void addWarningMessage(String msg) {
        FacesMessage facesMsg = new FacesMessage(FacesMessage.SEVERITY_WARN, msg, null);
        UiEffects.current().addMessage(null, facesMsg);
    }

    // TODO(body: legacy_framework_local_type)
    public static String getRequestParameter(String key) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getRequestParameter — see lower::lir's module docs");
    }

    // getObjectFromRequestParameter() not reproduced: its real signature needs javax.faces.convert.Converter, javax.faces.component.UIComponent — no equivalent in the target stack.

    public static <T> List<T> setToList(Set<T> set) {
        return new ArrayList<T>(set);
    }

    // getAsConvertedString() not reproduced: its real signature needs javax.faces.convert.Converter — no equivalent in the target stack.

    public static void addErrorMessage(Exception ex, String defaultMsg) {
        String msg = ex.getLocalizedMessage();
        if (msg != null && !msg.isEmpty()) {
            addErrorMessage(msg);
        } else {
            addErrorMessage(defaultMsg);
        }
    }

    public static Double parseAmountFilter(String rawValue) {
        if (rawValue == null) {
            return null;
        }
        String text = rawValue.trim();
        if (!text.matches("-?(\\d{1,3}(,\\d{3})+|\\d+)(\\.\\d+)?")) {
            return null;
        }
        double value = Double.parseDouble(text.replace(",", ""));
        return Double.isInfinite(value) ? null : value;
    }

    // TODO(body: legacy_framework_local_type)
    public static String exactAmountFilter(String fieldPath, String paramName, String rawValue, String label, Map params) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exactAmountFilter — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:isValidationFailed)
    public static boolean isValidationPassed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isValidationPassed — see lower::lir's module docs");
    }

    public enum PersistAction {
        CREATE,
        DELETE,
        UPDATE,
        ;
    }
}
