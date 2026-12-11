package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.domain.core.data.UploadType;
import com.divudi.core.entity.Upload;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Named;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "uploadViewController")
@RequestScope
public class UploadViewController {

    public UploadViewController() {
    }

    @Autowired
    @Lazy
    UploadFacade uploadFacade;
    // TODO(methods_dropped_legacy_signature: getCategoryUploadById)

    // getCategoryUploadById() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private Upload findCategoryUploadById(String id, int page) {
        Long lid = CommonFunctions.convertStringToLongOrZero(id);
        Map m = new HashMap();
        m.put("ret", false);
        m.put("cid", lid);
        if (page > 1) {
            String pageJpql = "select u "
                    + " from Upload u "
                    + " where u.retired=:ret "
                    + " and u.category.id=:cid "
                    + " and u.uploadType=:pb "
                    + " and u.comments=:pg "
                    + " order by u.id desc";
            Map pm = new HashMap(m);
            pm.put("pb", UploadType.Lab_Report_Page_Background);
            pm.put("pg", "page=" + page);
            Upload pageUpload = uploadFacade.findFirstByJpql(pageJpql, pm);
            if (pageUpload != null
                    && (pageUpload.getBaImage() != null
                    || (pageUpload.getFileUrl() != null && !pageUpload.getFileUrl().trim().isEmpty()))) {
                return pageUpload;
            }
        }
        String jpql = "select u "
                + " from Upload u "
                + " where u.retired=:ret "
                + " and u.category.id=:cid "
                + " and (u.uploadType is null or u.uploadType<>:pb) "
                + " order by u.id desc";
        m.put("pb", UploadType.Lab_Report_Page_Background);
        return uploadFacade.findFirstByJpql(jpql, m);
    }

    public String getReportTemplate(String id) {
        return getReportTemplate(id, 1);
    }

    public String getReportTemplate(String id, int page) {
        Upload u = findCategoryUploadById(id, page);
        String url = "";
        if (u == null) {
        } else {
            url = u.getFileUrl();
        }
        return url;
    }
}
