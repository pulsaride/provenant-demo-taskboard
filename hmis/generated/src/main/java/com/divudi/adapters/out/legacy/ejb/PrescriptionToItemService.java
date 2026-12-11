package com.divudi.adapters.out.legacy.ejb;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.Item;
import com.divudi.core.entity.clinical.Prescription;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.MeasurementUnit;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PrescriptionToItemService {

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private PrescriptionService prescriptionService;

    public PrescriptionToItemResult calculateItemAndQuantity(Prescription prescription) {
        if (prescription == null) {
            return new PrescriptionToItemResult("Prescription cannot be null");
        }

        Item prescribedItem = prescription.getItem();
        if (prescribedItem == null) {
            return new PrescriptionToItemResult("No medicine selected in prescription");
        }

        // Handle different types of prescribed items
        if (prescribedItem instanceof Amp) {
            return calculateFromAmp(prescription, (Amp) prescribedItem);
        } else if (prescribedItem instanceof Vmp) {
            return calculateFromVmp(prescription, (Vmp) prescribedItem);
        } else {
            // For VTM or ATM, try to find suitable AMP/VMP
            return findSuitableItemFromGeneric(prescription, prescribedItem);
        }
    }

    private PrescriptionToItemResult calculateFromAmp(Prescription prescription, Amp amp) {
        try {
            // Get prescription details
            Double dose = prescription.getDose();
            MeasurementUnit doseUnit = prescription.getDoseUnit();
            MeasurementUnit frequencyUnit = prescription.getFrequencyUnit();
            Double duration = prescription.getDuration();
            MeasurementUnit durationUnit = prescription.getDurationUnit();
            MeasurementUnit issueUnit = prescription.getIssueUnit();

            if (dose == null || frequencyUnit == null || duration == null || durationUnit == null) {
                return new PrescriptionToItemResult("Incomplete prescription: dose, frequency, duration and duration unit are required");
            }

            // Calculate total quantity needed
            Double totalQuantity = calculateTotalQuantity(dose, doseUnit, frequencyUnit, duration, durationUnit, issueUnit, amp);
            
            if (totalQuantity == null || totalQuantity <= 0) {
                return new PrescriptionToItemResult("Could not calculate valid quantity from prescription");
            }

            String calculationNote = String.format("AMP calculation: %.2f %s × %s × %.1f %s = %.2f units", 
                dose, 
                doseUnit != null ? doseUnit.getName() : "units",
                frequencyUnit.getName(),
                duration,
                durationUnit != null ? durationUnit.getName() : "days",
                totalQuantity);

            return new PrescriptionToItemResult(amp, totalQuantity, calculationNote);

        } catch (Exception e) {
            return new PrescriptionToItemResult("Error calculating from AMP: " + e.getMessage());
        }
    }

    private PrescriptionToItemResult calculateFromVmp(Prescription prescription, Vmp vmp) {
        try {
            // For VMP, try to find the best matching AMP
            List<Item> availableAmps = findAmpsForVmp(vmp);
            
            if (availableAmps.isEmpty()) {
                // If no AMPs found, use the VMP itself
                Double totalQuantity = calculateTotalQuantityForVmp(prescription, vmp);
                String calculationNote = "VMP calculation (no specific AMP found)";
                return new PrescriptionToItemResult(vmp, totalQuantity, calculationNote);
            }

            // Use the first available AMP (could be enhanced with better selection logic)
            Item selectedAmp = availableAmps.get(0);
            if (selectedAmp instanceof Amp) {
                // Create a temporary prescription with the AMP and recalculate
                Prescription tempPrescription = copyPrescriptionWithItem(prescription, selectedAmp);
                return calculateFromAmp(tempPrescription, (Amp) selectedAmp);
            }

            return new PrescriptionToItemResult("No suitable AMP found for VMP");

        } catch (Exception e) {
            return new PrescriptionToItemResult("Error calculating from VMP: " + e.getMessage());
        }
    }

    private PrescriptionToItemResult findSuitableItemFromGeneric(Prescription prescription, Item genericItem) {
        try {
            // Find VMPs or AMPs related to this generic item
            List<Item> suitableItems = findItemsForGeneric(genericItem, prescription);
            
            if (suitableItems.isEmpty()) {
                return new PrescriptionToItemResult("No suitable specific items found for " + genericItem.getName());
            }

            // Use the first suitable item
            Item selectedItem = suitableItems.get(0);
            
            if (selectedItem instanceof Amp) {
                Prescription tempPrescription = copyPrescriptionWithItem(prescription, selectedItem);
                return calculateFromAmp(tempPrescription, (Amp) selectedItem);
            } else if (selectedItem instanceof Vmp) {
                Prescription tempPrescription = copyPrescriptionWithItem(prescription, selectedItem);
                return calculateFromVmp(tempPrescription, (Vmp) selectedItem);
            }

            return new PrescriptionToItemResult("Selected item is not AMP or VMP");

        } catch (Exception e) {
            return new PrescriptionToItemResult("Error finding suitable item: " + e.getMessage());
        }
    }

    private Double calculateTotalQuantity(Double dose, MeasurementUnit doseUnit, MeasurementUnit frequencyUnit, Double duration, MeasurementUnit durationUnit, MeasurementUnit issueUnit, Amp amp) {
        Double durationInDays = prescriptionService.convertDurationToDays(duration, durationUnit);
        if ((durationInDays == null) || (durationInDays <= 0)) {
            return null;
        }
        Double dosesPerDay = calculateDosesPerDay(frequencyUnit);
        if ((dosesPerDay == null) || (dosesPerDay <= 0)) {
            return null;
        }
        Double administrations = dosesPerDay * durationInDays;
        Double strength = amp.getStrengthOfAnIssueUnit();
        MeasurementUnit strengthUnit = amp.getStrengthUnit();
        if ((((((strength != null) && (strength > 0)) && (doseUnit != null)) && (strengthUnit != null)) && (doseUnit.getName() != null)) && doseUnit.getName().equalsIgnoreCase(strengthUnit.getName())) {
            return (dose / strength) * administrations;
        }
        return administrations;
    }

    private Double calculateDosesPerDay(MeasurementUnit frequencyUnit) {
        if (frequencyUnit == null) {
            return 1.0;
        }
        String frequencyName = Optional.ofNullable(frequencyUnit.getName()).orElse("").trim().toLowerCase().replaceAll("\\s+", " ");
        if (frequencyName.isEmpty()) {
            return 1.0;
        }
        Map<String, Double> frequencyMap = new HashMap<>();
        frequencyMap.put("once daily", 1.0);
        frequencyMap.put("od", 1.0);
        frequencyMap.put("twice daily", 2.0);
        frequencyMap.put("bd", 2.0);
        frequencyMap.put("bid", 2.0);
        frequencyMap.put("three times daily", 3.0);
        frequencyMap.put("tds", 3.0);
        frequencyMap.put("tid", 3.0);
        frequencyMap.put("four times daily", 4.0);
        frequencyMap.put("qds", 4.0);
        frequencyMap.put("qid", 4.0);
        frequencyMap.put("every 6 hours", 4.0);
        frequencyMap.put("every 8 hours", 3.0);
        frequencyMap.put("every 12 hours", 2.0);
        frequencyMap.put("every 24 hours", 1.0);
        frequencyMap.put("prn", 1.0);
        return frequencyMap.getOrDefault(frequencyName, 1.0);
    }

    private Double calculateTotalQuantityForVmp(Prescription prescription, Vmp vmp) {
        return 30.0;
    }

    private List<Item> findAmpsForVmp(Vmp vmp) {
        try {
            String jpql = "SELECT a FROM Amp a WHERE a.vmp = :vmp AND a.retired = false";
            Map<String, Object> parameters = new HashMap<>();
            parameters.put("vmp", vmp);
            return itemFacade.findByJpql(jpql, parameters);
        } catch (Exception e) {
            return new ArrayList<>();
        }
    }

    private List<Item> findItemsForGeneric(Item genericItem, Prescription prescription) {
        try {
            // This is a simplified implementation
            // In practice, this would involve complex matching based on:
            // - Dosage form preferences
            // - Availability
            String jpql = "SELECT i FROM Item i WHERE i.name LIKE :pattern AND i.retired = false AND TYPE(i) IN (Vmp, Amp)";

            // VMP/AMP names embed the strength (e.g. "Amoxicillin 500.0 mg
            // capsules"), but the VTM itself does not. When the prescription
            // carries a dose, narrow the match to items whose name also
            // mentions that strength so a "500mg" prescription of the VTM
            // "Amoxicillin" resolves to the 500mg VMP/AMP rather than the
            // first name match (which could be the 250mg item).
            Double dose = prescription.getDose();
            if (dose != null) {
                String doseStr = (dose == Math.floor(dose) && !Double.isInfinite(dose))
                        ? String.valueOf(dose.longValue())
                        : String.valueOf(dose);
                String strengthPattern = "%" + genericItem.getName() + "%" + doseStr + "%";
                Map<String, Object> strengthParameters = new HashMap<>();
                strengthParameters.put("pattern", strengthPattern);
                List<Item> strengthMatches = itemFacade.findByJpql(jpql, strengthParameters);
                if (!strengthMatches.isEmpty()) {
                    return strengthMatches;
                }
            }

            String pattern = "%" + genericItem.getName() + "%";
            Map<String, Object> parameters = new HashMap<>();
            parameters.put("pattern", pattern);
            return itemFacade.findByJpql(jpql, parameters);
        } catch (Exception e) {
            return new ArrayList<>();
        }
    }

    private Prescription copyPrescriptionWithItem(Prescription original, Item newItem) {
        Prescription copy = new Prescription();
        copy.setItem(newItem);
        copy.setDose(original.getDose());
        copy.setDoseUnit(original.getDoseUnit());
        copy.setFrequencyUnit(original.getFrequencyUnit());
        copy.setDuration(original.getDuration());
        copy.setDurationUnit(original.getDurationUnit());
        copy.setIssueUnit(original.getIssueUnit());
        copy.setPrescribedFrom(original.getPrescribedFrom());
        copy.setPrescribedTo(original.getPrescribedTo());
        return copy;
    }

    public boolean isCalculationPossible(Prescription prescription) {
        if ((prescription == null) || (prescription.getItem() == null)) {
            return false;
        }
        return (((prescription.getDose() != null) && (prescription.getFrequencyUnit() != null)) && (prescription.getDuration() != null)) && (prescription.getDurationUnit() != null);
    }

    public String getCalculationExplanation(Prescription prescription) {
        if (!isCalculationPossible(prescription)) {
            return "Insufficient data for calculation";
        }

        PrescriptionToItemResult result = calculateItemAndQuantity(prescription);
        if (result.isSuccess()) {
            return result.getCalculationNote();
        } else {
            return result.getErrorMessage();
        }
    }

    public static class PrescriptionToItemResult {

        public PrescriptionToItemResult(Item item, Double quantity, String calculationNote) {
            this.item = item;
            this.quantity = quantity;
            this.calculationNote = calculationNote;
            this.success = true;
        }

        public PrescriptionToItemResult(String errorMessage) {
            this.errorMessage = errorMessage;
            this.success = false;
        }
        private Item item;
        private Double quantity;
        private String calculationNote;
        private boolean success;
        private String errorMessage;

        public Item getItem() {
            return item;
        }

        public void setItem(Item item) {
            this.item = item;
        }

        public Double getQuantity() {
            return quantity;
        }

        public void setQuantity(Double quantity) {
            this.quantity = quantity;
        }

        public String getCalculationNote() {
            return calculationNote;
        }

        public void setCalculationNote(String calculationNote) {
            this.calculationNote = calculationNote;
        }

        public boolean isSuccess() {
            return success;
        }

        public void setSuccess(boolean success) {
            this.success = success;
        }

        public String getErrorMessage() {
            return errorMessage;
        }

        public void setErrorMessage(String errorMessage) {
            this.errorMessage = errorMessage;
        }
    }
}
