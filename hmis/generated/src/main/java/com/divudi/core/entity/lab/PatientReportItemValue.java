package com.divudi.core.entity.lab;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.RetirableEntity;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.nodes.Node;
import org.jsoup.nodes.TextNode;
import jakarta.persistence.Column;

@Entity
public class PatientReportItemValue implements Serializable, RetirableEntity {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Patient patient;

    @ManyToOne
    private PatientEncounter patientEncounter;

    @ManyToOne
    private InvestigationItem investigationItem;

    @ManyToOne
    private PatientReport patientReport;

    private String codeSystem;

    private String codeSystemCode;

    private String strValue;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PatientReportItemValue.lobValue
    private String lobValue;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PatientReportItemValue.baImage
    private byte[] baImage;

    private String fileName;

    private String fileType;

    private Double doubleValue;

    @ManyToOne
    private PatientReportGroup patientReportGroup;

    @Transient
    private String value;

    @Transient
    private String displayValue;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    private String retireComments;

    private boolean allowToExportChart;

    private static final String LOB_VALUE_BLANK_UNIT = "(?:<p[^>]*>(?:\\s|&nbsp;|<br\\s*/?>)*</p>"
            + "|<div[^>]*>(?:\\s|&nbsp;|<br\\s*/?>)*</div>"
            + "|<br\\s*/?>"
            + "|&nbsp;"
            + "|\\\\n"
            + "|\\s)";

    public String getStrValue() {
        return strValue;
    }

    public void setStrValue(String strValue) {
        this.strValue = strValue;
    }

    public String getLobValue() {
        return lobValue;
    }

    public void setLobValue(String lobValue) {
        this.lobValue = lobValue;
    }

    public String getLobValuePrintable() {
        if (lobValue == null) {
            return null;
        }
        String trimmed = lobValue.replaceAll(("(?i)^(?:" + LOB_VALUE_BLANK_UNIT) + ")+", "");
        trimmed = trimmed.replaceAll(("(?i)(?:" + LOB_VALUE_BLANK_UNIT) + ")+$", "");
        return trimmed;
    }

    public String getLobValueLinesAligned() {
        String html = getLobValuePrintable();
        if (html == null) {
            return null;
        }
        // Normalize legacy plain "\n" (real or literal backslash-n), typed
        // before the rich-text editor existed, into <br/> line breaks.
        String normalized = html.replaceAll("\\\\n|\\r\\n|\\r|\\n", "<br/>");
        Document doc = Jsoup.parseBodyFragment(normalized);

        StringBuilder out = new StringBuilder("<div class=\"micLineGrid\">");
        for (MicLine line : splitIntoLines(new ArrayList<>(doc.body().childNodes()))) {
            appendLine(out, line);
        }
        out.append("</div>");
        return out.toString();
    }

    private static List<MicLine> splitIntoLines(List<Node> topLevelNodes) {
        List<MicLine> lines = new ArrayList<>();
        List<Node> current = new ArrayList<>();
        for (Node node : topLevelNodes) {
            if (node instanceof Element) {
                Element el = (Element) node;
                String tag = el.tagName().toLowerCase();
                if ("br".equals(tag)) {
                    lines.add(new MicLine(current, null));
                    current = new ArrayList<>();
                    continue;
                }
                if ("ol".equals(tag) || "ul".equals(tag)) {
                    if (!current.isEmpty()) {
                        lines.add(new MicLine(current, null));
                        current = new ArrayList<>();
                    }
                    List<Node> single = new ArrayList<>();
                    single.add(el);
                    lines.add(new MicLine(single, null, true));
                    continue;
                }
                if ("p".equals(tag) || "div".equals(tag)) {
                    if (!current.isEmpty()) {
                        lines.add(new MicLine(current, null));
                        current = new ArrayList<>();
                    }
                    String indentClass = extractIndentClass(el);
                    for (List<Node> sub : splitOnBr(new ArrayList<>(el.childNodes()))) {
                        lines.add(new MicLine(sub, indentClass));
                    }
                    continue;
                }
            }
            current.add(node);
        }
        if (!current.isEmpty()) {
            lines.add(new MicLine(current, null));
        }
        return lines;
    }

