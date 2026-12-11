package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.AiChatController;
import com.divudi.core.entity.AiConversation;
import com.divudi.core.entity.WebUser;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAiChatControllerEndpoints {

    private final ObjectProvider<AiChatController> aiChatControllerProvider;

    public RhAiChatControllerEndpoints(ObjectProvider<AiChatController> aiChatControllerProvider) {
        this.aiChatControllerProvider = aiChatControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/aiChatController/allConversations")
    public ResponseEntity<List<AiChatControllerAllConversationsView>> apiAichatcontrollerAllconversations() {
        AiChatController bean = aiChatControllerProvider.getObject();
        List<AiConversation> legacyItems = bean.getAllConversations();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAiChatControllerAllConversationsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AiChatControllerAllConversationsView(String title, AiChatControllerAllConversationsWebUserView webUser) {}

    private static AiChatControllerAllConversationsView toAiChatControllerAllConversationsView(AiConversation source) {
        return source == null ? null : new AiChatControllerAllConversationsView(source.getTitle(), source.getWebUser() == null ? null : toAiChatControllerAllConversationsWebUserView(source.getWebUser()));
    }

    public record AiChatControllerAllConversationsWebUserView(String name) {}

    private static AiChatControllerAllConversationsWebUserView toAiChatControllerAllConversationsWebUserView(WebUser source) {
        return source == null ? null : new AiChatControllerAllConversationsWebUserView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/aiChatController/pendingAttachmentName")
    public ResponseEntity<String> apiAichatcontrollerPendingattachmentname() {
        AiChatController bean = aiChatControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPendingAttachmentName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/aiChatController/clearAttachment")
    public ResponseEntity<Void> apiAichatcontrollerClearattachment(@RequestBody String body) {
        AiChatController bean = aiChatControllerProvider.getObject();
        bean.setUserInput(body);
        bean.clearAttachment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/aiChatController/myConversations")
    public ResponseEntity<List<AiChatControllerMyConversationsView>> apiAichatcontrollerMyconversations() {
        AiChatController bean = aiChatControllerProvider.getObject();
        List<AiConversation> legacyItems = bean.getMyConversations();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAiChatControllerMyConversationsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AiChatControllerMyConversationsView(Long id, String title) {}

    private static AiChatControllerMyConversationsView toAiChatControllerMyConversationsView(AiConversation source) {
        return source == null ? null : new AiChatControllerMyConversationsView(source.getId(), source.getTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/aiChatController/startNewConversation")
    public ResponseEntity<Void> apiAichatcontrollerStartnewconversation() {
        AiChatController bean = aiChatControllerProvider.getObject();
        bean.startNewConversation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/aiChatController/editingTitle")
    public ResponseEntity<String> apiAichatcontrollerEditingtitle() {
        AiChatController bean = aiChatControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEditingTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/aiChatController/sendMessage")
    public ResponseEntity<CommandAnswer> apiAichatcontrollerSendmessage(@RequestBody String body) {
        AiChatController bean = aiChatControllerProvider.getObject();
        bean.setUserInput(body);
        bean.sendMessage();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {}
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/aiChatController/userInput")
    public ResponseEntity<String> apiAichatcontrollerUserinput() {
        AiChatController bean = aiChatControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUserInput());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AiChatController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/aiChatController/toAiChat")
    public ResponseEntity<Void> apiAichatcontrollerToaichat() {
        AiChatController bean = aiChatControllerProvider.getObject();
        bean.toAiChat();
        return ResponseEntity.noContent().build();
    }
}
