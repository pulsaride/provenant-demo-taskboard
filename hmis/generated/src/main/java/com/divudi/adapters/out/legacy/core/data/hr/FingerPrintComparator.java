package com.divudi.adapters.out.legacy.core.data.hr;

import com.divudi.core.entity.hr.FingerPrintRecord;
import java.util.Comparator;

public class FingerPrintComparator implements Comparator<FingerPrintRecord> {

    // TODO(annotation: Override)
    public int compare(FingerPrintRecord o1, FingerPrintRecord o2) {
        if (o1.getRecordTimeStamp() == null) {
            return 1;
        }
        if (o2.getRecordTimeStamp() == null) {
            return -1;
        }

        return o1.getRecordTimeStamp().compareTo(o2.getRecordTimeStamp());  //To change body of generated methods, choose Tools | Templates.
    }
}
