import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';
import { PharmacySaleForCashierControllerApi } from '../api/pharmacy-sale-for-cashier-controller.api';
import { PreReturnControllerApi } from '../api/pre-return-controller.api';
import { SaleReturnControllerApi } from '../api/sale-return-controller.api';

@Component({
  selector: 'app-pharmacy-reprint-bill-sale',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToPharmacyRetailSale()" [disabled]="submitting()">New Sale</button>
      <button type="button" (click)="navigateToPharmacyBillForCashier()" [disabled]="submitting()">New Sale for cashier</button>
      <button type="button" (click)="navigateToCancelPharmacyRetailSale()" [disabled]="submitting()">To Cancel</button>
      <button type="button" (click)="navigateToReturnRetailSaleItemsOnly()" [disabled]="submitting()">Return Items</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToReturnItemsAndPaymentsForPharmacyRetailSale()" [disabled]="submitting()">Return Items &amp; Refund</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
      <dialog id="dlg_PrintLables">
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="billItem" formControlName="billItem">
          <!-- TODO(options): not emitted: literal_value_type_unproven -->
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
      <!-- TODO(widget): call bound to pharmacySaleController.enableLabelPrint not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_PrintLables()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:onShow -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      <button type="button" routerLink="/pharmacy-pharmacy-search-sale-bill">pharmacy-pharmacy-search-sale-bill</button>
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;retailSaleConfigDialog&#39;).show();) bound to offset:1257: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;retailSaleConfigDialog&#39;).show();) bound to offset:1257: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-success mx-1 event=action oncomplete=PF(&#39;PrintLables&#39;).show()) bound to offset:8179: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=group update=printLabelSectionAfterSettle) bound to billItem: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=retailSaleConfigForm) bound to offset:14466: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;retailSaleConfigDialog&#39;).hide(); return false;) bound to offset:21746: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;retailSaleConfigDialog&#39;).hide(); return false;) bound to offset:21746: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReprintBillSaleComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billItem: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
    private readonly pharmacySaleForCashierControllerApi: PharmacySaleForCashierControllerApi,
    private readonly preReturnControllerApi: PreReturnControllerApi,
    private readonly saleReturnControllerApi: SaleReturnControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-reprint-bill-sale-xhtml');
  }

  protected navigateToPharmacyRetailSale(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): argument_type_unproven: pharmacySaleController.navigateToPharmacyRetailSale
    // business logic not yet extracted for navigateToPharmacyRetailSale — see eir::uir's module docs
    console.warn("navigateToPharmacyRetailSale: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale?faces-redirect=true" -> /pharmacy-bill-retail-sale; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPharmacyBillForCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleForCashierControllerApi.navigateToPharmacyBillForCashier().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-bill-retail-sale-for-cashier');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmacyBillForCashier', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCancelPharmacyRetailSale(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_cancel_bill_retail?faces-redirect=true" -> /pharmacy-cancel-bill-retail; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale.xhtml)
    this.pharmacyBillSearchApi.navigateToCancelPharmacyRetailSale().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCancelPharmacyRetailSale', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReturnRetailSaleItemsOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_return_pre?faces-redirect=true" -> /pharmacy-bill-return-pre; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale.xhtml)
    this.preReturnControllerApi.navigateToReturnRetailSaleItemsOnly().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReturnRetailSaleItemsOnly', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReturnItemsAndPaymentsForPharmacyRetailSale(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_return_retail?faces-redirect=true" -> /pharmacy-bill-return-retail; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale.xhtml)
    this.saleReturnControllerApi.navigateToReturnItemsAndPaymentsForPharmacyRetailSale().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReturnItemsAndPaymentsForPharmacyRetailSale', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_PrintLables(): void {
    (document.getElementById('dlg_PrintLables') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_PrintLables(): void {
    (document.getElementById('dlg_PrintLables') as HTMLDialogElement | null)?.close();
  }
}
