import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientDepositControllerApi } from '../api/patient-deposit-controller.api';

@Component({
  selector: 'app-patient-deposit-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): output bound to patientDepositSearchController.selectedBill.deptId not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToNewPatientDepositCancel()" [disabled]="submitting()">To Cancel <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to selectedBill not emitted: widget_not_proven -->
      <button type="button" (click)="clearDataForPatientDeposit()" [disabled]="submitting()">New Patient Deposit Bill</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Profile <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <dialog id="dlg_patientDepositReprintConfigDialog">
        <header>Patient Deposit Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header"> Patient Deposit Receipt Paper Settings </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="patientDepositPosPaper" class="ms-2">POS/5.5 inch Paper Format</label>
                  <input id="patientDepositPosPaper" type="checkbox" formControlName="patientDepositPosPaper" />
                  <small class="form-text text-muted d-block">Standard 5.5 inch thermal receipt format (Default)</small>
                </div>
                <div class="mb-3">
                  <label for="patientDepositA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="patientDepositA4Paper" type="checkbox" formControlName="patientDepositA4Paper" />
                  <small class="form-text text-muted d-block">A4 size paper format for detailed receipts</small>
                </div>
                <div class="mb-3">
                  <label for="patientDepositCustomPaper" class="ms-2">Custom Paper Format</label>
                  <input id="patientDepositCustomPaper" type="checkbox" formControlName="patientDepositCustomPaper" />
                  <small class="form-text text-muted d-block">Custom format for special printing requirements</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="patientDepositReprintConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="savePatientDepositConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_patientDepositReprintConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/patient-deposit-receive">patient-deposit-receive</button>
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;patientDepositReprintConfigDialog&#39;).show();) bound to offset:1794: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=patientDepositReprintConfigForm) bound to offset:7115: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;patientDepositReprintConfigDialog&#39;).hide(); return false;) bound to offset:11116: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;patientDepositReprintConfigDialog&#39;).hide(); return false;) bound to offset:11116: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PatientDepositBillReprintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    patientDepositPosPaper: [false],
    patientDepositA4Paper: [false],
    patientDepositCustomPaper: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientDepositControllerApi: PatientDepositControllerApi,
  ) {}

  protected navigateToNewPatientDepositCancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/patient_deposit/view/patient_deposit_bill_reprint.xhtml)
    this.patientDepositControllerApi.navigateToNewPatientDepositCancel().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToNewPatientDepositCancel', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearDataForPatientDeposit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientDepositController.clearDataForPatientDeposit
    // business logic not yet extracted for clearDataForPatientDeposit — see eir::uir's module docs
    console.warn("clearDataForPatientDeposit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/patient_deposit/view/patient_deposit_bill_reprint.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected savePatientDepositConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.savePatientDepositConfig
    // business logic not yet extracted for savePatientDepositConfig — see eir::uir's module docs
    console.warn("savePatientDepositConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_patientDepositReprintConfigDialog(): void {
    (document.getElementById('dlg_patientDepositReprintConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_patientDepositReprintConfigDialog(): void {
    (document.getElementById('dlg_patientDepositReprintConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
