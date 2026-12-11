import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationItemControllerApi } from '../api/investigation-item-controller.api';
import { PatientReportControllerApi } from '../api/patient-report-controller.api';
import { PatientReportControllerSendSmsRequest } from '../api/models';

@Component({
  selector: 'app-lab-administration',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Lab Administration </span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-3" id="first-column">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAddInvestigationForLab()" [disabled]="submitting()">Add New Investigation </button>
                <button type="button" (click)="navigateToListInvestigation()" [disabled]="submitting()">Investigation List</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListInvestigation()" [disabled]="submitting()">Report Format Names</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="smsNumber" type="text" formControlName="smsNumber" />
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="smsMessage" type="text" formControlName="smsMessage" />
                <button type="button" (click)="sendSms()" [disabled]="submitting()">Send Message</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="listAllIxs()" [disabled]="submitting()">Report Samples</button>
                <button type="button" (click)="navigateToAddInvestigationForLabForExport()" [disabled]="submitting()">To Export</button>
                <button type="button" (click)="toUploadJsonToCreateAnInvestigation()" [disabled]="submitting()">Upload Investigations</button>
              </div>
              <div id="second-column" class="col-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/investigation-speciman">investigation-speciman</button>
      <button type="button" routerLink="/report-samples">report-samples</button>
      <button type="button" routerLink="/setup">setup</button>
      <!-- TODO(p:ajax event=tabChange process=panel) bound to offset:703: ajax_owner_not_emitted -->
    </form>
  `,
})
export class LabAdministrationComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    smsNumber: [''],
    smsMessage: [''],
  });


  protected patientReportController: { smsNumber: string | null; smsMessage: string | null } = { smsNumber: null, smsMessage: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly investigationItemControllerApi: InvestigationItemControllerApi,
    private readonly patientReportControllerApi: PatientReportControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/investigation_category" unresolved: target_view_not_captured (source: src/main/webapp/lab/administration.xhtml@2056)
  // TODO(nav): outcome "/lab/investigation_tube" unresolved: target_view_not_captured (source: src/main/webapp/lab/administration.xhtml@2373)
  // TODO(nav): outcome "/lab/machine" unresolved: target_view_not_captured (source: src/main/webapp/lab/administration.xhtml@2522)
  // TODO(nav): outcome "/lab/analyzer_test" unresolved: target_view_not_captured (source: src/main/webapp/lab/administration.xhtml@2653)
  // TODO(nav): outcome "/lab/sample_component" unresolved: target_view_not_captured (source: src/main/webapp/lab/administration.xhtml@2795)
  // TODO(nav): outcome "/lab/report_format_category" unresolved: target_view_not_captured (source: src/main/webapp/lab/administration.xhtml@3819)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-administration-xhtml');
    this.patientReportControllerApi.getSmsNumber().subscribe({
      next: (value) => { this.patientReportController.smsNumber = value; if (value != null) { this.form.patchValue({ smsNumber: value }); } },
      error: (error: unknown) => { console.error('patientReportController.smsNumber', error); },
    });
    this.patientReportControllerApi.getSmsMessage().subscribe({
      next: (value) => { this.patientReportController.smsMessage = value; if (value != null) { this.form.patchValue({ smsMessage: value }); } },
      error: (error: unknown) => { console.error('patientReportController.smsMessage', error); },
    });
  }

  protected navigateToAddInvestigationForLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToAddInvestigationForLab().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-lims-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInvestigationForLab', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToListInvestigation().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lims-investigation-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendSms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { smsMessage: this.form.getRawValue().smsMessage, smsNumber: this.form.getRawValue().smsNumber } as unknown as PatientReportControllerSendSmsRequest;
    this.patientReportControllerApi.sendSms(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendSms', error);
        this.submitting.set(false);
      },
    });
  }

  protected listAllIxs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.listAllIxs().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listAllIxs', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddInvestigationForLabForExport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToAddInvestigationForLabForExport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-list-for-export');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInvestigationForLabForExport', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadJsonToCreateAnInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationItemControllerApi.toUploadJsonToCreateAnInvestigation().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-investigation-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadJsonToCreateAnInvestigation', error);
        this.submitting.set(false);
      },
    });
  }
}
