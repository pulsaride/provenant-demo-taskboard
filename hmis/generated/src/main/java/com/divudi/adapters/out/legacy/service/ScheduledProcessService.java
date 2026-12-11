package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.HistoricalRecordType;
import com.divudi.domain.core.data.ScheduledFrequency;
import com.divudi.adapters.out.legacy.core.data.StockValueRow;
import com.divudi.domain.core.data.dto.ArchiveResult;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.HistoricalRecord;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.ScheduledProcessConfiguration;
import com.divudi.adapters.out.legacy.core.facade.ScheduledProcessConfigurationFacade;
import com.divudi.adapters.out.legacy.service.HistoricalRecordService;
import com.divudi.adapters.out.legacy.service.StockService;
import com.divudi.adapters.out.legacy.service.archival.StockHistoryArchivalService;
import java.util.Calendar;
import java.util.Date;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: itemBatchArchivalService: target_not_managed)
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ScheduledProcessService {

    private static final Logger LOGGER = Logger.getLogger(ScheduledProcessService.class.getName());

    @Autowired
    @Lazy
    private ScheduledProcessConfigurationFacade configFacade;

    @Autowired
    @Lazy
    private HistoricalRecordService historicalRecordService;

    @Autowired
    @Lazy
    private StockService stockService;

    @Autowired
    @Lazy
    private StockHistoryArchivalService stockHistoryArchivalService;

    private final ConfigOptionApplicationController configOptionController;

    public ScheduledProcessService(ConfigOptionApplicationController configOptionController) {
        this.configOptionController = configOptionController;
    }

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    public void executeScheduledProcess(ScheduledProcessConfiguration config) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeScheduledProcess — see lower::lir's module docs");
    }

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    public void executeScheduledProcessManual(ScheduledProcessConfiguration config) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeScheduledProcessManual — see lower::lir's module docs");
    }

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    public void executeScheduledProcessManual(ScheduledProcessConfiguration config, boolean runNext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeScheduledProcessManual — see lower::lir's module docs");
    }

    private void recordPharmacyStockValues(ScheduledProcessConfiguration config) {
        if (config == null) {
            return;
        }
        Institution ins = config.getInstitution();
        Department dep = config.getDepartment();
        Institution site = config.getSite();
        if (dep != null) {
            site = dep.getSite();
            if (ins == null) {
                ins = dep.getInstitution();
            }
        }

        StockValueRow values = stockService.calculateStockValues(ins, site, dep);

        createHistoricalRecord(HistoricalRecordType.PHARMACY_STOCK_VALUE_PURCHASE_RATE,
                values != null ? values.getPurchaseValue() : 0.0,
                ins, site, dep);

        createHistoricalRecord(HistoricalRecordType.PHARMACY_STOCK_VALUE_RETAIL_RATE,
                values != null ? values.getRetailValue() : 0.0,
                ins, site, dep);

        createHistoricalRecord(HistoricalRecordType.PHARMACY_STOCK_VALUE_COST_RATE,
                values != null ? values.getCostValue() : 0.0,
                ins, site, dep);
    }

    private void createHistoricalRecord(HistoricalRecordType type, Double value, Institution institution, Institution site, Department department) {
        HistoricalRecord hr = new HistoricalRecord();
        hr.setHistoricalRecordType(type);
        hr.setInstitution(institution);
        hr.setSite(site);
        hr.setDepartment(department);
        hr.setRecordDate(new Date());
        hr.setRecordDateTime(new Date());
        hr.setRecordValue(value);
        historicalRecordService.createHistoricalRecord(hr);
    }

    // TODO(body: retention_calls_stubbed_member:archiveOldItemBatchRecords)
    private void processScheduledTask(ScheduledProcessConfiguration config) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processScheduledTask — see lower::lir's module docs");
    }

    private void archiveOldStockHistoryRecords() {
        int retentionDays = sanitisePositive(configOptionController.getIntegerValueByKey(
                "StockHistory Archive - Retention Days", 730), 730);
        int batchSize = sanitisePositive(configOptionController.getIntegerValueByKey(
                "StockHistory Archive - Batch Size", 2000), 2000);
        int maxBatches = sanitisePositive(configOptionController.getIntegerValueByKey(
                "StockHistory Archive - Max Batches Per Run", 50), 50);

        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DATE, -retentionDays);
        Date cutoff = cal.getTime();

        try {
            ArchiveResult result = stockHistoryArchivalService.archive(cutoff, batchSize, maxBatches, false);
            LOGGER.log(Level.INFO,
                    "StockHistory archive run: cutoff={0}, archived={1}, batches={2}, durationMs={3}, message={4}",
                    new Object[]{cutoff, result.getArchivedCount(), result.getBatchesRun(),
                            result.getDurationMillis(), result.getMessage()});
        } catch (Exception ex) {
            LOGGER.log(Level.SEVERE, "StockHistory archive run failed", ex);
            // Rethrow so executeScheduledProcess() does not mark
            // lastProcessCompleted=true when the archive actually failed.
            throw new RuntimeException("StockHistory archive run failed", ex);
        }
    }

    // TODO(body: retention_calls_stubbed_member:itemBatchArchivalService)
    private void archiveOldItemBatchRecords() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for archiveOldItemBatchRecords — see lower::lir's module docs");
    }

    private static int sanitisePositive(Integer raw, int fallback) {
        return (raw == null || raw <= 0) ? fallback : raw;
    }

    public Date calculateNextSupposedAt(ScheduledFrequency frequency, Date from) {
        Calendar cal = Calendar.getInstance();
        if (from != null) {
            cal.setTime(from);
        }
        switch (frequency) {
            case Hourly:
                cal.add(Calendar.HOUR_OF_DAY, 1);
                break;
            case Midnight:
                cal.add(Calendar.DATE, 1);
                cal.set(Calendar.HOUR_OF_DAY, 0);
                cal.set(Calendar.MINUTE, 0);
                cal.set(Calendar.SECOND, 0);
                cal.set(Calendar.MILLISECOND, 0);
                break;
            case WeekEnd:
                while (cal.get(Calendar.DAY_OF_WEEK) != Calendar.SATURDAY) {
                    cal.add(Calendar.DATE, 1);
                }
                cal.set(Calendar.HOUR_OF_DAY, 0);
                cal.set(Calendar.MINUTE, 0);
                cal.set(Calendar.SECOND, 0);
                cal.set(Calendar.MILLISECOND, 0);
                break;
            case MonthEnd:
                // Move to the last day of the next month from the provided date
                cal.add(Calendar.MONTH, 1); // jump to same day next month (handles month length overflow)
                cal.set(Calendar.DAY_OF_MONTH, 1); // first day of that month
                cal.add(Calendar.MONTH, 1); // move to first day of the following month
                cal.add(Calendar.DAY_OF_MONTH, -1); // step back one day -> last day of next month
                cal.set(Calendar.HOUR_OF_DAY, 0);
                cal.set(Calendar.MINUTE, 0);
                cal.set(Calendar.SECOND, 0);
                cal.set(Calendar.MILLISECOND, 0);
                break;
            case YearEnd:
                cal.add(Calendar.YEAR, 1);
                cal.set(Calendar.MONTH, Calendar.DECEMBER);
                cal.set(Calendar.DAY_OF_MONTH, 31);
                cal.set(Calendar.HOUR_OF_DAY, 0);
                cal.set(Calendar.MINUTE, 0);
                cal.set(Calendar.SECOND, 0);
                cal.set(Calendar.MILLISECOND, 0);
                break;
            default:
                cal.add(Calendar.HOUR_OF_DAY, 1);
        }
        return cal.getTime();
    }
}
