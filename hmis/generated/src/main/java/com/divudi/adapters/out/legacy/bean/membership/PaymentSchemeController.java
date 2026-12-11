package com.divudi.adapters.out.legacy.bean.membership;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.membership.AllowedPaymentMethod;
import com.divudi.core.entity.membership.MembershipScheme;
import com.divudi.core.entity.membership.RestrictedPaymentMethod;
import com.divudi.adapters.out.legacy.core.facade.AllowedPaymentMethodFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentSchemeFacade;
import com.divudi.adapters.out.legacy.core.facade.RestrictedPaymentMethodFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.membership.PaymentSchemeDuplicationService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PaymentSchemeController implements Serializable {

    public PaymentSchemeController() {
    }

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(PaymentSchemeController.class.getName());

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PaymentSchemeFacade ejbFacade;

    @Autowired
    @Lazy
    AllowedPaymentMethodFacade allowedPaymentMethodFacade;

    @Autowired
    @Lazy
    RestrictedPaymentMethodFacade restrictedPaymentMethodFacade;

    @Autowired
    @Lazy
    private PaymentSchemeDuplicationService paymentSchemeDuplicationService;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    com.divudi.bean.common.EnumController enumController;

    MembershipScheme membershipScheme;

    AllowedPaymentMethod paymentSchemeAllowedPaymentMethod;

    RestrictedPaymentMethod paymentSchemeRestrictedPaymentMethod;

    List<PaymentScheme> selectedItems;

    private PaymentScheme paymentScheme;

    PaymentScheme paymentSchemeForAllowPayment;

    private List<PaymentScheme> items = null;

    List<AllowedPaymentMethod> allowedPaymentMethods;

    List<RestrictedPaymentMethod> restrictedPaymentMethods;

    String selectText = "";

    private List<PaymentScheme> allPaymentSchemes;

    public AllowedPaymentMethod getCurrentAllowedPaymentMethod() {
        if (paymentSchemeAllowedPaymentMethod == null) {
            paymentSchemeAllowedPaymentMethod = new AllowedPaymentMethod();
        }
        return paymentSchemeAllowedPaymentMethod;
    }

    public void setCurrentAllowedPaymentMethod(AllowedPaymentMethod paymentSchemeAllowedPaymentMethod) {
        this.paymentSchemeAllowedPaymentMethod = paymentSchemeAllowedPaymentMethod;
    }

    public PaymentScheme getPaymentSchemeForAllowPayment() {
        return paymentSchemeForAllowPayment;
    }

    public void setPaymentSchemeForAllowPayment(PaymentScheme paymentSchemeForAllowPayment) {
        this.paymentSchemeForAllowPayment = paymentSchemeForAllowPayment;
    }

    public AllowedPaymentMethodFacade getAllowedPaymentMethodFacade() {
        return allowedPaymentMethodFacade;
    }

    public void setAllowedPaymentMethodFacade(AllowedPaymentMethodFacade allowedPaymentMethodFacade) {
        this.allowedPaymentMethodFacade = allowedPaymentMethodFacade;
    }

    public RestrictedPaymentMethod getCurrentRestrictedPaymentMethod() {
        if (paymentSchemeRestrictedPaymentMethod == null) {
            paymentSchemeRestrictedPaymentMethod = new RestrictedPaymentMethod();
        }
        return paymentSchemeRestrictedPaymentMethod;
    }

    public void setCurrentRestrictedPaymentMethod(RestrictedPaymentMethod paymentSchemeRestrictedPaymentMethod) {
        this.paymentSchemeRestrictedPaymentMethod = paymentSchemeRestrictedPaymentMethod;
    }

    public RestrictedPaymentMethodFacade getRestrictedPaymentMethodFacade() {
        return restrictedPaymentMethodFacade;
    }

    public void setRestrictedPaymentMethodFacade(RestrictedPaymentMethodFacade restrictedPaymentMethodFacade) {
        this.restrictedPaymentMethodFacade = restrictedPaymentMethodFacade;
    }

    public MembershipScheme getMembershipScheme() {
        return membershipScheme;
    }

    public void setMembershipScheme(MembershipScheme membershipScheme) {
        this.membershipScheme = membershipScheme;
    }

    @Deprecated
    public boolean checkPaymentMethodError(PaymentMethod paymentMethod, PaymentMethodData paymentMethodData) {
        return checkPaymentMethodError(paymentMethod, paymentMethodData, null, null);
    }

    @Deprecated
    public boolean checkPaymentMethodError(PaymentMethod paymentMethod, PaymentMethodData paymentMethodData, Double netTotal, Double cashPaid) {
        if (paymentMethod == PaymentMethod.Cheque) {
            if (((paymentMethodData.getCheque().getInstitution() == null) || (paymentMethodData.getCheque().getNo() == null)) || (paymentMethodData.getCheque().getDate() == null)) {
                JsfUtil.addErrorMessage("Please select Cheque Number,Bank and Cheque Date");
                return true;
            }
        }
        if (paymentMethod == PaymentMethod.Slip) {
            if ((paymentMethodData.getSlip().getInstitution() == null) || (paymentMethodData.getSlip().getDate() == null)) {
                JsfUtil.addErrorMessage("Please Fill Memo,Bank and Slip Date ");
                return true;
            }
        }
        if (paymentMethod == PaymentMethod.Card) {
            if ((paymentMethodData.getCreditCard().getInstitution() == null) || (paymentMethodData.getCreditCard().getNo() == null)) {
                JsfUtil.addErrorMessage("Please Fill Credit Card Number and Bank");
                return true;
            }
        }
        if (paymentMethod == PaymentMethod.ewallet) {
            if (((paymentMethodData.getEwallet().getInstitution() == null) || (paymentMethodData.getEwallet().getReferenceNo() == null)) || paymentMethodData.getEwallet().getReferenceNo().trim().isEmpty()) {
                JsfUtil.addErrorMessage("Please Fill eWallet Reference Number and Bank");
                return true;
            }
        }
        if (configOptionApplicationController.getBooleanValueByKey("Need to Enter the Cash Tendered Amount to Settle Pharmacy Retail Bill", true)) {
            if (paymentMethod == PaymentMethod.Cash) {
                if ((cashPaid != null) && (netTotal != null)) {
                    if (cashPaid == 0.0) {
                        JsfUtil.addErrorMessage("Please enter the paid amount");
                        return true;
                    }
                    if (cashPaid < netTotal) {
                        JsfUtil.addErrorMessage("Please select tendered amount correctly");
                        return true;
                    }
                }
            }
        }
        return false;
    }

    public boolean checkPaid(PaymentMethod paymentMethod, double paid, double amount) {
        if (paymentMethod == PaymentMethod.Cash) {
            if (paid == 0.0) {
                JsfUtil.addErrorMessage("Please select tendered amount correctly");
                return true;
            }
            if (paid < amount) {
                JsfUtil.addErrorMessage("Please select tendered amount correctly");
                return true;
            }
        }
        return false;
    }

    public void setItems(List<PaymentScheme> items) {
        this.items = items;
    }

    public List<PaymentScheme> getSelectedItems() {
        selectedItems = getFacade().findByJpql(((((("select c from PaymentScheme c" + " where c.retired=false ") + " and c.membershipScheme is null ") + " and (c.name) like '%") + getSelectText().toUpperCase()) + "%' ") + " order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        paymentScheme = new PaymentScheme();
        paymentSchemeAllowedPaymentMethod = new AllowedPaymentMethod();
    }

    public void prepareAddRestrictedPaymentMethod() {
        paymentSchemeRestrictedPaymentMethod = new RestrictedPaymentMethod();
    }

    public void resetRestrictedPaymentMethodForm() {
        paymentScheme = null;
        paymentSchemeRestrictedPaymentMethod = null;
        restrictedPaymentMethods = null;
        items = null;
    }

    public void prepareAddAllowedPaymentMethod() {
        paymentSchemeAllowedPaymentMethod = new AllowedPaymentMethod();
    }

    public void resetAllowedPaymentMethodForm() {
        paymentScheme = null;
        paymentSchemeAllowedPaymentMethod = null;
        allowedPaymentMethods = null;
        items = null;
    }

    public String navigateToManageRestrictedPaymentMethod() {
        paymentScheme = null;
        membershipScheme = null;
        paymentSchemeRestrictedPaymentMethod = null;
        restrictedPaymentMethods = null;
        items = null;
        return "/admin/pricing/payment_scheme_payment_method_restricted?faces-redirect=true";
    }

    public void setSelectedItems(List<PaymentScheme> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    public void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getName() == null || getCurrent().getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please Add the Scheme Name");
            return;
        }

        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(paymentScheme);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            paymentScheme.setCreatedAt(new Date());
            paymentScheme.setCreater(getSessionController().getLoggedUser());
            getFacade().create(paymentScheme);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        
        createPaymentSchemes();
        prepareAdd();
    }

    public void saveSelectedAllowedPaymentMethod() {
        if (getCurrentAllowedPaymentMethod().getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Please Select Payment Methord");
            return;
        }

        if (getCurrent() != null) {
            if (getCurrent().getId() != null) {
                getCurrentAllowedPaymentMethod().setPaymentScheme(getCurrent());
            }
        }
        if (getMembershipScheme() != null) {
            if (getMembershipScheme().getId() != null) {
                getCurrentAllowedPaymentMethod().setMembershipScheme(getMembershipScheme());
            }
        }

        if (getCurrentAllowedPaymentMethod().getId() != null && getCurrentAllowedPaymentMethod().getId() > 0) {
            getAllowedPaymentMethodFacade().edit(getCurrentAllowedPaymentMethod());
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            getCurrentAllowedPaymentMethod().setCreatedAt(new Date());
            getCurrentAllowedPaymentMethod().setCreater(getSessionController().getLoggedUser());
            getAllowedPaymentMethodFacade().create(getCurrentAllowedPaymentMethod());
            JsfUtil.addSuccessMessage("Saved Successfully");
        }

        paymentSchemeAllowedPaymentMethod = null;
        createAllowedPaymentMethods();
        //  createPaymentSchemesMembership();
        //    recreateModel();
    }

    public void saveSelectedRestrictedPaymentMethod() {
        if (getCurrent() == null || getCurrent().getId() == null) {
            JsfUtil.addErrorMessage("Please select a Discount Scheme first");
            return;
        }

        if (getCurrentRestrictedPaymentMethod().getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Please Select Payment Method");
            return;
        }

        String dupJpql = "SELECT r FROM RestrictedPaymentMethod r "
                + " WHERE r.retired = false "
                + " AND r.paymentScheme = :ps "
                + " AND r.paymentMethod = :pm";
        HashMap dupParams = new HashMap();
        dupParams.put("ps", getCurrent());
        dupParams.put("pm", getCurrentRestrictedPaymentMethod().getPaymentMethod());
        RestrictedPaymentMethod existing = getRestrictedPaymentMethodFacade().findFirstByJpql(dupJpql, dupParams);

        if (existing != null) {
            Long currentId = getCurrentRestrictedPaymentMethod().getId();
            if (currentId == null || !existing.getId().equals(currentId)) {
                JsfUtil.addErrorMessage("This Payment Method is already added to the selected Discount Scheme");
                return;
            }
        }

        getCurrentRestrictedPaymentMethod().setPaymentScheme(getCurrent());

        if (getCurrentRestrictedPaymentMethod().getId() != null && getCurrentRestrictedPaymentMethod().getId() > 0) {
            getRestrictedPaymentMethodFacade().edit(getCurrentRestrictedPaymentMethod());
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            getCurrentRestrictedPaymentMethod().setCreatedAt(new Date());
            getCurrentRestrictedPaymentMethod().setCreater(getSessionController().getLoggedUser());
            getRestrictedPaymentMethodFacade().create(getCurrentRestrictedPaymentMethod());
            JsfUtil.addSuccessMessage("Saved Successfully");
        }

        paymentSchemeRestrictedPaymentMethod = null;
        createRestrictedPaymentMethods();
    }

    public void deleteAllowedPaymentMethod() {
        if (paymentSchemeAllowedPaymentMethod != null && paymentSchemeAllowedPaymentMethod.getId() != null) {
            paymentSchemeAllowedPaymentMethod.setRetired(true);
            paymentSchemeAllowedPaymentMethod.setRetiredAt(new Date());
            paymentSchemeAllowedPaymentMethod.setRetirer(getSessionController().getLoggedUser());
            getAllowedPaymentMethodFacade().edit(paymentSchemeAllowedPaymentMethod);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        paymentSchemeAllowedPaymentMethod = null;
        createAllowedPaymentMethods();
    }

    public void deleteRestrictedPaymentMethod() {
        if (paymentSchemeRestrictedPaymentMethod != null && paymentSchemeRestrictedPaymentMethod.getId() != null) {
            paymentSchemeRestrictedPaymentMethod.setRetired(true);
            paymentSchemeRestrictedPaymentMethod.setRetiredAt(new Date());
            paymentSchemeRestrictedPaymentMethod.setRetirer(getSessionController().getLoggedUser());
            getRestrictedPaymentMethodFacade().edit(paymentSchemeRestrictedPaymentMethod);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        paymentSchemeRestrictedPaymentMethod = null;
        createRestrictedPaymentMethods();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public PaymentSchemeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PaymentSchemeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PaymentScheme getCurrent() {
        if (paymentScheme == null) {
            paymentScheme = new PaymentScheme();
        }
        return paymentScheme;
    }

    public void setCurrent(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public void delete() {
        if (paymentScheme != null) {
            paymentScheme.setRetired(true);
            paymentScheme.setRetiredAt(new Date());
            paymentScheme.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(paymentScheme);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        paymentScheme = null;
        getCurrent();
    }

    // TODO(body: retention_calls_stubbed_member:duplicate)
    public void duplicateSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for duplicateSelected — see lower::lir's module docs");
    }

    private PaymentSchemeFacade getFacade() {
        return ejbFacade;
    }

    public List<PaymentScheme> getItems() {
        if (items == null) {
            createPaymentSchemes();
        }
        return items;
    }

    public void createPaymentSchemes() {
        String temSql;
        temSql = ("SELECT i FROM PaymentScheme i " + " where  i.retired=false ") + " order by i.orderNo, i.name";
        items = getFacade().findByJpql(temSql);
    }

    public String navigateToPaymentScheme() {
        createPaymentSchemes();
        prepareAdd();
        return "/admin/pricing/payment_scheme?faces-redirect=true";
    }

    public List<PaymentScheme> getPaymentSchemesForChannel() {
        return createPaymentSchemes(false, false, true);
    }

    public List<PaymentScheme> getPaymentSchemesForOPD() {
        return createPaymentSchemes(true, false, false);
    }

    public List<PaymentScheme> getPaymentSchemesForPharmacy() {
        return createPaymentSchemes(false, true, false);
    }

    public List<PaymentScheme> getPaymentSchemesForInward() {
        return getPaymentSchemesForInward(null);
    }

    public List<PaymentScheme> getPaymentSchemesForInward(PaymentMethod paymentMethod) {
        StringBuilder jpql = new StringBuilder("SELECT i FROM PaymentScheme i WHERE i.retired = false AND i.validForInpatientBills = true");
        Map<String, Object> parameters = new HashMap<>();
        if (sessionController.getDepartment() != null) {
            boolean departmentSpecific = configOptionApplicationController.getBooleanValueByKey(
                    "Department Specific Discount Schemes for " + sessionController.getDepartment().getName(), false
            );
            if (departmentSpecific) {
                jpql.append(" AND i.department = :dep");
                parameters.put("dep", sessionController.getDepartment());
            }
        }
        if (paymentMethod != null) {
            jpql.append(" AND (i NOT IN (SELECT apm.paymentScheme FROM AllowedPaymentMethod apm WHERE apm.retired = false AND apm.paymentScheme IS NOT NULL)")
                    .append(" OR i IN (SELECT apm2.paymentScheme FROM AllowedPaymentMethod apm2 WHERE apm2.retired = false AND apm2.paymentMethod = :pm))");
            parameters.put("pm", paymentMethod);
        }
        jpql.append(" ORDER BY i.orderNo, i.name");
        return getFacade().findByJpql(jpql.toString(), parameters);
    }

    public List<PaymentScheme> createPaymentSchemes(boolean includeOpd, boolean includePharmacy, boolean includeChannel) {
        StringBuilder jpql = new StringBuilder("SELECT i FROM PaymentScheme i WHERE i.retired = false");
        Map<String, Object> parameters = new HashMap<>();
        if (includePharmacy) {
            jpql.append(" AND i.validForPharmacy = true");
        }
        if (includeChannel) {
            jpql.append(" AND i.validForChanneling = true");
        }
        if (includeOpd) {
            jpql.append(" AND i.validForBilledBills = true");
        }
        if (sessionController.getDepartment() != null) {
            boolean departmentSpecific = configOptionApplicationController.getBooleanValueByKey("Department Specific Discount Schemes for " + sessionController.getDepartment().getName(), false);
            if (departmentSpecific) {
                jpql.append(" AND i.department = :dep");
                parameters.put("dep", sessionController.getDepartment());
            }
        }
        jpql.append(" ORDER BY i.orderNo, i.name");
        return getFacade().findByJpql(jpql.toString(), parameters);
    }

    public List<PaymentScheme> completePaymentScheme(String qry) {
        List<PaymentScheme> c;
        HashMap hm = new HashMap();
        String sql = (("select c from PaymentScheme c " + " where c.retired=false ") + " and (c.name) like :q ") + " order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        c = getFacade().findByJpql(sql, hm);
        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public List<PaymentScheme> completePaymentSchemeChannel(String qry) {
        List<PaymentScheme> c;
        HashMap hm = new HashMap();
        String sql = ((("select c from PaymentScheme c " + " where c.retired=false ") + " and c.validForChanneling=true ") + " and (c.name) like :q ") + " order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        c = getFacade().findByJpql(sql, hm);
        if (c == null) {
            c = new ArrayList<>();
        }
        return c;
    }

    public void createAllowedPaymentMethods() {
        String temSql;
        temSql = ((("SELECT i FROM AllowedPaymentMethod i " + " where  i.retired=false ") + " and (i.membershipScheme=:mem ") + " or i.paymentScheme=:pay )") + " order by i.paymentMethod";
        HashMap hm = new HashMap();
        hm.put("mem", membershipScheme);
        hm.put("pay", paymentScheme);
        allowedPaymentMethods = getAllowedPaymentMethodFacade().findByJpql(temSql, hm);
    }

    public List<AllowedPaymentMethod> getAllowedPaymentMethods() {
        return allowedPaymentMethods;
    }

    public void setAllowedPaymentMethods(List<AllowedPaymentMethod> allowedPaymentMethods) {
        this.allowedPaymentMethods = allowedPaymentMethods;
    }

    public List<PaymentMethod> getAvailablePaymentMethodsForAllowed() {
        List<PaymentMethod> available = new ArrayList<>();
        PaymentMethod selected = paymentSchemeAllowedPaymentMethod == null
                ? null : paymentSchemeAllowedPaymentMethod.getPaymentMethod();
        java.util.Set<PaymentMethod> alreadyAdded = new java.util.HashSet<>();
        if (allowedPaymentMethods != null) {
            for (AllowedPaymentMethod a : allowedPaymentMethods) {
                if (a.getPaymentMethod() != null) {
                    alreadyAdded.add(a.getPaymentMethod());
                }
            }
        }
        for (PaymentMethod pm : enumController.getPaymentMethods()) {
            if (pm.equals(selected) || !alreadyAdded.contains(pm)) {
                available.add(pm);
            }
        }
        return available;
    }

    public void createRestrictedPaymentMethods() {
        if (((paymentScheme == null) || (paymentScheme.getId() == null)) && ((membershipScheme == null) || (membershipScheme.getId() == null))) {
            restrictedPaymentMethods = new ArrayList<>();
            return;
        }
        String temSql = ((("SELECT i FROM RestrictedPaymentMethod i " + " where  i.retired=false ") + " and (i.membershipScheme=:mem ") + " or i.paymentScheme=:pay )") + " order by i.paymentMethod";
        HashMap hm = new HashMap();
        hm.put("mem", membershipScheme);
        hm.put("pay", paymentScheme);
        restrictedPaymentMethods = getRestrictedPaymentMethodFacade().findByJpql(temSql, hm);
    }

    public List<RestrictedPaymentMethod> getRestrictedPaymentMethods() {
        return restrictedPaymentMethods;
    }

    public void setRestrictedPaymentMethods(List<RestrictedPaymentMethod> restrictedPaymentMethods) {
        this.restrictedPaymentMethods = restrictedPaymentMethods;
    }

    public boolean isExpired(PaymentScheme ps) {
        if (ps == null) {
            return false;
        }
        Date expiryDate = ps.getExpiryDate();
        if (expiryDate == null) {
            return false;
        }
        return new Date().after(expiryDate);
    }

    public boolean isCurrentSchemeExpired() {
        return isExpired(paymentScheme);
    }

    public List<PaymentScheme> getAllPaymentSchemes() {
        allPaymentSchemes = createPaymentSchemes(true, true, true);
        return allPaymentSchemes;
    }

    public void setAllPaymentSchemes(List<PaymentScheme> allPaymentSchemes) {
        this.allPaymentSchemes = allPaymentSchemes;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PaymentSchemeControllerConverter {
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

    // TODO(nested_supertype_dropped: Converter)
    public static class AllowedPaymentMethodConverter {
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

    // TODO(nested_supertype_dropped: Converter)
    public static class RestrictedPaymentMethodConverter {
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
