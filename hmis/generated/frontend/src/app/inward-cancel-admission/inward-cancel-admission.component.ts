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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { BhtEditControllerApi } from '../api/bht-edit-controller.api';

@Component({
  selector: 'app-inward-cancel-admission',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                <div><i class="fas fa-ban fa-lg text-danger me-3"></i>&ngsp;<label class="fw-bold text-danger">Cancel Admission</label><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to bhtEditController.current.bhtNo not emitted: endpoint_not_available --><!-- TODO(widget): output bound to bhtEditController.current.patient.person.nameWithTitle not emitted: endpoint_not_available --> </div>
                <div>
                  <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                  <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Patient</label>
      <!-- TODO(widget): output bound to bhtEditController.current.patient.person.nameWithTitle not emitted: endpoint_not_available -->
            <label>BHT No</label>
      <!-- TODO(widget): output bound to bhtEditController.current.bhtNo not emitted: endpoint_not_available -->
            <label>Date of Admission</label>
      <!-- TODO(widget): output bound to bhtEditController.current.dateOfAdmission not emitted: endpoint_not_available -->
            <label>Consultant</label>
      <!-- TODO(widget): output bound to bhtEditController.current.referringConsultant.person.nameWithTitle not emitted: endpoint_not_available -->
            <label>Payment Method</label>
      <!-- TODO(widget): output bound to bhtEditController.current.paymentMethod not emitted: endpoint_not_available -->
            <label>Status</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="comment" formControlName="comment" class="w-100" placeholder="Enter reason for cancellation..." rows="4"></textarea>
            <button type="button" (click)="cancelBht()" [disabled]="submitting()">Cancel Admission</button>
          </div>
        </div>
      }
    </form>
  `,
})
export class InwardCancelAdmissionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected bhtEditController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtEditControllerApi: BhtEditControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-cancel-admission-xhtml');
    this.bhtEditControllerApi.getComment().subscribe({
      next: (value) => { this.bhtEditController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('bhtEditController.comment', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_cancel_admission.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelBht(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_cancel_admission.xhtml)
    const body: string = this.form.getRawValue().comment;
    this.bhtEditControllerApi.cancelBht(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelBht', error);
        this.submitting.set(false);
      },
    });
  }
}
