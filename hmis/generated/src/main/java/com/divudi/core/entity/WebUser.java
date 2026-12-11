package com.divudi.core.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.LoginPage;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

@Entity
public class WebUser implements Serializable {

    public WebUser() {
    }

    static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    @ManyToOne
    WebTheme userWebTheme;

    String webUserPassword;

    @OneToOne
    Person webUserPerson;

    @Column(unique = true, nullable = false)
    String name;

    String description;

    @ManyToOne
    @JsonIgnore
    WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    @JsonIgnore
    Date createdAt;

    @JsonIgnore
    boolean retired;

    @ManyToOne
    @JsonIgnore
    WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    @JsonIgnore
    Date retiredAt;

    String retireComments;

    @JsonIgnore
    boolean activated;

    private boolean needToResetPassword = false;

    @JsonIgnore
    @ManyToOne
    WebUser activator;

    @JsonIgnore
    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date activatedAt;

    String activateComments;

    @ManyToOne
    WebUserRole role;

    String primeTheme;

    String defLocale;

    String email;

    String telNo;

    @ManyToOne
    @JsonIgnore
    Institution institution;

    @ManyToOne
    @JsonIgnore
    private Institution site;

    @ManyToOne
    @JsonIgnore
    Department department;

    @ManyToOne
    @JsonIgnore
    Staff staff;

    String code;

    @Enumerated(value = EnumType.STRING)
    private LoginPage loginPage;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date lastPasswordResetAt;

    private boolean restrictLoginByIp = false;

    private String allowedIpAddresses;

    @Column(name = "TWOFACTORREQUIRED", updatable = false)
    private boolean twoFactorRequired = false;

    @Column(name = "TWOFACTORENROLLED", updatable = false)
    private boolean twoFactorEnrolled = false;

    @JsonIgnore
    @Column(name = "TWOFACTORSECRET", updatable = false)
    private String twoFactorSecret;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    @Column(name = "TWOFACTORENROLLEDAT", updatable = false)
    private Date twoFactorEnrolledAt;

    @JsonIgnore
    @Column(name = "TWOFACTORLASTUSEDSTEP", updatable = false)
    private Long twoFactorLastUsedStep;

    @Column(name = "TWOFACTORFAILEDATTEMPTS", updatable = false)
    private int twoFactorFailedAttempts = 0;

    @Column(name = "TWOFACTORLOCKED", updatable = false)
    private boolean twoFactorLocked = false;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    @Column(name = "TWOFACTORLOCKEDAT", updatable = false)
    private Date twoFactorLockedAt;

    @Column(name = "TWOFACTORSMSALLOWED", updatable = false)
    private boolean twoFactorSmsAllowed = false;

    @Column(name = "TWOFACTORMOBILE", updatable = false)
    private String twoFactorMobile;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    @Column(name = "TWOFACTORMOBILEVERIFIEDAT", updatable = false)
    private Date twoFactorMobileVerifiedAt;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    @Column(name = "TWOFACTORSETUPWINDOWSTARTEDAT", updatable = false)
    private Date twoFactorSetupWindowStartedAt;

    @Column(name = "SERVICEACCOUNT", updatable = false)
    private boolean serviceAccount = false;

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTelNo() {
        return telNo;
    }

    public void setTelNo(String telNo) {
        this.telNo = telNo;
    }

    public String getDefLocale() {
        return defLocale;
    }

    public void setDefLocale(String defLocale) {
        this.defLocale = defLocale;
    }

    public String getPrimeTheme() {
        List<String> validThemes = Arrays.asList("material-light-outlined", "material-light-filled", "material-dark-outlined", "material-dark-filled", "bootstrap-light-outlined", "bootstrap-light-filled", "bootstrap-dark-outlined", "bootstrap-dark-filled", "primeone-light-outlined", "primeone-light-filled", "primeone-dim-outlined", "primeone-dim-filled", "primeone-dark-outlined", "primeone-dark-filled", "saga", "vela", "arya");
        if (validThemes.contains(primeTheme)) {
            return primeTheme;
        } else {
            return "material-light-outlined";
        }
    }

