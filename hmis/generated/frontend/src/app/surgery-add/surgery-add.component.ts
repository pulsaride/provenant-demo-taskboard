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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { SurgeryBillControllerApi } from '../api/surgery-bill-controller.api';

@Component({
  selector: 'app-surgery-add',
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
      <label class="mx-2">Type Patient Name or BHT : </label>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <span>{{ displayValues.bhtNo }}</span>
      <button type="button" (click)="navigateToSurgeryListFromAdmissionProfile()" [disabled]="submitting()">Surgery List</button>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <label>Name</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to surgeryBillController.surgeryBill.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <label>Gender</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to surgeryBillController.surgeryBill.patientEncounter.patient.person.sex not emitted: endpoint_not_available -->
      <label>Age</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to surgeryBillController.surgeryBill.patientEncounter.patient.person.ageAsString not emitted: endpoint_not_available -->
      <label>Mobile No.</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to surgeryBillController.surgeryBill.patientEncounter.patient.person.mobile not emitted: endpoint_not_available -->
      <label>Phone No.</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to surgeryBillController.surgeryBill.patientEncounter.patient.person.phone not emitted: endpoint_not_available -->
      <label>NIC</label>
      <label class="mx-2">:</label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:source_shape (inputStyle) -->
      <button type="button" (click)="checkBeforeSave()" [disabled]="submitting()">Add New Surgery</button>
      <dialog id="dlg_dlgDupConfirm">
        <header>⚠ Duplicate Surgery Warning</header>
        <button type="button" (click)="saveConfirmed()" [disabled]="submitting()">Yes, Add Duplicate Surgery</button>
        <button type="button" (click)="hide_dlgDupConfirm()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:commandButton class=ui-button-success event=action update=&#64;form) bound to surgeryBillController.checkBeforeSave: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgDupConfirm&#39;).hide(); return false;) bound to offset:11985: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgDupConfirm&#39;).hide(); return false;) bound to offset:11985: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class SurgeryAddComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { bhtNo: string } = { bhtNo: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly surgeryBillControllerApi: SurgeryBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-surgery-add-xhtml');
  }

  protected navigateToSurgeryListFromAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.surgeryBillControllerApi.navigateToSurgeryListFromAdmissionProfile().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-bill-surgery-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSurgeryListFromAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/surgery_add.xhtml)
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

  protected checkBeforeSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: surgeryBillController.checkBeforeSave
    // business logic not yet extracted for checkBeforeSave — see eir::uir's module docs
    console.warn("checkBeforeSave: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveConfirmed(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: surgeryBillController.saveConfirmed
    // business logic not yet extracted for saveConfirmed — see eir::uir's module docs
    console.warn("saveConfirmed: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/theater/surgery_add.xhtml)
    this.submitting.set(false);
  }

  protected show_dlgDupConfirm(): void {
    (document.getElementById('dlg_dlgDupConfirm') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgDupConfirm(): void {
    (document.getElementById('dlg_dlgDupConfirm') as HTMLDialogElement | null)?.close();
  }
}
