package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.process.ProcessDefinition;
import com.divudi.core.entity.process.ProcessInstance;
import com.divudi.core.entity.process.ProcessStepActionDefinition;
import com.divudi.core.entity.process.ProcessStepDefinition;
import com.divudi.core.entity.process.ProcessStepInstance;
import com.divudi.adapters.out.legacy.core.facade.ProcessInstanceFacade;
import com.divudi.adapters.out.legacy.core.facade.ProcessStepActionDefinitionFacade;
import com.divudi.adapters.out.legacy.core.facade.ProcessStepDefinitionFacade;
import com.divudi.adapters.out.legacy.core.facade.ProcessStepInstanceFacade;
import jakarta.persistence.TemporalType;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ProcessService {

    @Autowired
    @Lazy
    ProcessStepDefinitionFacade processStepDefinitionFacade;

    @Autowired
    @Lazy
    ProcessStepActionDefinitionFacade processStepActionDefinitionFacade;

    @Autowired
    @Lazy
    ProcessInstanceFacade processInstanceFacade;

    @Autowired
    @Lazy
    ProcessStepInstanceFacade processStepInstanceFacade;

    public boolean save(ProcessInstance processInstance) {
        if (processInstance == null) {
            return false;
        }
        try {
            if (processInstance.getId() == null) {
                processInstanceFacade.create(processInstance);
            } else {
                processInstanceFacade.edit(processInstance);
            }
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public boolean save(ProcessStepInstance processStepInstance) {
        if (processStepInstance == null) {
            return false;
        }
        try {
            if (processStepInstance.getId() == null) {
                processStepInstanceFacade.create(processStepInstance);
            } else {
                processStepInstanceFacade.edit(processStepInstance);
            }
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public List<ProcessStepActionDefinition> fetchProcessStepActionDefinitions(ProcessStepDefinition processStepDefinition) {
        if ((processStepDefinition == null) || (processStepDefinition.getId() == null)) {
            return new ArrayList<>();
        }
        String jpql = "SELECT a FROM ProcessStepActionDefinition a WHERE a.processStepDefinition = :processStepDefinition AND a.retired = :retired ORDER BY a.sequenceOrder";
        Map<String, Object> params = new HashMap<>();
        params.put("processStepDefinition", processStepDefinition);
        params.put("retired", false);
        return processStepActionDefinitionFacade.findByJpql(jpql, params);
    }

    public ProcessStepDefinition fetchNextProcessStepDefinition(ProcessStepInstance processStepInstance) {
        if ((processStepInstance == null) || (processStepInstance.getProcessStepDefinition() == null)) {
            return null;
        }
        Double currentSequence = processStepInstance.getProcessStepDefinition().getSequenceOrder();
        if (currentSequence == null) {
            return null;
        }
        String jpql = "SELECT psd FROM ProcessStepDefinition psd WHERE psd.processDefinition = :processDefinition AND psd.sequenceOrder > :currentSequence ORDER BY psd.sequenceOrder ASC";
        Map params = new HashMap();
        params.put("processDefinition", processStepInstance.getProcessStepDefinition().getProcessDefinition());
        params.put("currentSequence", currentSequence);
        List<ProcessStepDefinition> nextSteps = processStepDefinitionFacade.findByJpql(jpql, params);
        if (nextSteps.isEmpty()) {
            return null;
        }
        return nextSteps.get(0);
    }

    public ProcessStepDefinition fetchPreviousProcessStepDefinition(ProcessStepInstance processStepInstance) {
        if ((processStepInstance == null) || (processStepInstance.getProcessStepDefinition() == null)) {
            return null;
        }
        Double currentSequence = processStepInstance.getProcessStepDefinition().getSequenceOrder();
        if (currentSequence == null) {
            return null;
        }
        String jpql = "SELECT psd FROM ProcessStepDefinition psd WHERE psd.processDefinition = :processDefinition AND psd.sequenceOrder < :currentSequence ORDER BY psd.sequenceOrder DESC";
        Map params = new HashMap();
        params.put("processDefinition", processStepInstance.getProcessStepDefinition().getProcessDefinition());
        params.put("currentSequence", currentSequence);
        List<ProcessStepDefinition> previousSteps = processStepDefinitionFacade.findByJpql(jpql, params);
        if (previousSteps.isEmpty()) {
            return null;
        }
        return previousSteps.get(0);
    }

    public ProcessStepDefinition fetchTheFirstProcessStepDefinition(ProcessDefinition processDefinition) {
        String jpql = "SELECT ps FROM ProcessStepDefinition ps WHERE ps.processDefinition = :processDef AND ps.retired = :retired ORDER BY ps.sequenceOrder ASC";
        Map<String, Object> params = new HashMap<>();
        params.put("processDef", processDefinition);
        params.put("retired", false);
        ProcessStepDefinition psd = processStepDefinitionFacade.findFirstByJpql(jpql, params);
        return psd;
    }

    public void cancelProcessInstance(ProcessStepInstance processStepInstance, WebUser user) {
        if (processStepInstance != null && processStepInstance.getProcessInstance() != null && user != null) {
            ProcessInstance processInstance = processStepInstance.getProcessInstance();
            processInstance.setStatus("Cancelled");
            processInstance.setCancelled(true);
            processInstance.setCancelledBy(user);
            processInstance.setCancelledAt(new Date());
            save(processInstance);
            completeProcessStepInstance(processStepInstance, user);
        }
    }

    public void completeProcessInstance(ProcessStepInstance processStepInstance, WebUser user) {
        if (processStepInstance != null && processStepInstance.getProcessInstance() != null && user != null) {
            ProcessInstance processInstance = processStepInstance.getProcessInstance();
            processInstance.setStatus("Completed");
            processInstance.setCompleted(true);
            processInstance.setCompletedBy(user);
            processInstance.setCompletedAt(new Date());
            save(processInstance);
            completeProcessStepInstance(processStepInstance, user);

        }
    }

    public void rejectProcessInstance(ProcessStepInstance processStepInstance, WebUser user) {
        if (processStepInstance != null && processStepInstance.getProcessInstance() != null && user != null) {
            ProcessInstance processInstance = processStepInstance.getProcessInstance();
            processInstance.setRejected(true);
            processInstance.setStatus("Rejected");
            processInstance.setRejectedBy(user);
            processInstance.setRejectedAt(new Date());
            save(processInstance);
            completeProcessStepInstance(processStepInstance, user);
        }
    }

    public void pauseProcessInstance(ProcessStepInstance processStepInstance, WebUser user) {
        if (processStepInstance != null && processStepInstance.getProcessInstance() != null && user != null) {
            ProcessInstance processInstance = processStepInstance.getProcessInstance();
            processInstance.setStatus("Paused");
            processInstance.setPaused(true);
            processInstance.setPausedBy(user);
            processInstance.setPausedAt(new Date());
            save(processInstance);
            completeProcessStepInstance(processStepInstance, user);
        }
    }

    public void completeProcessStepInstance(ProcessStepInstance processStepInstance, WebUser user) {
        processStepInstance.setCompleted(true);
        processStepInstance.setCompletedBy(user);
        processStepInstance.setCompletedAt(new Date());
        processStepInstance.setStatus("Completed");
        save(processStepInstance);
    }

    public List<ProcessStepInstance> fetchProcessStepInstances(ProcessInstance processInstance) {
        if ((processInstance == null) || (processInstance.getId() == null)) {
            return new ArrayList<>();
        }
        String jpql = "SELECT psi FROM ProcessStepInstance psi WHERE psi.processInstance = :processInstance ORDER BY psi.createdAt";
        Map params = new HashMap();
        params.put("processInstance", processInstance);
        List<ProcessStepInstance> stepInstances = processStepInstanceFacade.findByJpql(jpql, params);
        return stepInstances;
    }

    public List<ProcessInstance> fetchProcessInstances(Date fromDate, Date toDate, Institution institution, Institution site, Department department, Boolean completed, Boolean cancelled, Boolean rejected, Boolean paused) {
        String jpql = "SELECT pi FROM ProcessInstance pi WHERE pi.retired = :ret";
        Map params = new HashMap();
        params.put("ret", false);
        if (fromDate != null) {
            jpql += " AND pi.createdAt >= :fromDate";
            params.put("fromDate", fromDate);
        }
        if (toDate != null) {
            jpql += " AND pi.createdAt <= :toDate";
            params.put("toDate", toDate);
        }
        if (institution != null) {
            jpql += " AND pi.institution = :institution";
            params.put("institution", institution);
        }
        if (site != null) {
            jpql += " AND pi.department.site = :site";
            params.put("site", site);
        }
        if (department != null) {
            jpql += " AND pi.department = :department";
            params.put("department", department);
        }
        if (completed != null) {
            jpql += " AND pi.completed = :completed";
            params.put("completed", completed);
        }
        if (cancelled != null) {
            jpql += " AND pi.cancelled = :cancelled";
            params.put("cancelled", cancelled);
        }
        if (rejected != null) {
            jpql += " AND pi.rejected = :rejected";
            params.put("rejected", rejected);
        }
        if (paused != null) {
            jpql += " AND pi.paused = :paused";
            params.put("paused", paused);
        }
        jpql += " ORDER BY pi.createdAt DESC";
        List<ProcessInstance> processInstances = processInstanceFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
        return processInstances;
    }
}
