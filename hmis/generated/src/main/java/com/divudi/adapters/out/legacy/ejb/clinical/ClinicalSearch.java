package com.divudi.adapters.out.legacy.ejb.clinical;

import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class ClinicalSearch {

    // TODO(annotation: EJB, ejb_not_mapped)
    PatientEncounterFacade peFacade;

    String sql;

    Map m;

    public List<PatientEncounter> listPatientEncounters(Patient pt) {
        sql = (("select pe from PatientEncounter pe " + "where pe.retired=false and ") + "pe.patient=:pt ") + "order by pe.id desc";
        m = new HashMap();
        m.put("pt", pt);
        return getPeFacade().findByJpql(sql, m);
    }

    public PatientEncounterFacade getPeFacade() {
        return peFacade;
    }

    public void setPeFacade(PatientEncounterFacade peFacade) {
        this.peFacade = peFacade;
    }

    public String getSql() {
        return sql;
    }

    public void setSql(String sql) {
        this.sql = sql;
    }

    public Map getM() {
        return m;
    }

    public void setM(Map m) {
        this.m = m;
    }
}
