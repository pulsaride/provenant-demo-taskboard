package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.data.dto.ItemMovementSummaryDTO;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TemporalType;
import jakarta.persistence.TypedQuery;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PharmaceuticalBillItemFacade extends AbstractFacade<PharmaceuticalBillItem> {

    public PharmaceuticalBillItemFacade() {
        super(PharmaceuticalBillItem.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public List<PharmaceuticalBillItem> getPharmaceuticalBillItems(Bill bill) {
        String sql = (((("Select p " + " from PharmaceuticalBillItem p ") + " JOIN FETCH p.billItem bi ") + " where p.billItem.bill=:b ") + " and p.billItem.retired=false") + " order by p.billItem.id";
        HashMap hm = new HashMap();
        hm.put("b", bill);
        List<PharmaceuticalBillItem> btm = findByJpql(sql, hm);
        return btm;
    }

    public List<PharmaceuticalBillItem> getPharmaceuticalBillItemsForBills(List<Bill> bills) {
        if ((bills == null) || bills.isEmpty()) {
            return new java.util.ArrayList<>();
        }
        String sql = (("Select p " + " from PharmaceuticalBillItem p ") + " where p.billItem.bill in :bills ") + " and p.billItem.retired=false";
        HashMap hm = new HashMap();
        hm.put("bills", bills);
        return findByJpql(sql, hm);
    }

    public List<PharmaceuticalBillItem> getPharmaceuticalBillItemsWithItemAndCategory(Bill bill) {
        String sql = (((("SELECT p FROM PharmaceuticalBillItem p " + "JOIN FETCH p.billItem bi ") + "JOIN FETCH bi.item i ") + "LEFT JOIN FETCH i.category ") + "WHERE bi.bill = :b ") + "AND bi.retired = false";
        HashMap hm = new HashMap();
        hm.put("b", bill);
        return findByJpql(sql, hm);
    }

    public List<ItemMovementSummaryDTO> findItemMovementSummaryDTOs(String jpql, Map<String, Object> parameters, TemporalType tt) {
        TypedQuery<ItemMovementSummaryDTO> qry = getEntityManager().createQuery(jpql, ItemMovementSummaryDTO.class);
        for (Map.Entry<String, Object> e : parameters.entrySet()) {
            if (e.getValue() instanceof Date) {
                qry.setParameter(e.getKey(), (Date) e.getValue(), tt);
            } else {
                qry.setParameter(e.getKey(), e.getValue());
            }
        }
        return qry.getResultList();
    }
}
