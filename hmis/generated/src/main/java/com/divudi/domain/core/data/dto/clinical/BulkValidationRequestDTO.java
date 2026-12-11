package com.divudi.domain.core.data.dto.clinical;

import java.io.Serializable;
import java.util.List;

public class BulkValidationRequestDTO implements Serializable {

    public BulkValidationRequestDTO() {
    }

    private static final long serialVersionUID = 1L;

    private List<EntityValidationDTO> entities;

    public List<EntityValidationDTO> getEntities() {
        return entities;
    }

    public void setEntities(List<EntityValidationDTO> entities) {
        this.entities = entities;
    }

    @Override
    public String toString() {
        return "BulkValidationRequestDTO{" +
                "entities=" + entities +
                '}';
    }

    public static class EntityValidationDTO implements Serializable {

        public EntityValidationDTO() {
        }

        public EntityValidationDTO(String name, String type) {
            this.name = name;
            this.type = type;
        }
        private static final long serialVersionUID = 1L;
        private String name;
        private String type;
        private String code;

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getType() {
            return type;
        }

        public void setType(String type) {
            this.type = type;
        }

        public String getCode() {
            return code;
        }

        public void setCode(String code) {
            this.code = code;
        }

        @Override
        public String toString() {
            return "EntityValidationDTO{" +
                    "name='" + name + '\'' +
                    ", type='" + type + '\'' +
                    ", code='" + code + '\'' +
                    '}';
        }
    }
}
