package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import static com.divudi.core.data.PaymentMethod.Slip;

import com.divudi.adapters.out.legacy.bean.cashTransaction.CashBookEntryController;
import com.divudi.adapters.out.legacy.bean.inward.AdmissionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.AppointmentScheduleType;
import com.divudi.domain.core.data.AppointmentStatus;
import com.divudi.domain.core.data.AppointmentType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.InwardAppointmentCategory;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.adapters.out.legacy.core.data.dto.ReservationDTO;
import com.divudi.core.entity.Appointment;
import com.divudi.core.entity.AppointmentScheduleInstance;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientDeposit;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.Reservation;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.adapters.out.legacy.core.facade.AppointmentFacade;
import com.divudi.adapters.out.legacy.core.facade.AppointmentScheduleInstanceFacade;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.ReservationFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.CommonFunctionsProxy;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.NumberGenerator;
import com.divudi.adapters.out.legacy.service.PatientDepositService;
import com.divudi.adapters.out.legacy.service.StaffService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.AppointmentScheduleTemplateController;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithMultiplePayments;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class AppointmentController implements Serializable, ControllerWithPatient, ControllerWithMultiplePayments {

    public AppointmentController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private ReservationFacade reservationFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private BillComponentFacade billComponentFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private AppointmentFacade appointmentFacade;

    @Autowired
    @Lazy
    private AppointmentScheduleInstanceFacade appointmentScheduleInstanceFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    NumberGenerator numberGenerator;

    @Autowired
    @Lazy
    StaffService staffBean;

    @Autowired
    @Lazy
    PaymentFacade paymentFacade;

    @Inject
    CashBookEntryController cashBookEntryController;

    @Inject
    private BillBeanController billBean;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    SessionController sessionController;

    @Inject
    private PaymentSchemeController paymentSchemeController;

    @Inject
    AdmissionController admissionController;

    @Inject
    AppointmentScheduleTemplateController appointmentScheduleTemplateController;

    private boolean printPreview;

    private Patient newPatient;

    private Patient searchedPatient;

    private String patientTabId = "tabNewPt";

    private String ageText = "";

    private Bill currentBill;

    private Appointment currentAppointment;

    private YearMonthDay yearMonthDay;

    private PaymentMethodData paymentMethodData;

    private Reservation reservation;

    private PaymentMethod paymentMethod;

    private boolean patientDetailsEditable;

    private Patient patient;

    private Date fromDate;

    private Date toDate;

    private String appointmentNo;

    private String patientName;

    private AppointmentStatus appointmentstatus;

    private List<ReservationDTO> reservationDTOs;

    private Date reservedFromDate;

    private Date reservedToDate;

    private RoomFacilityCharge reservedRoom;

    private String comment;

    private InwardAppointmentCategory appointmentCategory = InwardAppointmentCategory.ROOM_ADMISSION;

    private Item selectedProcedure;

    private Staff selectedConsultant;

    private Department selectedDepartment;

    private AppointmentScheduleInstance selectedScheduleInstance;

    private List<AppointmentScheduleInstance> availableInstances;

    private static final long MAX_ADMISSION_WINDOW_HOURS = 24L * 366L * 10L;

    @Inject
    BillSearch billSearch;

    public static final String KEY_ALLOW_APPOINTMENT_WITHOUT_PAYMENT = "Inward Appointment - Allow Saving Without Payment";

    public static final String KEY_ALLOW_APPOINTMENT_WITHOUT_REFERRING_DOCTOR = "Inward Appointment - Allow Appointment Without Referring Doctor";

    @Autowired
    @Lazy
    PatientDepositService patientDepositService;
    // TODO(methods_dropped_legacy_signature: onTabChange)

    public String navigateToSearchAppointmentsListFromMenu() {
        makeNull();
        appointmentstatus = AppointmentStatus.PENDING;
        return "/inward/view_appointment?faces-redirect=true";
    }

    public String navigateToAppointmentAdminFromMenu() {
        makeNull();
        return "/inward/appointment_admit?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:searchAppointments)
    public String navigateToSearchAppointmentsListFromViewAppointments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSearchAppointmentsListFromViewAppointments — see lower::lir's module docs");
    }

    private long safeHours(Long hours, long defaultHours) {
        if (hours == null || hours < 0L || hours > MAX_ADMISSION_WINDOW_HOURS) {
            return defaultHours;
        }
        return hours;
    }

    // TODO(body: retention_calls_stubbed_member:getLongValueByKey)
    public String navigatePatientAdmit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePatientAdmit — see lower::lir's module docs");
    }

    public String navigatePatientAdmit(Long appointmentId) {
        if (appointmentId == null) {
            JsfUtil.addErrorMessage("Error in Appointment");
            return "";
        }
        currentAppointment = appointmentFacade.find(appointmentId);
        if (currentAppointment == null) {
            JsfUtil.addErrorMessage("No Appointment Found");
            return "";
        }
        reservation = findReservationForAppointment(currentAppointment);
        if (reservation == null) {
            JsfUtil.addErrorMessage("Admission is only applicable for Room Reservations.");
            return "";
        }
        return navigatePatientAdmit();
    }

    public void makeNull() {
        fromDate = null;
        toDate = null;
        appointmentNo = null;
        patientName = null;
        reservation = null;
        appointmentstatus = null;
        reservationDTOs = new ArrayList<>();
        comment = null;
    }

    public void updateChangesReservation() {
        if (reservation == null) {
            JsfUtil.addErrorMessage("No Reservation Found");
            return;
        }

        if (currentAppointment == null) {
            JsfUtil.addErrorMessage("No Appointment Found");
            return;
        }

        if (reservedRoom == null) {
            JsfUtil.addErrorMessage("No Reserved Room Found");
            return;
        }

        if (reservedFromDate.before(new Date())) {
            JsfUtil.addErrorMessage("Reserved From Date not Valid");
            return;
        }

        // reservedToDate is optional (#23618) - only validate it when set.
        if (reservedToDate != null && reservedToDate.before(reservedFromDate)) {
            JsfUtil.addErrorMessage("Reserved To Date not Valid");
            return;
        }

        if (currentAppointment.getAppointmentDate() == null) {
            JsfUtil.addErrorMessage("Appointment Date is Missing.");
            return;
        }

        if (currentBill.getReferredBy() == null) {
            JsfUtil.addErrorMessage("Referring Doctor is Missing.");
            return;
        }

        Reservation res = checkRoomAvailability();

        if (res != null) {
            SimpleDateFormat sdf = new SimpleDateFormat("yyyy.MM.dd hh:mm a");
            String fDate = sdf.format(res.getReservedFrom());
            // A conflicting reservation may itself have a null reservedTo (#23618).
            Date resTo = (res.getReservedTo() != null) ? res.getReservedTo() : res.getReservedFrom();
            String tDate = sdf.format(resTo);
            JsfUtil.addErrorMessage("This room is already booked from " + fDate + " to " + tDate + ".");
            return;
        }

        savePatient(patient);
        updateBill();
        updateAppointment();
        updateReservation();
        JsfUtil.addSuccessMessage("Successfully Updated.");
    }

    public void updateBill() {
        if (currentBill.getId() == null) {
            billFacade.create(currentBill);
        } else {
            billFacade.edit(currentBill);
        }
    }

    private void updateAppointment() {
        if (currentAppointment.getId() == null) {
            appointmentFacade.create(currentAppointment);
        } else {
            appointmentFacade.edit(currentAppointment);
        }
    }

    private void updateReservation() {
        reservation.setReservedFrom(reservedFromDate);
        reservation.setReservedTo(reservedToDate);
        reservation.setRoom(reservedRoom);
        if (reservation.getId() == null) {
            reservationFacade.create(reservation);
        } else {
            reservationFacade.edit(reservation);
        }
    }

    private Reservation findReservationForAppointment(Appointment apt) {
        if (apt == null) {
            return null;
        }
        String jpql = "SELECT r FROM Reservation r WHERE r.retired = :ret AND r.appointment = :apt";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("apt", apt);
        return reservationFacade.findFirstByJpql(jpql, m);
    }

    private Date combineDateAndTime(Date date, Date time) {
        if (date == null) {
            return time;
        }
        if (time == null) {
            return date;
        }
        java.util.Calendar calendar = java.util.Calendar.getInstance();
        calendar.setTime(date);
        int year = calendar.get(java.util.Calendar.YEAR);
        int month = calendar.get(java.util.Calendar.MONTH);
        int day = calendar.get(java.util.Calendar.DAY_OF_MONTH);
        calendar.setTime(time);
        calendar.set(java.util.Calendar.YEAR, year);
        calendar.set(java.util.Calendar.MONTH, month);
        calendar.set(java.util.Calendar.DAY_OF_MONTH, day);
        return calendar.getTime();
    }

    public String navigateToManageAppointment(Long appointmentId) {
        if (appointmentId == null) {
            JsfUtil.addErrorMessage("Error in Appointment");
            return "";
        }
        currentAppointment = appointmentFacade.find(appointmentId);
        if (currentAppointment == null) {
            JsfUtil.addErrorMessage("No Appointment Found");
            return "";
        }
        reservation = findReservationForAppointment(currentAppointment);
        if (reservation != null) {
            reservedRoom = reservation.getRoom();
            reservedFromDate = reservation.getReservedFrom();
            reservedToDate = reservation.getReservedTo();
        } else {
            reservedRoom = null;
            reservedFromDate = combineDateAndTime(currentAppointment.getAppointmentDate(), currentAppointment.getAppointmentTimeFrom());
            reservedToDate = combineDateAndTime(currentAppointment.getAppointmentDate(), currentAppointment.getAppointmentTimeTo());
        }
        patient = patientFacade.find(currentAppointment.getPatient().getId());
        currentBill = billFacade.find(currentAppointment.getBill().getId());
        comment = null;
        return "/inward/inward_appointment_edit?faces-redirect=true";
    }

    // TODO(body: retention_namespace_token)
    public void searchAppointments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchAppointments — see lower::lir's module docs");
    }

    private String appointmentCategoryLabel(Appointment apt, boolean hasReservation) {
        if (hasReservation) {
            return InwardAppointmentCategory.ROOM_ADMISSION.getDisplayName();
        }
        boolean proc = apt.getItem() != null;
        boolean cons = apt.getOpdDoctor() != null;
        boolean dept = apt.getDepartment() != null;
        InwardAppointmentCategory c;
        if ((proc && cons) && dept) {
            c = InwardAppointmentCategory.CONSULTANT_PROCEDURE_AND_DEPARTMENT;
        } else {
            if (proc && cons) {
                c = InwardAppointmentCategory.CONSULTANT_AND_PROCEDURE;
            } else {
                if (proc && dept) {
                    c = InwardAppointmentCategory.PROCEDURE_AND_DEPARTMENT;
                } else {
                    if (cons && dept) {
                        c = InwardAppointmentCategory.CONSULTANT_AND_DEPARTMENT;
                    } else {
                        if (proc) {
                            c = InwardAppointmentCategory.PROCEDURE;
                        } else {
                            if (cons) {
                                c = InwardAppointmentCategory.CONSULTANT;
                            } else {
                                if (dept) {
                                    c = InwardAppointmentCategory.DEPARTMENT;
                                } else {
                                    return "";
                                }
                            }
                        }
                    }
                }
            }
        }
        return c.getDisplayName();
    }

    public List<Reservation> searcheservations(String quary) {
        HashMap params = new HashMap();
        String jpql = (((((("SELECT res " + " FROM Reservation res ") + " WHERE res.retired =:ret") + " AND res.appointment.status = :status ") + " AND ") + " (res.appointment.appointmentNumber like :number ") + " or res.patient.person.name like :name )") + " and res.appointment.appointmentType =:type";
        jpql += " ORDER BY res.createdAt";
        params.put("ret", false);
        params.put("number", ("%" + quary) + "%");
        params.put("name", ("%" + quary) + "%");
        params.put("type", AppointmentType.IP_APPOINTMENT);
        params.put("status", AppointmentStatus.PENDING);
        return reservationFacade.findByJpql(jpql, params);
    }

    private Patient savePatient(Patient p) {
        if (p == null) {
            return null;
        }
        if (p.getPerson() == null) {
            return null;
        }

        if (p.getPerson().getId() == null) {
            p.getPerson().setCreater(sessionController.getLoggedUser());
            p.getPerson().setCreatedAt(new Date());
            // A new patient's create below saves its person through the cascade on Patient.person;
            // persisting it here as well wrote a second, unreferenced PERSON row (#23900).
            if (p.getId() != null) {
                personFacade.create(p.getPerson());
            }
        } else {
            personFacade.edit(p.getPerson());
        }

        if (p.getId() == null) {
            p.setCreater(sessionController.getLoggedUser());
            p.setCreatedAt(new Date());
            patientFacade.create(p);
        } else {
            patientFacade.edit(p);
        }

        return p;
    }

    private void saveAppointment(Patient p) {
        getCurrentAppointment().setCreatedAt(new Date());
        getCurrentAppointment().setCreater(getSessionController().getLoggedUser());
        getCurrentAppointment().setPatient(p);
        getCurrentAppointment().setBill(getCurrentBill());
        getCurrentAppointment().setAppointmentType(AppointmentType.IP_APPOINTMENT);
        getCurrentAppointment().setStatus(AppointmentStatus.PENDING);
        String appointmentNo = numberGenerator.inwardAppointmentNumberGeneratorYearly(sessionController.getInstitution(), AppointmentType.IP_APPOINTMENT);
        getCurrentAppointment().setAppointmentNumber(appointmentNo);

        if (selectedProcedure != null) {
            getCurrentAppointment().setItem(selectedProcedure);
        }
        if (selectedConsultant != null) {
            getCurrentAppointment().setOpdDoctor(selectedConsultant);
        }
        if (selectedDepartment != null) {
            getCurrentAppointment().setDepartment(selectedDepartment);
        }
        if (selectedScheduleInstance != null) {
            getCurrentAppointment().setScheduleInstance(selectedScheduleInstance);
        }

        getAppointmentFacade().create(getCurrentAppointment());

        getCurrentBill().setDeptId(appointmentNo);
        billFacade.edit(currentBill);
    }

    private void saveReservation(Patient p, Appointment a) {
        reservation.setAppointment(a);
        reservation.setPatient(p);
        reservation.setCreatedAt(new Date());
        reservation.setCreater(sessionController.getLoggedUser());
        reservation.setRoom(reservedRoom);
        reservation.setReservedFrom(reservedFromDate);
        reservation.setReservedTo(reservedToDate);

        if (reservation.getId() == null) {
            getReservationFacade().create(reservation);
        } else {
            getReservationFacade().edit(reservation);
        }
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public void settleBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateBalance)
    private List<Payment> createPayment(Bill bill, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPayment — see lower::lir's module docs");
    }

    public void dateChangeListen() {
        getNewPatient().getPerson().setDob(CommonFunctions.guessDob(yearMonthDay));
    }

    private void saveBill(Patient p) {
        getCurrentBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getCurrentBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());
        getCurrentBill().setBillTypeAtomic(BillTypeAtomic.INWARD_APPOINTMENT_BILL);
        getCurrentBill().setBillType(BillType.InwardAppointmentBill);
        getCurrentBill().setPatient(p);

        getCurrentBill().setBillDate(new Date());
        getCurrentBill().setBillTime(new Date());

        getCurrentBill().setCreatedAt(new Date());
        getCurrentBill().setCreatedAt(new Date());
        getCurrentBill().setCreater(sessionController.getLoggedUser());
        getFacade().create(getCurrentBill());
    }

    private Bill saveCacelBill(Bill originalBill) {
        return saveCacelBill(originalBill, comment);
    }

    private Bill saveCacelBill(Bill originalBill, String comments) {
        Bill newCancelBill = new Bill();

        newCancelBill.copy(originalBill);
        newCancelBill.copyValue(originalBill);
        newCancelBill.invertValueOfThisBill();

        newCancelBill.setDepartment(getSessionController().getLoggedUser().getDepartment());
        newCancelBill.setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());
        newCancelBill.setBillTypeAtomic(BillTypeAtomic.INWARD_APPOINTMENT_CANCEL_BILL);
        newCancelBill.setBillType(BillType.InwardAppointmentBill);
        String cancelNo = numberGenerator.inwardAppointmentNumberGeneratorYearly(sessionController.getInstitution(), AppointmentType.IP_APPOINTMENT_CANCELATION);
        newCancelBill.setDeptId(cancelNo);
        newCancelBill.setReferenceBill(originalBill);
        newCancelBill.setBillDate(new Date());
        newCancelBill.setBillTime(new Date());
        newCancelBill.setComments(comments);

        newCancelBill.setCreatedAt(new Date());
        newCancelBill.setCreater(sessionController.getLoggedUser());

        if (newCancelBill.getId() == null) {
            getFacade().create(newCancelBill);
        } else {
            getFacade().edit(newCancelBill);
        }

        //Update Original Bill
        originalBill.setCancelled(true);
        originalBill.setCancelledBill(newCancelBill);

        if (originalBill.getId() == null) {
            getFacade().create(originalBill);
        } else {
            getFacade().edit(originalBill);
        }

        return newCancelBill;
    }

    // TODO(body: retention_calls_stubbed_member:createCancelPayments)
    public Bill cancelAppointmentBillForConversion(Bill originalBill, Appointment apt, String reason) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelAppointmentBillForConversion — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createCancelPayments)
    public void cancelAppointment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelAppointment — see lower::lir's module docs");
    }

    private void cancelAppointment(Bill CancelBill, Appointment apt, String reason) {
        apt.setAppointmentCancel(true);
        apt.setAppointmentCancelAt(new Date());
        apt.setAppointmentCancelReason(reason);
        apt.setAppointmentCancelBy(sessionController.getLoggedUser());
        apt.setStatus(AppointmentStatus.CANCEL);
        apt.setAppointmentCancelBill(CancelBill);
        if (apt.getId() == null) {
            appointmentFacade.create(apt);
        } else {
            appointmentFacade.edit(apt);
        }
    }

    // TODO(body: retention_calls_stubbed_member:updateBalance)
    private void createCancelPayments(Bill originalBill, Bill cancelBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCancelPayments — see lower::lir's module docs");
    }

    private boolean checkPatientAgeSex() {
//        if (getPatientTabId().toString().equals("tabNewPt")) {
        if (getNewPatient().getPerson().getName() == null || getNewPatient().getPerson().getName().trim().isEmpty() || getNewPatient().getPerson().getSex() == null || getAgeText() == null) {
            JsfUtil.addErrorMessage("Can not bill without Patient Name, Age or Sex.");
            return true;
        }

        if (!Person.checkAgeSex(getNewPatient().getPerson().getDob(), getNewPatient().getPerson().getSex(), getNewPatient().getPerson().getTitle())) {
            JsfUtil.addErrorMessage("Check Title,Age,Sex");
            return true;
        }

        if (getNewPatient().getPerson().getPhone().isEmpty()) {
            JsfUtil.addErrorMessage("Phone Number is Required it should be fill");
            return true;
        }

        //}
        return false;
    }

    private boolean errorCheck() {
        if (getPatient() == null) {
            JsfUtil.addErrorMessage("No patient Selected");
            return true;
        }
        if ((getPatient().getPerson().getMobile() == null) && (getPatient().getPerson().getPhone() == null)) {
            JsfUtil.addErrorMessage("Please provide a patient phone number.");
            return true;
        }
        if (getPatient().getPerson() == null) {
            JsfUtil.addErrorMessage("No patient Selected");
            return false;
        }
        if ((getPatient().getPerson().getName() == null) || getPatient().getPerson().getName().trim().equals("")) {
            JsfUtil.addErrorMessage("Can not bill without Patient Name");
            return true;
        }
        if (isNoPaymentAppointment()) {
            return false;
        }
        if (getCurrentBill().getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Please Select a Payment Method");
            return true;
        }
        if (checkErrorsInPaymentMethod(getCurrentBill().getPaymentMethod(), paymentMethodData)) {
            return true;
        }
        return false;
    }

    public boolean isPaymentOptionalForCategory() {
        return (appointmentCategory != null) && configOptionApplicationController.getBooleanValueByKey(KEY_ALLOW_APPOINTMENT_WITHOUT_PAYMENT, false);
    }

    public boolean isReferringDoctorOptional() {
        return configOptionApplicationController.getBooleanValueByKey(KEY_ALLOW_APPOINTMENT_WITHOUT_REFERRING_DOCTOR, false);
    }

    private boolean isNoPaymentAppointment() {
        return (isPaymentOptionalForCategory() && (getCurrentBill() != null)) && (getCurrentBill().getPaymentMethod() == null);
    }

    public void updatePaymentData() {
        if (currentBill == null) {
            JsfUtil.addErrorMessage("No current bill available");
            return;
        }

        PaymentMethod pm = currentBill.getPaymentMethod();

        if (pm != null) {
            if (pm == PaymentMethod.PatientDeposit) {

                if (patient == null) {
                    JsfUtil.addErrorMessage("No Patient is selected. Can't proceed with Patient Deposits");
                    return;
                }
                if (patient.getId() == null) {
                    JsfUtil.addErrorMessage("No Patient is selected. Can't proceed with Patient Deposits");
                    return;
                } else {
                    patient = patientFacade.find(patient.getId());

                    if (patient == null) {
                        JsfUtil.addErrorMessage("Patient not found in system");
                        return;
                    }

                    if (paymentMethodData == null) {
                        paymentMethodData = new PaymentMethodData();
                    }

                    paymentMethodData.getPatient_deposit().setPatient(patient);
                    if (!patient.getHasAnAccount()) {
                        JsfUtil.addErrorMessage("Patient has not account. Can't proceed with Patient Deposits");
                        return;
                    }
                    PatientDeposit pd = patientDepositService.getDepositOfThePatient(patient, sessionController.getDepartment());
                    paymentMethodData.getPatient_deposit().setPatientDepost(pd);
                }
            }
        }
    }

    private boolean checkErrorsInPaymentMethod(PaymentMethod method, PaymentMethodData methodData) {
        if (method == null) {
            JsfUtil.addErrorMessage("Please Select a Payment Method");
            return true;
        }
        double amountToCheck = 0.0;

        if (method == PaymentMethod.Cash) {
            amountToCheck = getCurrentBill().getTotal();
            if (amountToCheck <= 0.0) {
                JsfUtil.addErrorMessage("Please enter a payment amount");
                return true;
            }
        } else {
            if (methodData == null) {
                JsfUtil.addErrorMessage("Error in Payment Data.");
                return true;
            }

            switch (method) {
                case Card:
                    if (methodData.getCreditCard() == null) {
                        JsfUtil.addErrorMessage("Error in card payment Details");
                        return true;
                    } else {
                        if (methodData.getCreditCard().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the card payment amount");
                            return true;
                        }
                        if (methodData.getCreditCard().getInstitution() == null || methodData.getCreditCard().getNo() == null) {
                            JsfUtil.addErrorMessage("Please Fill Credit Card Number and Bank.");
                            return true;
                        }
                        amountToCheck = methodData.getCreditCard().getTotalValue();
                    }
                    break;

                case Cheque:
                    if (methodData.getCheque() == null) {
                        JsfUtil.addErrorMessage("Error in Cheque payment Details");
                        return true;
                    } else {
                        if (methodData.getCheque().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the cheque payment amount");
                            return true;
                        }
                        if (methodData.getCheque().getInstitution() == null || methodData.getCheque().getNo() == null || methodData.getCheque().getDate() == null) {
                            JsfUtil.addErrorMessage("Please select Cheque Number, Bank and Cheque Date.");
                            return true;
                        }
                        amountToCheck = methodData.getCheque().getTotalValue();
                    }
                    break;

                case Slip:
                    if (methodData.getSlip() == null) {
                        JsfUtil.addErrorMessage("Error in Slip payment Details");
                        return true;
                    } else {
                        if (methodData.getSlip().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the slip payment details");
                            return true;
                        }
                        if (methodData.getSlip().getInstitution() == null || methodData.getSlip().getDate() == null) {
                            JsfUtil.addErrorMessage("Please Fill Bank and Slip Date.");
                            return true;
                        }
                        amountToCheck = methodData.getSlip().getTotalValue();
                    }
                    break;

                case ewallet:
                    if (methodData.getEwallet() == null) {
                        JsfUtil.addErrorMessage("Error in eWallet payment Details");
                        return true;
                    } else {
                        if (methodData.getEwallet().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the eWallet payment Amount");
                            return true;
                        }
                        if (methodData.getEwallet().getInstitution() == null || ((methodData.getEwallet().getReferenceNo() == null || methodData.getEwallet().getReferenceNo().trim().isEmpty()) && (methodData.getEwallet().getNo() == null || methodData.getEwallet().getNo().trim().isEmpty()))) {
                            JsfUtil.addErrorMessage("Please Fill eWallet Reference Number and Bank.");
                            return true;
                        }
                        amountToCheck = methodData.getEwallet().getTotalValue();
                    }
                    break;

                case PatientDeposit:
                    if (methodData.getPatient_deposit() == null) {
                        JsfUtil.addErrorMessage("Error in Patient Deposit Details");
                        return true;
                    } else {
                        double creditLimitAbsolute = Math.abs(patient.getCreditLimit());
                        PatientDeposit pd = methodData.getPatient_deposit().getPatientDepost();

                        double availableForPurchase = pd.getBalance() + creditLimitAbsolute;
                        double payhingThisTimeValue;

                        if (methodData.getPatient_deposit().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the Patient Deposit payment Amount");
                            return true;
                        } else {
                            payhingThisTimeValue = methodData.getPatient_deposit().getTotalValue();
                            if (payhingThisTimeValue > availableForPurchase) {
                                JsfUtil.addErrorMessage("No Sufficient Patient Deposit");
                                return true;
                            }
                            amountToCheck = methodData.getPatient_deposit().getTotalValue();
                        }
                    }
                    break;

                case OnlineSettlement:
                    if (methodData.getOnlineSettlement() == null) {
                        JsfUtil.addErrorMessage("Error in Online Settlement Details");
                        return true;
                    } else {
                        if (methodData.getOnlineSettlement().getTotalValue() <= 0.0) {
                            JsfUtil.addErrorMessage("Please enter the Online Settlement payment Amount");
                            return true;
                        }
                        if (methodData.getOnlineSettlement().getInstitution() == null || (methodData.getOnlineSettlement().getReferenceNo() == null || methodData.getOnlineSettlement().getReferenceNo().trim().isEmpty()) && methodData.getOnlineSettlement().getDate() == null) {
                            JsfUtil.addErrorMessage("Please Fill Online Settlement Reference Number, Date and Bank.");
                            return true;
                        }
                        amountToCheck = methodData.getOnlineSettlement().getTotalValue();
                    }
                    break;

                case MultiplePaymentMethods:
                    if (methodData.getPaymentMethodMultiple() == null || methodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null || methodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty()) {
                        JsfUtil.addErrorMessage("Please configure payment amounts");
                        return true;
                    }

                    List<ComponentDetail> paymentDetailsList = methodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails();

                    if (paymentDetailsList.isEmpty()) {
                        JsfUtil.addErrorMessage("Please select the first payment method.");
                        return true;
                    }

                    if (paymentDetailsList.size() == 1) {
                        JsfUtil.addErrorMessage("You can't use only one payment method.");
                        return true;
                    }

                    // Calculate total from all components
                    double multipleTotal = 0.0;
                    int componentCount = 0;
                    for (ComponentDetail cd : paymentDetailsList) {
                        componentCount++;
                        if (cd != null && cd.getPaymentMethodData() != null) {
                            // Check based on payment method type in the component
                            Double checkAmount = 0.0;
                            switch (cd.getPaymentMethod()) {
                                case Cash:
                                    if (cd.getPaymentMethodData().getCash() == null) {
                                        JsfUtil.addErrorMessage("Please enter the amount to be paid from Cash.");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getCash().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter a cash amount");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;

                                case Card:
                                    if (cd.getPaymentMethodData().getCreditCard() == null) {
                                        JsfUtil.addErrorMessage("Error in card payment Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getCreditCard().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Card.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getCreditCard().getTotalValue() <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter card payment amount");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getCreditCard().getInstitution() == null || cd.getPaymentMethodData().getCreditCard().getNo() == null) {
                                            JsfUtil.addErrorMessage("Please Fill Credit Card Number and Bank.");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;

                                case Cheque:
                                    if (cd.getPaymentMethodData().getCheque() == null) {
                                        JsfUtil.addErrorMessage("Error in Cheque payment Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getCheque().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Cheque.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getCheque().getInstitution() == null || cd.getPaymentMethodData().getCheque().getNo() == null || cd.getPaymentMethodData().getCheque().getDate() == null) {
                                            JsfUtil.addErrorMessage("Please select Cheque Number, Bank and Cheque Date.");
                                            return true;
                                        }

                                        multipleTotal += checkAmount;
                                    }
                                    break;

                                case Slip:
                                    if (cd.getPaymentMethodData().getSlip() == null) {
                                        JsfUtil.addErrorMessage("Error in Slip payment Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getSlip().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Back Slip.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getSlip().getInstitution() == null || cd.getPaymentMethodData().getSlip().getDate() == null) {
                                            JsfUtil.addErrorMessage("Please Fill Bank and Slip Date.");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;
                                case OnlineSettlement:
                                    if (cd.getPaymentMethodData().getOnlineSettlement() == null) {
                                        JsfUtil.addErrorMessage("Error in Online Settlement Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getOnlineSettlement().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Online Settlement.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getOnlineSettlement().getInstitution() == null || (cd.getPaymentMethodData().getOnlineSettlement().getReferenceNo() == null || cd.getPaymentMethodData().getOnlineSettlement().getReferenceNo().trim().isEmpty()) && cd.getPaymentMethodData().getOnlineSettlement().getDate() == null) {
                                            JsfUtil.addErrorMessage("Please Fill Online Settlement Reference Number, Date and Bank.");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;
                                case Staff_Welfare:
                                    if (cd.getPaymentMethodData().getStaffWelfare() == null) {
                                        JsfUtil.addErrorMessage("Error in Staff Welfare Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getStaffWelfare().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Staff Welfare.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getStaffWelfare().getToStaff() == null) {
                                            JsfUtil.addErrorMessage("Please Fill Welfare Staff Name");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;

                                case ewallet:
                                    if (cd.getPaymentMethodData().getEwallet() == null) {
                                        JsfUtil.addErrorMessage("Error in eWallet payment Details");
                                        return true;
                                    } else {
                                        checkAmount = cd.getPaymentMethodData().getEwallet().getTotalValue();

                                        if (checkAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from eWallet.");
                                            return true;
                                        }
                                        if (cd.getPaymentMethodData().getEwallet().getInstitution() == null || ((cd.getPaymentMethodData().getEwallet().getReferenceNo() == null || cd.getPaymentMethodData().getEwallet().getReferenceNo().trim().isEmpty()) && (cd.getPaymentMethodData().getEwallet().getNo() == null || cd.getPaymentMethodData().getEwallet().getNo().trim().isEmpty()))) {
                                            JsfUtil.addErrorMessage("Please Fill eWallet Reference Number and Bank.");
                                            return true;
                                        }
                                        multipleTotal += checkAmount;
                                    }
                                    break;
                                case PatientDeposit:
                                    if (cd.getPaymentMethodData().getPatient_deposit() == null) {
                                        JsfUtil.addErrorMessage("Error in Patient Deposit Details");
                                        return true;
                                    } else {
                                        double currentPatientCreditLimitAbsolute = Math.abs(patient.getCreditLimit());
                                        PatientDeposit currentPatientDeposit = cd.getPaymentMethodData().getPatient_deposit().getPatientDepost();

                                        double maximumAmount = currentPatientDeposit.getBalance() + currentPatientCreditLimitAbsolute;
                                        double payhingThisTimeAmount = cd.getPaymentMethodData().getPatient_deposit().getTotalValue();

                                        if (payhingThisTimeAmount <= 0.0) {
                                            JsfUtil.addErrorMessage("Please enter the amount to be paid from Patient Deposit.");
                                            return true;
                                        }
                                        if (payhingThisTimeAmount > maximumAmount) {
                                            JsfUtil.addErrorMessage("No Sufficient Patient Deposit");
                                            return true;
                                        }
                                        multipleTotal += payhingThisTimeAmount;
                                    }
                                    break;
                                default:
                                    System.out.println("[DEBUG] Processing default/unknown payment method: " + method);
                            }
                        }
                    }

                    if (multipleTotal <= 0.0) {
                        JsfUtil.addErrorMessage("Please enter valid payment amounts");
                        return true;
                    }
                    amountToCheck = multipleTotal;
                    break;
                default:
                    System.out.println("[DEBUG] Processing default/unknown payment method: " + method);
            }
        }

        getCurrentBill().setTotal(amountToCheck);
        getCurrentBill().setNetTotal(amountToCheck);

        return false;
    }

    public List<Reservation> checkAppointmentsForRoom(RoomFacilityCharge r) {
        String jpql = (("SELECT res FROM Reservation res " + "WHERE res.room = :room ") + "AND res.reservedFrom BETWEEN :today AND :endDate ") + "ORDER BY res.reservedFrom";
        Double lookupDays = configOptionApplicationController.getDoubleValueByKey("Inward - Appoiment Lookup Duration (Days)", 30.0);
        Date today = new Date();
        Calendar cal = Calendar.getInstance();
        cal.setTime(today);
        cal.add(Calendar.DAY_OF_YEAR, lookupDays.intValue());
        Date endDate = cal.getTime();
        HashMap hm = new HashMap();
        hm.put("room", r);
        hm.put("today", today);
        hm.put("endDate", endDate);
        List<Reservation> reservations = reservationFacade.findByJpql(jpql, hm);
        return reservations;
    }

    public Reservation checkRoomAvailability() {
        if (reservedRoom == null || reservedFromDate == null) {
            JsfUtil.addErrorMessage("A room and a reservation start date are required.");
            return null;
        }

        // "Reserve To" is optional in the booking flow and is legitimately left
        // blank. Treat a missing end as a point in time at reservedFrom for the
        // overlap check (the same fallback navigatePatientAdmit() uses) instead
        // of adding a spurious "must not be null" error and then saving the
        // appointment anyway. (#23618)
        Date effectiveReservedTo = (reservedToDate != null) ? reservedToDate : reservedFromDate;

        Map<String, Object> parameters = new HashMap<>();

        String jpql = "SELECT r FROM Reservation r "
                + "WHERE r.room = :room "
                + "AND r.appointment.status =:status "; // Optional: exclude cancelled reservations

        if (reservation.getId() != null) {
            jpql += " AND r.id !=:id ";
            parameters.put("id", reservation.getId());
        }

        jpql += " AND ( "
                + "   (r.reservedFrom < :reservedTo AND r.reservedTo > :reservedFrom) "
                + "   OR r.reservedFrom BETWEEN :reservedFrom AND :reservedTo "
                + "   OR r.reservedTo BETWEEN :reservedFrom AND :reservedTo "
                + ") "
                + "ORDER BY r.reservedFrom";

        parameters.put("room", reservedRoom);
        parameters.put("status", AppointmentStatus.PENDING);
        parameters.put("reservedFrom", reservedFromDate);
        parameters.put("reservedTo", effectiveReservedTo);

        Reservation r = reservationFacade.findFirstByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        return r;
    }

    public String prepareNewBill() {
        currentBill = null;

        setPrintPreview(true);
        printPreview = false;
        return "";
    }

    // onTabChange() not reproduced: its real signature needs org.primefaces.event.TabChangeEvent — no equivalent in the target stack.

    public void prepereForInwardAppointPatient() {
        printPreview = false;
        searchedPatient = null;
        patient = null;
        newPatient = null;
        currentBill = null;
        currentAppointment = null;
        reservation = null;
        reservedFromDate = null;
        reservedToDate = null;
        reservedRoom = null;
        paymentMethodData = null;
        appointmentCategory = InwardAppointmentCategory.ROOM_ADMISSION;
        selectedProcedure = null;
        selectedConsultant = null;
        selectedDepartment = null;
        selectedScheduleInstance = null;
        availableInstances = null;
        getCurrentBill();
        getCurrentAppointment();
        getReservation();
    }

    public String navigateToInwardAppointmentFromMenu() {
        prepereForInwardAppointPatient();
        setSearchedPatient(getPatient());
        setPatient(getNewPatient());
        getCurrentBill().setPatient(getPatient());
        getCurrentAppointment().setPatient(getPatient());
        return "/inward/inward_appointment?faces-redirect=true";
    }

    public void onAppointmentCategoryChanged() {
        selectedProcedure = null;
        selectedConsultant = null;
        selectedDepartment = null;
        selectedScheduleInstance = null;
        availableInstances = null;
        if (appointmentCategory != null && appointmentCategory.needsRoom()) {
            if (reservation == null) {
                getReservation();
            }
        }
    }

    public InwardAppointmentCategory[] getAppointmentCategories() {
        return InwardAppointmentCategory.values();
    }

    public void onReservedFromDateChanged() {
        if ((currentAppointment == null) || (reservedFromDate == null)) {
            return;
        }
        if (currentAppointment.getAppointmentDate() == null) {
            currentAppointment.setAppointmentDate(reservedFromDate);
        }
    }

    public void onScheduleFilterChanged() {
        if (currentAppointment == null || currentAppointment.getAppointmentDate() == null) {
            availableInstances = null;
            selectedScheduleInstance = null;
            return;
        }
        RoomFacilityCharge roomForFilter = (appointmentCategory != null && appointmentCategory.needsRoom())
                ? reservedRoom : null;
        availableInstances = appointmentScheduleTemplateController.findAvailableInstances(
                currentAppointment.getAppointmentDate(),
                selectedProcedure,
                selectedConsultant,
                selectedDepartment,
                roomForFilter);
        selectedScheduleInstance = null;
    }

    public void onAppointmentTimeFromChanged() {
        if ((currentAppointment == null) || (currentAppointment.getAppointmentTimeFrom() == null)) {
            return;
        }
        if ((((selectedScheduleInstance != null) && (selectedScheduleInstance.getTemplate() != null)) && (selectedScheduleInstance.getTemplate().getDefaultDurationMinutes() != null)) && (selectedScheduleInstance.getTemplate().getScheduleType() == AppointmentScheduleType.TIME_BASED)) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(currentAppointment.getAppointmentTimeFrom());
            cal.add(Calendar.MINUTE, selectedScheduleInstance.getTemplate().getDefaultDurationMinutes().intValue());
            currentAppointment.setAppointmentTimeTo(cal.getTime());
        }
    }

    private boolean validateScheduleCapacity() {
        if (selectedScheduleInstance == null) {
            return true;
        }
        int activeCount = appointmentScheduleTemplateController.countActiveAppointments(selectedScheduleInstance);
        if (activeCount >= selectedScheduleInstance.getMaxCount()) {
            JsfUtil.addErrorMessage((("Schedule capacity reached. Max: " + selectedScheduleInstance.getMaxCount()) + ", Currently booked: ") + activeCount);
            return false;
        }
        return true;
    }

    private boolean validateTimeOverlap() {
        if (selectedScheduleInstance == null) {
            return true;
        }
        if (selectedScheduleInstance.getTemplate() == null) {
            return true;
        }
        if (selectedScheduleInstance.getTemplate().getScheduleType() != AppointmentScheduleType.TIME_BASED) {
            return true;
        }
        if (selectedScheduleInstance.getTemplate().isAllowOverlap()) {
            return true;
        }
        if (currentAppointment.getAppointmentTimeFrom() == null || currentAppointment.getAppointmentTimeTo() == null) {
            JsfUtil.addErrorMessage("Appointment from-time and to-time are required for time-based schedules.");
            return false;
        }
        Long excludeId = (currentAppointment != null && currentAppointment.getId() != null)
                ? currentAppointment.getId() : null;
        boolean overlap = appointmentScheduleTemplateController.hasTimeOverlap(
                selectedScheduleInstance,
                currentAppointment.getAppointmentTimeFrom(),
                currentAppointment.getAppointmentTimeTo(),
                excludeId);
        if (overlap) {
            JsfUtil.addErrorMessage("Time slot overlaps with an existing appointment in this schedule.");
            return false;
        }
        return true;
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public BillFacade getEjbFacade() {
        return billFacade;
    }

    public void setEjbFacade(BillFacade ejbFacade) {
        this.billFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    private BillFacade getFacade() {
        return billFacade;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public String getPatientTabId() {
        return patientTabId;
    }

    public void setPatientTabId(String patientTabId) {
        this.patientTabId = patientTabId;
    }

    public Patient getNewPatient() {
        if (newPatient == null) {
            newPatient = new Patient();
            Person p = new Person();
            newPatient.setPerson(p);
        }
        return newPatient;
    }

    public void setNewPatient(Patient newPatient) {
        this.newPatient = newPatient;
    }

    public Patient getSearchedPatient() {
        return searchedPatient;
    }

    public void setSearchedPatient(Patient searchedPatient) {
        this.searchedPatient = searchedPatient;
    }

    public String getAgeText() {
        ageText = getNewPatient().getAge();
        if (ageText.startsWith("0 days")) {
            return "";
        }
        return ageText;
    }

    public void setAgeText(String ageText) {
        this.ageText = ageText;
        getNewPatient().getPerson().setDob(CommonFunctions.guessDob(ageText));
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public BillComponentFacade getBillComponentFacade() {
        return billComponentFacade;
    }

    public void setBillComponentFacade(BillComponentFacade billComponentFacade) {
        this.billComponentFacade = billComponentFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public PatientInvestigationFacade getPatientInvestigationFacade() {
        return patientInvestigationFacade;
    }

    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        this.patientInvestigationFacade = patientInvestigationFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public Bill getCurrentBill() {
        if (currentBill == null) {
            currentBill = new BilledBill();
        }
        return currentBill;
    }

    public void setCurrentBill(Bill currentBill) {
        this.currentBill = currentBill;
    }

    public Appointment getCurrentAppointment() {
        if (currentAppointment == null) {
            currentAppointment = new Appointment();
        }
        return currentAppointment;
    }

    public void setCurrentAppointment(Appointment currentAppointment) {
        this.currentAppointment = currentAppointment;
    }

    public AppointmentFacade getAppointmentFacade() {
        return appointmentFacade;
    }

    public void setAppointmentFacade(AppointmentFacade appointmentFacade) {
        this.appointmentFacade = appointmentFacade;
    }

    public YearMonthDay getYearMonthDay() {
        if (yearMonthDay == null) {
            yearMonthDay = new YearMonthDay();
        }
        return yearMonthDay;
    }

    public void setYearMonthDay(YearMonthDay yearMonthDay) {
        this.yearMonthDay = yearMonthDay;
    }

    @Override
    public PaymentMethodData getPaymentMethodData() {
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        return paymentMethodData;
    }

    @Override
    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController paymentSchemeController) {
        this.paymentSchemeController = paymentSchemeController;
    }

    public Reservation getReservation() {
        if (reservation == null) {
            reservation = new Reservation();
        }
        return reservation;
    }

    public void setReservation(Reservation reservation) {
        this.reservation = reservation;
    }

    public ReservationFacade getReservationFacade() {
        return reservationFacade;
    }

    public void setReservationFacade(ReservationFacade reservationFacade) {
        this.reservationFacade = reservationFacade;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            Double lookupDays = configOptionApplicationController.getDoubleValueByKey("Inward - Appoiment Lookup Duration (Days)", 30.0);
            Date today = getFromDate();
            Calendar cal = Calendar.getInstance();
            cal.setTime(today);
            cal.add(Calendar.DAY_OF_YEAR, lookupDays.intValue());
            toDate = cal.getTime();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public String getAppointmentNo() {
        return appointmentNo;
    }

    public void setAppointmentNo(String appointmentNo) {
        this.appointmentNo = appointmentNo;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public AppointmentStatus getAppointmentstatus() {
        return appointmentstatus;
    }

    public void setAppointmentstatus(AppointmentStatus appointmentstatus) {
        this.appointmentstatus = appointmentstatus;
    }

    public List<ReservationDTO> getReservationDTOs() {
        if (reservationDTOs == null) {
            reservationDTOs = new ArrayList<>();
        }
        return reservationDTOs;
    }

    public void setReservationDTOs(List<ReservationDTO> reservationDTOs) {
        this.reservationDTOs = reservationDTOs;
    }

    public Date getReservedFromDate() {
        if (reservedFromDate == null) {
            reservedFromDate = CommonFunctionsProxy.getRoundedHourAfter60Minutes();
        }
        return reservedFromDate;
    }

    public void setReservedFromDate(Date reservedFromDate) {
        this.reservedFromDate = reservedFromDate;
    }

    public Date getReservedToDate() {
        return reservedToDate;
    }

    public void setReservedToDate(Date reservedToDate) {
        this.reservedToDate = reservedToDate;
    }

    public RoomFacilityCharge getReservedRoom() {
        return reservedRoom;
    }

    public void setReservedRoom(RoomFacilityCharge reservedRoom) {
        this.reservedRoom = reservedRoom;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public InwardAppointmentCategory getAppointmentCategory() {
        return appointmentCategory;
    }

    public void setAppointmentCategory(InwardAppointmentCategory appointmentCategory) {
        this.appointmentCategory = appointmentCategory;
    }

    public Item getSelectedProcedure() {
        return selectedProcedure;
    }

    public void setSelectedProcedure(Item selectedProcedure) {
        this.selectedProcedure = selectedProcedure;
    }

    public Staff getSelectedConsultant() {
        return selectedConsultant;
    }

    public void setSelectedConsultant(Staff selectedConsultant) {
        this.selectedConsultant = selectedConsultant;
    }

    public Department getSelectedDepartment() {
        return selectedDepartment;
    }

    public void setSelectedDepartment(Department selectedDepartment) {
        this.selectedDepartment = selectedDepartment;
    }

    public AppointmentScheduleInstance getSelectedScheduleInstance() {
        return selectedScheduleInstance;
    }

    public void setSelectedScheduleInstance(AppointmentScheduleInstance selectedScheduleInstance) {
        this.selectedScheduleInstance = selectedScheduleInstance;
        onAppointmentTimeFromChanged();
    }

    public List<AppointmentScheduleInstance> getAvailableInstances() {
        return availableInstances;
    }

    public void setAvailableInstances(List<AppointmentScheduleInstance> availableInstances) {
        this.availableInstances = availableInstances;
    }

    @Override
    public Patient getPatient() {
        if (patient == null) {
            Person p = new Person();
            patient = new Patient();
            patientDetailsEditable = true;
            patient.setPerson(p);
        }
        return patient;
    }

    @Override
    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    @Override
    public void toggalePatientEditable() {
        patientDetailsEditable = !patientDetailsEditable;
    }

    @Override
    public boolean isPatientDetailsEditable() {
        return patientDetailsEditable;
    }

    @Override
    public void setPatientDetailsEditable(boolean patientDetailsEditable) {
        this.patientDetailsEditable = patientDetailsEditable;
    }

    @Override
    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    @Override
    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    @Override
    public void listnerForPaymentMethodChange() {
    }

    @Override
    public double calculatRemainForMultiplePaymentTotal() {
        double multiplePaymentMethodTotalValue = 0.0;
        if (currentBill.getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {

            if (paymentMethodData != null && paymentMethodData.getPaymentMethodMultiple() != null && paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() != null) {
                for (ComponentDetail cd : paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                    if (cd == null || cd.getPaymentMethodData() == null) {
                        continue;
                    }
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCash().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCreditCard().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCheque().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getEwallet().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getPatient_deposit().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getSlip().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getStaffCredit().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getStaffWelfare().getTotalValue();
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getOnlineSettlement().getTotalValue();
                }
            }
            getCurrentBill().setTotal(multiplePaymentMethodTotalValue);
            getCurrentBill().setNetTotal(multiplePaymentMethodTotalValue);

        }
        return multiplePaymentMethodTotalValue;
    }

    @Override
    public void recieveRemainAmountAutomatically() {
        calculatRemainForMultiplePaymentTotal();
        if (getCurrentBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {

            if (paymentMethodData == null
                    || paymentMethodData.getPaymentMethodMultiple() == null
                    || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null
                    || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty()) {
                return;
            }

            int arrSize = paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().size();
            ComponentDetail pm = paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().get(arrSize - 1);

            switch (pm.getPaymentMethod()) {
                case Cash:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getCash().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getCash().setTotalValue(0.0);
                    }
                    break;
                case Card:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getCreditCard().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getCreditCard().setTotalValue(0.0);
                    }
                    break;
                case Cheque:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getCheque().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getCheque().setTotalValue(0.0);
                    }
                    break;
                case Slip:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getSlip().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getSlip().setTotalValue(0.0);
                    }
                    break;
                case ewallet:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getEwallet().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getEwallet().setTotalValue(0.0);
                    }
                    break;
                case PatientDeposit:
                    Patient p = patientFacade.find(patient.getId());

                    if (p == null) {
                        break;
                    } else {
                        pm.getPaymentMethodData().getPatient_deposit().setPatient(p);
                        PatientDeposit pd = patientDepositService.getDepositOfThePatient(p, sessionController.getDepartment());

                        if (pd != null) {
                            pm.getPaymentMethodData().getPatient_deposit().setPatientDepost(pd);
                            pm.getPaymentMethodData().getPatient_deposit().setTotalValue(0.0);
                        }
                    }
                    break;
                case Credit:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getCredit().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getCredit().setTotalValue(0.0);
                    }
                    break;
                case Staff:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getStaffCredit().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getStaffCredit().setTotalValue(0.0);
                    }
                    break;
                case Staff_Welfare:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getStaffWelfare().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getStaffWelfare().setTotalValue(0.0);
                    }
                    break;
                case OnlineSettlement:
                    // Only set if user hasn't already entered a value
                    if (pm.getPaymentMethodData().getOnlineSettlement().getTotalValue() == 0.0) {
                        pm.getPaymentMethodData().getOnlineSettlement().setTotalValue(0.0);
                    }
                    break;
                default:
                    throw new IllegalArgumentException("Unexpected value: " + pm.getPaymentMethod());
            }
        }
        listnerForPaymentMethodChange();
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AppointmentControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ReservationControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
