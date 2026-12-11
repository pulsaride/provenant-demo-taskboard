package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.Person;
import java.text.SimpleDateFormat;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PersonService {

    public void personToAuditMap(Map<String, Object> map, Person person) {
        if ((person == null) || (map == null)) {
            return;
        }
        map.put("personId", person.getId());
        map.put("name", person.getName());
        map.put("title", person.getTitle());
        map.put("nic", person.getNic());
        map.put("fullName", person.getFullName());
        map.put("nameWithInitials", person.getNameWithInitials());
        map.put("surName", person.getSurName());
        map.put("lastName", person.getLastName());
        map.put("address", person.getAddress());
        map.put("gender", person.getSex());
        if (person.getDob() != null) {
            map.put("dob", new SimpleDateFormat("yyyy-MM-dd").format(person.getDob()));
        } else {
            map.put("dob", null);
        }
        map.put("phone", person.getPhone());
        map.put("mobile", person.getMobile());
        map.put("email", person.getEmail());
        map.put("fax", person.getFax());
    }
}
