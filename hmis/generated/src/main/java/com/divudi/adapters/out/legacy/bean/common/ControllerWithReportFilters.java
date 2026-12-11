package com.divudi.adapters.out.legacy.bean.common;

import com.divudi.domain.core.data.ReportViewType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.inward.AdmissionType;
import java.util.Date;

public interface ControllerWithReportFilters {

    Date getFromDate();

    void setFromDate(Date fromDate);

    Date getToDate();

    void setToDate(Date toDate);

    Institution getInstitution();

    void setInstitution(Institution institution);

    Institution getSite();

    void setSite(Institution site);

    Department getDepartment();

    void setDepartment(Department department);

    AdmissionType getAdmissionType();

    void setAdmissionType(AdmissionType admissionType);

    PaymentScheme getPaymentScheme();

    void setPaymentScheme(PaymentScheme paymentScheme);

    ReportViewType getReportViewType();

    void setReportViewType(ReportViewType reportViewType);
}
