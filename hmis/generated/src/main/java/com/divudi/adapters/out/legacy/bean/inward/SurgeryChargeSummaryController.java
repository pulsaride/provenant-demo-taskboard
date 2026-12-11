package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.domain.core.data.BillType;
import com.divudi.domain.core.data.inward.SurgeryBillType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.PatientRoomTimedItemCharge;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.core.entity.inward.TheatreRoom;
import com.divudi.core.entity.inward.TimedItemFee;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class SurgeryChargeSummaryController implements Serializable {

    private static final List<SurgeryBillType> BILLED_CHILD_TYPES = Arrays.asList(
            SurgeryBillType.Service,
            SurgeryBillType.TimedService,
            SurgeryBillType.ProfessionalFee);

    private final SurgeryBillController surgeryBillController;

    private final InwardBeanController inwardBean;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private PatientRoomFacade patientRoomFacade;

    private boolean calculated;

    private double serviceCharges;

    private double timedServiceCharges;

    private double professionalFees;

    private double medicineCharges;

    private double theatreCharges;

    private List<TheatreStayCharge> theatreStays;

    public SurgeryChargeSummaryController(SurgeryBillController surgeryBillController, InwardBeanController inwardBean) {
        this.surgeryBillController = surgeryBillController;
        this.inwardBean = inwardBean;
    }

    // TODO(body: legacy_framework_local_type)
    private void calculate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculate — see lower::lir's module docs");
    }

    private void calculateChildBillCharges(Bill surgeryBill) {
        // Summed from the fees, not Bill.netTotal: removing a professional fee
        // retires its BillFee, and removing a timed service retires its
        // PatientItem (SurgeryBillController.removeTimeService), without either
        // path recalculating the child bill's netTotal.
        String jpql = "SELECT b.surgeryBillType, SUM(bf.feeValue) "
                + " FROM BillFee bf JOIN bf.bill b LEFT JOIN bf.patientItem pi "
                + " WHERE bf.retired = false "
                + " AND b.retired = false "
                + " AND b.cancelled = false "
                + " AND TYPE(b) = :billedClass "
                + " AND b.forwardReferenceBill = :surgeryBill "
                + " AND b.surgeryBillType IN :types "
                + " AND (pi IS NULL OR pi.retired = false) "
                + " GROUP BY b.surgeryBillType";
        Map<String, Object> params = new HashMap<>();
        params.put("billedClass", BilledBill.class);
        params.put("surgeryBill", surgeryBill);
        params.put("types", BILLED_CHILD_TYPES);
        List<Object[]> rows = billFeeFacade.findAggregates(jpql, params);
        if (rows == null) {
            return;
        }
        for (Object[] row : rows) {
            SurgeryBillType type = (SurgeryBillType) row[0];
            double value = row[1] == null ? 0.0 : ((Number) row[1]).doubleValue();
            if (type == SurgeryBillType.Service) {
                serviceCharges += value;
            } else if (type == SurgeryBillType.TimedService) {
                timedServiceCharges += value;
            } else if (type == SurgeryBillType.ProfessionalFee) {
                professionalFees += value;
            }
        }
    }

    private void calculateMedicineCharges(Bill surgeryBill) {
        // Queried fresh rather than from SurgeryBillController's session-cached
        // issue lists, which only refresh via the workbench's own back buttons.
        // Issues are the same PreBills the Pharmacy Issues tab lists
        // (createIssueTable); cancelled ones are left out, and returns
        // (RefundBill) reduce the total whatever sign their netTotal carries.
        List<BillType> issueTypes = Arrays.asList(BillType.PharmacyBhtPre, BillType.StoreBhtPre);
        String issueJpql = "SELECT SUM(b.netTotal) FROM Bill b "
                + " WHERE b.retired = false "
                + " AND b.cancelled = false "
                + " AND b.forwardReferenceBill = :surgeryBill "
                + " AND b.billType IN :types "
                + " AND b.billedBill IS NULL "
                + " AND TYPE(b) = :preClass";
        Map<String, Object> params = new HashMap<>();
        params.put("surgeryBill", surgeryBill);
        params.put("types", issueTypes);
        params.put("preClass", PreBill.class);
        double issued = billFacade.findDoubleByJpql(issueJpql, params);

        String returnJpql = "SELECT b FROM Bill b "
                + " WHERE b.retired = false "
                + " AND b.cancelled = false "
                + " AND b.forwardReferenceBill = :surgeryBill "
                + " AND b.billType IN :types "
                + " AND TYPE(b) = :refundClass "
                + " AND TYPE(b.billedBill) = :preClass";
        Map<String, Object> returnParams = new HashMap<>();
        returnParams.put("surgeryBill", surgeryBill);
        returnParams.put("types", issueTypes);
        returnParams.put("refundClass", RefundBill.class);
        returnParams.put("preClass", PreBill.class);
        double returned = 0.0;
        List<Bill> returns = billFacade.findByJpql(returnJpql, returnParams);
        if (returns != null) {
            for (Bill r : returns) {
                returned += Math.abs(r.getNetTotal());
            }
        }
        medicineCharges = issued - returned;
    }

    private void calculateTheatreCharges(Bill surgeryBill) {
        // PatientTransferController.acceptInTheatre attaches the theatre stay
        // to the surgery's own procedure encounter when a surgery was selected
        // on Send to Theatre.
        if (surgeryBill.getProcedure() == null || surgeryBill.getProcedure().getId() == null) {
            return;
        }
        String jpql = "SELECT p FROM PatientRoom p "
                + " WHERE p.retired = false "
                + " AND TYPE(p) = :theatreClass "
                + " AND p.patientEncounter = :procedure "
                + " ORDER BY p.admittedAt";
        Map<String, Object> params = new HashMap<>();
        params.put("theatreClass", TheatreRoom.class);
        params.put("procedure", surgeryBill.getProcedure());
        List<PatientRoom> rooms = patientRoomFacade.findByJpql(jpql, params);
        if (rooms == null) {
            return;
        }
        Date now = new Date();
        for (PatientRoom room : rooms) {
            if (room.getAdmittedAt() == null) {
                continue;
            }
            TheatreStayCharge stay = createTheatreStayCharge(room, now);
            theatreStays.add(stay);
            theatreCharges += stay.getTotal();
        }
    }

    private TheatreStayCharge createTheatreStayCharge(PatientRoom room, Date now) {
        TheatreStayCharge stay = new TheatreStayCharge();
        Date to = room.getDischargedAt() != null ? room.getDischargedAt() : now;
        RoomFacilityCharge rfc = room.getRoomFacilityCharge();
        TimedItemFee blockFee = rfc == null ? null : rfc.getTimedItemFee();

        stay.setRoomName(rfc == null ? "" : rfc.getName());
        stay.setFrom(room.getAdmittedAt());
        stay.setTo(room.getDischargedAt());
        stay.setBlockUnit(blockFee == null || blockFee.getDurationUnit() == null
                ? "" : blockFee.getDurationUnit().getLabel());

        double blocks = inwardBean.calCount(blockFee, room.getAdmittedAt(), to);
        double roomPart = room.getCurrentRoomCharge() * blocks;
        double perBlock = room.getCurrentMaintananceCharge()
                + room.getCurrentNursingCharge()
                + room.getCurrentAdministrationCharge()
                + room.getCurrentMedicalCareCharge();
        double added = room.getAddedRoomCharge()
                + room.getAddedMaintainCharge()
                + room.getAddedNursingCharge()
                + room.getAddedAdministrationCharge()
                + room.getAddedMedicalCareCharge();
        double discount = room.getDiscountRoomCharge()
                + room.getDiscountMaintainCharge()
                + room.getDiscountNursingCharge()
                + room.getDiscountAdministrationCharge()
                + room.getDiscountMedicalCareCharge();
        stay.setBlocks(blocks);
        stay.setRatePerBlock(perBlock + room.getCurrentRoomCharge());
        stay.setTimeBasedCharge(roomPart + perBlock * blocks + added - discount);

        boolean foreigner = room.getPatientEncounter() != null && room.getPatientEncounter().isForiegner();
        List<PatientRoomTimedItemCharge> itemCharges = inwardBean.fetchTimedItemCharges(room);
        if (itemCharges != null) {
            for (PatientRoomTimedItemCharge tc : itemCharges) {
                if (tc == null || tc.getTimedItem() == null) {
                    continue;
                }
                double value = inwardBean.calTotalTimedChargeForItem(
                        tc.getTimedItem(), room.getAdmittedAt(), to, foreigner) - tc.getDiscountCharge();
                stay.getItems().add(new TheatreItemCharge(tc.getTimedItem().getName(), value));
            }
        }
        return stay;
    }

    // TODO(body: retention_calls_stubbed_member:calculate)
    public double getServiceCharges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getServiceCharges — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculate)
    public double getTimedServiceCharges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getTimedServiceCharges — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculate)
    public double getProfessionalFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getProfessionalFees — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculate)
    public double getMedicineCharges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getMedicineCharges — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculate)
    public double getTheatreCharges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getTheatreCharges — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculate)
    public double getTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculate)
    public List<TheatreStayCharge> getTheatreStays() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getTheatreStays — see lower::lir's module docs");
    }

    public static class TheatreStayCharge implements Serializable {
        private String roomName;
        private Date from;
        private Date to;
        private String blockUnit;
        private double blocks;
        private double ratePerBlock;
        private double timeBasedCharge;
        private final List<TheatreItemCharge> items = new ArrayList<>();

        public double getTotal() {
            double total = timeBasedCharge;
            for (TheatreItemCharge item : items) {
                total += item.getValue();
            }
            return total;
        }

        public boolean isOngoing() {
            return to == null;
        }

        public String getRoomName() {
            return roomName;
        }

        public void setRoomName(String roomName) {
            this.roomName = roomName;
        }

        public Date getFrom() {
            return from;
        }

        public void setFrom(Date from) {
            this.from = from;
        }

        public Date getTo() {
            return to;
        }

        public void setTo(Date to) {
            this.to = to;
        }

        public String getBlockUnit() {
            return blockUnit;
        }

        public void setBlockUnit(String blockUnit) {
            this.blockUnit = blockUnit;
        }

        public double getBlocks() {
            return blocks;
        }

        public void setBlocks(double blocks) {
            this.blocks = blocks;
        }

        public double getRatePerBlock() {
            return ratePerBlock;
        }

        public void setRatePerBlock(double ratePerBlock) {
            this.ratePerBlock = ratePerBlock;
        }

        public double getTimeBasedCharge() {
            return timeBasedCharge;
        }

        public void setTimeBasedCharge(double timeBasedCharge) {
            this.timeBasedCharge = timeBasedCharge;
        }

        public List<TheatreItemCharge> getItems() {
            return items;
        }
    }

    public static class TheatreItemCharge implements Serializable {

        public TheatreItemCharge(String name, double value) {
            this.name = name;
            this.value = value;
        }
        private final String name;
        private final double value;

        public String getName() {
            return name;
        }

        public double getValue() {
            return value;
        }
    }
}
