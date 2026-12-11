package com.divudi.adapters.out.legacy.core.data;

import com.divudi.core.entity.web.CaptureComponent;

public class DynamicHtmlFormComponent {

    public DynamicHtmlFormComponent(String htmlContent) {
        this.htmlContent = htmlContent;
        this.jsfComponent = null;
        this.containsJsfComponent = false;
    }

    public DynamicHtmlFormComponent(CaptureComponent component) {
        this.jsfComponent = component;
        this.htmlContent = null;
        this.containsJsfComponent = true;
    }

    private String htmlContent;

    private CaptureComponent jsfComponent;

    private boolean containsJsfComponent;

    public String getHtmlContent() {
        return htmlContent;
    }

    public void setHtmlContent(String htmlContent) {
        this.htmlContent = htmlContent;
    }

    public CaptureComponent getJsfComponent() {
        return jsfComponent;
    }

    public void setJsfComponent(CaptureComponent component) {
        this.jsfComponent = component;
    }

    public boolean isContainsJsfComponent() {
        return containsJsfComponent;
    }

    public void setContainsJsfComponent(boolean containsJsfComponent) {
        this.containsJsfComponent = containsJsfComponent;
    }
}
