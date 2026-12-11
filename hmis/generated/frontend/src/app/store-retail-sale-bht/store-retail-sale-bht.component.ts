import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { StoreSaleBhtControllerApi } from '../api/store-sale-bht-controller.api';

@Component({
  selector: 'app-store-retail-sale-bht',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): command_text_not_carried -->
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <label>Type Patient Name or BHT</label>
        <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
        <button type="button" (click)="settleStoreBhtIssue()" [disabled]="submitting()">settleStoreBhtIssue</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="calculateAllRates()" [disabled]="submitting()">calculateAllRates</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="newSaleBill()" [disabled]="submitting()">New Store BHT Issue Bill</button>
        <!-- TODO(widget): p:autoComplete bound to stock not emitted: entity_converter_not_proven:source_shape (accesskey, maxResults, queryDelay, scrollHeight) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty" type="text" formControlName="qty" placeholder="Quantity" />
        <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete -->
        <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to storeSaleBhtController.preBill.billItems not emitted: table_attributes_unsupported (ajax, editable, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="newSaleBill()" [disabled]="submitting()">New Issue Bill</button>
      }
      <!-- TODO(p:ajax event=focus process=acStock) bound to storeSaleBhtController.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;storeSaleBhtController.handleSelect&#125; update=focusQty) bound to storeSaleBhtController.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;storeSaleBhtController.calculateBillItemListner&#125; process=acStock txtQty) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=blur listener=#&#123;storeSaleBhtController.calculateBillItemListner&#125; process=acStock txtQty) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:commandButton accesskey=a class= event=action process=&#64;this acStock txtQty update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtQty&#39;,view).clientId&#125; acStock focusItem ) bound to storeSaleBhtController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;storeSaleBhtController.onEdit&#125;) bound to storeSaleBhtController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;storeSaleBhtController.onEdit&#125;) bound to storeSaleBhtController.preBill.billItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreRetailSaleBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
  });


  protected storeSaleBhtController: { qty: number | null } = { qty: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly storeSaleBhtControllerApi: StoreSaleBhtControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_retail_sale_bht.xhtml@829)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_retail_sale_bht.xhtml@17921)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_retail_sale_bht.xhtml@18208)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-retail-sale-bht-xhtml');
    this.storeSaleBhtControllerApi.getQty().subscribe({
      next: (value) => { this.storeSaleBhtController.qty = value; /* TODO(read): scalar_control_not_proven: storeSaleBhtController.qty */ },
      error: (error: unknown) => { console.error('storeSaleBhtController.qty', error); },
    });
  }

  protected settleStoreBhtIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeSaleBhtController.settleStoreBhtIssue
    // business logic not yet extracted for settleStoreBhtIssue — see eir::uir's module docs
    console.warn("settleStoreBhtIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calculateAllRates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeSaleBhtController.calculateAllRates
    // business logic not yet extracted for calculateAllRates — see eir::uir's module docs
    console.warn("calculateAllRates: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected newSaleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeSaleBhtController.newSaleBill
    // business logic not yet extracted for newSaleBill — see eir::uir's module docs
    console.warn("newSaleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeSaleBhtController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
