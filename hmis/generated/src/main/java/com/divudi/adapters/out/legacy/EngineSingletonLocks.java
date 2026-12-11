package com.divudi.adapters.out.legacy;

import java.lang.reflect.Method;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Callable;
import java.util.concurrent.locks.ReentrantReadWriteLock;
import org.aopalliance.aop.Advice;
import org.aopalliance.intercept.MethodInterceptor;
import org.aopalliance.intercept.MethodInvocation;
import org.springframework.aop.ClassFilter;
import org.springframework.aop.MethodMatcher;
import org.springframework.aop.Pointcut;
import org.springframework.aop.support.AbstractPointcutAdvisor;
import org.springframework.aop.support.AopUtils;
import org.springframework.aop.support.StaticMethodMatcher;
import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.context.annotation.Role;
import org.springframework.core.Ordered;
import org.springframework.stereotype.Component;
import org.springframework.util.ClassUtils;
import org.springframework.util.ReflectionUtils;

/**
 * Engine-authored (lot V2-4, RFC-042 section 4 A.5): the container-managed
 * concurrency of each admitted EJB singleton. Every business method listed
 * below takes the bean's read or write lock on entry through the proxy and
 * releases it on return; the advisor is outside the transaction advisor and
 * outside the interceptor chain, so the lock covers the commit.
 */
@Component
@Role(BeanDefinition.ROLE_INFRASTRUCTURE)
public class EngineSingletonLocks extends AbstractPointcutAdvisor {

    /**
     * Thrown where the EJB container throws {@code IllegalLoopbackException}:
     * a thread that holds only the read lock asks for the write lock.
     */
    public static final class LockUpgradeException extends IllegalStateException {
        private static final long serialVersionUID = 1L;

        public LockUpgradeException(String message) {
            super(message);
        }
    }

    /** One locked business method: bean class, name, erased parameter types, kind. */
    public static final class Row {
        private final Class<?> bean;
        private final String method;
        private final Class<?>[] parameters;
        private final boolean write;

        private Row(Class<?> bean, String method, Class<?>[] parameters, boolean write) {
            this.bean = bean;
            this.method = method;
            this.parameters = parameters;
            this.write = write;
        }
    }

    static Row read(Class<?> bean, String method, Class<?>... parameters) {
        return new Row(bean, method, parameters, false);
    }

    static Row write(Class<?> bean, String method, Class<?>... parameters) {
        return new Row(bean, method, parameters, true);
    }

