package com.divudi.adapters.out.legacy.core.data;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.EnumType;
import java.util.Date;
import jakarta.persistence.Column;
import com.divudi.core.data.PaymentMethod;

public class Drafts {

    @ManyToOne
    private Bill bill;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date paymentDate;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date writtenAt;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date toRealizeAt;

    @Enumerated(value = EnumType.STRING)
    private PaymentMethod paymentMethod;

    boolean realized;

    @ManyToOne
    private Payment referancePayment;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date realizedAt;

    @ManyToOne
    private WebUser realizer;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Drafts.realizeComments
    private String realizeComments;

    @ManyToOne
    private Institution bank;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Drafts.comments
    private String comments;

    private String chequeRefNo;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date chequeDate;

    private String creditCardRefNo;

    double paidValue;

    private int creditDurationInDays;

    @ManyToOne
    private Institution institution;

    @ManyToOne
    private Department department;

    private String referenceNo;

    @ManyToOne
    private WebUser chequePayer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date chequePaidAt;

    private boolean chequePaid;

    @ManyToOne
    private Bill chequePaidBill;

    @ManyToOne
    private WebUser chequeRealizer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date chequeRealizedAt;

    private boolean chequeRealized;

    @ManyToOne
    private Bill chequeRealizedBill;

    @ManyToOne
    private Institution fromInstitution;

    @ManyToOne
    private Institution toInstitution;
}
