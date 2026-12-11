package com.divudi.adapters.out.legacy.core.converter;

import com.divudi.domain.core.data.Privileges;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;
import java.util.logging.Level;
import java.util.logging.Logger;

@Converter
public class PrivilegesConverter implements AttributeConverter<Privileges, String> {

    private static final Logger LOGGER = Logger.getLogger(PrivilegesConverter.class.getName());

    @Override
    public String convertToDatabaseColumn(Privileges attribute) {
        return attribute == null ? null : attribute.name();
    }

    @Override
    public Privileges convertToEntityAttribute(String dbData) {
        if (dbData == null || dbData.trim().isEmpty()) {
            return null;
        }
        try {
            return Privileges.valueOf(dbData.trim());
        } catch (IllegalArgumentException e) {
            LOGGER.log(Level.WARNING, "Unknown privilege name in the database, ignored: {0}", dbData);
            return null;
        }
    }
}
