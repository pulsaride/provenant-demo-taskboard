package com.divudi.core.data.dto;

import java.io.Serializable;

public class ChannelBookingUserPerformanceDTO implements Serializable {

    public ChannelBookingUserPerformanceDTO() {
        this.totalBookings = 0L;
        this.paidBookings = 0L;
    }

    public ChannelBookingUserPerformanceDTO(Long userId, String userName, String userPersonName, Long totalBookings, Long paidBookings) {
        this.userId = userId;
        this.userName = userName;
        this.userPersonName = userPersonName;
        this.totalBookings = totalBookings;
        this.paidBookings = paidBookings;
    }

    private Long userId;

    private String userName;

    private String userPersonName;

    private Long totalBookings;

    private Long paidBookings;

    public String getDisplayName() {
        if (userPersonName != null && !userPersonName.trim().isEmpty()) {
            if (userName != null && !userName.equals(userPersonName)) {
                return userPersonName + " (" + userName + ")";
            }
            return userPersonName;
        }
        return userName != null ? userName : "";
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserPersonName() {
        return userPersonName;
    }

    public void setUserPersonName(String userPersonName) {
        this.userPersonName = userPersonName;
    }

    public Long getTotalBookings() {
        return totalBookings != null ? totalBookings : 0L;
    }

    public void setTotalBookings(Long totalBookings) {
        this.totalBookings = totalBookings;
    }

    public Long getPaidBookings() {
        return paidBookings != null ? paidBookings : 0L;
    }

    public void setPaidBookings(Long paidBookings) {
        this.paidBookings = paidBookings;
    }
}
