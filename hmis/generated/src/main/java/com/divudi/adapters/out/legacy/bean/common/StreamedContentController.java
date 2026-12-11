package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import jakarta.inject.Named;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class StreamedContentController {

    public StreamedContentController() {
    }

    @Autowired
    @Lazy
    private UploadFacade uploadFacade;

    private String strId;
    // TODO(methods_dropped_legacy_signature: getImageByUploadId, getImageByUpWebContentId, imageByCodeById)

    // getImageByUploadId() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getImageByUpWebContentId() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // imageByCodeById() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public UploadFacade getUploadFacade() {
        return uploadFacade;
    }

    public String getStrId() {
        return strId;
    }

    public void setStrId(String strId) {
        this.strId = strId;
    }
}
