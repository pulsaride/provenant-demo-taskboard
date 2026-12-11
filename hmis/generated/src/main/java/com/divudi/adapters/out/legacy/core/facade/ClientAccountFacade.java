package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.ClientAccount;
import com.divudi.core.entity.Person;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ClientAccountFacade extends AbstractFacade<ClientAccount> {

    public ClientAccountFacade() {
        super(ClientAccount.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }

    public ClientAccount findByPerson(Long personId) {
        String jpql = "select c from ClientAccount c where c.retired=false and c.person.id=:personId";
        Map<String, Object> params = new HashMap<>();
        params.put("personId", personId);
        List<ClientAccount> results = findByJpql(jpql, params);
        if ((results == null) || results.isEmpty()) {
            return null;
        }
        return results.get(0);
    }

    public ClientAccount createIfNoActiveAccount(Long personId, ClientAccount newAccount) {
        getEntityManager().find(Person.class, personId, LockModeType.PESSIMISTIC_WRITE);
        ClientAccount existing = findByPerson(personId);
        if (existing != null) {
            return null;
        }
        create(newAccount);
        return newAccount;
    }

    public List<ClientAccount> findByVerifiedPhoneOrEmail(String phoneOrEmail) {
        String jpql = "select c from ClientAccount c where c.retired=false and (c.verifiedPhone=:v or c.verifiedEmail=:v)";
        Map<String, Object> params = new HashMap<>();
        params.put("v", phoneOrEmail);
        return findByJpql(jpql, params);
    }
}
