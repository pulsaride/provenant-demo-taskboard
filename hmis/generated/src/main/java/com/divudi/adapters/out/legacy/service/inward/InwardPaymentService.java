package com.divudi.adapters.out.legacy.service.inward;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BilledBillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositFacade;
import com.divudi.adapters.out.legacy.service.PaymentService;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InwardPaymentService {

    @Autowired
    @Lazy
    private BilledBillFacade billedBillFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private PatientDepositFacade patientDepositFacade;

    @Autowired
    @Lazy
    private PaymentService paymentService;

    public Bill savePaymentBillWithPayments(BilledBill bill, PaymentMethodData paymentMethodData, Institution institution, Department department, WebUser webUser) {
        return savePaymentBillWithPayments(bill, paymentMethodData, institution, department, webUser, true);
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public Bill savePaymentBillWithPayments(BilledBill bill, PaymentMethodData paymentMethodData, Institution institution, Department department, WebUser webUser, boolean updateDrawer) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePaymentBillWithPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public Bill saveRefundBillWithPayments(Bill bill, Bill originalBill, PaymentMethodData paymentMethodData, WebUser webUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveRefundBillWithPayments — see lower::lir's module docs");
    }

    public void reloadPatientDeposits(PaymentMethodData paymentMethodData) {
        if (paymentMethodData == null) {
            return;
        }
        reloadPatientDeposit(paymentMethodData.getPatient_deposit());
        ComponentDetail multiple = paymentMethodData.getPaymentMethodMultiple();
        if (multiple != null && multiple.getMultiplePaymentMethodComponentDetails() != null) {
            for (ComponentDetail cd : multiple.getMultiplePaymentMethodComponentDetails()) {
                if (cd != null && cd.getPaymentMethodData() != null) {
                    reloadPatientDeposit(cd.getPaymentMethodData().getPatient_deposit());
                }
            }
        }
    }

    private void reloadPatientDeposit(ComponentDetail detail) {
        if (((detail == null) || (detail.getPatientDepost() == null)) || (detail.getPatientDepost().getId() == null)) {
            return;
        }
        detail.setPatientDepost(patientDepositFacade.find(detail.getPatientDepost().getId()));
    }
}
