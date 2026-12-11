package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.clinical.PhotoCamBean;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.UploadController;
import com.divudi.domain.core.data.UploadType;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.ReportFormat;
import com.divudi.adapters.out.legacy.core.facade.ReportFormatFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ReportFormatController implements Serializable {

    public ReportFormatController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    UploadController uploadController;

    @Autowired
    @Lazy
    private ReportFormatFacade ejbFacade;

    List<ReportFormat> selectedItems;

    private ReportFormat current;

    private List<ReportFormat> items = null;

    private Upload upload;

    @Inject
    private com.divudi.bean.common.ConfigOptionApplicationController configOptionApplicationController;

    private int uploadPage = 1;

    String selectText = "";

    private String fileUrl;

    private String viewImageType;

    private List<ReportFormat> parentFormat;
    // TODO(methods_dropped_legacy_signature: uploadPhoto, getImage, getUploadedFile, setUploadedFile)

    public String navigateToReportTemplateImageUpload() {
        viewImageType = "UPLOADIMAGE";
        makeNull();
        return "/admin/lims/report_template_image_upload?faces-redirect=true";
    }

    public List<ReportFormat> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from ReportFormat c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new ReportFormat();
    }

    public void setSelectedItems(List<ReportFormat> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public ReportFormatFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ReportFormatFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    // uploadPhoto() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    public void makeNull() {
        current = null;
        fileUrl = null;
    }

    public void removeUploadedFile() {
        if (getUpload() == null || getUpload().getId() == null) {
            JsfUtil.addErrorMessage("Select Category");
            return;
        }
        try {
            getUpload().setBaImage(null);
            uploadController.saveUpload(getUpload());
            JsfUtil.addSuccessMessage("Removed Successfully");
        } catch (Exception ex) {
            Logger.getLogger(PhotoCamBean.class.getName()).log(Level.SEVERE, null, ex);
            JsfUtil.addErrorMessage("Error");
            return;
        }
    }

    public void removeUrlFile() {
        System.out.println("URL");
        getUpload().setFileUrl(null);
        uploadController.saveUpload(getUpload());
        JsfUtil.addSuccessMessage("Removed Successfully");
    }

    public void saveFileUrl() {
        if (getUpload() == null || getUpload().getId() == null) {
            JsfUtil.addErrorMessage("Select Category");
            return;
        }
        getUpload().setFileUrl(fileUrl);
        uploadController.saveUpload(getUpload());
        JsfUtil.addSuccessMessage("Save Successfullt");
    }

    public ReportFormat getCurrent() {
        if (current == null) {
            current = new ReportFormat();
        }
        return current;
    }

    public ReportFormat getValidReportFormat() {
        String jpql = "select f "
                + " from ReportFormat f"
                + " where f.retired=:ret"
                + " order by f.id asc";
        Map params = new HashMap();
        params.put("ret", false);
        ReportFormat r = getFacade().findFirstByJpql(jpql, params);
        if (r == null) {
            r = new ReportFormat();
            r.setName("Common Report Format");
            r.setCreatedAt(new Date());
            r.setCreater(sessionController.getLoggedUser());
            getFacade().create(r);
        }
        return r;
    }

    public void setCurrent(ReportFormat current) {
        this.current = current;
        uploadPage = 1;
        loadUploadForPage();
    }

    private void loadUploadForPage() {
        if ((current != null) && (current.getId() != null)) {
            if (uploadPage <= 1) {
                upload = uploadController.findUpload(current);
            } else {
                upload = uploadController.findPageUpload(current, uploadPage);
            }
            if (upload == null) {
                upload = new Upload();
                upload.setCategory(current);
                if (uploadPage > 1) {
                    upload.setUploadType(UploadType.Lab_Report_Page_Background);
                    upload.setComments("page=" + uploadPage);
                }
                upload.setCreater(sessionController.getLoggedUser());
                upload.setCreatedAt(new Date());
                uploadController.saveUpload(upload);
            }
        } else {
            upload = null;
        }
    }

    public boolean isMultiPageEnabled() {
        return configOptionApplicationController.getBooleanValueByKey(
                com.divudi.adapters.out.legacy.core.data.lab.ReportPageSettings.CONFIG_KEY_ENABLED, false);
    }

    public List<Integer> getUploadPageChoices() {
        List<Integer> pages = new ArrayList<>();
        for (int p = 1; p <= 9; p++) {
            pages.add(p);
        }
        return pages;
    }

    public int getUploadPage() {
        return uploadPage;
    }

    public void setUploadPage(int uploadPage) {
        this.uploadPage = uploadPage < 1 ? 1 : uploadPage;
        loadUploadForPage();
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private ReportFormatFacade getFacade() {
        return ejbFacade;
    }

    public List<ReportFormat> fillParentReportFormats() {
        List<ReportFormat> formats = new ArrayList<>();
        Map params = new HashMap();
        String jpql = (("SELECT i " + " FROM ReportFormat i ") + " where i.retired=false ") + " and i.parentCategory=null ";
        jpql += " order by i.name";
        formats = ejbFacade.findByJpql(jpql, params);
        return formats;
    }

    public List<ReportFormat> fillReportFormatsForLoggedDepartmentSite(PatientReport patientReport) {
        List<ReportFormat> formats = new ArrayList<>();
        Map params = new HashMap();
        String jpql = "SELECT i "
                + " FROM ReportFormat i "
                + " WHERE i.retired = false "
                + " AND i.parentCategory IS NOT NULL "
                + " AND i.parentCategory =:rf ";

        if (sessionController.getDepartment() != null && sessionController.getDepartment().getSite() != null) {
            jpql += " AND i.institution = :site";
            params.put("site", sessionController.getDepartment().getSite());
        }

        ReportFormat  parentCategory = ejbFacade.find(patientReport.getPatientInvestigation().getInvestigation().getReportFormat().getId());
        params.put("rf", parentCategory  );

        jpql += " ORDER BY i.orderNo ASC";

        try {
            formats = ejbFacade.findByJpql(jpql, params);
        } catch (Exception e) {
            e.printStackTrace();
        }

        return formats;
    }

    // getImage() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public List<ReportFormat> getItems() {
        if (items == null) {
            String sql = "SELECT i FROM ReportFormat i where i.retired=false order by i.name";
            items = getEjbFacade().findByJpql(sql);
        }
        return items;
    }

    public List<ReportFormat> getParentFormat() {
        if (parentFormat == null) {
            String sql = "SELECT i FROM ReportFormat i where i.retired=false and i.parentCategory=null order by i.name";
            parentFormat = getEjbFacade().findByJpql(sql);
        }
        return parentFormat;
    }

    public void setParentFormat(List<ReportFormat> parentFormat) {
        this.parentFormat = parentFormat;
    }

    public void setItems(List<ReportFormat> items) {
        this.items = items;
    }

    // getUploadedFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setUploadedFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public Upload getUpload() {
        return upload;
    }

    public void setUpload(Upload upload) {
        this.upload = upload;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }

    public String getViewImageType() {
        return viewImageType;
    }

    public void setViewImageType(String viewImageType) {
        this.viewImageType = viewImageType;
    }
}
