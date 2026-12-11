package com.divudi.adapters.out.legacy.bean.channel;

import org.springframework.web.context.annotation.SessionScope;

import static org.apache.commons.lang3.StringUtils.isNumeric;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.DoctorSpecialityController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.ItemForItemController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.FeeChangeType;
import com.divudi.core.data.FeeType;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.adapters.out.legacy.core.data.channel.ChannelScheduleEvent;
import com.divudi.core.data.dto.ChannelHospitalFeeDTO;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillSession;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.DoctorSpeciality;
import com.divudi.core.entity.FeeChange;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.ItemFee;
import com.divudi.core.entity.ServiceSession;
import com.divudi.core.entity.SessionNumberGenerator;
import com.divudi.core.entity.Sms;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.channel.SessionInstance;
import com.divudi.core.entity.lab.ItemForItem;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.DoctorSpecialityFacade;
import com.divudi.adapters.out.legacy.core.facade.FeeChangeFacade;
import com.divudi.adapters.out.legacy.core.facade.FeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemForItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.SessionInstanceFacade;
import com.divudi.adapters.out.legacy.core.facade.SessionNumberGeneratorFacade;
import com.divudi.adapters.out.legacy.core.facade.SmsFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.ChannelBean;
import com.divudi.adapters.out.legacy.ejb.SmsManagerEjb;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.IntStream;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.channel.SessionInstanceController;

