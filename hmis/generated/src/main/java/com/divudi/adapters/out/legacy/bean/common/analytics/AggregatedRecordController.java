package com.divudi.adapters.out.legacy.bean.common.analytics;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.analytics.AggregatedRecord;
import com.divudi.adapters.out.legacy.core.facade.AggregatedRecordFacade;
import com.divudi.adapters.out.legacy.service.AggregatedRecordService;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class AggregatedRecordController implements Serializable {

    public AggregatedRecordController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private AggregatedRecordFacade ejbFacade;

    AggregatedRecordService aggregatedRecordService;

    private AggregatedRecord current;

    private List<AggregatedRecord> items;

    public AggregatedRecord getCurrent() {
        if (current == null) {
            current = new AggregatedRecord();
        }
        return current;
    }

    public void setCurrent(AggregatedRecord current) {
        this.current = current;
    }

    public List<AggregatedRecord> getItems() {
        if (items == null) {
            items = getFacade().findAll();
        }
        return items;
    }

    public void setItems(List<AggregatedRecord> items) {
        this.items = items;
    }

    private AggregatedRecordFacade getFacade() {
        return ejbFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AggregatedRecordConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(java.lang.Long value) {
            return value.toString();
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
