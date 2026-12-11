package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BedBoardController;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBedBoardControllerEndpoints {

    private final ObjectProvider<BedBoardController> bedBoardControllerProvider;

    public RhBedBoardControllerEndpoints(ObjectProvider<BedBoardController> bedBoardControllerProvider) {
        this.bedBoardControllerProvider = bedBoardControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BedBoardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bedBoardController/currentSite")
    public ResponseEntity<BedBoardControllerCurrentSiteView> apiBedboardcontrollerCurrentsite() {
        BedBoardController bean = bedBoardControllerProvider.getObject();
        bean.initBedBoard();
        return ResponseEntity.ok(toBedBoardControllerCurrentSiteView(bean.getCurrentSite()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BedBoardControllerCurrentSiteView(String name) {}

    private static BedBoardControllerCurrentSiteView toBedBoardControllerCurrentSiteView(Institution source) {
        return source == null ? null : new BedBoardControllerCurrentSiteView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BedBoardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bedBoardController/currentDepartment")
    public ResponseEntity<BedBoardControllerCurrentDepartmentView> apiBedboardcontrollerCurrentdepartment() {
        BedBoardController bean = bedBoardControllerProvider.getObject();
        bean.initBedBoard();
        return ResponseEntity.ok(toBedBoardControllerCurrentDepartmentView(bean.getCurrentDepartment()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BedBoardControllerCurrentDepartmentView(String name) {}

    private static BedBoardControllerCurrentDepartmentView toBedBoardControllerCurrentDepartmentView(Department source) {
        return source == null ? null : new BedBoardControllerCurrentDepartmentView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BedBoardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bedBoardController/currentSvgParentViewSanitized")
    public ResponseEntity<String> apiBedboardcontrollerCurrentsvgparentviewsanitized() {
        BedBoardController bean = bedBoardControllerProvider.getObject();
        bean.initBedBoard();
        return ResponseEntity.ok(bean.getCurrentSvgParentViewSanitized());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BedBoardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bedBoardController/goUp")
    public ResponseEntity<Void> apiBedboardcontrollerGoup() {
        BedBoardController bean = bedBoardControllerProvider.getObject();
        bean.goUp();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BedBoardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bedBoardController/refresh")
    public ResponseEntity<Void> apiBedboardcontrollerRefresh() {
        BedBoardController bean = bedBoardControllerProvider.getObject();
        bean.refresh();
        return ResponseEntity.noContent().build();
    }
}
