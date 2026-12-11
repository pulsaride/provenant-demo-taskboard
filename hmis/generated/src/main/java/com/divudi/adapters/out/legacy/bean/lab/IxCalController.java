package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationItem;
import com.divudi.core.entity.lab.IxCal;
import com.divudi.core.entity.lab.ReportItem;
import com.divudi.adapters.out.legacy.core.facade.InvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationItemFacade;
import com.divudi.adapters.out.legacy.core.facade.IxCalFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class IxCalController implements Serializable {

    public IxCalController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private IxCalFacade ixCalFacade;

    @Autowired
    @Lazy
    InvestigationItemFacade iiFacade;

    @Autowired
    @Lazy
    InvestigationFacade ixFacade;

    @Autowired
    @Lazy
    IxCalFacade iivcFacade;

    private List<IxCal> items = null;

    List<InvestigationItem> vals;

    List<InvestigationItem> cals;

    Investigation ix;

    InvestigationItem val;

    InvestigationItem cal;

    IxCal reIxCal;

    IxCal addingIxCal;

    public IxCalFacade getIivcFacade() {
        return iivcFacade;
    }

    public void setIivcFacade(IxCalFacade iivcFacade) {
        this.iivcFacade = iivcFacade;
    }

    public IxCal getAddingIxCal() {
        if (addingIxCal == null) {
            addingIxCal = new IxCal();
        }
        return addingIxCal;
    }

    public void setAddingIxCal(IxCal addingIxCal) {
        this.addingIxCal = addingIxCal;
    }

    public IxCal getReIxCal() {
        return reIxCal;
    }

    public void setReIxCal(IxCal reIxCal) {
        this.reIxCal = reIxCal;
    }

    public void addCal() {
        if (ix == null) {
            JsfUtil.addErrorMessage("Investigation ?");
            return;
        }
        if (cal == null) {
            JsfUtil.addErrorMessage("Calculation ?");
            return;
        }
        if (addingIxCal == null) {
            JsfUtil.addErrorMessage("Cal?");
            return;
        }
        addingIxCal.setCalIxItem(cal);
        //////// // System.out.println("id is " + addingIxCal.getId());
        if (addingIxCal.getId() == null || addingIxCal.getId() == 0) {
            //////// // System.out.println("iivc creating");
            getIivcFacade().create(addingIxCal);
        } else {
            //////// // System.out.println("iivc editing");
            getIivcFacade().edit(addingIxCal);
        }
        items.add(addingIxCal);
        addingIxCal = new IxCal();
        JsfUtil.addSuccessMessage("Added");
    }

    public IxCal lastCal() {
        IxCal tcal = null;
        if ((items != null) || (items.isEmpty() != true)) {
            tcal = items.get(items.size() - 1);
        }
        return tcal;
    }

    public void removeLastCal() {
        if (items != null && items.isEmpty() != true) {
            IxCal tcal = lastCal();
            tcal.setRetired(true);
            tcal.setRetiredAt(new Date());
            tcal.setRetirer(sessionController.getLoggedUser());
            getIivcFacade().edit(tcal);
        }
    }

    public InvestigationItem getCal() {
        return cal;
    }

    public void setCal(InvestigationItem cal) {
        this.cal = cal;
    }

    public InvestigationItemFacade getIiFacade() {
        return iiFacade;
    }

    public void setIiFacade(InvestigationItemFacade iiFacade) {
        this.iiFacade = iiFacade;
    }

    public InvestigationFacade getIxFacade() {
        return ixFacade;
    }

    public void setIxFacade(InvestigationFacade ixFacade) {
        this.ixFacade = ixFacade;
    }

    public Investigation getIx() {
        return ix;
    }

    public void setIx(Investigation ix) {
        this.ix = ix;
    }

    public List<InvestigationItem> getVals() {
        if (ix != null) {
            Map m = new HashMap();
            m.put("iit", InvestigationItemType.Value);
            vals = getIiFacade().findByJpql(("select i from InvestigationItem i where i.retired=false and i.item.id = " + ix.getId()) + " and i.ixItemType =:iit", m, TemporalType.TIMESTAMP);
        }
        if (vals == null) {
            vals = new ArrayList<InvestigationItem>();
        }
        return vals;
    }

    public List<InvestigationItem> getCals() {
        if (ix != null) {
            String jpql;
            jpql = "select i from InvestigationItem i where i.retired=false and i.item.id = " + ix.getId() + " and i.ixItemType = :iit order by i.cssTop";
            Map m = new HashMap();
            m.put("iit", InvestigationItemType.Calculation);
            cals = getIiFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP);
            if (cals == null) {
                cals = new ArrayList<InvestigationItem>();
            }
        }
//        cals = new ArrayList<InvestigationItem>();
        if (ix != null) {
            //////// // System.out.println("ii count is " + ix.getReportItems().size());
            for (ReportItem ii : ix.getReportItems()) {

                if (ii instanceof InvestigationItem && ii.getIxItemType() == InvestigationItemType.Calculation) {
                    //////// // System.out.println("ii is " + ii);
                }
            }
        }
        return cals;
    }

    public InvestigationItem getVal() {
        return val;
    }

    public void setVal(InvestigationItem val) {
        this.val = val;
    }

    public IxCalFacade getEjbFacade() {
        return ixCalFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    private IxCalFacade getFacade() {
        return ixCalFacade;
    }

    public List<IxCal> getItems() {
        String sql;
        if ((ix != null) && (cal != null)) {
            sql = "select i from IxCal i where (i.retired=false or i.retired is null) and i.calIxItem.id = " + cal.getId();
            items = getFacade().findByJpql(sql);
        }
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class IxCalControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
