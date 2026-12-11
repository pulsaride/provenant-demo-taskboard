package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.logging.Level;
import java.util.logging.Logger;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PageAdminController implements Serializable {

    public PageAdminController() {
    }

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(PageAdminController.class.getName());

    @Inject
    private PageMetadataRegistry metadataRegistry;

    @Inject
    private ConfigOptionController configOptionController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    private String selectedPagePath;

    private PageMetadata currentMetadata;
    // TODO(methods_dropped_legacy_signature: exportPageConfiguration)

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (metadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("admin/page_configuration_view");
        metadata.setPageName("Page Configuration Management");
        metadata.setDescription("Administrative interface for viewing and managing page-specific configuration options and privileges");
        metadata.setControllerClass("PageAdminController");
        metadata.addConfigOption(new ConfigOptionInfo("Add the Institution Code to the Bill Number Generator", "Includes institution code in generated bill numbers across all modules system-wide", "admin/page_configuration_view", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to page configuration management interface - required to view and manage page metadata, configuration options, and privileges"));
        metadataRegistry.registerPage(metadata);
    }

    public void loadPage(String pagePath) {
        this.selectedPagePath = pagePath;
        this.currentMetadata = metadataRegistry.getMetadata(pagePath);
        if (this.currentMetadata == null) {
            LOGGER.log(Level.WARNING, "Page metadata not found for path: {0}. Page may not be registered.", pagePath);
            JsfUtil.addErrorMessage("Page configuration not found. This page may not be registered in the admin system.");
        }
    }

    public String navigateToPageAdmin(String pagePath) {
        loadPage(pagePath);
        return "/admin/page_configuration_view?faces-redirect=true";
    }

    public String navigateBackToPage() {
        if (selectedPagePath != null && !selectedPagePath.isEmpty()) {
            return "/" + selectedPagePath + "?faces-redirect=true";
        }
        // Safe fallback: return to index when no page path is known
        LOGGER.log(Level.INFO, "No page path set, returning to index page");
        return "/index?faces-redirect=true";
    }

    public String navigateToPageSpecificConfigManagement() {
        if (currentMetadata == null) {
            JsfUtil.addErrorMessage("No page metadata available");
            return null;
        }
        return "/admin/page_specific_config_management?faces-redirect=true";
    }

    public String navigateToPageSpecificPrivilegeManagement() {
        if (currentMetadata == null) {
            JsfUtil.addErrorMessage("No page metadata available");
            return null;
        }
        return "/admin/page_specific_privilege_management?faces-redirect=true";
    }

    public String navigateToDepartmentConfigManagement() {
        if (currentMetadata == null) {
            JsfUtil.addErrorMessage("No page metadata available");
            return null;
        }
        return "/admin/page_specific_department_config_management?faces-redirect=true";
    }

    public boolean hasDepartmentConfigOptions() {
        if (currentMetadata == null || currentMetadata.getConfigOptions() == null) {
            return false;
        }
        return currentMetadata.getConfigOptions().stream()
            .anyMatch(config -> config.getKey().contains("[Department Name]"));
    }

    public java.util.List<ConfigOptionInfo> getDepartmentConfigOptions() {
        if (currentMetadata == null || currentMetadata.getConfigOptions() == null) {
            return new java.util.ArrayList<>();
        }

        // Get configs that contain "[Department Name]" placeholder (these are department-specific APPLICATION configs)
        return currentMetadata.getConfigOptions().stream()
            .filter(config -> config.getKey().contains("[Department Name]"))
            .collect(java.util.stream.Collectors.toList());
    }

    public java.util.List<ConfigOptionInfo> getApplicationConfigOptions() {
        if (currentMetadata == null || currentMetadata.getConfigOptions() == null) {
            return new java.util.ArrayList<>();
        }

        // Get configs that do NOT contain "[Department Name]" placeholder (pure APPLICATION configs)
        return currentMetadata.getConfigOptions().stream()
            .filter(config -> !config.getKey().contains("[Department Name]"))
            .collect(java.util.stream.Collectors.toList());
    }

    // exportPageConfiguration() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private String escapeQuotes(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("\"", "\"\"");
    }

    public String getSelectedPagePath() {
        return selectedPagePath;
    }

    public void setSelectedPagePath(String selectedPagePath) {
        this.selectedPagePath = selectedPagePath;
    }

    public PageMetadata getCurrentMetadata() {
        return currentMetadata;
    }

    public void setCurrentMetadata(PageMetadata currentMetadata) {
        this.currentMetadata = currentMetadata;
    }

    public PageMetadataRegistry getMetadataRegistry() {
        return metadataRegistry;
    }

    public void setMetadataRegistry(PageMetadataRegistry metadataRegistry) {
        this.metadataRegistry = metadataRegistry;
    }
}