    private static List<List<Node>> splitOnBr(List<Node> nodes) {
        List<List<Node>> result = new ArrayList<>();
        List<Node> current = new ArrayList<>();
        for (Node node : nodes) {
            if (node instanceof Element && "br".equalsIgnoreCase(((Element) node).tagName())) {
                result.add(current);
                current = new ArrayList<>();
            } else {
                current.add(node);
            }
        }
        result.add(current);
        return result;
    }

    private static String extractIndentClass(Element el) {
        for (String cls : el.classNames()) {
            if (cls.startsWith("ql-indent-")) {
                return cls;
            }
        }
        return null;
    }

    private static void appendLine(StringBuilder out, MicLine line) {
        if (line.nodes.isEmpty()) {
            out.append("<div class=\"micLineFull\"></div>");
            return;
        }
        ColonSplit split = line.noSplit ? new ColonSplit() : splitAtColon(line.nodes);
        String cls = line.extraClass == null ? "" : " " + line.extraClass;
        if (split.found) {
            out.append("<div class=\"micLineLabel").append(cls).append("\">")
                    .append(renderNodes(split.before)).append("</div>");
            out.append("<div class=\"micLineSep\">:</div>");
            out.append("<div class=\"micLineValue\">")
                    .append(renderNodes(split.after)).append("</div>");
        } else {
            out.append("<div class=\"micLineFull").append(cls).append("\">")
                    .append(renderNodes(line.nodes)).append("</div>");
        }
    }

    private static String renderNodes(List<Node> nodes) {
        // A detached Element has no owner Document, so it falls back to
        // Jsoup's default OutputSettings, which pretty-prints block tags
        // (e.g. ol/li) with indentation newlines between them. .micMemoValue
        // renders with white-space: pre-wrap to preserve intentional
        // spacing, so those injected newlines were showing up as a big gap
        // between list lines. Giving the wrapper an owner Document with
        // prettyPrint disabled avoids that.
        Document shell = Document.createShell("");
        shell.outputSettings().prettyPrint(false);
        Element wrapper = shell.body().appendElement("span");
        for (Node n : nodes) {
            wrapper.appendChild(n);
        }
        return wrapper.html();
    }

    private static ColonSplit splitAtColon(List<Node> nodes) {
        ColonSplit split = new ColonSplit();
        for (Node node : nodes) {
            if (split.found) {
                split.after.add(node.clone());
                continue;
            }
            if (node instanceof TextNode) {
                String text = ((TextNode) node).getWholeText();
                int idx = text.indexOf(':');
                if (idx >= 0) {
                    split.found = true;
                    String beforeText = text.substring(0, idx);
                    String afterText = text.substring(idx + 1);
                    if (!beforeText.isEmpty()) {
                        split.before.add(new TextNode(beforeText));
                    }
                    if (!afterText.isEmpty()) {
                        split.after.add(new TextNode(afterText));
                    }
                } else {
                    split.before.add(node.clone());
                }
            } else if (node instanceof Element) {
                Element el = (Element) node;
                ColonSplit childSplit = splitAtColon(new ArrayList<>(el.childNodes()));
                if (childSplit.found) {
                    split.found = true;
                    Element beforeEl = el.shallowClone();
                    for (Node c : childSplit.before) {
                        beforeEl.appendChild(c);
                    }
                    if (beforeEl.childNodeSize() > 0) {
                        split.before.add(beforeEl);
                    }
                    Element afterEl = el.shallowClone();
                    for (Node c : childSplit.after) {
                        afterEl.appendChild(c);
                    }
                    if (afterEl.childNodeSize() > 0) {
                        split.after.add(afterEl);
                    }
                } else {
                    split.before.add(node.clone());
                }
            } else {
                split.before.add(node.clone());
            }
        }
        return split;
    }

    public byte[] getBaImage() {
        return baImage;
    }

    public void setBaImage(byte[] baImage) {
        this.baImage = baImage;
    }

