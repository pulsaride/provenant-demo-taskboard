package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.AttendanceUploadController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAttendanceUploadControllerEndpoints {

    private final ObjectProvider<AttendanceUploadController> attendanceUploadControllerProvider;

    public RhAttendanceUploadControllerEndpoints(ObjectProvider<AttendanceUploadController> attendanceUploadControllerProvider) {
        this.attendanceUploadControllerProvider = attendanceUploadControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.AttendanceUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/attendanceUploadController/uploadAttendance")
    public ResponseEntity<Void> apiAttendanceuploadcontrollerUploadattendance() {
        AttendanceUploadController bean = attendanceUploadControllerProvider.getObject();
        bean.uploadAttendance();
        return ResponseEntity.noContent().build();
    }
}
