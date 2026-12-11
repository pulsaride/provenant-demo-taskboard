import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { PharmacyReturnFromWardReceiveControllerApi } from '../api/pharmacy-return-from-ward-receive-controller.api';

@Component({
  selector: 'app-pharmacy-return-from-ward-receive',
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
        <!-- TODO(widget): p:selectBooleanCheckbox bound to completed not emitted: widget_attributes_unsupported (disabled) -->
        <button type="button" (click)="navigateBackToPendingList()" [disabled]="submitting()">Back to List</button>
        <button type="button" (click)="settle()" [disabled]="submitting()">Confirm Receipt</button>
        <label class="fw-bold">Returned From Ward</label>
        <span>{{ displayValues.name }}</span>
        <label class="fw-bold">Returned By</label>
        <span>{{ displayValues.name }}</span>
        <label class="fw-bold">Carried By</label>
        <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyReturnFromWardReceiveController.receivedBill.billItems not emitted: table_attributes_unsupported (ajax, editable) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <label class="fw-bold">Returned From Ward</label>
        <span>{{ displayValues.name }}</span>
        <label class="fw-bold">Received Into</label>
        <span>{{ displayValues.name }}</span>
        <label class="fw-bold">Received At</label>
        <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyReturnFromWardReceiveController.receivedBill.billItems not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToPendingList()" [disabled]="submitting()">Back to Pending List</button>
      }
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;pharmacyReturnFromWardReceiveController.onEditing&#125; update=returnReceiveItemTable) bound to pharmacyReturnFromWardReceiveController.receivedBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;pharmacyReturnFromWardReceiveController.onEditing&#125; update=returnReceiveItemTable) bound to pharmacyReturnFromWardReceiveController.receivedBill.billItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyReturnFromWardReceiveComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; nameWithTitle: string; createdAt: string } = { name: '', nameWithTitle: '', createdAt: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReturnFromWardReceiveController: { completed: boolean | null } = { completed: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyReturnFromWardReceiveControllerApi: PharmacyReturnFromWardReceiveControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-return-from-ward-receive-xhtml');
    this.pharmacyReturnFromWardReceiveControllerApi.getCompleted().subscribe({
      next: (value) => { this.pharmacyReturnFromWardReceiveController.completed = value; /* TODO(read): scalar_control_not_proven: pharmacyReturnFromWardReceiveController.completed */ },
      error: (error: unknown) => { console.error('pharmacyReturnFromWardReceiveController.completed', error); },
    });
  }

  protected navigateBackToPendingList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyReturnFromWardReceiveController.navigateBackToPendingList
    // business logic not yet extracted for navigateBackToPendingList — see eir::uir's module docs
    console.warn("navigateBackToPendingList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-return-from-ward-receive-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_return_from_ward_receive.xhtml)
    this.submitting.set(false);
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyReturnFromWardReceiveController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPendingList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyReturnFromWardReceiveControllerApi.navigateToPendingList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-return-from-ward-receive-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPendingList', error);
        this.submitting.set(false);
      },
    });
  }
}
