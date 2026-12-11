package com.divudi.adapters.out.legacy.bean.common;

import com.divudi.core.data.ItemLight;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
public class ItemApplicationController {

    public ItemApplicationController() {
    }

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    private List<ItemLight> items;

    private List<ItemLight> investigationsAndServices;

    private List<ItemLight> investigations;

    private List<ItemLight> services;

    private List<ItemLight> packages;

    public List<ItemLight> fillAllItems() {
        String jpql = ((((((("SELECT new com.divudi.core.data.ItemLight(" + "i.id, ") + "CASE WHEN d.name IS NULL THEN 'No Department' ELSE d.name END, ") + "i.name, i.code, i.total, ") + "d.id) ") + "FROM Item i ") + "LEFT JOIN i.department d ") + "WHERE i.retired = :ret AND (TYPE(i) = Investigation OR TYPE(i) = Service OR TYPE(i) = MedicalPackage) ") + "ORDER BY i.name";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ret", false);
        List<ItemLight> lst = (List<ItemLight>) (itemFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        return lst;
    }

    public List<ItemLight> fillAllItemsBypassingCache() {
        String jpql = ((((((("SELECT new com.divudi.core.data.ItemLight(" + "i.id, ") + "CASE WHEN d.name IS NULL THEN 'No Department' ELSE d.name END, ") + "i.name, i.code, i.total, ") + "d.id) ") + "FROM Item i ") + "LEFT JOIN i.department d ") + "WHERE i.retired = :ret AND (TYPE(i) = Investigation OR TYPE(i) = Service OR TYPE(i) = MedicalPackage) ") + "ORDER BY i.name";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ret", false);
        List<ItemLight> lst = (List<ItemLight>) (itemFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP, true));
        return lst;
    }

    public void reloadItems() {
        List<ItemLight> reloaded = fillAllItems();
        items = reloaded;
        packages = null;
        services = null;
        investigations = null;
        investigationsAndServices = null;
        reloaded = null;
    }

    public void invalidateItems() {
        items = null;
        services = null;
        investigations = null;
        investigationsAndServices = null;
        packages = null;
    }

    public List<ItemLight> getItems() {
        if (items == null) {
            items = fillAllItems();
        }
        return items;
    }

    public void setItems(List<ItemLight> items) {
        this.items = items;
    }

    public List<ItemLight> getInvestigations() {
        if (investigations == null) {
            investigations = fillInvestigations();
        }
        return investigations;
    }

    public List<ItemLight> getServices() {
        if (services == null) {
            services = fillServices();
        }
        return services;
    }

    public List<ItemLight> getPackages() {
        if (packages == null) {
            packages = fillPackages();
        }
        return packages;
    }

    public List<ItemLight> getInvestigationsAndServices() {
        if (investigationsAndServices == null) {
            investigationsAndServices = fillAllItems();
        }
        return investigationsAndServices;
    }

    private List<ItemLight> fillPackages() {
        String jpql = ((((((((((((("SELECT new com.divudi.core.data.ItemLight(" + "i.id, i.orderNo, i.isMasterItem, i.hasReportFormat, ") + "c.name, c.id, ins.name, ins.id, ") + "d.name, d.id, s.name, s.id, ") + "p.name, stf.id, i.name, i.code, i.barcode, ") + "i.printName, i.shortName, i.fullName, i.total) ") + "FROM Item i ") + "LEFT JOIN i.category c ") + "LEFT JOIN i.institution ins ") + "LEFT JOIN i.department d ") + "LEFT JOIN i.speciality s ") + "LEFT JOIN i.staff stf ") + "LEFT JOIN stf.person p ") + "WHERE i.retired = :ret AND TYPE(i) = Packege ") + "ORDER BY i.name";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ret", false);
        List<ItemLight> lst = (List<ItemLight>) (itemFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        return lst;
    }

    private List<ItemLight> fillInvestigations() {
        String jpql = ((((((((((((("SELECT new com.divudi.core.data.ItemLight(" + "i.id, i.orderNo, i.isMasterItem, i.hasReportFormat, ") + "c.name, c.id, ins.name, ins.id, ") + "d.name, d.id, s.name, s.id, ") + "p.name, stf.id, i.name, i.code, i.barcode, ") + "i.printName, i.shortName, i.fullName, i.total) ") + "FROM Item i ") + "LEFT JOIN i.category c ") + "LEFT JOIN i.institution ins ") + "LEFT JOIN i.department d ") + "LEFT JOIN i.speciality s ") + "LEFT JOIN i.staff stf ") + "LEFT JOIN stf.person p ") + "WHERE i.retired = :ret AND TYPE(i) = Investigation ") + "ORDER BY i.name";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ret", false);
        List<ItemLight> lst = (List<ItemLight>) (itemFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        return lst;
    }

    private List<ItemLight> fillServices() {
        String jpql = ((((((((((((("SELECT new com.divudi.core.data.ItemLight(" + "i.id, i.orderNo, i.isMasterItem, i.hasReportFormat, ") + "c.name, c.id, ins.name, ins.id, ") + "d.name, d.id, s.name, s.id, ") + "p.name, stf.id, i.name, i.code, i.barcode, ") + "i.printName, i.shortName, i.fullName, i.total) ") + "FROM Item i ") + "LEFT JOIN i.category c ") + "LEFT JOIN i.institution ins ") + "LEFT JOIN i.department d ") + "LEFT JOIN i.speciality s ") + "LEFT JOIN i.staff stf ") + "LEFT JOIN stf.person p ") + "WHERE i.retired = :ret AND TYPE(i) = Service ") + "ORDER BY i.name";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ret", false);
        List<ItemLight> lst = (List<ItemLight>) (itemFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        return lst;
    }
}
