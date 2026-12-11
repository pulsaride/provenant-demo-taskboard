package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Person;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ConsultantFacade extends AbstractFacade<Consultant> {

    public ConsultantFacade() {
        super(Consultant.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public void createConsultantWithPerson(Person person, Consultant consultant) {
        em.persist(person);
        consultant.setPerson(person);
        em.persist(consultant);
    }

    public void updateConsultantWithPerson(Person person, Consultant consultant) {
        em.merge(person);
        em.merge(consultant);
    }
}
