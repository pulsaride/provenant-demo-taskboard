import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { AdmissionControllerPendingAppointmentConversionView } from '../api/models';

@Component({
  selector: 'app-appointment-deposit-conversion',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <div class="ui-messages ui-widget" aria-live="polite" id="pageMessages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(widget): output bound to admissionController.current.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to admissionController.current.bhtNo not emitted: endpoint_not_available -->
      <button type="button" class="ui-button-info ui-button-outlined" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <span>{{ admissionController.pendingAppointmentConversion?.bill?.deptId }}</span>
      <span>{{ admissionController.pendingAppointmentConversion?.bill?.billDate }}</span>
      <span>{{ admissionController.pendingAppointmentConversion?.bill?.paymentMethod }}</span>
      <span>{{ admissionController.pendingAppointmentConversion?.bill?.total }}</span>
      <button type="button" (click)="convertAppointmentDepositToInwardDeposit()" [disabled]="submitting()">Convert to Inward Deposit</button>
      <dialog id="dlg_inwardPaymentConfigDialog">
        <header>Inward Payment Bill Printer Configuration</header>
        <div class="card config-section">
          <div class="card-header"><i class="fas fa-file-alt me-2"></i> Paper Format Settings </div>
          <div class="card-body">
            <div class="mb-3">
              <label for="inwardPaymentPosPaper" class="ms-2">POS Paper</label>
              <input id="inwardPaymentPosPaper" type="checkbox" formControlName="inwardPaymentPosPaper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentFiveFivePaper" class="ms-2">5×5 Paper</label>
              <input id="inwardPaymentFiveFivePaper" type="checkbox" formControlName="inwardPaymentFiveFivePaper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentFiveFiveCustom3Paper" class="ms-2">5×5 Custom 3 Paper</label>
              <input id="inwardPaymentFiveFiveCustom3Paper" type="checkbox" formControlName="inwardPaymentFiveFiveCustom3Paper" />
            </div>
            <div class="mb-3">
              <label for="inwardPaymentA4Paper" class="ms-2">A4 Paper</label>
              <input id="inwardPaymentA4Paper" type="checkbox" formControlName="inwardPaymentA4Paper" />
            </div>
          </div>
        </div>
        <div class="d-flex gap-2 mt-3">
          <button type="button" (click)="saveInwardPaymentConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_inwardPaymentConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).show();) bound to offset:7975: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).show();) bound to offset:11288: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=inwardPaymentConfigForm) bound to offset:14455: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).hide(); return false;) bound to offset:16968: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardPaymentConfigDialog&#39;).hide(); return false;) bound to offset:16968: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class AppointmentDepositConversionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    inwardPaymentPosPaper: [false],
    inwardPaymentFiveFivePaper: [false],
    inwardPaymentFiveFiveCustom3Paper: [false],
    inwardPaymentA4Paper: [false],
  });


  protected admissionController: { pendingAppointmentConversion: AdmissionControllerPendingAppointmentConversionView | null } = { pendingAppointmentConversion: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-appointment-deposit-conversion-xhtml');
    this.admissionControllerApi.getPendingAppointmentConversion().subscribe({
      next: (value) => { this.admissionController.pendingAppointmentConversion = value;  },
      error: (error: unknown) => { console.error('admissionController.pendingAppointmentConversion', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/appointment_deposit_conversion.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected convertAppointmentDepositToInwardDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.convertAppointmentDepositToInwardDeposit().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('convertAppointmentDepositToInwardDeposit', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveInwardPaymentConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveInwardPaymentConfig
    // business logic not yet extracted for saveInwardPaymentConfig — see eir::uir's module docs
    console.warn("saveInwardPaymentConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_inwardPaymentConfigDialog(): void {
    (document.getElementById('dlg_inwardPaymentConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_inwardPaymentConfigDialog(): void {
    (document.getElementById('dlg_inwardPaymentConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
