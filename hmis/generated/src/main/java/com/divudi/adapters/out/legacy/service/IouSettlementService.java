package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.service.IouAlreadySettledException;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class IouSettlementService {

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    public void claimOpenIous(List<Long> iouPaymentIds) {
        // The same order for every request, so two overlapping claims cannot deadlock
        List<Long> orderedIds = new ArrayList<>(iouPaymentIds);
        Collections.sort(orderedIds);
        String jpql = "update Payment p "
                + " set p.cancelled=:claimed "
                + " where p.id=:id "
                + " and p.retired=:ret "
                + " and p.paymentMethod=:pm "
                + " and p.cancelled=:open "
                + " and p.cancelledBill is null "
                + " and p.paidValue > 0 ";
        for (Long id : orderedIds) {
            Map<String, Object> params = new HashMap<>();
            params.put("claimed", true);
            params.put("id", id);
            params.put("ret", false);
            params.put("pm", PaymentMethod.IOU);
            params.put("open", false);
            if (paymentFacade.updateByJpql(jpql, params) != 1) {
                throw new IouAlreadySettledException("An IOU you selected is already settled or converted to cash. Reopen Settle IOUs and select again.");
            }
        }
    }

    public int releaseClaimedIous(List<Long> claimedIouPaymentIds) {
        if ((claimedIouPaymentIds == null) || claimedIouPaymentIds.isEmpty()) {
            return 0;
        }
        String jpql = ((((("update Payment p " + " set p.cancelled=:open ") + " where p.id in :ids ") + " and p.retired=:ret ") + " and p.paymentMethod=:pm ") + " and p.cancelled=:claimed ") + " and p.cancelledBill is null ";
        Map<String, Object> params = new HashMap<>();
        params.put("open", false);
        params.put("ids", new ArrayList<>(claimedIouPaymentIds));
        params.put("ret", false);
        params.put("pm", PaymentMethod.IOU);
        params.put("claimed", true);
        return paymentFacade.updateByJpql(jpql, params);
    }
}
