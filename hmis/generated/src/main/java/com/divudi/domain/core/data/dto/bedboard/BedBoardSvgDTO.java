package com.divudi.domain.core.data.dto.bedboard;

import java.io.Serializable;

public class BedBoardSvgDTO implements Serializable {

    public BedBoardSvgDTO() {
    }

    public BedBoardSvgDTO(Long id, String name, String svgParentView, String svgChildView) {
        this.id = id;
        this.name = name;
        this.svgParentView = svgParentView;
        this.svgChildView = svgChildView;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String name;

    private String svgParentView;

    private String svgChildView;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSvgParentView() {
        return svgParentView;
    }

    public void setSvgParentView(String svgParentView) {
        this.svgParentView = svgParentView;
    }

    public String getSvgChildView() {
        return svgChildView;
    }

    public void setSvgChildView(String svgChildView) {
        this.svgChildView = svgChildView;
    }
}
