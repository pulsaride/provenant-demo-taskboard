package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.domain.core.data.UploadType;
import com.divudi.core.entity.Upload;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import jakarta.inject.Named;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "pvcCardBackgroundViewController")
@RequestScope
public class PvcCardBackgroundViewController {

    @Autowired
    @Lazy
    UploadFacade uploadFacade;
    // TODO(methods_dropped_legacy_signature: getStream)

    // getStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public boolean hasStream(String side) {
        Upload upload = findUploadByType(typeForSide(side));
        return (upload != null) && (upload.getBaImage() != null);
    }

    private UploadType typeForSide(String side) {
        return "back".equals(side) ? UploadType.PVC_Card_Back_Background : UploadType.PVC_Card_Front_Background;
    }

    private Upload findUploadByType(UploadType type) {
        String jpql = "select u from Upload u where u.retired=:ret and u.uploadType=:ut order by u.id desc";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("ut", type);
        return uploadFacade.findFirstByJpql(jpql, m);
    }
}
