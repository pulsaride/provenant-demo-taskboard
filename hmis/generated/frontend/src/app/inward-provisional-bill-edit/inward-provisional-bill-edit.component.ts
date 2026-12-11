import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';

@Component({
  selector: 'app-inward-provisional-bill-edit',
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
      <button type="button" (click)="refreshBill()" [disabled]="submitting()">Refresh</button>
      <!-- TODO(widget): call bound to inwardSearch.saveProvisionalBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to bhtSummeryController.settleProvisionalBill not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <dialog id="dlg_chargesList">
        <header>Inward Charges List</header>
        <button type="button" (click)="hide_chargesList()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <label>Bill No</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Total</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.grantTotal }}</span>
      <label class="mt-2">Discount</label>
      <label class="mx-2 mt-2">:</label>
      <!-- TODO(widget): p:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="mx-2 mt-2">:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="discountCommentText" formControlName="discountCommentText" maxlength="500" placeholder="Reason / approved by" rows="2" title="Reason for the discount or who approved it"></textarea>
      <label>Net Total</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Paid Amount</label>
      <label class="mx-2">:</label>
      <label>Due </label>
      <label class="mx-2">:</label>
      <label class="mt-2">Credit Limit</label>
      <button type="button" (click)="edit()" [disabled]="submitting()">edit</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <label class="mx-2 mt-2">:</label>
      <!-- TODO(widget): p:inputText bound to creditLimit not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showZeroInwardChargeCategoryTypes" type="checkbox" formControlName="showZeroInwardChargeCategoryTypes" />
      <label for="showZeroInwardChargeCategoryTypes">Show Other Categories</label>
      <!-- TODO(widget-attributes): attributes bound to showZeroInwardChargeCategoryTypes not reproduced: class, label -->
      <!-- TODO(widget): p:dataTable bound to inwardSearch.bill.billItems not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
      <!-- TODO(widget): ui:repeat bound to inwardSearch.bill.billItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.pharmacyItems not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <button type="button" routerLink="/inward-cancel-bill-provisional">inward-cancel-bill-provisional</button>
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this update=&#64;all) bound to inwardSearch.refreshBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;chargesList&#39;).show();) bound to offset:5498: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;inwardSearch.updateTotal()&#125; process=&#64;this provisionalDiscountComment update=&#64;all) bound to inwardSearch.bill.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=&#64;all) bound to showZeroInwardChargeCategoryTypes: ajax_update_search_expression:&#64;all -->
      <!-- TODO(p:ajax event=change listener=#&#123;inwardSearch.updateTotal()&#125; process=&#64;this update=&#64;all) bound to bip.adjustedValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;inwardSearch.updateProTotal(bip)&#125; process=&#64;this update=&#64;all) bound to offset:21590: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardProvisionalBillEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; grantTotal: number; netTotal: number } = { deptId: '', grantTotal: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    discountCommentText: [''],
    showZeroInwardChargeCategoryTypes: [false],
  });


  protected inwardSearch: { showZeroInwardChargeCategoryTypes: boolean | null } = { showZeroInwardChargeCategoryTypes: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method settleProvisionalBill(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_provisional_bill_edit.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-provisional-bill-edit-xhtml');
    this.inwardSearchApi.getShowZeroInwardChargeCategoryTypes().subscribe({
      next: (value) => { this.inwardSearch.showZeroInwardChargeCategoryTypes = value; /* TODO(read): scalar_control_not_proven: inwardSearch.showZeroInwardChargeCategoryTypes */ },
      error: (error: unknown) => { console.error('inwardSearch.showZeroInwardChargeCategoryTypes', error); },
    });
  }

  protected refreshBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardSearch.refreshBill
    // business logic not yet extracted for refreshBill — see eir::uir's module docs
    console.warn("refreshBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_provisional_bill_edit.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected edit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardSearch.edit
    // business logic not yet extracted for edit — see eir::uir's module docs
    console.warn("edit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_chargesList(): void {
    (document.getElementById('dlg_chargesList') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_chargesList(): void {
    (document.getElementById('dlg_chargesList') as HTMLDialogElement | null)?.close();
  }
}
