package com.divudi.adapters.out.legacy.bean.lab;

import com.divudi.adapters.out.legacy.UiEffects;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.core.data.dto.InvestigationDTO;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationItem;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientReportItemValue;
import com.divudi.adapters.out.legacy.core.facade.InvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportItemValueFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import software.xdev.chartjs.model.charts.LineChart;
import software.xdev.chartjs.model.color.RGBAColor;
import software.xdev.chartjs.model.data.LineData;
import software.xdev.chartjs.model.dataset.LineDataset;
import software.xdev.chartjs.model.options.LineOptions;
import software.xdev.chartjs.model.options.Plugins;
import software.xdev.chartjs.model.options.Title;
import software.xdev.chartjs.model.options.elements.Fill;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class LaboratoryChartViewController implements Serializable {

    public LaboratoryChartViewController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    PatientReportItemValueFacade patientReportItemValueFacade;

    @Autowired
    @Lazy
    PatientReportFacade patientReportFacade;

    @Autowired
    @Lazy
    InvestigationFacade investigationFacade;

    @Autowired
    @Lazy
    PatientFacade patientFacade;

    @Autowired
    @Lazy
    InvestigationItemFacade investigationItemFacade;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    private String json;

    private String lineModel;

    private Investigation currtntPatinetInvestigations;

    private Patient patient;

    private List<InvestigationDTO> investigationList;

    private Date fromDate;

    private Date toDate;

    private List<PatientReport> chartReportTimeline;
    // TODO(methods_dropped_legacy_signature: itemSelect)

    public String navigateToPatientList() {
        return "/opd/patient_search?faces-redirect=true";
    }

    public String navigateToProcessInvestigations(Patient pt) {
        makeNull();
        setPatient(pt);
        return "/lab/patient_lab_investigation_list?faces-redirect=true";
    }

    public void makeNull() {
        fromDate = null;
        toDate = null;
        investigationList = new ArrayList<>();
        lineModel = null;
        chartReportTimeline = null;
    }

    public void processInvestigationsInPatient() {
        Map<String, Object> params = new HashMap<>();
        String jpql = ((((((((("SELECT new com.divudi.core.data.dto.InvestigationDTO(" + " pr.patientInvestigation.investigation.id, ") + " pr.patientInvestigation.investigation.name,") + " count(pr.id)") + " ) ") + " FROM PatientReport pr ") + " Where pr.approveAt BETWEEN :fd AND :td ") + " and pr.approved =:app") + " and pr.patientInvestigation.billItem.bill.patient =:pt ") + " GROUP BY pr.patientInvestigation.investigation.id, pr.patientInvestigation.investigation.name") + " ORDER BY pr.patientInvestigation.investigation.name ";
        params.put("fd", getFromDate());
        params.put("td", getToDate());
        params.put("pt", patient);
        params.put("app", true);
        investigationList = (List<InvestigationDTO>) (patientReportFacade.findLightsByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP));
        lineModel = null;
    }

    public void processChart(Long investigationId, Patient pt) {
        try {
            currtntPatinetInvestigations = investigationFacade.findWithoutCache(investigationId);
            patient = patientFacade.findWithoutCache(pt.getId());
            createLineModel();

        } catch (Exception e) {
        }
    }

    public List<InvestigationItem> loadPatientReportItemValueInSelectedInvestigationForChart() {
        Map<String, Object> params = new HashMap<>();
        params.put("ins", currtntPatinetInvestigations);
        params.put("allow", true);
        params.put("ptId", patient.getId());
        String jpql = ((((("SELECT DISTINCT priv.investigationItem " + "FROM PatientReportItemValue priv ") + "WHERE priv.patient.id = :ptId ") + "AND priv.patientReport.patientInvestigation.investigation = :ins ") + "AND priv.patientReport.approveAt IS NOT NULL ") + "AND priv.allowToExportChart = :allow ") + "ORDER BY priv.patientReport.id ASC";
        List<InvestigationItem> rawData = investigationItemFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
        return rawData;
    }

    public RGBAColor generateRandomRGBAColor(String name) {
        Random random = new Random(name.hashCode() + System.nanoTime());
        int r = random.nextInt(256);
        int g = random.nextInt(256);
        int b = random.nextInt(256);
        RGBAColor color = new RGBAColor(r, g, b);
        return color;
    }

    public Collection<String> getLableList() {
        Collection<String> labels = new ArrayList<>();

        Map<String, Object> params = new HashMap<>();
        params.put("ins", currtntPatinetInvestigations);
        params.put("allow", true);
        params.put("ptId", patient.getId());

        String jpql = "SELECT DISTINCT priv.patientReport "
                + " FROM PatientReportItemValue priv "
                + " WHERE priv.patient.id = :ptId "
                + " AND priv.patientReport.patientInvestigation.investigation =:ins "
                + " AND priv.patientReport.approveAt IS NOT NULL "
                + " AND priv.allowToExportChart =:allow"
                + " ORDER BY priv.patientReport.approveAt ASC";

        List<PatientReport> rawData = patientReportFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
        chartReportTimeline = rawData;
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy MM dd hh:mm aa");

        for (PatientReport pr : rawData) {
            Date approveAt = pr.getApproveAt();
            String dateString = sdf.format(approveAt);
            labels.add(dateString);
        }

        return labels;
    }

    public List<LineDataset> generateInvestigationChart() {
        List<LineDataset> lineDataset = new ArrayList<>();
        List<InvestigationItem> reportValues = loadPatientReportItemValueInSelectedInvestigationForChart();

        if (chartReportTimeline == null) {
            getLableList();
        }
        
        List<PatientReport> timeline = chartReportTimeline != null ? chartReportTimeline : new ArrayList<>();
 
        for (InvestigationItem priv : reportValues) {
            LineDataset newLineDataset = new LineDataset();

            newLineDataset.setLabel(priv.getName());
            newLineDataset.setBorderColor(generateRandomRGBAColor(priv.getName()));
            newLineDataset.setLineTension(0.1f);
            newLineDataset.setFill(new Fill<Boolean>(false));

            Map<String, Object> params = new HashMap<>();
            params.put("invItem", priv.getId());
            params.put("ptId", patient.getId());
            params.put("allow", true);

            String jpql = "SELECT priv "
                    + "FROM PatientReportItemValue priv "
                    + "Where priv.patient.id = :ptId "
                    + "AND priv.investigationItem.id = :invItem "
                    + "AND priv.patientReport.approveAt IS NOT NULL "
                    + "AND priv.allowToExportChart =:allow "
                    + "AND (priv.doubleValue IS NOT NULL OR priv.strValue IS NOT NULL) "
                    + "ORDER BY priv.patientReport.approveAt ASC";

            List<PatientReportItemValue> rawData = patientReportItemValueFacade.findByJpqlWithoutCache(jpql, params, null);
            Map<Long, Double> valuesByReportId = new HashMap<>();
            for (PatientReportItemValue row : rawData) {
                try {
                    Double doubleVal = row.getDoubleValue();
                    String strVal = row.getStrValue();

                    // Get numeric value with fallback logic
                    Double finalValue = null;
                    if (doubleVal != null) {
                        finalValue = doubleVal;
                    } else if (strVal != null && !strVal.trim().isEmpty()) {
                        try {
                            finalValue = Double.valueOf(strVal.trim());
                        } catch (NumberFormatException e) {
                            continue; // Skip non-numeric string values
                        }
                    }

                    // Add to chart data if value and date are available
                    if (finalValue != null && row.getPatientReport() != null) {
                        valuesByReportId.put(row.getPatientReport().getId(), finalValue);
                    }
                } catch (Exception e) {
                    // Skip problematic records
                    continue;
                }
            }
            
            Collection<Number> d = new ArrayList<>();
            for (PatientReport pr : timeline) {
                d.add(valuesByReportId.get(pr.getId()));
            }
            newLineDataset.setData(d);
            lineDataset.add(newLineDataset);

        }
        return lineDataset;
    }

    public void createLineModel() {
        try {
            lineModel = new LineChart()
                    .setData(new LineData()
                            .setDatasets(generateInvestigationChart())
                            .setLabels(getLableList())
                    )
                    .setOptions(new LineOptions()
                            .setResponsive(true)
                            .setMaintainAspectRatio(false)
                            .setPlugins(new Plugins()
                                    .setTitle(new Title()
                                            .setDisplay(true)
                                            .setText(currtntPatinetInvestigations.getName())))
                    ).toJson();
        } catch (Exception e) {
            UiEffects.current().addMessage("Error", new FacesMessage(FacesMessage.SEVERITY_ERROR, "Unable to build chart", e.getMessage()));
            System.err.println("ERROR in createLineModel(): " + e.getMessage());
        }
    }

    // itemSelect() not reproduced: its real signature needs org.primefaces.event.ItemSelectEvent — no equivalent in the target stack.

    public String getJson() {
        return json;
    }

    public void setJson(String json) {
        this.json = json;
    }

    public String getLineModel() {
        return lineModel;
    }

    public void setLineModel(String lineModel) {
        this.lineModel = lineModel;
    }

    public Investigation getCurrtntPatinetInvestigations() {
        return currtntPatinetInvestigations;
    }

    public void setCurrtntPatinetInvestigations(Investigation currtntPatinetInvestigations) {
        this.currtntPatinetInvestigations = currtntPatinetInvestigations;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public List<InvestigationDTO> getInvestigationList() {
        return investigationList;
    }

    public void setInvestigationList(List<InvestigationDTO> investigationList) {
        this.investigationList = investigationList;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            Long months = configOptionApplicationController.getLongValueByKey("How many months back should I look at the reports", 6L);
            Date date = CommonFunctions.getDateMonthsAgo(months.intValue());
            fromDate = CommonFunctions.getStartOfDay(date);
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public List<PatientReport> getChartReportTimeline() {
        return chartReportTimeline;
    }

    public void setChartReportTimeline(List<PatientReport> chartReportTimeline) {
        this.chartReportTimeline = chartReportTimeline;
    }
}
