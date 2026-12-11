package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BankAccountType;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.hr.BankAccount;
import com.divudi.adapters.out.legacy.core.facade.BankAccountFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class BankAccountController implements Serializable {

    public BankAccountController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private BankAccountFacade ejbFacade;

    private BankAccount current;

    private List<BankAccount> items = null;

    private Institution filterBank;

    public String manageBankAccounts() {
        current = new BankAccount();
        return "/admin/institutions/bank_account?faces-redirect=true";
    }

    public void save(BankAccount bankAccount) {
        if (bankAccount == null) {
            return;
        }
        if (bankAccount.getId() != null) {
            getFacade().edit(bankAccount);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            bankAccount.setCreatedAt(new Date());
            bankAccount.setCreater(getSessionController().getLoggedUser());
            getFacade().create(bankAccount);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
    }

    public List<BankAccount> completeBankAccount(String qry) {
        List<BankAccount> list;
        String jpql;
        HashMap params = new HashMap();
        jpql = (("select b from BankAccount b " + " where b.retired=false ") + " and (UPPER(b.accountNo) like :q or UPPER(b.accountName) like :q ) ") + " order by b.accountName";
        params.put("q", ("%" + qry.toUpperCase()) + "%");
        list = getFacade().findByJpql(jpql, params);
        if (list == null) {
            list = new ArrayList<>();
        }
        return list;
    }

    public void prepareAdd() {
        current = new BankAccount();
        current.setBankAccountType(BankAccountType.BANK_ACCOUNT);
    }

    public void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getInstitution() == null) {
            JsfUtil.addErrorMessage("Please select an Institution");
            return;
        }
        if (getCurrent().getBank() == null) {
            JsfUtil.addErrorMessage("Please select a Bank");
            return;
        }
        if (getCurrent().getBankBranch() == null) {
            JsfUtil.addErrorMessage("Please select a Bank Branch");
            return;
        }
        if (getCurrent().getAccountNo() == null || getCurrent().getAccountNo().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter Account Number");
            return;
        }
        getCurrent().setBankAccountType(BankAccountType.BANK_ACCOUNT);

        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public BankAccountFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(BankAccountFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BankAccount getCurrent() {
        if (current == null) {
            current = new BankAccount();
        }
        return current;
    }

    public void setCurrent(BankAccount current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private BankAccountFacade getFacade() {
        return ejbFacade;
    }

    public void onFilterBankChange() {
        recreateModel();
    }

    public Institution getFilterBank() {
        return filterBank;
    }

    public void setFilterBank(Institution filterBank) {
        this.filterBank = filterBank;
    }

    public List<BankAccount> getItems() {
        if ((items == null) || items.isEmpty()) {
            String j;
            HashMap params = new HashMap();
            if (filterBank != null) {
                j = "SELECT ba FROM BankAccount ba WHERE ba.retired = false AND ba.bank = :bank ORDER BY ba.accountNo";
                params.put("bank", filterBank);
            } else {
                j = "SELECT ba FROM BankAccount ba WHERE ba.retired = false ORDER BY ba.accountNo";
            }
            items = getFacade().findByJpql(j, params);
            if (items == null) {
                items = new ArrayList<>();
            }
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class BankAccountConverter {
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
