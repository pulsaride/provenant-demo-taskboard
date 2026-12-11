package com.divudi.adapters.out.legacy.bean.membership;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.RoomCategoryController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.core.entity.membership.MembershipScheme;
import com.divudi.adapters.out.legacy.core.facade.PriceMatrixFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InwardMemberShipDiscount implements Serializable {

    public InwardMemberShipDiscount() {
    }

    private MembershipScheme currentMembershipScheme;

    private PaymentMethod currentPaymentMethod;

    private Institution institution;

    private List<PriceMatrix> items;

    @Inject
    private EnumController enumController;

    @Inject
    private SessionController sessionController;

    @Autowired
    @Lazy
    private PriceMatrixFacade priceMatrixFacade;

    @Inject
    PriceMatrixController priceMatrixController;

    AdmissionType admissionType;

    @Inject
    RoomCategoryController roomCategoryController;

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    public void edit(PriceMatrix inwardPriceAdjustment) {
        getPriceMatrixFacade().edit(inwardPriceAdjustment);
    }

    public void makeNull() {
        currentMembershipScheme = null;
        currentPaymentMethod = null;
        items = null;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public RoomCategoryController getRoomCategoryController() {
        return roomCategoryController;
    }

    public void setRoomCategoryController(RoomCategoryController roomCategoryController) {
        this.roomCategoryController = roomCategoryController;
    }

    public void createItems() {
        if (getCurrentPaymentMethod() == null || admissionType == null) {
            return;
        }
        items = new ArrayList<>();
        for (InwardChargeType ict : getEnumController().getInwardChargeTypes()) {
            if (ict == InwardChargeType.RoomCharges
                    || ict == InwardChargeType.AdministrationCharge
                    || ict == InwardChargeType.LinenCharges
                    || ict == InwardChargeType.MOCharges
                    || ict == InwardChargeType.MaintainCharges
                    || ict == InwardChargeType.MedicalCareICU
                    || ict == InwardChargeType.NursingCharges) {
                for (RoomCategory rm : getRoomCategoryController().getItems()) {
                    items.add(getPriceMatrixController().getInwardMemberShipDiscount(getCurrentMembershipScheme(), getInstitution(), getCurrentPaymentMethod(), ict, admissionType, rm, getSessionController().getLoggedUser()));
                }
            }

            items.add(getPriceMatrixController().getInwardMemberShipDiscount(getCurrentMembershipScheme(), getInstitution(), getCurrentPaymentMethod(), ict, admissionType, getSessionController().getLoggedUser()));

        }
    }

    public MembershipScheme getCurrentMembershipScheme() {
        return currentMembershipScheme;
    }

    public void setCurrentMembershipScheme(MembershipScheme currentMembershipScheme) {
        this.currentMembershipScheme = currentMembershipScheme;
    }

    public PaymentMethod getCurrentPaymentMethod() {
        return currentPaymentMethod;
    }

    public void setCurrentPaymentMethod(PaymentMethod currentPaymentMethod) {
        this.currentPaymentMethod = currentPaymentMethod;
    }

    public List<PriceMatrix> getItems() {
        return items;
    }

    public void setItems(List<PriceMatrix> items) {
        this.items = items;
    }

    public EnumController getEnumController() {
        return enumController;
    }

    public void setEnumController(EnumController enumController) {
        this.enumController = enumController;
    }

    public PriceMatrixFacade getPriceMatrixFacade() {
        return priceMatrixFacade;
    }

    public void setPriceMatrixFacade(PriceMatrixFacade priceMatrixFacade) {
        this.priceMatrixFacade = priceMatrixFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }
}
