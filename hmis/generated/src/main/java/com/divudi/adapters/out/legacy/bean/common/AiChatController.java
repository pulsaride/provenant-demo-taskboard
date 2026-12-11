package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.AiConversation;
import com.divudi.core.entity.AiMessage;
import com.divudi.adapters.out.legacy.core.facade.AiConversationFacade;
import com.divudi.adapters.out.legacy.core.facade.AiMessageFacade;
import com.divudi.adapters.out.legacy.core.facade.ApiKeyFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.AnthropicApiService;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletRequest;
import java.io.Serializable;
import java.net.URI;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
@Named
@SessionScope
public class AiChatController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger LOG = Logger.getLogger(AiChatController.class.getName());

    private static final long MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private AiConversationFacade aiConversationFacade;

    @Autowired
    @Lazy
    private AiMessageFacade aiMessageFacade;

    @Autowired
    @Lazy
    private ApiKeyFacade apiKeyFacade;

    @Autowired
    @Lazy
    private AnthropicApiService anthropicApiService;

    private AiConversation currentConversation;

    private List<AiMessage> currentMessages;

    private List<AiConversation> myConversations;

    private List<AiConversation> allConversations;

    private String userInput;

    private String pendingAttachmentBase64;

    private String pendingAttachmentMimeType;

    private String pendingAttachmentName;

    private boolean sending = false;

    private String editingTitle;

    public AiChatController(SessionController sessionController, WebUserController webUserController, ConfigOptionApplicationController configOptionApplicationController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
        this.configOptionApplicationController = configOptionApplicationController;
    }
    // TODO(methods_dropped_legacy_signature: handleFileUpload, storeAttachment, getPendingAttachmentFile, setPendingAttachmentFile)

    // TODO(body: retention_calls_stubbed_member:startNewConversation)
    public String toAiChat() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toAiChat — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearPendingAttachment)
    public void startNewConversation() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for startNewConversation — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearPendingAttachment)
    public void selectConversation(AiConversation conversation) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectConversation — see lower::lir's module docs");
    }

    public void beginRenameConversation() {
        if (currentConversation != null) {
            editingTitle = currentConversation.getTitle();
        }
    }

    public void saveConversationTitle() {
        if (currentConversation == null) {
            return;
        }
        if (editingTitle == null || editingTitle.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Title cannot be empty.");
            return;
        }
        currentConversation.setTitle(editingTitle.trim());
        aiConversationFacade.edit(currentConversation);
        loadMyConversations();
        JsfUtil.addSuccessMessage("Title saved.");
    }

    public void deleteConversation(AiConversation conversation) {
        if (conversation == null) {
            return;
        }
        conversation.setRetired(true);
        conversation.setRetirer(sessionController.getLoggedUser());
        conversation.setRetiredAt(new Date());
        aiConversationFacade.edit(conversation);
        if (currentConversation != null && currentConversation.equals(conversation)) {
            currentConversation = null;
            currentMessages = new ArrayList<>();
        }
        loadMyConversations();
    }

    // TODO(body: retention_calls_stubbed_member:readPendingAttachmentFile)
    public void sendMessage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendMessage — see lower::lir's module docs");
    }

    // handleFileUpload() not reproduced: its real signature needs org.primefaces.event.FileUploadEvent — no equivalent in the target stack.

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    private boolean readPendingAttachmentFile() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readPendingAttachmentFile — see lower::lir's module docs");
    }

    // storeAttachment() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:clearPendingAttachment)
    public void clearAttachment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearAttachment — see lower::lir's module docs");
    }

    public void loadMyConversations() {
        String jpql = (("SELECT c FROM AiConversation c " + "WHERE c.retired = false ") + "AND c.webUser = :wu ") + "ORDER BY c.createdAt DESC";
        Map<String, Object> params = new HashMap<>();
        params.put("wu", sessionController.getLoggedUser());
        myConversations = aiConversationFacade.findByJpql(jpql, params);
    }

    public void loadAllConversations() {
        String jpql = ("SELECT c FROM AiConversation c " + "WHERE c.retired = false ") + "ORDER BY c.createdAt DESC";
        allConversations = aiConversationFacade.findByJpql(jpql);
    }

    private void loadCurrentMessages() {
        if (currentConversation == null) {
            currentMessages = new ArrayList<>();
            return;
        }
        String jpql = ("SELECT m FROM AiMessage m " + "WHERE m.conversation = :conv ") + "ORDER BY m.createdAt ASC";
        Map<String, Object> params = new HashMap<>();
        params.put("conv", currentConversation);
        currentMessages = aiMessageFacade.findByJpql(jpql, params);
    }

    // TODO(body: retention_calls_stubbed_member:getBaseUrl)
    private String resolveHmisBaseUrl() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveHmisBaseUrl — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String resolveUserHmisApiKey() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveUserHmisApiKey — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearPendingAttachment)
    private void clearInput() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearInput — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    private void clearPendingAttachment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearPendingAttachment — see lower::lir's module docs");
    }

    public boolean isAdmin() {
        return webUserController.hasPrivilege("Admin");
    }

    public boolean hasAttachment() {
        return pendingAttachmentBase64 != null;
    }

    public AiConversation getCurrentConversation() {
        return currentConversation;
    }

    public void setCurrentConversation(AiConversation currentConversation) {
        this.currentConversation = currentConversation;
    }

    public List<AiMessage> getCurrentMessages() {
        if (currentMessages == null) {
            if (currentConversation != null) {
                loadCurrentMessages();
            } else {
                currentMessages = new ArrayList<>();
            }
        }
        return currentMessages;
    }

    public List<AiConversation> getMyConversations() {
        if (myConversations == null) {
            loadMyConversations();
        }
        return myConversations;
    }

    public List<AiConversation> getAllConversations() {
        if (allConversations == null) {
            loadAllConversations();
        }
        return allConversations;
    }

    public String getUserInput() {
        return userInput;
    }

    public void setUserInput(String userInput) {
        this.userInput = userInput;
    }

    // getPendingAttachmentFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setPendingAttachmentFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public String getPendingAttachmentName() {
        return pendingAttachmentName;
    }

    public boolean isSending() {
        return sending;
    }

    public String getEditingTitle() {
        return editingTitle;
    }

    public void setEditingTitle(String editingTitle) {
        this.editingTitle = editingTitle;
    }
}
