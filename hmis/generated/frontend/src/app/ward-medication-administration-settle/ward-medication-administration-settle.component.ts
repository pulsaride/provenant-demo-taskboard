import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { MedicationAdministrationStockSettlementControllerApi } from '../api/medication-administration-stock-settlement-controller.api';

@Component({
  selector: 'app-ward-medication-administration-settle',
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="loadPendingRecords()" [disabled]="submitting()">Refresh</button>
        <!-- TODO(widget): p:command bound to settle not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to medicationAdministrationStockSettlementController.pendingRecords not emitted: table_attributes_unsupported (column:selectionMode, selection) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataTable bound to medicationAdministrationStockSettlementController.lastSettledItems not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToSettle()" [disabled]="submitting()">Back to Pending List</button>
      }
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action process=&#64;this update=:formMedicationAdministrationSettle:panelPendingRecords) bound to medicationAdministrationStockSettlementController.loadPendingRecords: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action onclick=if (!confirm(&#39;Deduct ward stock for the selected administration records? This cannot be undone.&#39;)) &#123; return false; &#125; update=:formMedicationAdministrationSettle) bound to medicationAdministrationStockSettlementController.settle: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class WardMedicationAdministrationSettleComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly medicationAdministrationStockSettlementControllerApi: MedicationAdministrationStockSettlementControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-medication-administration-settle-xhtml');
  }

  protected loadPendingRecords(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.medicationAdministrationStockSettlementControllerApi.loadPendingRecords().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('loadPendingRecords', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSettle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.medicationAdministrationStockSettlementControllerApi.navigateToSettle().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ward-medication-administration-settle');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSettle', error);
        this.submitting.set(false);
      },
    });
  }
}