    public void setPrimeTheme(String primeTheme) {
        this.primeTheme = primeTheme;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public WebUser getCreater() {
        return creater;
    }

    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRetireComments() {
        return retireComments;
    }

    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public Date getRetiredAt() {
        return retiredAt;
    }

    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getWebUserPassword() {
        return webUserPassword;
    }

    public void setWebUserPassword(String webUserPassword) {
        this.webUserPassword = webUserPassword;
    }

    public Person getWebUserPerson() {
        return webUserPerson;
    }

    public void setWebUserPerson(Person webUserPerson) {
        this.webUserPerson = webUserPerson;
    }

    public WebTheme getUserWebTheme() {
        return userWebTheme;
    }

    public void setUserWebTheme(WebTheme userWebTheme) {
        this.userWebTheme = userWebTheme;
    }

    public String getActivateComments() {
        return activateComments;
    }

    public void setActivateComments(String activateComments) {
        this.activateComments = activateComments;
    }

    public boolean isActivated() {
        return activated;
    }

    public void setActivated(boolean activated) {
        this.activated = activated;
    }

    public Date getActivatedAt() {
        return activatedAt;
    }

    public void setActivatedAt(Date activatedAt) {
        this.activatedAt = activatedAt;
    }

    public WebUser getActivator() {
        return activator;
    }

    public void setActivator(WebUser activator) {
        this.activator = activator;
    }

    public WebUserRole getRole() {
        return role;
    }

    public void setRole(WebUserRole role) {
        this.role = role;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        if (!(object instanceof WebUser)) {
            return false;
        }
        WebUser other = (WebUser) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return name;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public LoginPage getLoginPage() {
        return loginPage;
    }

    public void setLoginPage(LoginPage loginPage) {
        this.loginPage = loginPage;
    }

    public Date getLastPasswordResetAt() {
        if (lastPasswordResetAt == null) {
            lastPasswordResetAt = new Date();
        }
        return lastPasswordResetAt;
    }

    public Date getLastPasswordResetAtRaw() {
        return lastPasswordResetAt;
    }

    public void setLastPasswordResetAt(Date lastPasswordResetAt) {
        this.lastPasswordResetAt = lastPasswordResetAt;
    }

    public boolean isNeedToResetPassword() {
        return needToResetPassword;
    }

    public void setNeedToResetPassword(boolean needToResetPassword) {
        this.needToResetPassword = needToResetPassword;
    }

    public boolean isRestrictLoginByIp() {
        return restrictLoginByIp;
    }

    public void setRestrictLoginByIp(boolean restrictLoginByIp) {
        this.restrictLoginByIp = restrictLoginByIp;
    }

    public String getAllowedIpAddresses() {
        return allowedIpAddresses;
    }

    public void setAllowedIpAddresses(String allowedIpAddresses) {
        this.allowedIpAddresses = allowedIpAddresses;
    }

    public boolean isIpAllowed(String requestIp) {
        if (!restrictLoginByIp) {
            return true;
        }
        if (requestIp == null || allowedIpAddresses == null || allowedIpAddresses.trim().isEmpty()) {
            return false;
        }
        for (String allowed : allowedIpAddresses.split(",")) {
            if (allowed.trim().equalsIgnoreCase(requestIp.trim())) {
                return true;
            }
        }
        return false;
    }

    public boolean isTwoFactorRequired() {
        return twoFactorRequired;
    }

    public void setTwoFactorRequired(boolean twoFactorRequired) {
        this.twoFactorRequired = twoFactorRequired;
    }

    public boolean isTwoFactorEnrolled() {
        return twoFactorEnrolled;
    }

    public void setTwoFactorEnrolled(boolean twoFactorEnrolled) {
        this.twoFactorEnrolled = twoFactorEnrolled;
    }

    public String getTwoFactorSecret() {
        return twoFactorSecret;
    }

    public void setTwoFactorSecret(String twoFactorSecret) {
        this.twoFactorSecret = twoFactorSecret;
    }

    public Date getTwoFactorEnrolledAt() {
        return twoFactorEnrolledAt;
    }

    public void setTwoFactorEnrolledAt(Date twoFactorEnrolledAt) {
        this.twoFactorEnrolledAt = twoFactorEnrolledAt;
    }

    public Long getTwoFactorLastUsedStep() {
        return twoFactorLastUsedStep;
    }

    public void setTwoFactorLastUsedStep(Long twoFactorLastUsedStep) {
        this.twoFactorLastUsedStep = twoFactorLastUsedStep;
    }

    public int getTwoFactorFailedAttempts() {
        return twoFactorFailedAttempts;
    }

    public void setTwoFactorFailedAttempts(int twoFactorFailedAttempts) {
        this.twoFactorFailedAttempts = twoFactorFailedAttempts;
    }

    public boolean isTwoFactorLocked() {
        return twoFactorLocked;
    }

    public void setTwoFactorLocked(boolean twoFactorLocked) {
        this.twoFactorLocked = twoFactorLocked;
    }

    public Date getTwoFactorLockedAt() {
        return twoFactorLockedAt;
    }

    public void setTwoFactorLockedAt(Date twoFactorLockedAt) {
        this.twoFactorLockedAt = twoFactorLockedAt;
    }

    public boolean isTwoFactorSmsAllowed() {
        return twoFactorSmsAllowed;
    }

    public void setTwoFactorSmsAllowed(boolean twoFactorSmsAllowed) {
        this.twoFactorSmsAllowed = twoFactorSmsAllowed;
    }

    public String getTwoFactorMobile() {
        return twoFactorMobile;
    }

    public void setTwoFactorMobile(String twoFactorMobile) {
        this.twoFactorMobile = twoFactorMobile;
    }

    public Date getTwoFactorMobileVerifiedAt() {
        return twoFactorMobileVerifiedAt;
    }

    public void setTwoFactorMobileVerifiedAt(Date twoFactorMobileVerifiedAt) {
        this.twoFactorMobileVerifiedAt = twoFactorMobileVerifiedAt;
    }

    public boolean isServiceAccount() {
        return serviceAccount;
    }

    public void setServiceAccount(boolean serviceAccount) {
        this.serviceAccount = serviceAccount;
    }

    public Date getTwoFactorSetupWindowStartedAt() {
        return twoFactorSetupWindowStartedAt;
    }

    public void setTwoFactorSetupWindowStartedAt(Date twoFactorSetupWindowStartedAt) {
        this.twoFactorSetupWindowStartedAt = twoFactorSetupWindowStartedAt;
    }

    public boolean isTwoFactorMobileVerified() {
        return twoFactorMobile != null && !twoFactorMobile.trim().isEmpty() && twoFactorMobileVerifiedAt != null;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }
}
