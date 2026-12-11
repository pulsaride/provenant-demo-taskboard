package com.divudi.domain.core.data.dto.itemrequest;

import java.io.Serializable;
import java.util.List;

public class ItemRequestCreateRequestDTO implements Serializable {

    public ItemRequestCreateRequestDTO() {
    }

    private String bhtNo;

    private Long targetDepartmentId;

    private String comments;

    private List<ItemRequestLineDTO> lines;

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public Long getTargetDepartmentId() {
        return targetDepartmentId;
    }

    public void setTargetDepartmentId(Long targetDepartmentId) {
        this.targetDepartmentId = targetDepartmentId;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public List<ItemRequestLineDTO> getLines() {
        return lines;
    }

    public void setLines(List<ItemRequestLineDTO> lines) {
        this.lines = lines;
    }
}
