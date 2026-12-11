package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.AgentHistory;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.AgentHistoryFacade;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class AgentHistoryService {

    @Autowired
    @Lazy
    AgentHistoryFacade agentHistoryFacade;

    public void save(AgentHistory ahx) {
        save(ahx, null);
    }

    public void save(AgentHistory ahx, WebUser user) {
        if (ahx == null) {
            return;
        }
        if (ahx.getId() == null) {
            if (ahx.getCreater() == null) {
                ahx.setCreater(user);
            }
            if (ahx.getCreatedAt() == null) {
                ahx.setCreatedAt(new Date());
            }
            agentHistoryFacade.create(ahx);
        } else {
            agentHistoryFacade.edit(ahx);
        }
    }
}
