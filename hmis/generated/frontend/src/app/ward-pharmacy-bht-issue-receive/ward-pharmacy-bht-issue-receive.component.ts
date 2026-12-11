import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { WardPharmacyBhtIssueReceiveControllerApi } from '../api/ward-pharmacy-bht-issue-receive-controller.api';

@Component({
  selector: 'app-ward-pharmacy-bht-issue-receive',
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
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <button type="button" (click)="navigateBackToPendingList()" [disabled]="submitting()">Back to List</button>
      <button type="button" (click)="settle()" [disabled]="submitting()">Confirm Receipt</button>
      <label class="fw-bold">BHT No</label>
      <span>{{ displayValues.bhtNo }}</span>
      <label class="fw-bold">Patient</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label class="fw-bold">Issued From</label>
      <span>{{ displayValues.name }}</span>
      <label class="fw-bold">Carried By</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <!-- TODO(widget): p:dataTable bound to wardPharmacyBhtIssueReceiveController.receivedBill.billItems not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateBackToPendingList()" [disabled]="submitting()">Back to Pending List</button>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <dialog id="dlg_bhtIssueReceiveConfigDialog">
        <header>BHT Issue Receive Printer Configuration</header>
        <div class="mb-3">
          <label for="bhtIssueReceiveReceiptA4" class="ms-2">A4 Paper</label>
          <input id="bhtIssueReceiveReceiptA4" type="checkbox" formControlName="bhtIssueReceiveReceiptA4" />
        </div>
        <div class="mb-3">
          <label for="bhtIssueReceiveReceiptPos" class="ms-2">POS Paper</label>
          <input id="bhtIssueReceiveReceiptPos" type="checkbox" formControlName="bhtIssueReceiveReceiptPos" />
        </div>
        <div class="mb-3">
          <label for="bhtIssueReceiveReceiptFiveFive" class="ms-2">5 x 5 Paper</label>
          <input id="bhtIssueReceiveReceiptFiveFive" type="checkbox" formControlName="bhtIssueReceiveReceiptFiveFive" />
        </div>
        <div class="ui-messages ui-widget" aria-live="polite">
          @for (message of facesMessages.list(); track $index) {
            <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
              <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
            </div>
          }
        </div>
        <div class="d-flex gap-2">
          <button type="button" (click)="saveConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_bhtIssueReceiveConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;bhtIssueReceiveConfigDialog&#39;).show();) bound to offset:8624: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=bhtIssueReceiveConfigForm) bound to offset:10870: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;bhtIssueReceiveConfigDialog&#39;).hide(); return false;) bound to offset:13000: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;bhtIssueReceiveConfigDialog&#39;).hide(); return false;) bound to offset:13000: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class WardPharmacyBhtIssueReceiveComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { bhtNo: string; nameWithTitle: string; name: string } = { bhtNo: '', nameWithTitle: '', name: '' };
  protected readonly form = this.fb.nonNullable.group({
    bhtIssueReceiveReceiptA4: [false],
    bhtIssueReceiveReceiptPos: [false],
    bhtIssueReceiveReceiptFiveFive: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly wardPharmacyBhtIssueReceiveControllerApi: WardPharmacyBhtIssueReceiveControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/ward/ward_pharmacy_bht_issue_receive.xhtml@9107)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-pharmacy-bht-issue-receive-xhtml');
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue_receive.xhtml)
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

  protected navigateBackToPendingList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/ward/ward_pharmacy_bht_issue_receive.xhtml)
    this.wardPharmacyBhtIssueReceiveControllerApi.navigateBackToPendingList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateBackToPendingList', error);
        this.submitting.set(false);
      },
    });
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.wardPharmacyBhtIssueReceiveControllerApi.settle().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('settle', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_bhtIssueReceiveConfigDialog(): void {
    (document.getElementById('dlg_bhtIssueReceiveConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_bhtIssueReceiveConfigDialog(): void {
    (document.getElementById('dlg_bhtIssueReceiveConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
