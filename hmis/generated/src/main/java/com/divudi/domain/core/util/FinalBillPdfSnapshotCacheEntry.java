package com.divudi.domain.core.util;

import java.io.Serializable;

public final class FinalBillPdfSnapshotCacheEntry implements Serializable {

    public FinalBillPdfSnapshotCacheEntry(Long billId, byte[] bytes) {
        this.billId = billId;
        this.bytes = bytes;
    }

    private static final long serialVersionUID = 1L;

    private final Long billId;

    private final byte[] bytes;

    public Long getBillId() {
        return billId;
    }

    public byte[] getBytes() {
        return bytes;
    }
}
