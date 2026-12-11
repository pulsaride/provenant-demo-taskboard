package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.Times;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.FingerPrintRecord;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.adapters.out.legacy.core.facade.FingerPrintRecordFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.FileReader;
import java.io.InputStream;
import java.io.Serializable;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class AttendanceUploadController implements Serializable {

    public AttendanceUploadController() {
    }

    @Autowired
    @Lazy
    StaffFacade staffFacade;

    @Autowired
    @Lazy
    FingerPrintRecordFacade fingerPrintRecordFacade;

    @Inject
    SessionController sessionController;

    String uploadedText;

    List<FingerPrintRecord> collectedRecords;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;
    // TODO(methods_dropped_legacy_signature: getFile, setFile)

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }

    public FingerPrintRecordFacade getFingerPrintRecordFacade() {
        return fingerPrintRecordFacade;
    }

    public void setFingerPrintRecordFacade(FingerPrintRecordFacade fingerPrintRecordFacade) {
        this.fingerPrintRecordFacade = fingerPrintRecordFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public List<FingerPrintRecord> getCollectedRecords() {
        return collectedRecords;
    }

    public void setCollectedRecords(List<FingerPrintRecord> collectedRecords) {
        this.collectedRecords = collectedRecords;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public String getUploadedText() {
        return uploadedText;
    }

    public void setUploadedText(String uploadedText) {
        this.uploadedText = uploadedText;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void uploadAttendance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for uploadAttendance — see lower::lir's module docs");
    }

    public Times[] getTimes() {
        return Times.values();
    }

    public StaffShiftFacade getStaffShiftFacade() {
        return staffShiftFacade;
    }

    public void setStaffShiftFacade(StaffShiftFacade staffShiftFacade) {
        this.staffShiftFacade = staffShiftFacade;
    }

    public void onEdit(FingerPrintRecord tmp) {
        //System.err.println("1: " + tmp.getTimes());
        //System.err.println("2: " + tmp.getFingerPrintRecordType());
        //System.err.println("3: " + tmp.getStaff().getAcNo());
        //System.err.println("4: " + tmp.getRecordTimeStamp());
        //System.err.println("5: " + tmp.getStaffShift());
        if (tmp.getTimes() == Times.inTime) {
            tmp.getStaffShift().setStartRecord(tmp);
        } else if (tmp.getTimes() == Times.outTime) {
            tmp.getStaffShift().setEndRecord(tmp);
        }

        if (tmp.getStaffShift() != null && tmp.getStaffShift().getId() != null) {
            getStaffShiftFacade().edit(tmp.getStaffShift());
            //System.err.println("1: ");
        }

        getFingerPrintRecordFacade().edit(tmp);
    }

    private List<StaffShift> staffShiftList(FingerPrintRecord r) {
        Date recordedDate = r.getRecordTimeStamp();

        Map m = new HashMap();
        m.put("s", r.getStaff());
        m.put("d", recordedDate);
        String sql = "Select ss from StaffShift ss where ss.retired=false and ss.staff=:s and "
                + "  ss.shiftDate=:d";
        List<StaffShift> ss = getStaffShiftFacade().findByJpql(sql, m, TemporalType.DATE);
        if (!ss.isEmpty()) {
            //System.err.println("exist : " + ss.get(0).getStaff().getPerson().getName());
            return ss;
        } else {
            return new ArrayList<>();
        }
    }
}
