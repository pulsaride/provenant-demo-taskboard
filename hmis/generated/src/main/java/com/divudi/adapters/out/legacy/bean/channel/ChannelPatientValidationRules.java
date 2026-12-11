package com.divudi.adapters.out.legacy.bean.channel;

import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;

public final class ChannelPatientValidationRules {

    private ChannelPatientValidationRules() {
    }

    public static String validatePatientForSave(Patient patient) {
        if (patient == null) {
            return "Please select a patient";
        }
        Person person = patient.getPerson();
        if (person == null) {
            return "Please enter patient details";
        }
        String name = person.getName();
        if (name == null || name.trim().isEmpty()) {
            return "Please enter a name";
        }
        String phone = person.getPhone();
        String mobile = person.getMobile();
        String transPhone = patient.getPhoneNumberStringTransient();
        String transMobile = patient.getMobileNumberStringTransient();

        boolean hasPhone = (phone != null && !phone.trim().isEmpty())
                || (transPhone != null && !transPhone.trim().isEmpty());
        boolean hasMobile = (mobile != null && !mobile.trim().isEmpty())
                || (transMobile != null && !transMobile.trim().isEmpty());

        if (!hasPhone && !hasMobile) {
            return "Please enter a phone or mobile number";
        }
        return null;
    }
}
