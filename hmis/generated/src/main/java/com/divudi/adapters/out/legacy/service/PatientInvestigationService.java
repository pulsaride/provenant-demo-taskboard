package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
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
public class PatientInvestigationService {

    @Autowired
    @Lazy
    PatientInvestigationFacade PatientInvestigationFacade;

    // TODO(body: retention_shadowed_type_name)
    public List<PatientInvestigation> fetchPatientInvestigations(Date fromDate, Date toDate, SearchKeyword searchKeyword) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPatientInvestigations — see lower::lir's module docs");
    }
}
