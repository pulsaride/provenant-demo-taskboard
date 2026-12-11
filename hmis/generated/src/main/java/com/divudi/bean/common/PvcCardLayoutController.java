package com.divudi.bean.common;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.adapters.out.legacy.core.data.PvcCardBarcodeSvg;
import com.divudi.adapters.out.legacy.core.data.PvcCardLayout;
import com.divudi.adapters.out.legacy.core.data.PvcCardSlot;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.UploadType;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Upload;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class PvcCardLayoutController implements Serializable {

    public static final String KEY_FRONT_LAYOUT = "PVC Card Front Layout";

    public static final String KEY_BACK_LAYOUT = "PVC Card Back Layout";

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    @Autowired
    @Lazy
    private UploadFacade uploadFacade;

    private PvcCardLayout front;

    private PvcCardLayout back;

    private String frontUrlInput;

    private String backUrlInput;

    private String frontExternalUrl;

    private String backExternalUrl;

    private Patient previewPatient;

    private int activeTabIndex;

    public PvcCardLayoutController(ConfigOptionApplicationController configOptionApplicationController, SessionController sessionController, WebUserController webUserController) {
        this.configOptionApplicationController = configOptionApplicationController;
        this.sessionController = sessionController;
        this.webUserController = webUserController;
    }
    // TODO(methods_dropped_legacy_signature: uploadFrontBackground, uploadBackBackground, saveBackgroundUpload)

    @PostConstruct
    public void init() {
        front = PvcCardLayout.fromJson(configOptionApplicationController.getLongTextValueByKeyReadOnly(KEY_FRONT_LAYOUT, ""));
        back = PvcCardLayout.fromJson(configOptionApplicationController.getLongTextValueByKeyReadOnly(KEY_BACK_LAYOUT, ""));
        frontExternalUrl = backgroundUrl(UploadType.PVC_Card_Front_Background);
        backExternalUrl = backgroundUrl(UploadType.PVC_Card_Back_Background);
        frontUrlInput = frontExternalUrl;
        backUrlInput = backExternalUrl;
    }

    public PvcCardLayout getFront() {
        return front;
    }

    public PvcCardLayout getBack() {
        return back;
    }

    public void saveFrontLayout() {
        if (!hasWritePrivilege()) {
            return;
        }
        if (!isValid(front)) {
            return;
        }
        configOptionApplicationController.setLongTextValueByKey(KEY_FRONT_LAYOUT, front.toJson());
        JsfUtil.addSuccessMessage("Front layout saved");
    }

    public void saveBackLayout() {
        if (!hasWritePrivilege()) {
            return;
        }
        if (!isValid(back)) {
            return;
        }
        configOptionApplicationController.setLongTextValueByKey(KEY_BACK_LAYOUT, back.toJson());
        JsfUtil.addSuccessMessage("Back layout saved");
    }

    private boolean hasWritePrivilege() {
        if (!webUserController.hasPrivilege("Developers")) {
            JsfUtil.addErrorMessage("You do not have privilege to modify the PVC card layout");
            return false;
        }
        return true;
    }

    private boolean isValid(PvcCardLayout layout) {
        if (layout.getWidthMm() <= 0 || layout.getHeightMm() <= 0) {
            JsfUtil.addErrorMessage("Card width and height must be greater than zero");
            return false;
        }
        if (layout.getMarginMm() < 0) {
            JsfUtil.addErrorMessage("Margin cannot be negative");
            return false;
        }
        if (2 * layout.getMarginMm() >= layout.getWidthMm() || 2 * layout.getMarginMm() >= layout.getHeightMm()) {
            JsfUtil.addErrorMessage("Margin is too large for the card size");
            return false;
        }
        if (layout.getPageWidthMm() < 0 || layout.getPageHeightMm() < 0
                || (layout.getPageWidthMm() > 0) != (layout.getPageHeightMm() > 0)) {
            JsfUtil.addErrorMessage("Set both page width and page height, or leave both 0 to print the card alone");
            return false;
        }
        if (layout.isPlacedOnPage()) {
            if (layout.getCardLeftMm() < 0 || layout.getCardTopMm() < 0
                    || layout.getCardLeftMm() + layout.getPlacedWidthMm() > layout.getPageWidthMm()
                    || layout.getCardTopMm() + layout.getPlacedHeightMm() > layout.getPageHeightMm()) {
                JsfUtil.addErrorMessage("The card does not fit on the page at this position and rotation");
                return false;
            }
        }
        for (Map.Entry<String, PvcCardSlot> entry : layout.getSlots().entrySet()) {
            PvcCardSlot slot = entry.getValue();
            if (!slot.isVisible()) {
                continue;
            }
            if (slot.getFontSizePt() <= 0) {
                JsfUtil.addErrorMessage("Font size for '" + entry.getKey() + "' must be greater than zero");
                return false;
            }
            if (slot.getLeftMm() < 0 || slot.getLeftMm() > layout.getWidthMm()
                    || slot.getTopMm() < 0 || slot.getTopMm() > layout.getHeightMm()) {
                JsfUtil.addErrorMessage("Position for '" + entry.getKey() + "' is outside the card bounds");
                return false;
            }
            if (PvcCardLayout.SLOT_BARCODE.equals(entry.getKey())) {
                if (slot.getWidthMm() <= 0 || slot.getHeightMm() <= 0) {
                    JsfUtil.addErrorMessage("Barcode width and height must be greater than zero");
                    return false;
                }
                if (slot.getType() == null || slot.getType().trim().isEmpty()) {
                    JsfUtil.addErrorMessage("Barcode type cannot be blank");
                    return false;
                }
            }
        }
        return true;
    }

    public Patient getPreviewPatient() {
        if (previewPatient == null) {
            Person person = new Person();
            person.setTitle(Title.Mr);
            person.setName("Sample Patient");
            Calendar dob = Calendar.getInstance();
            dob.set(1985, Calendar.JANUARY, 15);
            person.setDob(dob.getTime());
            person.setPhone("0771234567");
            person.setSex(Sex.Male);
            person.setAddress("No 1, Sample Road");
            previewPatient = new Patient();
            previewPatient.setPerson(person);
            previewPatient.setPhn("PHN0000001");
        }
        return previewPatient;
    }

    public String barcodeSvg(PvcCardSlot slot, String value) {
        if (slot == null) {
            return null;
        }
        return PvcCardBarcodeSvg.render(slot.getType(), value, slot.getWidthMm(), slot.getHeightMm());
    }

    public int getActiveTabIndex() {
        return activeTabIndex;
    }

    public void setActiveTabIndex(int activeTabIndex) {
        this.activeTabIndex = activeTabIndex;
    }

    public String getFrontBackgroundExternalUrl() {
        return frontExternalUrl;
    }

    public String getBackBackgroundExternalUrl() {
        return backExternalUrl;
    }

    public String getFrontUrlInput() {
        return frontUrlInput;
    }

    public void setFrontUrlInput(String frontUrlInput) {
        this.frontUrlInput = frontUrlInput;
    }

    public String getBackUrlInput() {
        return backUrlInput;
    }

    public void setBackUrlInput(String backUrlInput) {
        this.backUrlInput = backUrlInput;
    }

    public void saveFrontBackgroundUrl() {
        if (!hasWritePrivilege()) {
            return;
        }
        saveBackgroundUrl(UploadType.PVC_Card_Front_Background, frontUrlInput);
        frontExternalUrl = backgroundUrl(UploadType.PVC_Card_Front_Background);
    }

    public void saveBackBackgroundUrl() {
        if (!hasWritePrivilege()) {
            return;
        }
        saveBackgroundUrl(UploadType.PVC_Card_Back_Background, backUrlInput);
        backExternalUrl = backgroundUrl(UploadType.PVC_Card_Back_Background);
    }

    // uploadFrontBackground() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    // uploadBackBackground() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    private String backgroundUrl(UploadType type) {
        Upload upload = findUploadByType(type);
        if ((upload == null) || (upload.getFileUrl() == null)) {
            return "";
        }
        return upload.getFileUrl();
    }

    // saveBackgroundUpload() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    private void saveBackgroundUrl(UploadType type, String url) {
        Upload upload = existingOrNewUpload(type);
        upload.setFileUrl(url);
        upload.setBaImage(null);
        persist(upload);
        JsfUtil.addSuccessMessage("Background URL saved");
    }

    private Upload existingOrNewUpload(UploadType type) {
        Upload upload = findUploadByType(type);
        if (upload == null) {
            upload = new Upload();
            upload.setUploadType(type);
            upload.setCreater(sessionController.getLoggedUser());
            upload.setCreatedAt(new Date());
        }
        return upload;
    }

    private void persist(Upload upload) {
        if (upload.getId() == null) {
            uploadFacade.create(upload);
        } else {
            uploadFacade.edit(upload);
        }
    }

    private Upload findUploadByType(UploadType type) {
        String jpql = "select u from Upload u where u.retired=:ret and u.uploadType=:ut order by u.id desc";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("ut", type);
        return uploadFacade.findFirstByJpql(jpql, m);
    }
}
