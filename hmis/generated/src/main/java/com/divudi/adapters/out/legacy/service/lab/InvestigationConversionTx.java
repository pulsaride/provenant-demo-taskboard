package com.divudi.adapters.out.legacy.service.lab;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.InvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import java.util.Arrays;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InvestigationConversionTx {

    @Autowired
    @Lazy
    private InvestigationFacade investigationFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public boolean convertToService(Long investigationId) throws Exception {
        Investigation ix = investigationFacade.find(investigationId);
        if (ix == null) {
            return false;
        }
        String table = itemFacade.getTableName();
        String sql = ("UPDATE " + table) + " SET DTYPE = ? WHERE id = ?";
        List<Object> params = Arrays.asList("Service", ix.getId());
        itemFacade.executeNativeSql(sql, params);
        return true;
    }
}
