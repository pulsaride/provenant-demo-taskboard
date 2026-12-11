package com.divudi.adapters.out.legacy.core.facade.web;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.web.WebTemplate;
import com.divudi.adapters.out.legacy.core.facade.AbstractFacade;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class WebTemplateFacade extends AbstractFacade<WebTemplate> {

    public WebTemplateFacade() {
        super(WebTemplate.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }
}
