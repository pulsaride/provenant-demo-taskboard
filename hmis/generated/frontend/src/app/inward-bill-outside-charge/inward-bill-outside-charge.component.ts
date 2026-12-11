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
import { ConversationContext } from '../api/conversation';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { InwardAdditionalChargeControllerApi } from '../api/inward-additional-charge-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-bill-outside-charge',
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
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of loggableInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: label -->
      <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): output bound to inwardAdditionalChargeController.current.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardAdditionalChargeController.current.patientEncounter.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardAdditionalChargeController.current.patientEncounter.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardAdditionalChargeController.current.patientEncounter.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">navigateToSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">navigateToOpdPatientProfile</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">navigateToInpatientProfile</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <button type="button" (click)="reset()" [disabled]="submitting()">Clear</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="settle()" [disabled]="submitting()">Settle</button>
      <label>Select Outside Institution</label>
      <!-- TODO(widget): p:autoComplete bound to fromInstitution not emitted: widget_attributes_unsupported (inputStyle) -->
      <!-- TODO(widget): output bound to inwardAdditionalChargeController.current.fromInstitution.name not emitted: endpoint_not_available -->
      <button type="button" (click)="clearFromInstitution()" [disabled]="submitting()">Change</button>
      <label>Bill Note</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="2"></textarea>
      <label>Item</label>
      <!-- TODO(widget): p:autoComplete bound to selectedItem not emitted: widget_attributes_unsupported (inputStyle) -->
      <label>Amount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="total" type="text" formControlName="total" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
      <label>Item Note</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="itemComment" formControlName="itemComment" class="w-100" rows="2"></textarea>
      <button type="button" (click)="addCharge()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): output bound to inwardAdditionalChargeController.current.fromInstitution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to inwardAdditionalChargeController.billItemList not emitted: table_attributes_unsupported (rowExpansion) -->
      <dialog id="dlg_outsideChargeConfigDialog">
        <header>Outside Charge Bill — Print Configuration</header>
        <div class="card">
          <div class="card-header">
            <h6 class="m-0"><i class="fas fa-file-alt"></i> Paper Format</h6>
          </div>
          <div class="card-body">
            <p class="text-muted small">Select the paper format used to print outside charge bills for this department.</p>
            <div class="mb-3">
              <label for="posPaper" class="ms-2 fw-bold">POS Paper</label>
              <input id="posPaper" type="checkbox" formControlName="posPaper" />
              <small class="form-text text-muted d-block">Thermal POS receipt format.</small>
            </div>
            <div class="mb-3">
              <label for="fiveFivePaper" class="ms-2 fw-bold">5 x 5 inch Paper (Impact / Epson)</label>
              <input id="fiveFivePaper" type="checkbox" formControlName="fiveFivePaper" />
              <small class="form-text text-muted d-block">5 inch x 5 inch format tuned for impact / dot-matrix printers.</small>
            </div>
            <div class="mb-3">
              <label for="a4Paper" class="ms-2 fw-bold">A4 Paper</label>
              <input id="a4Paper" type="checkbox" formControlName="a4Paper" />
              <small class="form-text text-muted d-block">Full-page A4 invoice format.</small>
            </div>
          </div>
        </div>
        <div class="d-flex gap-2 mt-3">
          <button type="button" (click)="savePrintConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_outsideChargeConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/inward-bill-service" [queryParams]="conversation.carried()">inward-bill-service</button>
      <!-- TODO(p:ajax event=itemSelect update=pnlPatientPreview) bound to inwardAdditionalChargeController.current.patientEncounter: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;outsideChargeConfigDialog&#39;).show();) bound to offset:17336: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;inwardAdditionalChargeController.onItemSelect&#125; update=txtAmount) bound to inwardAdditionalChargeController.selectedItem: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;inwardAdditionalChargeController.loadPrintConfig&#125; update=outsideChargeConfigForm) bound to offset:43453: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;outsideChargeConfigDialog&#39;).hide(); return false;) bound to offset:46177: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;outsideChargeConfigDialog&#39;).hide(); return false;) bound to offset:46177: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardBillOutsideChargeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    total: [0],
    itemComment: [''],
    posPaper: [false],
    fiveFivePaper: [false],
    a4Paper: [false],
  });


  protected inwardAdditionalChargeController: { itemComment: string | null; posPaper: boolean | null; fiveFivePaper: boolean | null; a4Paper: boolean | null } = { itemComment: null, posPaper: null, fiveFivePaper: null, a4Paper: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly inwardAdditionalChargeControllerApi: InwardAdditionalChargeControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-bill-outside-charge-xhtml');
    this.inwardAdditionalChargeControllerApi.getItemComment().subscribe({
      next: (value) => { this.inwardAdditionalChargeController.itemComment = value; if (value != null) { this.form.patchValue({ itemComment: value }); } },
      error: (error: unknown) => { console.error('inwardAdditionalChargeController.itemComment', error); },
    });
    this.inwardAdditionalChargeControllerApi.getPosPaper().subscribe({
      next: (value) => { this.inwardAdditionalChargeController.posPaper = value; /* TODO(read): scalar_control_not_proven: inwardAdditionalChargeController.posPaper */ },
      error: (error: unknown) => { console.error('inwardAdditionalChargeController.posPaper', error); },
    });
    this.inwardAdditionalChargeControllerApi.getFiveFivePaper().subscribe({
      next: (value) => { this.inwardAdditionalChargeController.fiveFivePaper = value; /* TODO(read): scalar_control_not_proven: inwardAdditionalChargeController.fiveFivePaper */ },
      error: (error: unknown) => { console.error('inwardAdditionalChargeController.fiveFivePaper', error); },
    });
    this.inwardAdditionalChargeControllerApi.getA4Paper().subscribe({
      next: (value) => { this.inwardAdditionalChargeController.a4Paper = value; /* TODO(read): scalar_control_not_proven: inwardAdditionalChargeController.a4Paper */ },
      error: (error: unknown) => { console.error('inwardAdditionalChargeController.a4Paper', error); },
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
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardAdditionalChargeController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_outside_charge.xhtml)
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

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_outside_charge.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_outside_charge.xhtml)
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

  protected reset(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardAdditionalChargeController.reset
    // business logic not yet extracted for reset — see eir::uir's module docs
    console.warn("reset: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardAdditionalChargeController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearFromInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardAdditionalChargeController.clearFromInstitution
    // business logic not yet extracted for clearFromInstitution — see eir::uir's module docs
    console.warn("clearFromInstitution: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addCharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardAdditionalChargeController.addCharge
    // business logic not yet extracted for addCharge — see eir::uir's module docs
    console.warn("addCharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected savePrintConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardAdditionalChargeController.savePrintConfig
    // business logic not yet extracted for savePrintConfig — see eir::uir's module docs
    console.warn("savePrintConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardAdditionalChargeController.onInstitutionChange
  }

  protected show_outsideChargeConfigDialog(): void {
    (document.getElementById('dlg_outsideChargeConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_outsideChargeConfigDialog(): void {
    (document.getElementById('dlg_outsideChargeConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
