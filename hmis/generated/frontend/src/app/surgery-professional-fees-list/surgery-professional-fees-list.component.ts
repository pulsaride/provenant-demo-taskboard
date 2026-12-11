import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-surgery-professional-fees-list',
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
        <span class="opdPanel">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <label>Type Surgery Name or BHT : </label>
          <!-- TODO(widget): p:autoComplete bound to selectedSurgeryBill not emitted: entity_converter_not_proven:source_shape -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <span>{{ displayValues.name }}</span>
          <span>{{ displayValues.bhtNo }}</span>
          <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
          <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
          <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
          <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to professionalFeeHoldController.navigateToProfessionalFeeHold not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToSurgeryProfessionalFees not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to inwardProfessionalBillController.surgeryProfessionalFeeBills not emitted: table_attributes_unsupported (column:rendered, rowExpandMode, rowExpansion) -->
        </span>
      }
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
    </form>
  `,
})
export class SurgeryProfessionalFeesListComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; bhtNo: string } = { name: '', bhtNo: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/inward_professional_fee_hold?faces-redirect=true" -> /inward-professional-fee-hold; action method navigateToProfessionalFeeHold(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/surgery_professional_fees_list.xhtml)
  // TODO(nav): outcome "/theater/surgery_professional_fees_cancel?faces-redirect=true" -> /surgery-professional-fees-cancel; action method navigateToSurgeryProfessionalFeeCancel(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/surgery_professional_fees_list.xhtml)
  // TODO(nav): outcome "/theater/surgery_professional_fees?faces-redirect=true" -> /surgery-professional-fees; action method navigateToSurgeryProfessionalFees(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/surgery_professional_fees_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-surgery-professional-fees-list-xhtml');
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/surgery_professional_fees_list.xhtml)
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

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/surgery_professional_fees_list.xhtml)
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
}
