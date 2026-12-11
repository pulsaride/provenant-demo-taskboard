package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.emr.DataUploadController;
import com.divudi.domain.core.data.CssFontStyle;
import com.divudi.domain.core.data.CssTextAlign;
import com.divudi.domain.core.data.CssTextDecoration;
import com.divudi.domain.core.data.CssVerticalAlign;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.InvestigationItemValueType;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationItem;
import com.divudi.adapters.out.legacy.core.facade.InvestigationItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ReportItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.IOException;
import java.io.InputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.CellValue;
import org.apache.poi.ss.usermodel.CreationHelper;
import org.apache.poi.ss.usermodel.FormulaEvaluator;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(field: ui_component_library_type_not_emitted: downloadingExcel: StreamedContent)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class LabReportExportImportController implements Serializable {

    public LabReportExportImportController() {
    }

    @Autowired
    @Lazy
    InvestigationItemFacade investigationItemFacade;

    @Autowired
    @Lazy
    ReportItemFacade reportItemFacade;

    @Inject
    InvestigationItemController investigationItemController;

    @Inject
    private DataUploadController dataUploadController;

    @Inject
    SessionController sessionController;

    @Inject
    EnumController enumController;

    private Investigation current;

    private List<InvestigationItem> successItems;

    private List<InvestigationItem> uploadedSuccessItems;

    private List<InvestigationItem> uploadedRejectedItems;
    // TODO(methods_dropped_legacy_signature: export, exportInvestigationItemsToExcel, getFile, setFile, getDownloadingExcel, setDownloadingExcel)

    public List<InvestigationItem> fillInvestigationComporentItems(Investigation investigation) {
        List<InvestigationItem> investigationComporent = new ArrayList<>();
        if ((investigation == null) || (investigation.getId() == null)) {
            return investigationComporent;
        }
        List<InvestigationItemType> l = new ArrayList<>();
        l.add(InvestigationItemType.Label);
        l.add(InvestigationItemType.Value);
        l.add(InvestigationItemType.Flag);
        l.add(InvestigationItemType.Calculation);
        l.add(InvestigationItemType.Css);
        l.add(InvestigationItemType.Html);
        l.add(InvestigationItemType.DynamicLabel);
        l.add(InvestigationItemType.Investigation);
        l.add(InvestigationItemType.AntibioticList);
        l.add(InvestigationItemType.Template);
        l.add(InvestigationItemType.Barcode);
        l.add(InvestigationItemType.BarcodeVertical);
        l.add(InvestigationItemType.Image);
        l.add(InvestigationItemType.ReportImage);
        investigationComporent = listInvestigationItemsFilteredByItemTypes(investigation, l);
        return investigationComporent;
    }

    public List<InvestigationItem> listInvestigationItemsFilteredByItemTypes(Investigation ix, List<InvestigationItemType> types) {
        List<InvestigationItem> tis = new ArrayList<>();
        if (ix != null) {
            String temSql;
            temSql = ((("SELECT i FROM InvestigationItem i " + " where i.retired=false ") + " and i.item=:item ") + " and i.ixItemType in :types ") + " order by i.riTop, i.riLeft";
            Map m = new HashMap();
            m.put("item", ix);
            m.put("types", types);
            tis = investigationItemFacade.findByJpql(temSql, m);
        }
        return tis;
    }

    // export() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void importFormat() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for importFormat — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void makeNull() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeNull — see lower::lir's module docs");
    }

    private String defaultIfNullOrEmpty(String value, String defaultValue) {
        return (value == null || value.trim().isEmpty()) ? defaultValue : value;
    }

    // exportInvestigationItemsToExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retained_name_unbound)
    private List<Item> readAndUploadReportItemFromExcel(InputStream inputStream) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readAndUploadReportItemFromExcel — see lower::lir's module docs");
    }

    public Investigation getCurrent() {
        return current;
    }

    public void setCurrent(Investigation current) {
        this.current = current;
    }

    public List<InvestigationItem> getSuccessItems() {
        return successItems;
    }

    public void setSuccessItems(List<InvestigationItem> successItems) {
        this.successItems = successItems;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public List<InvestigationItem> getUploadedSuccessItems() {
        return uploadedSuccessItems;
    }

    public void setUploadedSuccessItems(List<InvestigationItem> uploadedSuccessItems) {
        this.uploadedSuccessItems = uploadedSuccessItems;
    }

    public List<InvestigationItem> getUploadedRejectedItems() {
        return uploadedRejectedItems;
    }

    public void setUploadedRejectedItems(List<InvestigationItem> uploadedRejectedItems) {
        this.uploadedRejectedItems = uploadedRejectedItems;
    }

    public DataUploadController getDataUploadController() {
        return dataUploadController;
    }

    public void setDataUploadController(DataUploadController dataUploadController) {
        this.dataUploadController = dataUploadController;
    }

    // getDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // setDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.
}
