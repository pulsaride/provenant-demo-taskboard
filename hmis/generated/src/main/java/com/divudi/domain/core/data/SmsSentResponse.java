package com.divudi.domain.core.data;

public class SmsSentResponse {

    private boolean sentSuccefully;

    private String receivedMessage;

    public boolean isSentSuccefully() {
        return sentSuccefully;
    }

    public void setSentSuccefully(boolean sentSuccefully) {
        this.sentSuccefully = sentSuccefully;
    }

    public String getReceivedMessage() {
        return receivedMessage;
    }

    public void setReceivedMessage(String receivedMessage) {
        this.receivedMessage = receivedMessage;
    }
}
