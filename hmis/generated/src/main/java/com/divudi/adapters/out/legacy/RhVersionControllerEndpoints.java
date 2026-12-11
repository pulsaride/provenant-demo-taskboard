package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.VersionController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhVersionControllerEndpoints {

    private final ObjectProvider<VersionController> versionControllerProvider;

    public RhVersionControllerEndpoints(ObjectProvider<VersionController> versionControllerProvider) {
        this.versionControllerProvider = versionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.VersionController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @GetMapping("/api/versionController/applicationStartupTime")
    public ResponseEntity<String> apiVersioncontrollerApplicationstartuptime() {
        VersionController bean = versionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getApplicationStartupTime());
    }

    // delegates to the retained backing bean com.divudi.bean.common.VersionController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @PostMapping("/api/versionController/navigateToAboutSoftware")
    public ResponseEntity<Void> apiVersioncontrollerNavigatetoaboutsoftware() {
        VersionController bean = versionControllerProvider.getObject();
        bean.navigateToAboutSoftware();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.VersionController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @GetMapping("/api/versionController/gitBuildTime")
    public ResponseEntity<String> apiVersioncontrollerGitbuildtime() {
        VersionController bean = versionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGitBuildTime());
    }

    // delegates to the retained backing bean com.divudi.bean.common.VersionController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @GetMapping("/api/versionController/gitBranch")
    public ResponseEntity<String> apiVersioncontrollerGitbranch() {
        VersionController bean = versionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGitBranch());
    }

    // delegates to the retained backing bean com.divudi.bean.common.VersionController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @GetMapping("/api/versionController/systemVersion")
    public ResponseEntity<String> apiVersioncontrollerSystemversion() {
        VersionController bean = versionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSystemVersion());
    }

    // delegates to the retained backing bean com.divudi.bean.common.VersionController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @GetMapping("/api/versionController/gitBuildTimeElapsed")
    public ResponseEntity<String> apiVersioncontrollerGitbuildtimeelapsed() {
        VersionController bean = versionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGitBuildTimeElapsed());
    }

    // delegates to the retained backing bean com.divudi.bean.common.VersionController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @GetMapping("/api/versionController/gitCommitIdAbbrev")
    public ResponseEntity<String> apiVersioncontrollerGitcommitidabbrev() {
        VersionController bean = versionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGitCommitIdAbbrev());
    }

    // delegates to the retained backing bean com.divudi.bean.common.VersionController (one Spring-managed instance per call; legacy scope @ApplicationScoped)
    @GetMapping("/api/versionController/applicationStartupTimeElapsed")
    public ResponseEntity<String> apiVersioncontrollerApplicationstartuptimeelapsed() {
        VersionController bean = versionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getApplicationStartupTimeElapsed());
    }
}
