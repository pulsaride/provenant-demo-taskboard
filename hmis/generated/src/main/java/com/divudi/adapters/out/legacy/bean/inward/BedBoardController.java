package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.InstitutionType;
import com.divudi.core.data.inward.BedStatus;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomFacilityChargeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Attribute;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.parser.Parser;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class BedBoardController implements Serializable {

    private static final Set<String> ALLOWED_SVG_TAGS = new HashSet<>(Arrays.asList(
            "svg", "g", "defs", "title", "desc", "symbol", "use",
            "rect", "circle", "ellipse", "line", "polyline", "polygon",
            "path", "text", "tspan", "tref", "textpath",
            "lineargradient", "radialgradient", "stop", "clippath",
            "pattern", "marker", "a"));

    private static final Set<String> ALLOWED_SVG_ATTRS = new HashSet<>(Arrays.asList(
            "id", "class", "style", "transform", "fill", "fill-opacity", "fill-rule",
            "stroke", "stroke-width", "stroke-opacity", "stroke-linecap",
            "stroke-linejoin", "stroke-dasharray", "opacity", "color", "display",
            "visibility", "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry",
            "width", "height", "d", "points", "viewbox", "preserveaspectratio",
            "offset", "stop-color", "stop-opacity", "gradientunits", "gradienttransform",
            "patternunits", "clip-path", "clip-rule", "marker-start", "marker-mid",
            "marker-end", "text-anchor", "dominant-baseline", "alignment-baseline",
            "font-family", "font-size", "font-weight", "font-style", "letter-spacing",
            "xmlns", "href", "xlink:href"));

    @Inject
    SessionController sessionController;

    @Inject
    BhtSummeryController bhtSummeryController;

    @Inject
    AdmissionController admissionController;

    @Autowired
    @Lazy
    DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    RoomFacilityChargeFacade roomFacilityChargeFacade;

    @Autowired
    @Lazy
    PatientRoomFacade patientRoomFacade;

    private Institution currentSite;

    private Department currentDepartment;

    private List<Department> breadcrumb = new ArrayList<>();

    private List<Department> childDepartments = new ArrayList<>();

    private List<RoomFacilityCharge> bedBoardRooms = new ArrayList<>();

    private Map<Long, BedStatus> liveBedStatusMap = new HashMap<>();

    public void initBedBoard() {
        breadcrumb = new ArrayList<>();
        currentDepartment = null;
        currentSite = findSite();
        loadCurrentLevel();
    }

    private Institution findSite() {
        // Every lookup is scoped to the logged-in institution. A Site is reached
        // through the departments owned by that institution (d.institution=:ins)
        // whose d.site points at the Site — Sites themselves are not directly
        // linked to the company, so we must go via departments.
        Institution ins = sessionController.getInstitution();
        if (ins == null) {
            return null;
        }
        Map<String, Object> params = new HashMap<>();
        params.put("type", InstitutionType.Site);
        params.put("ins", ins);

        // Prefer a Site this institution can reach that has actually been
        // configured for the bed board — i.e. it has a stored floor-plan SVG.
        String configuredJpql = "SELECT DISTINCT d.site FROM Department d "
                + "WHERE d.retired=false "
                + "AND d.inactive=false "
                + "AND d.institution=:ins "
                + "AND d.site IS NOT NULL "
                + "AND d.site.retired=false "
                + "AND d.site.institutionType=:type "
                + "AND d.site.svgParentView IS NOT NULL "
                + "ORDER BY d.site.name";
        List<Institution> configured = institutionFacade.findByJpql(configuredJpql, params);
        if (configured != null && !configured.isEmpty()) {
            return configured.get(0);
        }

        // Otherwise, prefer a Site this institution can reach that has buildings
        // (top-level departments).
        String jpql = "SELECT DISTINCT d.site FROM Department d "
                + "WHERE d.retired=false "
                + "AND d.inactive=false "
                + "AND d.institution=:ins "
                + "AND d.superDepartment IS NULL "
                + "AND d.site IS NOT NULL "
                + "AND d.site.retired=false "
                + "AND d.site.institutionType=:type "
                + "ORDER BY d.site.name";
        List<Institution> sites = institutionFacade.findByJpql(jpql, params);
        if (sites != null && !sites.isEmpty()) {
            return sites.get(0);
        }

        // Fall back to any Site institution belonging to the logged-in institution.
        String fallbackJpql = "SELECT i FROM Institution i "
                + "WHERE i.retired=false "
                + "AND i.institutionType=:type "
                + "AND i.institution=:ins "
                + "ORDER BY i.name";
        List<Institution> fallback = institutionFacade.findByJpql(fallbackJpql, params);
        if (fallback != null && !fallback.isEmpty()) {
            return fallback.get(0);
        }
        return ins;
    }

    public void drillInto(Department dept) {
        if (dept == null) {
            return;
        }
        breadcrumb.add(currentDepartment);
        currentDepartment = dept;
        loadCurrentLevel();
    }

    public void goUp() {
        if (breadcrumb.isEmpty()) {
            return;
        }
        currentDepartment = breadcrumb.remove(breadcrumb.size() - 1);
        loadCurrentLevel();
    }

    public void refresh() {
        loadCurrentLevel();
    }

    public String openBed(RoomFacilityCharge rfc) {
        if (rfc == null) {
            JsfUtil.addErrorMessage("No bed selected");
            return "";
        }
        Map<String, Object> params = new HashMap<>();
        params.put("rfc", rfc);
        List<PatientRoom> rooms = patientRoomFacade.findByJpql((("SELECT pr FROM PatientRoom pr " + "WHERE pr.retired=false AND pr.discharged=false ") + "AND pr.roomFacilityCharge=:rfc ") + "ORDER BY pr.id DESC", params);
        if (((rooms == null) || rooms.isEmpty()) || (rooms.get(0).getPatientEncounter() == null)) {
            JsfUtil.addErrorMessage("No patient is currently admitted in this bed");
            return "";
        }
        return admissionController.navigateToInpatientDashboard(rooms.get(0).getPatientEncounter());
    }

    public void loadCurrentLevel() {
        childDepartments = new ArrayList<>();
        bedBoardRooms = new ArrayList<>();
        liveBedStatusMap = new HashMap<>();

        if (currentDepartment == null) {
            // Site level: load the top-level departments (buildings) belonging to
            // the current site — i.e. linked to the site and having no parent.
            if (currentSite != null && currentSite.getId() != null) {
                Map<String, Object> params = new HashMap<>();
                params.put("siteId", currentSite.getId());
                String jpql = "SELECT d FROM Department d "
                        + "WHERE d.retired=false "
                        + "AND d.inactive=false "
                        + "AND d.superDepartment IS NULL "
                        + "AND d.site.id=:siteId "
                        + "ORDER BY d.name";
                childDepartments = departmentFacade.findByJpql(jpql, params);
            }
        } else {
            // Load child departments of the current department
            Map<String, Object> deptParams = new HashMap<>();
            deptParams.put("parent", currentDepartment);
            String deptJpql = "SELECT d FROM Department d "
                    + "WHERE d.retired=false "
                    + "AND d.inactive=false "
                    + "AND d.superDepartment=:parent "
                    + "ORDER BY d.name";
            childDepartments = departmentFacade.findByJpql(deptJpql, deptParams);

            // Load beds (RoomFacilityCharge) assigned to this department
            Map<String, Object> rfcParams = new HashMap<>();
            rfcParams.put("dept", currentDepartment);
            String rfcJpql = "SELECT rfc FROM RoomFacilityCharge rfc "
                    + "WHERE rfc.retired=false "
                    + "AND rfc.department=:dept "
                    + "ORDER BY rfc.name";
            bedBoardRooms = roomFacilityChargeFacade.findByJpql(rfcJpql, rfcParams);

            // Compute live status for each bed
            for (RoomFacilityCharge rfc : bedBoardRooms) {
                liveBedStatusMap.put(rfc.getId(), computeLiveStatus(rfc));
            }
        }
    }

    private BedStatus computeLiveStatus(RoomFacilityCharge rfc) {
        // Explicit non-Available status set on the room takes priority
        if (rfc.getRoom() != null
                && rfc.getRoom().getBedStatus() != null
                && rfc.getRoom().getBedStatus() != BedStatus.Available) {
            return rfc.getRoom().getBedStatus();
        }
        // Otherwise check for an active (undischarged) patient
        Map<String, Object> params = new HashMap<>();
        params.put("rfc", rfc);
        long count = patientRoomFacade.findLongByJpql(
                "SELECT COUNT(pr) FROM PatientRoom pr "
                + "WHERE pr.retired=false AND pr.discharged=false AND pr.roomFacilityCharge=:rfc",
                params);
        return count > 0 ? BedStatus.Occupied : BedStatus.Available;
    }

    public boolean isCanGoUp() {
        return !breadcrumb.isEmpty();
    }

    public boolean isAtSiteLevel() {
        return currentDepartment == null;
    }

    public String getCurrentLevelName() {
        if (currentDepartment != null) {
            return currentDepartment.getName();
        }
        return currentSite != null ? currentSite.getName()
                : (sessionController.getInstitution() != null
                        ? sessionController.getInstitution().getName() : "Site");
    }

    public String getCurrentSvgParentView() {
        if (currentDepartment != null) {
            return currentDepartment.getSvgParentView();
        }
        return currentSite != null ? currentSite.getSvgParentView() : null;
    }

    public String getCurrentSvgParentViewSanitized() {
        return sanitizeSvg(getCurrentSvgParentView());
    }

    public String sanitizeSvg(String svg) {
        if (svg == null || svg.isEmpty()) {
            return svg;
        }
        // Parse as XML to preserve SVG element-name casing (viewBox, clipPath…);
        // jsoup's HTML Cleaner is not suitable here (it lower-cases tags and
        // discards XML-parsed content), so walk the DOM and prune by allowlist.
        Document doc = Jsoup.parse(svg, "", Parser.xmlParser());
        doc.outputSettings()
                .syntax(Document.OutputSettings.Syntax.xml)
                .prettyPrint(false);

        List<Element> toRemove = new ArrayList<>();
        for (Element el : doc.getAllElements()) {
            if (el == doc) {
                continue;
            }
            if (!ALLOWED_SVG_TAGS.contains(el.tagName().toLowerCase())) {
                // Drops script, foreignObject, animate, set, animateTransform, …
                toRemove.add(el);
                continue;
            }
            List<String> attrsToDrop = new ArrayList<>();
            for (Attribute at : el.attributes()) {
                String key = at.getKey().toLowerCase();
                String val = at.getValue() == null ? "" : at.getValue();
                // jsoup has already decoded entities, so an entity-encoded
                // "jav&#x61;script:" is now plain "javascript:" and is caught.
                String norm = val.trim().toLowerCase().replaceAll("\\s+", "");
                if (key.startsWith("on")) {
                    attrsToDrop.add(at.getKey());
                } else if (!ALLOWED_SVG_ATTRS.contains(key)) {
                    attrsToDrop.add(at.getKey());
                } else if ((key.equals("href") || key.equals("xlink:href"))
                        && (norm.startsWith("javascript:") || norm.startsWith("data:")
                        || norm.startsWith("vbscript:"))) {
                    attrsToDrop.add(at.getKey());
                } else if (key.equals("style") && norm.contains("javascript")) {
                    attrsToDrop.add(at.getKey());
                }
            }
            for (String k : attrsToDrop) {
                el.removeAttr(k);
            }
        }
        for (Element el : toRemove) {
            el.remove();
        }
        return doc.html();
    }

    public String getBedStatusCssClass(RoomFacilityCharge rfc) {
        if (rfc == null || rfc.getId() == null) {
            return BedStatus.Available.getCssClass();
        }
        BedStatus status = liveBedStatusMap.get(rfc.getId());
        return (status != null ? status : BedStatus.Available).getCssClass();
    }

    public String getBedStatusLabel(RoomFacilityCharge rfc) {
        if (rfc == null || rfc.getId() == null) {
            return BedStatus.Available.getDisplayLabel();
        }
        BedStatus status = liveBedStatusMap.get(rfc.getId());
        return (status != null ? status : BedStatus.Available).getDisplayLabel();
    }

    public Institution getCurrentSite() {
        return currentSite;
    }

    public Department getCurrentDepartment() {
        return currentDepartment;
    }

    public List<Department> getBreadcrumb() {
        return breadcrumb;
    }

    public List<Department> getChildDepartments() {
        return childDepartments;
    }

    public List<RoomFacilityCharge> getBedBoardRooms() {
        return bedBoardRooms;
    }
}