    /** Sorted by bean class, method name and parameter types. */
    static List<Row> rows() {
        return List.of(
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "addToStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "addToStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, double.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "addToStock", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "addToStockHistory", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.pharmacy.Stock.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "addToStockHistory", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.pharmacy.Stock.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "addToStockHistoryInitial", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.pharmacy.Stock.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "addToStockWithoutHistory", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "availableStocks", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "deductFromStock", com.divudi.core.entity.Item.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.ItemBatch.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.ItemBatch.class, double.class, com.divudi.core.entity.Department.class, boolean.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, double.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "deductFromStockWithoutHistory", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "fetchIssueRateMargins", com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getAmpFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getAmpp", com.divudi.core.entity.pharmacy.Amp.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getAmpp", com.divudi.core.entity.pharmacy.Amp.class, double.class, com.divudi.core.entity.pharmacy.MeasurementUnit.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getAmppFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getBillFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getBillItemFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getBillNumberBean"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getCategoryFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getItemBatch", java.util.Date.class, double.class, double.class, com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getItemBatch", java.util.Date.class, java.lang.String.class, com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getItemBatchFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getItemFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getItemsDistributorsFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getLastPurchaseRate", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getLastPurchaseRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getLastPurchaseRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class, boolean.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getLastPurchaseRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getLastRetailRate", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getLastRetailRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getLastRetailRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class, boolean.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getLastRetailRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getMaximumPurchasePriceChange"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getMaximumRetailPriceChange"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getMeasurementUnitFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getOrderingQty", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getPharmaceuticalBillItemFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getPharmaceuticalCategoryByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getPharmaceuticalCategoryByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getPharmaceuticalItemCategoryFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getPurchaseRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getRetailRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getSaleRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockByPurchaseValue", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockByPurchaseValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockByPurchaseValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockByPurchaseValue", com.divudi.core.entity.pharmacy.ItemBatch.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockByQty", com.divudi.core.entity.Item.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockHistoryFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockQty", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockQty", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockQty", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockQty", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockQty", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStockQty", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStocksFromIemBatch", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStoreItemCategoryByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStoreItemCategoryByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getStoreItemCategoryFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getUnitByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getUnitByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getUserStockContainerFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getUserStockFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVmp", com.divudi.core.entity.pharmacy.Vtm.class, double.class, com.divudi.core.entity.pharmacy.MeasurementUnit.class, com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVmpFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVmpp", com.divudi.core.entity.pharmacy.Ampp.class, com.divudi.core.entity.pharmacy.MeasurementUnit.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVmpp", com.divudi.core.entity.pharmacy.Vmp.class, double.class, com.divudi.core.entity.pharmacy.MeasurementUnit.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVmppFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVtmByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVtmByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVtmFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getVtmsVmpsFacade"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getWholesaleRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "getWholesaleRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "isStockAvailable", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.WebUser.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "reAddToStock", com.divudi.core.entity.Bill.class, com.divudi.core.entity.WebUser.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "reSetPurchaseRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "reSetRetailRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "readdStockForIssueBills", com.divudi.core.entity.PreBill.class, com.divudi.core.entity.WebUser.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "recordPrice"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "removeUserStock", com.divudi.core.entity.pharmacy.UserStock.class, com.divudi.core.entity.WebUser.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "resetStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "retireUserStock", com.divudi.core.entity.pharmacy.UserStockContainer.class, com.divudi.core.entity.WebUser.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "retiredAllUserStockContainer", com.divudi.core.entity.WebUser.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "saveUserStock", com.divudi.core.entity.BillItem.class, com.divudi.core.entity.WebUser.class, com.divudi.core.entity.pharmacy.UserStockContainer.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "saveUserStockContainer", com.divudi.core.entity.pharmacy.UserStockContainer.class, com.divudi.core.entity.WebUser.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setAmpFacade", com.divudi.adapters.out.legacy.core.facade.AmpFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setAmppFacade", com.divudi.adapters.out.legacy.core.facade.AmppFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setBillFacade", com.divudi.adapters.out.legacy.core.facade.BillFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setBillItemFacade", com.divudi.adapters.out.legacy.core.facade.BillItemFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setBillNumberBean", com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setCategoryFacade", com.divudi.adapters.out.legacy.core.facade.CategoryFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setItemBatchFacade", com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setItemFacade", com.divudi.adapters.out.legacy.core.facade.ItemFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setItemsDistributorsFacade", com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setMaximumGrnPriceChange"),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setMeasurementUnitFacade", com.divudi.adapters.out.legacy.core.facade.MeasurementUnitFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setPharmaceuticalBillItemFacade", com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setPharmaceuticalItemCategoryFacade", com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemCategoryFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setPurchaseRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setPurchaseRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setRetailRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setRetailRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setSaleRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setSaleRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setStockFacade", com.divudi.adapters.out.legacy.core.facade.StockFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setStockHistoryFacade", com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setStoreItemCategoryFacade", com.divudi.adapters.out.legacy.core.facade.StoreItemCategoryFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setUserStockContainerFacade", com.divudi.adapters.out.legacy.core.facade.UserStockContainerFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setUserStockFacade", com.divudi.adapters.out.legacy.core.facade.UserStockFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setVmpFacade", com.divudi.adapters.out.legacy.core.facade.VmpFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setVmppFacade", com.divudi.adapters.out.legacy.core.facade.VmppFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setVtmFacade", com.divudi.adapters.out.legacy.core.facade.VtmFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setVtmsVmpsFacade", com.divudi.adapters.out.legacy.core.facade.VirtualProductIngredientFacade.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setWholesaleRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "setWholesaleRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.bean.store.StoreBean.class, "updateUserStock", com.divudi.core.entity.pharmacy.UserStock.class, double.class),
                write(com.divudi.adapters.out.legacy.core.monitoring.StockVerificationMetrics.class, "logDatabaseInfo", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.core.monitoring.StockVerificationMetrics.class, "logSystemInfo", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "bookingIdGenerator", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Bill.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "cashierSettlementBillNumberGeneratorYearlyWithPrefixDeptInsYearCount", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "cashierSettlementBillNumberGeneratorYearlyWithPrefixInsDeptYearCount", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "cashierSettlementBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "cashierSettlementInsIdGeneratorYearlyWithPrefixInsYearCountInstitutionWide", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "checkBillNumberDeptId", com.divudi.core.entity.Department.class, com.divudi.core.entity.Bill.class, com.divudi.domain.core.data.BillType.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "computeNextFinalBillVersionSerial", com.divudi.core.entity.PatientEncounter.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBatchBillNumberGeneratorYearlyForInpatientAndOpdServices", com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGenerator", com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGenerator", com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGenerator", com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, java.util.List.class, com.divudi.domain.core.data.BillClassType.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorInNewTransaction", com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearly", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearly", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class, com.divudi.core.data.PaymentMethod.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearly", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class, com.divudi.core.entity.inward.AdmissionType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearly", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearly", com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearly", com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearly", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearlyByFromDepartmentAndToDepartment", com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearlyInNewTransaction", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearlyWithPrefixInsYearCount", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentIndividualBillNumberGeneratorYearlyForInpatientAndOpdServices", com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentInwardPaymentBillNumberGenerator", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class, com.divudi.core.entity.inward.AdmissionType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "departmentRequestNumberGeneratorYearly", com.divudi.core.entity.Department.class, com.divudi.domain.core.data.RequestType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYear", com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYear", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYear", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.core.data.PaymentMethod.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYear", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYear", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class, com.divudi.core.data.PaymentMethod.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYear", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYear", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYearInstitutionOnly", com.divudi.core.entity.Institution.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYearOpdAndInpatientServiceBatchBills", com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberForYearSingleNumber", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastBillNumberSynchronizedForOpdAndInpatientBatchBillForYear", com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastRequestNumberForYear", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.RequestType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchLastdepartmentIndividualBillNumberGeneratorYearlyForInpatientAndOpdServices", com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchNextAdmissionNumber", com.divudi.core.entity.inward.AdmissionType.class, com.divudi.core.entity.Institution.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchNextSerialForYear", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class, com.divudi.core.entity.inward.AdmissionType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchNextSerialForYearInstitutionYearlyOnly", com.divudi.core.entity.Institution.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchNextSerialForYearInstitutionYearlyOnly", com.divudi.core.entity.Institution.class, com.divudi.core.data.BillTypeAtomic.class, com.divudi.core.entity.inward.AdmissionType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchNextSerialForYearOpdAndInpatientServiceBatchBills", com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchNextSerialForYearSingleNumber", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchNextVoucherNumber", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class, java.lang.Long.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "fetchPaymentSchemeCount", com.divudi.core.entity.PaymentScheme.class, com.divudi.domain.core.data.BillType.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateBillNumber", com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateBillNumber", com.divudi.core.entity.Institution.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpd", com.divudi.core.entity.Category.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpd", com.divudi.core.entity.Category.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpd", com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpd", com.divudi.core.entity.Department.class, com.divudi.core.entity.Category.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpd", com.divudi.core.entity.Department.class, com.divudi.core.entity.Category.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpd", com.divudi.core.entity.Department.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpd", com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpdBatchBillPre", com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyBillNumberForOpdBatchBillPre", com.divudi.core.entity.Department.class, com.divudi.core.entity.Category.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyTokenNumber", com.divudi.core.entity.Department.class, com.divudi.core.entity.Category.class, com.divudi.core.entity.Staff.class, com.divudi.domain.core.data.TokenType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "generateDailyTokenNumberCounterWise", com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class, com.divudi.core.entity.Category.class, com.divudi.core.entity.Staff.class, com.divudi.domain.core.data.TokenType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "getBillFacade"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "getDepFacade"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "getInsFacade"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "getItemFacade"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "getPatientFacade"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGenerator", com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGenerator", com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class, com.divudi.core.entity.inward.AdmissionType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class, com.divudi.core.entity.inward.AdmissionType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGenerator", com.divudi.core.entity.Institution.class, java.util.List.class, com.divudi.domain.core.data.BillClassType.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorByPayment", com.divudi.core.entity.Department.class, com.divudi.core.entity.Bill.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorByPayment", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Bill.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorInNewTransaction", com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorInNewTransaction", com.divudi.core.entity.Institution.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillClassType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorWithReference", com.divudi.core.entity.Department.class, com.divudi.core.entity.Bill.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorWithReference", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Bill.class, com.divudi.domain.core.data.BillType.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorYearly", com.divudi.core.entity.Institution.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorYearly", com.divudi.core.entity.Institution.class, com.divudi.core.data.BillTypeAtomic.class, com.divudi.core.entity.inward.AdmissionType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorYearlyWithPrefixInsYearCount", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide", com.divudi.core.entity.Department.class, com.divudi.core.data.BillTypeAtomic.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionChannelBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Bill.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "institutionInwardPaymentBillNumberGenerator", com.divudi.core.entity.Institution.class, com.divudi.core.data.BillTypeAtomic.class, com.divudi.core.entity.inward.AdmissionType.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "inventoryItemSerialNumberGenerater", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "inventoryItemSerialNumberGeneraterForYear", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "isYearInBhtText"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "itemCodeExistsInPharmacyOrStoreItems", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "patientCodeGenerator"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "peekNextAdmissionNumber", com.divudi.core.entity.inward.AdmissionType.class, com.divudi.core.entity.Institution.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "pharmacyItemNumberGenerator"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "resetAdmissionNumber", com.divudi.core.entity.inward.AdmissionType.class, com.divudi.core.entity.Institution.class, boolean.class, java.lang.Long.class, java.lang.Long.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "resetAdmissionNumberRecord", com.divudi.core.entity.inward.AdmissionNumber.class, java.lang.Long.class, java.lang.Long.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "returnAdmissionNumber", com.divudi.core.entity.inward.AdmissionType.class, com.divudi.core.entity.Institution.class, boolean.class, long.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "returnAdmissionNumber", com.divudi.core.entity.inward.AdmissionType.class, com.divudi.core.entity.Institution.class, boolean.class, long.class, java.lang.Integer.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "serialNumberGenerater", com.divudi.core.entity.Institution.class, com.divudi.core.entity.Department.class, com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "setBillFacade", com.divudi.adapters.out.legacy.core.facade.BillFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "setDepFacade", com.divudi.adapters.out.legacy.core.facade.DepartmentFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "setInsFacade", com.divudi.adapters.out.legacy.core.facade.InstitutionFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "setItemFacade", com.divudi.adapters.out.legacy.core.facade.ItemFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "setPatientFacade", com.divudi.adapters.out.legacy.core.facade.PatientFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "storeInventryItemNumberGenerator"),
                write(com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class, "storeItemNumberGenerator"),
                write(com.divudi.adapters.out.legacy.ejb.MrnGenerator.class, "generateMrn", com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.MrnGenerator.class, "isMrnAutoGenerationEnabled"),
                write(com.divudi.adapters.out.legacy.ejb.NumberGenerator.class, "fetchLastAppointmentNumberForYear", com.divudi.core.entity.Institution.class, com.divudi.domain.core.data.AppointmentType.class),
                write(com.divudi.adapters.out.legacy.ejb.NumberGenerator.class, "inwardAppointmentNumberGeneratorYearly", com.divudi.core.entity.Institution.class, com.divudi.domain.core.data.AppointmentType.class),
                write(com.divudi.adapters.out.legacy.ejb.OptimizedPharmacyBean.class, "calculateStockQuantitiesBatch", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.OptimizedPharmacyBean.class, "deductFromStockBatch", java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.OptimizedPharmacyBean.class, "deductFromStockOptimized", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.OptimizedPharmacyBean.class, "getPharmacyBean"),
                write(com.divudi.adapters.out.legacy.ejb.OptimizedPharmacyBean.class, "getStockFacade"),
                write(com.divudi.adapters.out.legacy.ejb.OptimizedPharmacyBean.class, "setPharmacyBean", com.divudi.adapters.out.legacy.ejb.PharmacyBean.class),
                write(com.divudi.adapters.out.legacy.ejb.OptimizedPharmacyBean.class, "setStockFacade", com.divudi.adapters.out.legacy.core.facade.StockFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "addToStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "addToStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, double.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "addToStock", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "addToStockForCosting", com.divudi.core.entity.BillItem.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "addToStockHistory", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.pharmacy.Stock.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "addToStockHistory", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.pharmacy.Stock.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "addToStockHistoryForCosting", com.divudi.core.entity.BillItem.class, com.divudi.core.entity.pharmacy.Stock.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "addToStockWithoutHistory", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "availableStocks", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "calculateIssueQuantity", com.divudi.core.entity.clinical.Prescription.class, com.divudi.core.entity.pharmacy.Amp.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "createPreBillForRetailSaleCancellation", com.divudi.core.entity.Bill.class, com.divudi.core.entity.WebUser.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "deductFromStock", com.divudi.core.entity.Item.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.ItemBatch.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.ItemBatch.class, double.class, com.divudi.core.entity.Department.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.ItemBatch.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, double.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "deductFromStock", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "deductFromStockWithoutHistory", com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "deductPorterStockForIssueCancellation", com.divudi.core.entity.Bill.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "depleteStockForQty", java.util.List.class, double.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "fetchIssueRateMargins", com.divudi.core.entity.Department.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "findAmpsForAtm", com.divudi.core.entity.pharmacy.Atm.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "findAmpsForVmp", com.divudi.core.entity.pharmacy.Vmp.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "findAmpsForVmpsBatch", java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "findAmpsForVtm", com.divudi.core.entity.pharmacy.Vtm.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getAmpFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getAmpp", com.divudi.core.entity.pharmacy.Amp.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getAmpp", com.divudi.core.entity.pharmacy.Amp.class, double.class, com.divudi.core.entity.pharmacy.MeasurementUnit.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getAmppFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getBatchStockQty", com.divudi.core.entity.pharmacy.ItemBatch.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getBatchStockQty", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getBatchStockQty", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getBatchStockQty", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Staff.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getBillFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getBillItemFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getBillNumberBean"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getBulkStockAvailability", java.util.List.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getCategoryFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getItemBatch", java.util.Date.class, double.class, double.class, com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getItemBatch", java.util.Date.class, java.lang.String.class, com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getItemBatchFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getItemFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getItemStockQty", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getItemStockQty", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getItemStockQty", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getItemsDistributorsFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastCostRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastCostRateByBillItemFinanceDetails", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastPurchaseItem", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastPurchaseItem", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastPurchaseRate", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastPurchaseRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastPurchaseRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastPurchaseRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastPurchaseRateByBillItemFinanceDetails", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastPurchaseRateByPharmaceuticalBillItem", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastRatesForItem", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastRetailRate", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastRetailRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastRetailRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastRetailRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastRetailRateByBillItemFinanceDetails", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getLastRetailRateByPharmaceuticalBillItem", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getMaximumPurchasePriceChange"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getMaximumRetailPriceChange"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getMeasurementUnitFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getOrderingQty", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getPharmaceuticalBillItemFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getPharmaceuticalCategoryByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getPharmaceuticalCategoryByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getPharmaceuticalItemCategoryFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getPharmaceuticalItemTypeByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getPharmaceuticalItemTypeByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getPurchaseRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getRawStockListForAmp", com.divudi.core.entity.pharmacy.Amp.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getRetailRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getSaleRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByCostValue", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByCostValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByCostValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByPurchaseValue", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByPurchaseValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByPurchaseValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByPurchaseValue", com.divudi.core.entity.pharmacy.ItemBatch.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByQty", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByQty", com.divudi.core.entity.Item.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByQty", com.divudi.core.entity.pharmacy.Amp.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByQty", com.divudi.core.entity.pharmacy.Vmp.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByRetailSaleValue", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByRetailSaleValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockByRetailSaleValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Institution.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockHistoryFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockWithoutPurchaseValue", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStockWithoutPurchaseValue", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStocksForItemBatch", com.divudi.core.entity.pharmacy.ItemBatch.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStocksFromIemBatch", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStoreItemCategoryByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStoreItemCategoryByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getStoreItemCategoryFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getUnitByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getUnitByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVirtualProductIngredientFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVmp", com.divudi.core.entity.pharmacy.Vtm.class, double.class, com.divudi.core.entity.pharmacy.MeasurementUnit.class, com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVmpFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVmpp", com.divudi.core.entity.pharmacy.Ampp.class, com.divudi.core.entity.pharmacy.MeasurementUnit.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVmpp", com.divudi.core.entity.pharmacy.Vmp.class, double.class, com.divudi.core.entity.pharmacy.MeasurementUnit.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVmppFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVtmByName", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVtmByName", java.lang.String.class, boolean.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getVtmFacade"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getWholesaleRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "getWholesaleRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "isInsufficientStockForReturn", java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "isReturingMoreThanPurchased", java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "isReturnQuantityExceedingAvailableStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "porterStockShortfallForIssueCancellation", com.divudi.core.entity.Bill.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "reAddToStock", com.divudi.core.entity.Bill.class, com.divudi.core.entity.WebUser.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "reSetPurchaseRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "reSetRetailRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "readdStockForIssueBills", com.divudi.core.entity.PreBill.class, com.divudi.core.entity.WebUser.class, com.divudi.core.entity.Department.class, com.divudi.domain.core.data.BillNumberSuffix.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "recordPrice"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "resetStaffStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.pharmacy.Stock.class, double.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "resetStock", com.divudi.core.entity.pharmacy.PharmaceuticalBillItem.class, com.divudi.core.entity.pharmacy.Stock.class, double.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "resolveAmps", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "resolveAmps", com.divudi.core.entity.Item.class, java.util.Map.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "resolveSubstituteAmps", com.divudi.core.entity.Item.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setAmpFacade", com.divudi.adapters.out.legacy.core.facade.AmpFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setAmppFacade", com.divudi.adapters.out.legacy.core.facade.AmppFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setBillFacade", com.divudi.adapters.out.legacy.core.facade.BillFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setBillItemFacade", com.divudi.adapters.out.legacy.core.facade.BillItemFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setBillNumberBean", com.divudi.adapters.out.legacy.ejb.BillNumberGenerator.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setCategoryFacade", com.divudi.adapters.out.legacy.core.facade.CategoryFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setItemBatchFacade", com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setItemFacade", com.divudi.adapters.out.legacy.core.facade.ItemFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setItemsDistributorsFacade", com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setMaximumGrnPriceChange"),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setMeasurementUnitFacade", com.divudi.adapters.out.legacy.core.facade.MeasurementUnitFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setPharmaceuticalBillItemFacade", com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setPharmaceuticalItemCategoryFacade", com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemCategoryFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setPurchaseRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setPurchaseRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setRetailRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setRetailRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setSaleRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setSaleRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setStockFacade", com.divudi.adapters.out.legacy.core.facade.StockFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setStockHistoryFacade", com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setStoreItemCategoryFacade", com.divudi.adapters.out.legacy.core.facade.StoreItemCategoryFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setVirtualProductIngredientFacade", com.divudi.adapters.out.legacy.core.facade.VirtualProductIngredientFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setVmpFacade", com.divudi.adapters.out.legacy.core.facade.VmpFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setVmppFacade", com.divudi.adapters.out.legacy.core.facade.VmppFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setVtmFacade", com.divudi.adapters.out.legacy.core.facade.VtmFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setWholesaleRate", com.divudi.core.entity.Item.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.PharmacyBean.class, "setWholesaleRate", com.divudi.core.entity.pharmacy.ItemBatch.class, com.divudi.core.entity.Department.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "createBillSession", com.divudi.core.entity.BillItem.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "getBillSessionFacade"),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "getBillSessions", com.divudi.core.entity.Item.class, java.util.Date.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "getBillSessionsByCat", com.divudi.core.entity.Category.class, java.util.Date.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "getBillSessionsByItem", com.divudi.core.entity.Item.class, java.util.Date.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "getNextAvailableReservedNumber", com.divudi.core.entity.channel.SessionInstance.class, java.util.List.class, java.lang.Integer.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "getNextNonReservedSerialNumber", com.divudi.core.entity.channel.SessionInstance.class, java.util.List.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "getSessionNumber", com.divudi.core.entity.ServiceSession.class, java.util.Date.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "getSessionNumber", com.divudi.core.entity.ServiceSession.class, java.util.Date.class, com.divudi.core.entity.BillSession.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "setBillSessionFacade", com.divudi.adapters.out.legacy.core.facade.BillSessionFacade.class),
                write(com.divudi.adapters.out.legacy.ejb.ServiceSessionBean.class, "stringNumbersToInts", java.lang.String.class, com.divudi.core.entity.ServiceSession.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "createBillSession", com.divudi.core.entity.BillItem.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "getBillSessionFacade"),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "getBillSessions", com.divudi.core.entity.Item.class, java.util.Date.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "getBillSessionsByCat", com.divudi.core.entity.Category.class, java.util.Date.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "getBillSessionsByItem", com.divudi.core.entity.Item.class, java.util.Date.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "getNextAvailableReservedNumber", com.divudi.core.entity.channel.SessionInstance.class, java.util.List.class, java.lang.Integer.class, boolean.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "getNextNonReservedSerialNumber", com.divudi.core.entity.channel.SessionInstance.class, java.util.List.class, boolean.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "getSessionNumber", com.divudi.core.entity.ServiceSession.class, java.util.Date.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "getSessionNumber", com.divudi.core.entity.ServiceSession.class, java.util.Date.class, com.divudi.core.entity.BillSession.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "setBillSessionFacade", com.divudi.adapters.out.legacy.core.facade.BillSessionFacade.class),
                write(com.divudi.adapters.out.legacy.service.ClinicService.class, "stringNumbersToInts", java.lang.String.class, com.divudi.core.entity.ServiceSession.class),
                write(com.divudi.adapters.out.legacy.service.DatabaseMigrationService.class, "isMigrationPending"),
                write(com.divudi.adapters.out.legacy.service.DatabaseMigrationService.class, "markMigrationComplete"),
                write(com.divudi.adapters.out.legacy.service.DatabaseMigrationService.class, "markMigrationNotNecessary"),
                write(com.divudi.adapters.out.legacy.service.DatabaseMigrationService.class, "readStoredDdlVersion"),
                write(com.divudi.adapters.out.legacy.service.SerialNumberGeneratorService.class, "fetchLastSerialNumberForDayUsingBill", com.divudi.core.entity.Department.class, com.divudi.core.entity.BillItem.class),
                write(com.divudi.adapters.out.legacy.service.SerialNumberGeneratorService.class, "fetchLastSerialNumberForDayUsingCategory", com.divudi.core.entity.Department.class, com.divudi.core.entity.BillItem.class),
                write(com.divudi.adapters.out.legacy.service.SerialNumberGeneratorService.class, "fetchLastSerialNumberForDayUsingDoctor", com.divudi.core.entity.Department.class, com.divudi.core.entity.BillItem.class),
                write(com.divudi.adapters.out.legacy.service.SerialNumberGeneratorService.class, "fetchLastSerialNumberForDayUsingItem", com.divudi.core.entity.Department.class, com.divudi.core.entity.BillItem.class),
                write(com.divudi.adapters.out.legacy.service.SerialNumberGeneratorService.class, "fetchLastSerialNumberForDayUsingItemDeDepartment", com.divudi.core.entity.Department.class, com.divudi.core.entity.BillItem.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.ApprovalProgressTracker.class, "complete", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.ApprovalProgressTracker.class, "fail", java.lang.String.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.ApprovalProgressTracker.class, "get", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.ApprovalProgressTracker.class, "start", java.lang.String.class, int.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.ApprovalProgressTracker.class, "step", java.lang.String.class, int.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.StockCountGenerationTracker.class, "complete", java.lang.String.class, com.divudi.core.entity.Bill.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.StockCountGenerationTracker.class, "fail", java.lang.String.class, java.lang.String.class),
                read(com.divudi.adapters.out.legacy.service.pharmacy.StockCountGenerationTracker.class, "get", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.StockCountGenerationTracker.class, "remove", java.lang.String.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.StockCountGenerationTracker.class, "start", java.lang.String.class, int.class, java.lang.String.class),
                write(com.divudi.adapters.out.legacy.service.pharmacy.StockCountGenerationTracker.class, "updateProgress", java.lang.String.class, int.class, java.lang.String.class),
                read(com.divudi.adapters.out.legacy.service.sap.SapTokenService.class, "getBaseUrl"),
                write(com.divudi.adapters.out.legacy.service.sap.SapTokenService.class, "getBearerToken"),
                write(com.divudi.adapters.out.legacy.service.sap.SapTokenService.class, "invalidate"),
                read(com.divudi.adapters.out.legacy.service.sap.SapTokenService.class, "isEnabled"));
    }

    /** The classes of the carried timer rows that take a lock (lot V2-9, RFC-042 section 9). */
    static List<Class<?>> timerBeans() {
        return List.of();
    }

    /** Lookup only: bean class, then method, then whether the lock is the write lock. */
    private final Map<Class<?>, Map<Method, Boolean>> table = new HashMap<>();
    private final Map<Class<?>, ReentrantReadWriteLock> locks = new HashMap<>();
    private final Pointcut pointcut;
    private final Advice advice;

    public EngineSingletonLocks() {
        setOrder(Ordered.LOWEST_PRECEDENCE - 2);
        for (Row row : rows()) {
            Method method = ReflectionUtils.findMethod(row.bean, row.method, row.parameters);
            if (method == null || !method.getDeclaringClass().equals(row.bean)) {
                throw new IllegalStateException("singleton lock row names no method: "
                        + row.bean.getName() + "#" + row.method);
            }
            Map<Method, Boolean> byMethod = table.computeIfAbsent(row.bean, k -> new HashMap<>());
            if (byMethod.put(method, row.write) != null) {
                throw new IllegalStateException("singleton lock row listed twice: "
                        + row.bean.getName() + "#" + row.method);
            }
            locks.computeIfAbsent(row.bean, k -> new ReentrantReadWriteLock());
        }
        for (Class<?> bean : timerBeans()) {
            locks.computeIfAbsent(bean, k -> new ReentrantReadWriteLock());
        }
        ClassFilter classes = type -> table.containsKey(ClassUtils.getUserClass(type));
        MethodMatcher methods = new StaticMethodMatcher() {
            @Override
            public boolean matches(Method method, Class<?> targetClass) {
                return kindOf(method, targetClass) != null;
            }
        };
        this.pointcut = new Pointcut() {
            @Override
            public ClassFilter getClassFilter() {
                return classes;
            }

            @Override
            public MethodMatcher getMethodMatcher() {
                return methods;
            }
        };
        this.advice = (MethodInterceptor) this::invoke;
    }

    @Override
    public Pointcut getPointcut() {
        return pointcut;
    }

    @Override
    public Advice getAdvice() {
        return advice;
    }

    private Boolean kindOf(Method method, Class<?> targetClass) {
        Class<?> user = ClassUtils.getUserClass(targetClass);
        Map<Method, Boolean> byMethod = table.get(user);
        if (byMethod == null) {
            return null;
        }
        return byMethod.get(AopUtils.getMostSpecificMethod(method, user));
    }

    /**
     * Lot V2-9 (RFC-042 section 9): runs {@code body} under the read or write lock of {@code bean}, with the
     * loopback check of a business method. {@code EngineTimers} calls it around a timer callback, outside the
     * callback's transaction, as the advisor is outside the transaction advisor.
     */
    <T> T callLocked(Class<?> bean, boolean write, Callable<T> body) throws Exception {
        ReentrantReadWriteLock lock = locks.get(bean);
        if (lock == null) {
            throw new IllegalStateException("no singleton lock for " + bean.getName());
        }
        if (write) {
            if (lock.getReadHoldCount() > 0 && !lock.isWriteLockedByCurrentThread()) {
                throw new LockUpgradeException("write lock asked while holding only the read lock: "
                        + bean.getName());
            }
            lock.writeLock().lock();
            try {
                return body.call();
            } finally {
                lock.writeLock().unlock();
            }
        }
        lock.readLock().lock();
        try {
            return body.call();
        } finally {
            lock.readLock().unlock();
        }
    }

    private Object invoke(MethodInvocation invocation) throws Throwable {
        Object target = invocation.getThis();
        Class<?> user = ClassUtils.getUserClass(target == null ? invocation.getMethod().getDeclaringClass() : target.getClass());
        Boolean write = kindOf(invocation.getMethod(), user);
        ReentrantReadWriteLock lock = locks.get(user);
        if (write == null || lock == null) {
            return invocation.proceed();
        }
        if (write) {
            if (lock.getReadHoldCount() > 0 && !lock.isWriteLockedByCurrentThread()) {
                throw new LockUpgradeException("write lock asked while holding only the read lock: "
                        + user.getName() + "#" + invocation.getMethod().getName());
            }
            lock.writeLock().lock();
            try {
                return invocation.proceed();
            } finally {
                lock.writeLock().unlock();
            }
        }
        lock.readLock().lock();
        try {
            return invocation.proceed();
        } finally {
            lock.readLock().unlock();
        }
    }
}
