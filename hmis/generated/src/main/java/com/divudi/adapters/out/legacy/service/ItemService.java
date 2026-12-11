package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ItemService {

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    public List<Item> fetchAmps() {
        List<Item> amps;
        String jpql;
        HashMap params = new HashMap();
        jpql = "select c "
                + " from Item c "
                + " where c.retired=:ret "
                + " and type(c)= :amp "
                + " order by c.name";
        params.put("amp", Amp.class);
        params.put("ret", false);
        amps = itemFacade.findByJpql(jpql, params);
        return amps;
    }
}
