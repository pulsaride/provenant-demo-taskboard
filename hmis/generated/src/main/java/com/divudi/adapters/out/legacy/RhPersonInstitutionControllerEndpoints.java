package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.PersonInstitutionController;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPersonInstitutionControllerEndpoints {

    private final ObjectProvider<PersonInstitutionController> personInstitutionControllerProvider;

    public RhPersonInstitutionControllerEndpoints(ObjectProvider<PersonInstitutionController> personInstitutionControllerProvider) {
        this.personInstitutionControllerProvider = personInstitutionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PersonInstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/personInstitutionController/fillStaffInstitutionPersons")
    public ResponseEntity<Void> apiPersoninstitutioncontrollerFillstaffinstitutionpersons() {
        PersonInstitutionController bean = personInstitutionControllerProvider.getObject();
        bean.fillStaffInstitutionPersons();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PersonInstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/personInstitutionController/addStaffToInstitutionPersons")
    public ResponseEntity<Void> apiPersoninstitutioncontrollerAddstafftoinstitutionpersons() {
        PersonInstitutionController bean = personInstitutionControllerProvider.getObject();
        bean.addStaffToInstitutionPersons();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PersonInstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/personInstitutionController/withOutInstitutionPersonsStaffs")
    public ResponseEntity<List<PersonInstitutionControllerWithOutInstitutionPersonsStaffsView>> apiPersoninstitutioncontrollerWithoutinstitutionpersonsstaffs() {
        PersonInstitutionController bean = personInstitutionControllerProvider.getObject();
        List<Staff> legacyItems = bean.getWithOutInstitutionPersonsStaffs();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPersonInstitutionControllerWithOutInstitutionPersonsStaffsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PersonInstitutionControllerWithOutInstitutionPersonsStaffsView(Long id, PersonInstitutionControllerWithOutInstitutionPersonsStaffsPersonView person, PersonInstitutionControllerWithOutInstitutionPersonsStaffsSpecialityView speciality) {}

    private static PersonInstitutionControllerWithOutInstitutionPersonsStaffsView toPersonInstitutionControllerWithOutInstitutionPersonsStaffsView(Staff source) {
        return source == null ? null : new PersonInstitutionControllerWithOutInstitutionPersonsStaffsView(source.getId(), source.getPerson() == null ? null : toPersonInstitutionControllerWithOutInstitutionPersonsStaffsPersonView(source.getPerson()), source.getSpeciality() == null ? null : toPersonInstitutionControllerWithOutInstitutionPersonsStaffsSpecialityView(source.getSpeciality()));
    }

    public record PersonInstitutionControllerWithOutInstitutionPersonsStaffsPersonView(String name) {}

    private static PersonInstitutionControllerWithOutInstitutionPersonsStaffsPersonView toPersonInstitutionControllerWithOutInstitutionPersonsStaffsPersonView(Person source) {
        return source == null ? null : new PersonInstitutionControllerWithOutInstitutionPersonsStaffsPersonView(source.getName());
    }

    public record PersonInstitutionControllerWithOutInstitutionPersonsStaffsSpecialityView(String name) {}

    private static PersonInstitutionControllerWithOutInstitutionPersonsStaffsSpecialityView toPersonInstitutionControllerWithOutInstitutionPersonsStaffsSpecialityView(Speciality source) {
        return source == null ? null : new PersonInstitutionControllerWithOutInstitutionPersonsStaffsSpecialityView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PersonInstitutionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/personInstitutionController/createWithOutInstitutionPersonsStaffs")
    public ResponseEntity<Void> apiPersoninstitutioncontrollerCreatewithoutinstitutionpersonsstaffs() {
        PersonInstitutionController bean = personInstitutionControllerProvider.getObject();
        bean.createWithOutInstitutionPersonsStaffs();
        return ResponseEntity.noContent().build();
    }
}
