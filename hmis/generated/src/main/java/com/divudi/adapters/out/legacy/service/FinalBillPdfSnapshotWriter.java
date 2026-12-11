package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.FinalBillPdfSnapshot;
import com.divudi.adapters.out.legacy.core.facade.FinalBillPdfSnapshotFacade;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class FinalBillPdfSnapshotWriter {

    @Autowired
    @Lazy
    private FinalBillPdfSnapshotFacade finalBillPdfSnapshotFacade;

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void create(FinalBillPdfSnapshot snapshot) {
        finalBillPdfSnapshotFacade.createAndFlush(snapshot);
    }
}