// TODO(field: ui_component_library_type_not_emitted: eventModel: ScheduleModel)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ChannelScheduleController implements Serializable {

    public ChannelScheduleController() {
    }

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Autowired
    @Lazy
    private ServiceSessionFacade facade;

    @Autowired
    @Lazy
    private FeeFacade feeFacade;

    @Autowired
    @Lazy
    FeeChangeFacade feeChangeFacade;

    @Autowired
    @Lazy
    SessionNumberGeneratorFacade sessionNumberGeneratorFacade;

    @Autowired
    @Lazy
    private ServiceSessionFacade serviceSessionFacade;

    @Autowired
    @Lazy
    private DoctorSpecialityFacade doctorSpecialityFacade;

    @Autowired
    @Lazy
    private SessionInstanceFacade sessionInstanceFacade;

    @Autowired
    @Lazy
    private BillSessionFacade billSessionFacade;

    @Autowired
    @Lazy
    private SmsFacade smsFacade;

    @Autowired
    @Lazy
    private SmsManagerEjb smsManager;

    @Autowired
    @Lazy
    private ChannelBean channelBean;

    @Autowired
    @Lazy
    private ItemForItemFacade itemForItemFacade;

    @Inject
    private SessionController sessionController;

    @Inject
    private ItemForItemController itemForItemController;

    @Inject
    private SessionInstanceController sessionInstanceController;

    @Inject
    private BookingController bookingController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private ItemController itemController;

    @Inject
    private DoctorSpecialityController doctorSpecialityController;

    @Inject
    ChannelScheduleController channelScheduleController;

    @Inject
    ConfigOptionController configOptionController;

    private Speciality speciality;

    ServiceSession current;

    private Item additionalItemToAdd;

    private ItemForItem additionalItemToRemove;

    private List<ItemForItem> additionalItemsAddedForCurrentSession;

    private Staff currentStaff;

    private List<ServiceSession> filteredValue;

    List<SessionNumberGenerator> lstSessionNumberGenerator;

    List<ItemFee> itemFees;

    Date effectiveDate;

    List<FeeChange> feeChanges;

    List<FeeChange> feeChangesList;

    boolean feeChangeStaff;

    private List<SessionInstance> sessionInstances;

    private SessionInstance currentSessionInstance;

    private List<BillSession> billSessions;

    private Date sessionStartingDate;

    List<Staff> listConsultant;

    ItemFee itemFee;

    List<Department> departments;

    private List<Staff> staffs;

    int tabIndex;

    private SessionInstance updatedSessionInstance;

    private String updatedSessionDateFormatted;

    private String sessionInstanceOldDayMonthFormatted;

    private String updatedSessionStartTimeFormatted;

    private String sessionInstanceOldTimeFormatted;

    private Date sessionInstanceOldDayMonth;

    private Date sessionInstanceOldTime;

    private List<ServiceSession> retiredItems;

    @Autowired
    @Lazy
    private ItemFeeFacade itemFeeFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    private List<ChannelHospitalFeeDTO> hospitalFeeDTOs;

    private ChannelHospitalFeeDTO[] selectedHospitalFeeDTOs;

    private Double newHospitalFee;

    private Double newHospitalForeignerFee;
    // TODO(methods_dropped_legacy_signature: onEventSelect, getEventModel, setEventModel)

    // TODO(body: retention_calls_stubbed_member:generateSessions)
    public String channelSheduleForAllDoctor(Staff stf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for channelSheduleForAllDoctor — see lower::lir's module docs");
    }

    public String navigateSheduleManagementFromChannelBooking(Speciality speciality, Staff staff, SessionInstance session) {
        if (speciality != null) {
            this.speciality = speciality;
        }
        if (staff != null) {
            this.currentStaff = staff;
        }
        if (session != null) {
            this.current = session.getOriginatingSession();
            fillFees();
        }

        return "/channel/channel_shedule?faces-redirect=true";
    }

    public String navigateSessionManagementFromChannelBooking(Speciality speciality, Staff staff, SessionInstance session) {
        if (speciality != null) {
            this.speciality = speciality;
        }
        if (staff != null) {
            this.currentStaff = staff;
        }
        if (session != null) {
            this.current = session.getOriginatingSession();
            fillSessionInstance();
            this.currentSessionInstance = session;
            assignOlddateAndOldTimFromCurrentSessionInstance();
        }

        return "/channel/session_instance_management?faces-redirect=true";
    }

    public void updateSessionEndTime() {
        String sessionDuration = configOptionApplicationController.getShortTextValueByKey("Default Channel Session Duration", "2");
        int duration = 0;
        if (isNumeric(sessionDuration)) {
            duration = Integer.parseInt(sessionDuration);
        } else {
            duration = 2;
        }

        if (getCurrent().getStartingTime() == null) {
            getCurrent().setEndingTime(null);
        } else {
            Calendar e = Calendar.getInstance();
            e.setTime(getCurrent().getStartingTime());
            e.add(Calendar.HOUR, duration);
            getCurrent().setEndingTime(e.getTime());
        }
    }

    // TODO(body: retention_calls_stubbed_member:generateSessionEvents)
    public void generateSessions(Staff st) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateSessions — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    public void generateSessionEvents(List<SessionInstance> sss) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateSessionEvents — see lower::lir's module docs");
    }

    // onEventSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    public List<Staff> getSelectedConsultants() {
        String sql;
        Map m = new HashMap();
        sql = (((" select s " + " from Staff s ") + " where s.retired=:ret ") + " and s.speciality in :sps ") + " order by s.person.name ";
        m.put("ret", false);
        m.put("sps", doctorSpecialityController.getSelectedItems());
        listConsultant = getStaffFacade().findByJpql(sql, m);
        return listConsultant;
    }

    public List<ItemFee> getItemFees() {
        if (itemFees == null) {
            itemFees = new ArrayList<>();
        }
        return itemFees;
    }

    public void setItemFees(List<ItemFee> itemFees) {
        this.itemFees = itemFees;
    }

    public String navigateToChannelSchedule() {
        return "/channel/channel_shedule?faces-redirect=true";
    }

    public String navigateToListRetiredChannelSchedules() {
        return "/channel/retired_channel_shedules?faces-redirect=true";
    }

    public String navigateToChannelScheduleManagement() {
        return "/channel/session_instance_management?faces-redirect=true";
    }

    public void fillBillSessions() {
        BillType[] billTypes = {
            BillType.ChannelAgent,
            BillType.ChannelCash,
            BillType.ChannelOnCall,
            BillType.ChannelStaff,
            BillType.ChannelCredit
        };
        List<BillType> bts = Arrays.asList(billTypes);
        String sql = "Select bs "
                + " From BillSession bs "
                + " where bs.retired=false"
                + " and bs.bill.billType in :bts"
                + " and type(bs.bill)=:class "
                + " and (bs.bill.billTypeAtomic is null or bs.bill.billTypeAtomic != :bta) "
                + " and bs.sessionInstance=:ss "
                + " order by bs.serialNo ";
        HashMap<String, Object> hh = new HashMap<>();
        hh.put("bts", bts);
        hh.put("class", BilledBill.class);
        hh.put("bta", BillTypeAtomic.CHANNEL_BOOKING_FOR_PAYMENT_ONLINE_PENDING_PAYMENT);
        hh.put("ss", currentSessionInstance);
        billSessions = billSessionFacade.findByJpql(sql, hh);
    }

    public void sendSmsOnChannelDoctorArrival() {
        String smsTemplateForchannelBooking = sessionController.getApplicationPreference().getSmsTemplateForChannelBooking();
        fillBillSessions();
        if (billSessions == null || billSessions.isEmpty()) {
            return;
        }
        for (BillSession bs : billSessions) {
            if (bs.getBill() == null) {
                continue;
            }
            if (bs.getBill().getPatient().getPerson().getSmsNumber() == null) {
                continue;
            }
            Sms e = new Sms();
            e.setCreatedAt(new Date());
            e.setCreater(sessionController.getLoggedUser());
            e.setBill(bs.getBill());
            e.setReceipientNumber(bs.getBill().getPatient().getPerson().getSmsNumber());
            e.setSendingMessage(bookingController.createSmsForChannelBooking(bs.getBill(), smsTemplateForchannelBooking));
            e.setDepartment(getSessionController().getLoggedUser().getDepartment());
            e.setInstitution(getSessionController().getLoggedUser().getInstitution());
            e.setPending(false);
            e.setSmsType(MessageType.ChannelDoctorArrival);
            smsFacade.create(e);
            Boolean sent = smsManager.sendSms(e);

        }
        JsfUtil.addSuccessMessage("SMS Sent to all Patients.");
    }

    public void sendSmsOnChannelAppointmentTimeChange() {
        String smsTemplateForchannelBookingAppointmentTImeChange = configOptionController.getLongTextValueByKey("Template for SMS sent on Channel Booking Appointment Time Changed", OptionScope.APPLICATION, null, null, null);
        fillBillSessions();
        if (billSessions == null || billSessions.isEmpty()) {
            return;
        }
        for (BillSession bs : billSessions) {
            if (bs.getBill() == null) {
                continue;
            }
            if (bs.getBill().getPatient() == null || bs.getBill().getPatient().getPerson() == null || bs.getBill().getPatient().getPerson().getSmsNumber() == null) {
                continue;
            }
            Sms e = new Sms();
            e.setCreatedAt(new Date());
            e.setCreater(sessionController.getLoggedUser());
            e.setBill(bs.getBill());
            e.setReceipientNumber(bs.getBill().getPatient().getPerson().getSmsNumber());
            e.setSendingMessage(createSmsForChannelBooking(bs.getBill(), smsTemplateForchannelBookingAppointmentTImeChange));
            e.setDepartment(getSessionController().getLoggedUser().getDepartment());
            e.setInstitution(getSessionController().getLoggedUser().getInstitution());
            e.setPending(false);
            e.setSmsType(MessageType.ChannelDoctorArrival);
            smsFacade.create(e);
            Boolean sent = smsManager.sendSms(e);

        }
        JsfUtil.addSuccessMessage("SMS Sent to all Patients.");
    }

    public String createSmsForChannelBooking(Bill b, String template) {
        if (b == null) {
            return "";
        }
        if (b.getSingleBillSession() == null) {
            return "";
        }
        if (b.getSingleBillSession().getSessionInstance() == null) {
            return "";
        }
        if (b.getSingleBillSession().getSessionInstance().getOriginatingSession() == null) {
            return "";
        }
        SessionInstance si = b.getSingleBillSession().getSessionInstance();
        BillSession bs = b.getSingleBillSession();
        ServiceSession ss = b.getSingleBillSession().getSessionInstance().getOriginatingSession();
        String s;
        String sessionTime = CommonFunctions.getDateFormat(si.getStartingTime(), sessionController.getApplicationPreference().getShortTimeFormat());
        String sessionDate = CommonFunctions.getDateFormat(si.getSessionDate(), sessionController.getApplicationPreference().getLongDateFormat());
        String doc = bs.getStaff().getPerson().getNameWithTitle();
        String patientName = b.getPatient().getPerson().getNameWithTitle();
        int no = b.getSingleBillSession().getSerialNo();
        s = template.replace("{patient_name}", patientName).replace("{doctor}", doc).replace("{appointment_time}", sessionTime).replace("{appointment_date}", sessionDate).replace("{serial_no}", String.valueOf(no)).replace("{time}", sessionTime).replace("{date}", sessionDate).replace("{oldTime}", getSessionInstanceOldTimeFormatted()).replace("{oldDayMonth}", getSessionInstanceOldDayMonthFormatted()).replace("{newTime}", getUpdatedSessionStartTimeFormatted()).replace("{newDate}", getUpdatedSessionDateFormatted());
        return s;
    }

    public void removeFee(ItemFee ifr) {
        if (ifr == null) {
            JsfUtil.addErrorMessage("Nothing to remove");
            return;
        }
        ifr.setRetired(true);
        ifr.setRetiredAt(new Date());
        ifr.setRetirer(sessionController.getLoggedUser());
        itemFeeFacade.edit(ifr);
        fillFees();
        JsfUtil.addSuccessMessage("Fee Removed");
    }

    public void addNewFee() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select Session ?");
            return;
        }
        if (itemFee == null) {
            JsfUtil.addErrorMessage("Select Item Fee");
            return;
        }
        if (itemFee.getName() == null || itemFee.getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please Fill Fee Name");
            return;
        }
        if (itemFee.getFeeType() == null) {
            JsfUtil.addErrorMessage("Please Fill Fee Type");
            return;
        }
        if (itemFee.getFeeType() == FeeType.OtherInstitution || itemFee.getFeeType() == FeeType.OwnInstitution || itemFee.getFeeType() == FeeType.Referral) {
            if (itemFee.getDepartment() == null) {
                JsfUtil.addErrorMessage("Please Select Department");
                return;
            }
        }
        if (itemFee.getFee() == 0.00) {
            JsfUtil.addErrorMessage("Please Enter Local Fee Value");
            return;
        }
        if (itemFee.getFfee() == 0.00) {
            JsfUtil.addErrorMessage("Please Enter Foreign Fee Value");
            return;
        }
        getItemFee().setCreatedAt(new Date());
        getItemFee().setCreater(sessionController.getLoggedUser());
        itemFeeFacade.create(itemFee);

        getItemFee().setItem(current);
        getItemFee().setServiceSession(current);
        itemFeeFacade.edit(itemFee);

        itemFee = new ItemFee();
        itemFees = null;
        fillFees();
        JsfUtil.addSuccessMessage("New Fee Added");
    }

    public List<DoctorSpeciality> completeDOctorSpeciality(String qry) {
        List<DoctorSpeciality> lst;
        String jpql = ((("Select d " + " from DoctorSpeciality d ") + " where d.retired=:ret ") + " and d.name like :na ") + " order by d.name";
        Map m = new HashMap();
        m.put("na", ("%" + qry) + "%");
        m.put("ret", false);
        lst = getFacade().findByJpql(jpql, m);
        return lst;
    }

    public void fillFees() {
        String jpql;
        Map params = new HashMap();
        jpql = "Select f "
                + " from ItemFee f "
                + " where f.retired=false "
                + " and (f.serviceSession=:ses or f.item=:ses )"
                + " order by f.id";
        params.put("ses", current);
        itemFees = itemFeeFacade.findByJpql(jpql, params);
        additionalItemsAddedForCurrentSession = itemForItemController.findItemsForParent(current);

        double tot = 0.0;
        double totf = 0.0;
        for (ItemFee i : getItemFees()) {
            tot += i.getFee();
            totf += i.getFfee();
        }

        current.setTotal(tot);
        current.setTotalForForeigner(totf);
        current.setTotalFee(tot);
        current.setTotalFfee(totf);

        getFacade().edit(current);
    }

    public ItemFee createStaffFee() {
        ItemFee stf = new ItemFee();
        stf.setName("Doctor Fee");
        stf.setFeeType(FeeType.Staff);
        stf.setFee(0.0);
        stf.setFfee(0.0);
        stf.setInstitution(getCurrent().getInstitution());
        stf.setSpeciality(speciality);
        stf.setStaff(currentStaff);
        stf.setServiceSession(current);
        stf.setItem(current);
        return stf;
    }

    public ItemFee createHospitalFee() {
        ItemFee hos = new ItemFee();
        hos.setName("Hospital Fee");
        hos.setFeeType(FeeType.OwnInstitution);
        hos.setFee(0.0);
        hos.setFfee(0.0);
        hos.setInstitution(getCurrent().getInstitution());
        if (getCurrent().getDepartment() != null) {
            hos.setDepartment(getCurrent().getDepartment());
        } else {
            hos.setDepartment(getSessionController().getDepartment());
        }
        hos.setServiceSession(current);
        hos.setItem(current);
        return hos;
    }

    public ItemFee createAgencyFee() {
        ItemFee agency = new ItemFee();
        agency.setName("Agency Fee");
        agency.setFeeType(FeeType.OtherInstitution);
        agency.setFee(0.0);
        agency.setFfee(0.0);
        agency.setServiceSession(current);
        agency.setItem(current);
        return agency;
    }

    public ItemFee createScanFee() {
        ItemFee scn = new ItemFee();
        scn.setName("Scan Fee");
        scn.setFee(0.0);
        scn.setFfee(0.0);
        scn.setFeeType(FeeType.Service);
        scn.setInstitution(getCurrent().getInstitution());
        scn.setServiceSession(current);
        scn.setItem(current);
        return scn;
    }

    public ItemFee createOnCallFee() {
        ItemFee onc = new ItemFee();
        onc.setName("On-Call Fee");
        onc.setFeeType(FeeType.OwnInstitution);
        onc.setFee(0.0);
        onc.setFfee(0.0);
        onc.setInstitution(getCurrent().getInstitution());
        onc.setServiceSession(current);
        onc.setItem(current);
        return onc;
    }

    private void createFees() {
        getItemFees().add(createStaffFee());
        getItemFees().add(createHospitalFee());
        getItemFees().add(createAgencyFee());
        getItemFees().add(createScanFee());
        getItemFees().add(createOnCallFee());
    }

    public void makeNull() {
        speciality = null;
        current = null;
        currentStaff = null;
        filteredValue = null;
        itemFees = null;
        additionalItemToAdd = null;
        additionalItemToRemove = null;
        additionalItemsAddedForCurrentSession = null;
    }

    public List<Staff> completeStaff(String query) {
        List<Staff> suggestions;
        String sql;
        Map m = new HashMap();
        m.put("name", ("%" + query.toUpperCase()) + "%");
        m.put("code", ("%" + query.toUpperCase()) + "%");
        if (getSpeciality() != null) {
            sql = "select p from Staff p where p.retired=false and ((p.person.name) like :name or  (p.code) like :code ) and p.speciality =:sp order by p.person.name";
            m.put("sp", speciality);
        } else {
            sql = "select p from Staff p where p.retired=false and ((p.person.name) like :name or  (p.code) like :code ) order by p.person.name";
        }
        suggestions = getStaffFacade().findByJpql(sql, m);
        return suggestions;
    }

    public List<Staff> getSpecialityStaff() {
        List<Staff> suggestions = new ArrayList<>();
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = ("select p " + " from Staff p ") + " where p.retired=false ";
        if (getSpeciality() != null) {
            jpql += " and p.speciality = :sp ";
            params.put("sp", getSpeciality());
        }
        jpql += " order by p.person.name";
        suggestions = getStaffFacade().findByJpql(jpql, params);
        return suggestions;
    }

    public List<Staff> getConsultants() {
        List<Staff> suggestions;
        String sql;
        if (getSpeciality() != null) {
            sql = ("select p from Staff p where p.retired=false and p.speciality.id = " + getSpeciality().getId()) + " order by p.person.name";
        } else {
            sql = "select p from Staff p where p.retired=false order by p.person.name";
        }
        suggestions = getStaffFacade().findByJpql(sql);
        return suggestions;
    }

    public List<ServiceSession> completeSession(String query) {
        List<ServiceSession> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            if (getCurrentStaff() != null) {
                sql = ((("select p from ServiceSession p where p.retired=false and (p.name) like '%" + query.toUpperCase()) + "%' and p.staff.id = ") + getCurrentStaff().getId()) + " order by p.name";
                suggestions = getFacade().findByJpql(sql);
            } else {
                suggestions = new ArrayList<>();
            }
        }
        return suggestions;
    }

    public void removeAdditionalItems() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Session Selected yet");
            return;
        }
        if (additionalItemToRemove == null) {
            JsfUtil.addErrorMessage("No Item Selected to add");
            return;
        }
        if (current.getId() == null) {
            JsfUtil.addErrorMessage("Session Not Yet Saved");
            return;
        }
        if (getAdditionalItemsAddedForCurrentSession() == null || getAdditionalItemsAddedForCurrentSession().isEmpty()) {
            JsfUtil.addErrorMessage("No Items List");
            return;
        }
        additionalItemToRemove.setRetired(true);
        additionalItemToRemove.setRetiredAt(new Date());
        additionalItemToRemove.setRetirer(sessionController.getLoggedUser());
        itemForItemFacade.edit(additionalItemToRemove);
        getAdditionalItemsAddedForCurrentSession().remove(additionalItemToRemove);
        additionalItemToRemove = null;
        JsfUtil.addSuccessMessage("Removed");
    }

    public void addAdditionalItems() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Session Selected yet");
            return;
        }
        if (current.getId() == null) {
            JsfUtil.addErrorMessage("Please save the session and add the additional items");
            return;
            // saveSelected();
        }
        if (additionalItemToAdd == null) {
            JsfUtil.addErrorMessage("No Item Selected to add");
            return;
        }
        if (getAdditionalItemsAddedForCurrentSession() == null) {
            JsfUtil.addErrorMessage("No Items List");
            return;
        }
        ItemForItem aii = itemForItemController.findItemForItem(current, additionalItemToAdd);
        if (aii != null) {
            JsfUtil.addErrorMessage("Item is already added");
            return;
        } else {
            aii = itemForItemController.addItemForItem(current, additionalItemToAdd);
        }
        if (aii == null) {
            JsfUtil.addErrorMessage("Error in adding");
            return;
        }
        getAdditionalItemsAddedForCurrentSession().add(aii);
        additionalItemToAdd = null;
        JsfUtil.addSuccessMessage("Added");
    }

    public List<SessionNumberGenerator> getLstSessionNumberGenerator() {
        return lstSessionNumberGenerator;
    }

    public void setLstSessionNumberGenerator(List<SessionNumberGenerator> lstSessionNumberGenerator) {
        this.lstSessionNumberGenerator = lstSessionNumberGenerator;
    }

    public int getTabIndex() {
        return tabIndex;
    }

    public void setTabIndex(int tabIndex) {
        this.tabIndex = tabIndex;
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public List<Department> getInstitutionDepatrments() {
        List<Department> d;
        if (getCurrent().getInstitution() == null) {
            return new ArrayList<>();
        } else {
            String sql = "Select d From Department d where d.retired=false and d.institution.id=" + getCurrent().getInstitution().getId();
            d = departmentFacade.findByJpql(sql);
        }
        return d;
    }

    public ServiceSession getCurrent() {
        if (current == null) {
            current = new ServiceSession();
            current.setInstitution(sessionController.getInstitution());
            current.setDepartment(sessionController.getDepartment());
            current.setAcceptOnlineBookings(true);
        }
        return current;
    }

    public SessionNumberGeneratorFacade getSessionNumberGeneratorFacade() {
        return sessionNumberGeneratorFacade;
    }

    public void setSessionNumberGeneratorFacade(SessionNumberGeneratorFacade sessionNumberGeneratorFacade) {
        this.sessionNumberGeneratorFacade = sessionNumberGeneratorFacade;
    }

    public void setCurrent(ServiceSession current) {
        this.current = current;
    }

    public List<ServiceSession> getItems() {
        List<ServiceSession> items;
        String sql;
        HashMap hm = new HashMap();
        sql = "Select s From ServiceSession s "
                + " where s.retired=false "
                + " and type(s)=:class "
                + " and s.staff=:stf "
                + " and s.originatingSession is null "
                + " order by s.sessionWeekday,s.startingTime ";
        hm.put("stf", currentStaff);
        hm.put("class", ServiceSession.class);
        items = getFacade().findByJpql(sql, hm);

        return items;
    }

    public void fillRetiredServiceSessions() {
        System.out.println("fillRetiredServiceSessions");
        String sql;
        HashMap hm = new HashMap();
        sql = "Select s From ServiceSession s "
                + " where s.retired=:ret "
                + " and type(s)=:class "
                + " and s.staff=:stf "
                + " and s.originatingSession is null "
                + " order by s.sessionWeekday,s.startingTime ";
        hm.put("ret", true);
        hm.put("stf", currentStaff);
        hm.put("class", ServiceSession.class);
        retiredItems = getFacade().findByJpql(sql, hm);
    }

    public void unretireCurrentServiceSession() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Current Service Session");
            return;
        }
        if (current.isRetired() == false) {
            JsfUtil.addErrorMessage("THis is NOT a retired Service Session");
            return;
        }
        current.setRetired(false);
        getFacade().edit(current);
    }

    public List<ItemFee> fetchStaffServiceSessions() {
        String sql;
        HashMap m = new HashMap();
        sql = "Select i From ItemFee i join i.serviceSession s "
                + " where s.retired=false "
                + " and type(s)=:class "
                + " and s.originatingSession is null ";
        if (currentStaff != null) {
            sql += " and s.staff=:stf ";
            m.put("stf", currentStaff);
        }
        sql += " order by s.staff.person.name,s.sessionWeekday,s.startingTime ";

        m.put("class", ServiceSession.class);

        return itemFeeFacade.findByJpql(sql, m);
    }

    public void prepareAdd() {
        current = null;
        additionalItemToAdd = null;
        additionalItemToRemove = null;
        additionalItemsAddedForCurrentSession = null;
        itemFees = null;
        createFees();
    }

    public void assignOlddateAndOldTimFromCurrentSessionInstance() {
        setSessionInstanceOldTime(currentSessionInstance.getStartingTime());
        setSessionInstanceOldDayMonth(currentSessionInstance.getSessionDate());
    }

    public void saveNewSessioninstance() {
        currentSessionInstance.setOriginatingSession(current);
        currentSessionInstance.setEditedAt(new Date());
        currentSessionInstance.setEditer(sessionController.getLoggedUser());
        sessionInstanceController.save(currentSessionInstance);
        updatedSessionInstance = currentSessionInstance;
        DateFormat df = new SimpleDateFormat("yyyy-MM-dd");
        DateFormat tf = new SimpleDateFormat("HH:mm");
        sessionInstanceOldTimeFormatted = tf.format(sessionInstanceOldTime);
        updatedSessionStartTimeFormatted = tf.format(updatedSessionInstance.getStartingTime());
        sessionInstanceOldDayMonthFormatted = df.format(sessionInstanceOldDayMonth);
        updatedSessionDateFormatted = df.format(updatedSessionInstance.getSessionDate());

        if (sessionInstanceOldTimeFormatted != updatedSessionStartTimeFormatted || sessionInstanceOldDayMonthFormatted != updatedSessionDateFormatted) {
            sendSmsOnChannelAppointmentTimeChange();
        }
        fillSessionInstance();

        JsfUtil.addSuccessMessage("Saved successfully");
    }

    public void prepareAddFeeChange() {
        prepareAdd();
        createChangeFees();
    }

    public ServiceSessionFacade getFacade() {
        return facade;
    }

    public void setFacade(ServiceSessionFacade facade) {
        this.facade = facade;
    }

    public void delete() {
        if (checkError(current)) {
            JsfUtil.addErrorMessage("you can't Remove This Shedule.Because This Shedule has Channeling Bills");
            return;
        }

        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(current);
            if (checkSessionNumberGenerater(current)) {
                current.getSessionNumberGenerator().setRetired(true);
                current.getSessionNumberGenerator().setRetiredAt(new Date());
                current.getSessionNumberGenerator().setRetirer(getSessionController().getLoggedUser());
                sessionNumberGeneratorFacade.edit(current.getSessionNumberGenerator());
            }
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }

        getItems();
        current = null;
        getCurrent();
    }

    private boolean checkError() {
        if (configOptionApplicationController.getBooleanValueByKey("The Session Category is mandatory in Channel Schedule Management")) {
            if (current.getCategory() == null) {
                JsfUtil.addErrorMessage("Please add the Session Category");
                return true;
            }
        }
        if (current.getStartingTime() == null) {
            JsfUtil.addErrorMessage("Starting time Must be Filled");
            return true;
        }
        if (current.getName() == null || current.getName().trim().equals("")) {
            JsfUtil.addErrorMessage("Please Select Session Name");
            return true;
        }

        if (current.getSessionWeekday() == null && getCurrent().getSessionDate() == null) {
            JsfUtil.addErrorMessage("Set Weekday or Date");
            return true;
        }

        if (speciality == null) {
            JsfUtil.addErrorMessage("Plaese Select Specility");
            return true;
        }

        if (currentStaff == null) {
            JsfUtil.addErrorMessage("Plaese Select Doctor");
            return true;
        }

        // Only Consultants are channelled. The channelling API publishes its
        // doctor list from Consultant records only, while the session feeds
        // resolve staff as Doctor (Consultant extends Doctor). A schedule
        // created for any other staff type is therefore published with a
        // doctor number that never appears in the doctor list, so booking
        // agents receive bookable sessions they cannot map. Block it at
        // creation. Existing schedules stay editable on purpose, so the
        // sessions already in this state can still be corrected or retired.
        if (current.getId() == null && !(currentStaff instanceof Consultant)) {
            JsfUtil.addErrorMessage("Channel sessions can be created only for Consultants. "
                    + "Please correct the staff record to a Consultant before adding a schedule.");
            return true;
        }

        return false;
    }

    private boolean checkError(ServiceSession ss) {
        String sql;
        Map m = new HashMap();
        sql = ((" select bs.serviceSession from BillSession bs where " + " bs.retired=false ") + " and bs.sessionDate>:td ") + " and bs.serviceSession.originatingSession=:ss ";
        m.put("ss", ss);
        m.put("td", new Date());
        List<ServiceSession> sss = getFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        return sss.size() > 0;
    }

    public boolean checkSessionNumberGenerater(ServiceSession ss) {
        String sql;
        Map m = new HashMap();
        sql = "Select s From ServiceSession s "
                + " where s.retired=false "
                + " and type(s)=:class "
                + " and s.sessionNumberGenerator=:sg"
                + " and s!=:ss "
                + " and s.originatingSession is null "
                + " order by s.sessionWeekday,s.startingTime ";
        m.put("sg", ss.getSessionNumberGenerator());
        m.put("ss", ss);
        m.put("class", ServiceSession.class);
        List<ServiceSession> sss = getFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        sss = getFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        return sss.isEmpty();
    }

    public SessionNumberGenerator saveSessionNumber() {
        SessionNumberGenerator sessionNumberGenerator = new SessionNumberGenerator();
        sessionNumberGenerator.setSpeciality(speciality);
        sessionNumberGenerator.setStaff(currentStaff);
        sessionNumberGenerator.setName((currentStaff.getPerson().getName() + " ") + current.getName());
        sessionNumberGeneratorFacade.create(sessionNumberGenerator);
        return sessionNumberGenerator;
    }

    public void resetSessionNumbers() {
        String sql;
        sql = " SELECT sg FROM ServiceSession sg WHERE sg.retired=false";
        List<ServiceSession> list = facade.findByJpql(sql);

        for (ServiceSession sng : list) {
            if (sng.getSessionNumberGenerator() != null) {
                continue;
            }
            SessionNumberGenerator sessionNumberGenerator = new SessionNumberGenerator();
            sessionNumberGenerator.setSpeciality(sng.getStaff().getSpeciality());
            sessionNumberGenerator.setStaff(sng.getStaff());
            sessionNumberGenerator.setName(sng.getStaff().getPerson().getName() + " " + sng.getName());
            sessionNumberGeneratorFacade.create(sessionNumberGenerator);

            sng.setSessionNumberGenerator(sessionNumberGenerator);
            facade.edit(sng);
        }
    }

    private void saveFees(ServiceSession serviceSession) {
        if (getItemFees() == null) {
            return;
        }

        for (ItemFee i : getItemFees()) {
            i.setServiceSession(serviceSession);
            i.setItem(serviceSession);
            i.setInstitution(serviceSession.getInstitution());
            if (i.getId() == null) {
                i.setCreatedAt(new Date());
                i.setCreater(sessionController.getLoggedUser());
                itemFeeFacade.create(i);
            } else {
                itemFeeFacade.edit(i);
            }

        }
    }

    // TODO(body: retention_calls_stubbed_member:channelSheduleForAllDoctor)
    public void saveSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSelected — see lower::lir's module docs");
    }

    public void updateCreatedServicesesions(ServiceSession ss) {
        for (SessionInstance i : fetchCreatedSessionsInstances(ss)) {
            i.setName(ss.getName());
            i.setInstitution(ss.getInstitution());
            i.setDepartment(ss.getDepartment());
            i.setStartingTime(ss.getStartingTime());
            i.setEndingTime(ss.getEndingTime());
            i.setMaxNo(ss.getMaxNo());
            i.setDuration(ss.getDuration());
            i.setRoomNo(ss.getRoomNo());
            i.setAfterSession(ss.getAfterSession());
            i.setDisplayCount(ss.getDisplayCount());
            i.setDisplayPercent(ss.getDisplayPercent());
            i.setRefundable(ss.isRefundable());
            i.setCreditNumbers(ss.getCreditNumbers());
            i.setCashNumbers(ss.getCashNumbers());
            i.setAgencyNumbers(ss.getAgencyNumbers());
            i.setReserveNumbers(ss.getReserveNumbers());
            i.setReserveName(ss.getReserveName());
            i.setMaxTableRows(ss.getMaxTableRows());
            i.setSessionWeekday(ss.getSessionWeekday());
            if (i.getId() == null) {
                sessionInstanceFacade.create(i);
            } else {
                sessionInstanceFacade.edit(i);
            }
        }
    }

    public List<ServiceSession> fetchCreatedServiceSessions(ServiceSession ss) {
        List<ServiceSession> items;
        String sql;
        HashMap m = new HashMap();
        sql = "Select s From ServiceSession s "
                + " where s.retired=false "
                + " and type(s)=:class "
                + " and s.originatingSession=:ss"
                + " and s.sessionDate>=:sd "
                + " order by s.sessionWeekday,s.startingTime ";
        m.put("ss", ss);
        m.put("class", ServiceSession.class);
        m.put("sd", CommonFunctions.getStartOfDay());
        items = getFacade().findByJpql(sql, m);
        return items;
    }

    public void fillSessionInstance() {
        sessionInstances = fetchCreatedSessionsInstances(current);
    }

    public void handleSessionSelectionSessionManagement() {
        fillSessionInstance();
        fillFees();
    }

    public List<SessionInstance> fetchCreatedSessionsInstances(ServiceSession ss) {
        List<SessionInstance> items;
        String sql;
        HashMap m = new HashMap();
        sql = ((("Select s From SessionInstance s " + " where s.retired=false ") + " and s.originatingSession=:ss") + " and s.sessionDate>=:sd ") + " order by s.sessionWeekday,s.startingTime ";
        m.put("ss", ss);
        m.put("sd", CommonFunctions.getStartOfDay());
        items = sessionInstanceFacade.findByJpqlWithoutCache(sql, m);
        SessionInstance s = new SessionInstance();
        return items;
    }

    public void createOnCallFeeOldSession() {
        String sql;
        Map m = new HashMap();
        sql = "Select DISTINCT(f.serviceSession) from ItemFee f "
                + " where f.retired=false "
                + " and f.serviceSession is not null ";
        List<ServiceSession> serviceSessionsAll = serviceSessionFacade.findByJpql(sql);
        sql = "Select DISTINCT(f.serviceSession) from ItemFee f "
                + " where f.retired=false "
                + " and f.serviceSession is not null "
                + " and f.feeType=:fType "
                + " and f.name=:name "
                + " order by f.id";
        m.put("name", "On-Call Fee");
        m.put("fType", FeeType.OwnInstitution);
        List<ServiceSession> serviceSessions = serviceSessionFacade.findByJpql(sql, m);
        serviceSessionsAll.removeAll(serviceSessions);
        for (ServiceSession ss : serviceSessionsAll) {
            ItemFee onc = new ItemFee();
            onc.setName("On-Call Fee");
            onc.setFeeType(FeeType.OwnInstitution);
            onc.setFee(0.0);
            onc.setFfee(0.0);
            onc.setInstitution(ss.getInstitution());
            onc.setServiceSession(ss);
            onc.setItem(ss);
            itemFeeFacade.create(onc);
        }
    }

    public void fillStaff() {
        String jpql;
        Map m = new HashMap();
        m.put("ins", getItemFee().getSpeciality());
        jpql = "select d from Staff d where d.retired=false and d.speciality=:ins order by d.person.name";
        staffs = staffFacade.findByJpql(jpql, m);
    }

    public void fillDepartments() {
        String jpql;
        Map m = new HashMap();
        m.put("ins", getItemFee().getInstitution());
        jpql = "select d from Department d where d.retired=false and d.institution=:ins order by d.name";
        departments = departmentFacade.findByJpql(jpql, m);
    }

    private double calTot() {
        double tot = 0.0;
        for (ItemFee i : getItemFees()) {
            tot += i.getFee();
        }
        return tot;
    }

    private double calFTot() {
        double tot = 0.0;
        for (ItemFee i : getItemFees()) {
            tot += i.getFfee();
        }
        return tot;
    }

    public void createChangeFees() {
        feeChanges = new ArrayList<>();
        for (ItemFee f : itemFees) {
            FeeChange fc = new FeeChange();
            fc.setFee(f);
            fc.getFee().setStaff(null);
            fc.getFee().setSpeciality(null);
            fc.getFee().setServiceSession(null);
            fc.getFee().setItem(null);
            fc.setFeeChangeType(FeeChangeType.Channel);
            fc.setDone(false);
            feeChanges.add(fc);
        }
    }

    public void saveFeeChanges() {
        Date nowDate = CommonFunctions.getEndOfDay(new Date());
        if (nowDate.before(effectiveDate)) {
            JsfUtil.addErrorMessage("Please Select Future Date");
            return;
        }
        if (feeChangeStaff) {
            if (speciality == null) {
                JsfUtil.addErrorMessage("Please Select Specility");
                return;
            }
            if (currentStaff == null) {
                JsfUtil.addErrorMessage("Please Select Staff");
                return;
            }
            for (FeeChange fc : feeChanges) {
                fc.getFee().setStaff(currentStaff);
                fc.getFee().setSpeciality(speciality);
            }
        }
        String sql;
        Map m = new HashMap();
        sql = " select fc from FeeChange fc where "
                + " fc.retired=false "
                + " and fc.validFrom=:ed ";
        if (feeChangeStaff) {
            sql += " and fc.fee.staff=:s "
                    + " and fc.fee.speciality=:sp ";
            m.put("s", currentStaff);
            m.put("sp", speciality);
        }
        m.put("ed", effectiveDate);
        List<FeeChange> changes = getFeeChangeFacade().findByJpql(sql, m, TemporalType.DATE);
        for (FeeChange fc : feeChanges) {
            if ((fc.getFee().getFee() == 0) && (fc.getFee().getFfee() == 0)) {
                continue;
            }
            fc.setValidFrom(effectiveDate);
            if (changes.size() > 0) {
                for (FeeChange c : changes) {
                    if ((fc.getFee().getFeeType() == c.getFee().getFeeType())
                            && java.util.Objects.equals(fc.getFee().getName(), c.getFee().getName())
                            && java.util.Objects.equals(fc.getFee().getStaff(), c.getFee().getStaff())
                            && java.util.Objects.equals(fc.getFee().getSpeciality(), c.getFee().getSpeciality())
                            && (fc.getValidFrom().getTime() == c.getValidFrom().getTime())) {
                        JsfUtil.addErrorMessage("This Fee Already Add - " + c.getFee().getName() + " , " + c.getFee().getFeeType() + " , " + c.getValidFrom());
                    } else {
                        if ((fc.getFee().getFee() != 0 || fc.getFee().getFfee() != 0) && (fc.getFee().getFee() != c.getFee().getFee() || fc.getFee().getFfee() != fc.getFee().getFfee())) {
                            fc.setValidFrom(effectiveDate);
                            fc.setCreatedAt(new Date());
                            fc.setCreater(getSessionController().getLoggedUser());
                            getFeeFacade().create(fc.getFee());
                            getFeeChangeFacade().create(fc);
                            JsfUtil.addSuccessMessage("Fee Change Added - " + c.getFee().getName() + " , " + c.getFee().getFeeType() + " , " + c.getValidFrom());
                        } else {
                            JsfUtil.addErrorMessage("Already Added");
                        }

                    }

                }
            } else {
                if (fc.getFee().getFee() != 0 || fc.getFee().getFfee() != 0) {
                    fc.setValidFrom(effectiveDate);
                    fc.setCreatedAt(new Date());
                    fc.setCreater(getSessionController().getLoggedUser());
                    getFeeFacade().create(fc.getFee());
                    getFeeChangeFacade().create(fc);
                    JsfUtil.addSuccessMessage("Fee Change Added - " + fc.getFee().getName() + " , " + fc.getFee().getFeeType() + " , " + fc.getValidFrom());
                } else {
                    JsfUtil.addErrorMessage("Fees Zero");
                }
            }

        }
        prepareAdd();
    }

    public void createFeeChangeTable() {
        String sql;
        Map m = new HashMap();
        sql = (" select fc from FeeChange fc where " + " fc.retired=false ") + " and fc.validFrom>:ed ";
        m.put("ed", effectiveDate);
        feeChangesList = getFeeChangeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void removeAddFee(FeeChange fc) {
        fc.setRetired(true);
        fc.setRetiredAt(new Date());
        fc.setRetirer(getSessionController().getLoggedUser());
        getFeeChangeFacade().edit(fc);
        JsfUtil.addSuccessMessage("Removed");
    }

    public void feeChangeListner() {
        if (!feeChangeStaff) {
            speciality = null;
            currentStaff = null;
        }
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public FeeFacade getFeeFacade() {
        return feeFacade;
    }

    public void setFeeFacade(FeeFacade feeFacade) {
        this.feeFacade = feeFacade;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        this.currentStaff = currentStaff;
    }

    public List<ServiceSession> getAllSession() {
        String sql = "Select s From ServiceSession s where s.retired=false order by s.staff.speciality.name,s.staff.person.name,s.sessionWeekday,s.startingTime ";
        List<ServiceSession> tmp = getFacade().findByJpql(sql);
        return tmp;
    }

    public List<ServiceSession> getFilteredValue() {
        return filteredValue;
    }

    public void setFilteredValue(List<ServiceSession> filteredValue) {
        this.filteredValue = filteredValue;
    }

    public Date getEffectiveDate() {
        if (effectiveDate == null) {
            effectiveDate = CommonFunctions.getEndOfDay(new Date());
        } else {
            effectiveDate = CommonFunctions.getEndOfDay(effectiveDate);
        }
        return effectiveDate;
    }

    public void setEffectiveDate(Date effectiveDate) {
        this.effectiveDate = effectiveDate;
    }

    public List<FeeChange> getFeeChanges() {
        if (feeChanges == null) {
            feeChanges = new ArrayList<>();
        }
        return feeChanges;
    }

    public void setFeeChanges(List<FeeChange> feeChanges) {
        this.feeChanges = feeChanges;
    }

    public FeeChangeFacade getFeeChangeFacade() {
        return feeChangeFacade;
    }

    public void setFeeChangeFacade(FeeChangeFacade feeChangeFacade) {
        this.feeChangeFacade = feeChangeFacade;
    }

    public List<FeeChange> getFeeChangesList() {
        return feeChangesList;
    }

    public void setFeeChangesList(List<FeeChange> feeChangesList) {
        this.feeChangesList = feeChangesList;
    }

    public boolean isFeeChangeStaff() {
        return feeChangeStaff;
    }

    public void setFeeChangeStaff(boolean feeChangeStaff) {
        this.feeChangeStaff = feeChangeStaff;
    }

    public Item getAdditionalItemToAdd() {
        return additionalItemToAdd;
    }

    public void setAdditionalItemToAdd(Item additionalItemToAdd) {
        this.additionalItemToAdd = additionalItemToAdd;
    }

    public List<ItemForItem> getAdditionalItemsAddedForCurrentSession() {
        if (additionalItemsAddedForCurrentSession == null) {
            additionalItemsAddedForCurrentSession = new ArrayList<>();
        }
        return additionalItemsAddedForCurrentSession;
    }

    public void setAdditionalItemsAddedForCurrentSession(List<ItemForItem> additionalItemsAddedForCurrentSession) {
        this.additionalItemsAddedForCurrentSession = additionalItemsAddedForCurrentSession;
    }

    public ItemForItem getAdditionalItemToRemove() {
        return additionalItemToRemove;
    }

    public void setAdditionalItemToRemove(ItemForItem additionalItemToRemove) {
        this.additionalItemToRemove = additionalItemToRemove;
    }

    public List<SessionInstance> getSessionInstances() {
        return sessionInstances;
    }

    public void setSessionInstances(List<SessionInstance> sessionInstances) {
        this.sessionInstances = sessionInstances;
    }

    public SessionInstance getCurrentSessionInstance() {
        return currentSessionInstance;
    }

    public void setCurrentSessionInstance(SessionInstance currentSessionInstance) {
        this.currentSessionInstance = currentSessionInstance;
    }

    public List<Staff> getListConsultant() {
        return listConsultant;
    }

    public void setListConsultant(List<Staff> listConsultant) {
        this.listConsultant = listConsultant;
    }

    // getEventModel() not reproduced: its real signature needs org.primefaces.model.ScheduleModel — no equivalent in the target stack.

    // setEventModel() not reproduced: its real signature needs org.primefaces.model.ScheduleModel — no equivalent in the target stack.

    public Date getSessionStartingDate() {
        if (sessionStartingDate == null) {
            sessionStartingDate = new Date();
        }
        return sessionStartingDate;
    }

    public void setSessionStartingDate(Date sessionStartingDate) {
        this.sessionStartingDate = sessionStartingDate;
    }

    public ServiceSessionFacade getServiceSessionFacade() {
        return serviceSessionFacade;
    }

    public void setServiceSessionFacade(ServiceSessionFacade serviceSessionFacade) {
        this.serviceSessionFacade = serviceSessionFacade;
    }

    public DoctorSpecialityFacade getDoctorSpecialityFacade() {
        return doctorSpecialityFacade;
    }

    public void setDoctorSpecialityFacade(DoctorSpecialityFacade doctorSpecialityFacade) {
        this.doctorSpecialityFacade = doctorSpecialityFacade;
    }

    public SessionInstanceFacade getSessionInstanceFacade() {
        return sessionInstanceFacade;
    }

    public void setSessionInstanceFacade(SessionInstanceFacade sessionInstanceFacade) {
        this.sessionInstanceFacade = sessionInstanceFacade;
    }

    public BillSessionFacade getBillSessionFacade() {
        return billSessionFacade;
    }

    public void setBillSessionFacade(BillSessionFacade billSessionFacade) {
        this.billSessionFacade = billSessionFacade;
    }

    public SmsFacade getSmsFacade() {
        return smsFacade;
    }

    public void setSmsFacade(SmsFacade smsFacade) {
        this.smsFacade = smsFacade;
    }

    public SmsManagerEjb getSmsManager() {
        return smsManager;
    }

    public void setSmsManager(SmsManagerEjb smsManager) {
        this.smsManager = smsManager;
    }

    public ChannelBean getChannelBean() {
        return channelBean;
    }

    public void setChannelBean(ChannelBean channelBean) {
        this.channelBean = channelBean;
    }

    public ItemForItemController getItemForItemController() {
        return itemForItemController;
    }

    public void setItemForItemController(ItemForItemController itemForItemController) {
        this.itemForItemController = itemForItemController;
    }

    public SessionInstanceController getSessionInstanceController() {
        return sessionInstanceController;
    }

    public void setSessionInstanceController(SessionInstanceController sessionInstanceController) {
        this.sessionInstanceController = sessionInstanceController;
    }

    public BookingController getBookingController() {
        return bookingController;
    }

    public void setBookingController(BookingController bookingController) {
        this.bookingController = bookingController;
    }

    public ConfigOptionApplicationController getConfigOptionApplicationController() {
        return configOptionApplicationController;
    }

    public void setConfigOptionApplicationController(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public ItemController getItemController() {
        return itemController;
    }

    public void setItemController(ItemController itemController) {
        this.itemController = itemController;
    }

    public DoctorSpecialityController getDoctorSpecialityController() {
        return doctorSpecialityController;
    }

    public void setDoctorSpecialityController(DoctorSpecialityController doctorSpecialityController) {
        this.doctorSpecialityController = doctorSpecialityController;
    }

    public List<BillSession> getBillSessions() {
        return billSessions;
    }

    public void setBillSessions(List<BillSession> billSessions) {
        this.billSessions = billSessions;
    }

    public ItemFeeFacade getItemFeeFacade() {
        return itemFeeFacade;
    }

    public List<Department> getDepartments() {
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public void setItemFeeFacade(ItemFeeFacade itemFeeFacade) {
        this.itemFeeFacade = itemFeeFacade;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public ItemFee getItemFee() {
        if (itemFee == null) {
            itemFee = new ItemFee();
        }
        return itemFee;
    }

    public void setItemFee(ItemFee itemFee) {
        this.itemFee = itemFee;
    }

    public List<Staff> getStaffs() {
        return staffs;
    }

    public void setStaffs(List<Staff> staffs) {
        this.staffs = staffs;
    }

    public SessionInstance getUpdatedSessionInstance() {
        return updatedSessionInstance;
    }

    public void setUpdatedSessionInstance(SessionInstance updatedSessionInstance) {
        this.updatedSessionInstance = updatedSessionInstance;
    }

    public String getUpdatedSessionDateFormatted() {
        return updatedSessionDateFormatted;
    }

    public void setUpdatedSessionDateFormatted(String updatedSessionDateFormatted) {
        this.updatedSessionDateFormatted = updatedSessionDateFormatted;
    }

    public String getSessionInstanceOldDayMonthFormatted() {
        return sessionInstanceOldDayMonthFormatted;
    }

    public void setSessionInstanceOldDayMonthFormatted(String sessionInstanceOldDayMonthFormatted) {
        this.sessionInstanceOldDayMonthFormatted = sessionInstanceOldDayMonthFormatted;
    }

    public String getUpdatedSessionStartTimeFormatted() {
        return updatedSessionStartTimeFormatted;
    }

    public void setUpdatedSessionStartTimeFormatted(String updatedSessionStartTimeFormatted) {
        this.updatedSessionStartTimeFormatted = updatedSessionStartTimeFormatted;
    }

    public String getSessionInstanceOldTimeFormatted() {
        return sessionInstanceOldTimeFormatted;
    }

    public void setSessionInstanceOldTimeFormatted(String sessionInstanceOldTimeFormatted) {
        this.sessionInstanceOldTimeFormatted = sessionInstanceOldTimeFormatted;
    }

    public Date getSessionInstanceOldDayMonth() {
        return sessionInstanceOldDayMonth;
    }

    public void setSessionInstanceOldDayMonth(Date sessionInstanceOldDayMonth) {
        this.sessionInstanceOldDayMonth = sessionInstanceOldDayMonth;
    }

    public Date getSessionInstanceOldTime() {
        return sessionInstanceOldTime;
    }

    public void setSessionInstanceOldTime(Date sessionInstanceOldTime) {
        this.sessionInstanceOldTime = sessionInstanceOldTime;
    }

    public List<ServiceSession> getRetiredItems() {
        return retiredItems;
    }

    public void setRetiredItems(List<ServiceSession> retiredItems) {
        this.retiredItems = retiredItems;
    }

    public String navigateToBulkHospitalFeeEdit() {
        loadHospitalFeeDTOs();
        return "/channel/bulk_hospital_fee_edit?faces-redirect=true";
    }

    public void loadHospitalFeeDTOs() {
        String jpql = ((((((((((((((((("SELECT new com.divudi.core.data.dto.ChannelHospitalFeeDTO(" + "f.id, ") + "ss.id, ") + "ss.name, ") + "st.person.name, ") + "sp.name, ") + "d.name, ") + "ss.sessionWeekday, ") + "f.fee, ") + "f.ffee) ") + "FROM ItemFee f ") + "JOIN f.serviceSession ss ") + "LEFT JOIN ss.staff st ") + "LEFT JOIN st.speciality sp ") + "LEFT JOIN ss.department d ") + "WHERE f.retired = false ") + "AND ss.retired = false ") + "AND f.feeType = com.divudi.core.data.FeeType.OwnInstitution ") + "ORDER BY st.person.name, ss.sessionWeekday, ss.name";
        hospitalFeeDTOs = (List<ChannelHospitalFeeDTO>) (itemFeeFacade.findLightsByJpql(jpql));
        if (hospitalFeeDTOs == null) {
            hospitalFeeDTOs = new ArrayList<>();
        }
        selectedHospitalFeeDTOs = null;
        newHospitalFee = null;
        newHospitalForeignerFee = null;
    }

    public void updateSelectedHospitalFees() {
        if (selectedHospitalFeeDTOs == null || selectedHospitalFeeDTOs.length == 0) {
            JsfUtil.addErrorMessage("Please select at least one hospital fee to update");
            return;
        }

        if (newHospitalFee == null && newHospitalForeignerFee == null) {
            JsfUtil.addErrorMessage("Please enter at least one fee value (Local or Foreigner)");
            return;
        }

        int updatedCount = 0;
        Map<Long, ServiceSession> affectedSessions = new HashMap<>();

        // Update ItemFees and track affected sessions
        for (ChannelHospitalFeeDTO dto : selectedHospitalFeeDTOs) {
            ItemFee itemFee = itemFeeFacade.find(dto.getItemFeeId());
            if (itemFee != null) {
                if (newHospitalFee != null) {
                    itemFee.setFee(newHospitalFee);
                    dto.setHospitalFee(newHospitalFee);
                }
                if (newHospitalForeignerFee != null) {
                    itemFee.setFfee(newHospitalForeignerFee);
                    dto.setHospitalForeignerFee(newHospitalForeignerFee);
                }
                itemFee.setEditer(sessionController.getLoggedUser());
                itemFee.setEditedAt(new Date());
                itemFeeFacade.edit(itemFee);
                updatedCount++;

                // Track affected ServiceSession
                ServiceSession serviceSession = itemFee.getServiceSession();
                if (serviceSession != null && serviceSession.getId() != null) {
                    affectedSessions.put(serviceSession.getId(), serviceSession);
                }
            }
        }

        // Recalculate and update totals for all affected ServiceSessions
        for (ServiceSession session : affectedSessions.values()) {
            recalculateServiceSessionTotals(session);
        }

        JsfUtil.addSuccessMessage("Successfully updated " + updatedCount + " hospital fee(s) and "
                + affectedSessions.size() + " session total(s)");

        // Clear selection and reload the list to reflect changes
        selectedHospitalFeeDTOs = null;
        loadHospitalFeeDTOs();
    }

    private void recalculateServiceSessionTotals(ServiceSession session) {
        if (session == null || session.getId() == null) {
            return;
        }

        // Load all ItemFees for this ServiceSession
        String jpql = "SELECT f FROM ItemFee f "
                + "WHERE f.serviceSession.id = :sessionId "
                + "AND f.retired = false";
        Map<String, Object> params = new HashMap<>();
        params.put("sessionId", session.getId());

        List<ItemFee> fees = itemFeeFacade.findByJpql(jpql, params);

        // Calculate totals
        double total = 0.0;
        double totalForForeigner = 0.0;

        if (fees != null) {
            for (ItemFee fee : fees) {
                total += fee.getFee();
                totalForForeigner += fee.getFfee();
            }
        }

        // Update ServiceSession totals
        session.setTotal(total);
        session.setTotalForForeigner(totalForForeigner);
        session.setEditer(sessionController.getLoggedUser());
        session.setEditedAt(new Date());

        // Persist the ServiceSession
        facade.edit(session);
    }

    public List<ChannelHospitalFeeDTO> getHospitalFeeDTOs() {
        return hospitalFeeDTOs;
    }

    public void setHospitalFeeDTOs(List<ChannelHospitalFeeDTO> hospitalFeeDTOs) {
        this.hospitalFeeDTOs = hospitalFeeDTOs;
    }

    public Double getNewHospitalFee() {
        return newHospitalFee;
    }

    public void setNewHospitalFee(Double newHospitalFee) {
        this.newHospitalFee = newHospitalFee;
    }

    public Double getNewHospitalForeignerFee() {
        return newHospitalForeignerFee;
    }

    public void setNewHospitalForeignerFee(Double newHospitalForeignerFee) {
        this.newHospitalForeignerFee = newHospitalForeignerFee;
    }

    public ChannelHospitalFeeDTO[] getSelectedHospitalFeeDTOs() {
        return selectedHospitalFeeDTOs;
    }

    public void setSelectedHospitalFeeDTOs(ChannelHospitalFeeDTO[] selectedHospitalFeeDTOs) {
        this.selectedHospitalFeeDTOs = selectedHospitalFeeDTOs;
    }
}