    public String getFileName() {
        if (fileName == null || fileName.isEmpty()) {
            return fileName;
        }

        if (!fileName.toLowerCase().matches(".*\\.(bmp|png|jpg|jpeg|jpe)$")) {
            if (fileType != null && !fileType.isEmpty()) {
                return fileName + "." + fileType.toLowerCase();
            }
        }

        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getFileType() {
        return fileType;
    }

    public void setFileType(String fileType) {
        this.fileType = fileType;
    }

    public Double getDoubleValue() {
        return doubleValue;
    }

    public void setDoubleValue(Double doubleValue) {
        this.doubleValue = doubleValue;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public InvestigationItem getInvestigationItem() {
        return investigationItem;
    }

    public void setInvestigationItem(InvestigationItem investigationItem) {
        this.investigationItem = investigationItem;
    }

    public PatientReport getPatientReport() {
        return patientReport;
    }

    public void setPatientReport(PatientReport patientReport) {
        this.patientReport = patientReport;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        if (!(object instanceof PatientReportItemValue)) {
            return false;
        }
        PatientReportItemValue other = (PatientReportItemValue) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.PatientInvestigationItemValue[ id=" + id) + " ]";
    }

    // TODO(body: retained_name_unbound)
    public String getValue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getValue — see lower::lir's module docs");
    }

    public String getDisplayValue() {
        return getValue();
    }

    public String getCodeSystem() {
        return codeSystem;
    }

    public void setCodeSystem(String codeSystem) {
        this.codeSystem = codeSystem;
    }

    public String getCodeSystemCode() {
        return codeSystemCode;
    }

    public void setCodeSystemCode(String codeSystemCode) {
        this.codeSystemCode = codeSystemCode;
    }

    @Override
    public boolean isRetired() {
        return retired;
    }

    @Override
    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    @Override
    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    @Override
    public Date getRetiredAt() {
        return retiredAt;
    }

    @Override
    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    @Override
    public String getRetireComments() {
        return retireComments;
    }

    @Override
    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public PatientReportGroup getPatientReportGroup() {
        return patientReportGroup;
    }

    public void setPatientReportGroup(PatientReportGroup patientReportGroup) {
        this.patientReportGroup = patientReportGroup;
    }

    @Override
    public PatientReportItemValue clone() {
        PatientReportItemValue clone = new PatientReportItemValue();
        clone.setPatient(this.getPatient());
        clone.setPatientEncounter(this.getPatientEncounter());
        clone.setInvestigationItem(this.getInvestigationItem());
        clone.setPatientReport(this.getPatientReport());
        clone.setCodeSystem(this.getCodeSystem());
        clone.setCodeSystemCode(this.getCodeSystemCode());
        clone.setStrValue(this.getStrValue());
        clone.setLobValue(this.getLobValue());
        if (this.baImage != null) {
            clone.setBaImage(this.baImage.clone());
        }
        clone.setFileName(this.getFileName());
        clone.setFileType(this.getFileType());
        clone.setDoubleValue(this.getDoubleValue());
        clone.setPatientReportGroup(this.getPatientReportGroup());
        clone.setValue(this.getValue());
        clone.setDisplayValue(this.getDisplayValue());
        clone.setRetired(this.isRetired());
        clone.setRetirer(this.getRetirer());
        clone.setRetiredAt(this.getRetiredAt());
        clone.setRetireComments(this.getRetireComments());
        return clone;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public void setDisplayValue(String displayValue) {
        this.displayValue = displayValue;
    }

    public boolean isAllowToExportChart() {
        return allowToExportChart;
    }

    public void setAllowToExportChart(boolean allowToExportChart) {
        this.allowToExportChart = allowToExportChart;
    }

    private static final class MicLine {

        MicLine(List<Node> nodes, String extraClass) {
            this(nodes, extraClass, false);
        }

        MicLine(List<Node> nodes, String extraClass, boolean noSplit) {
            this.nodes = nodes;
            this.extraClass = extraClass;
            this.noSplit = noSplit;
        }
        final List<Node> nodes;
        final String extraClass;
        final boolean noSplit;
    }

    private static final class ColonSplit {
        final List<Node> before = new ArrayList<>();
        final List<Node> after = new ArrayList<>();
        boolean found;
    }
}
