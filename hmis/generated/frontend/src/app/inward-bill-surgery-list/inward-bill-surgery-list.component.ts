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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { SurgeryBillControllerApi } from '../api/surgery-bill-controller.api';
import { SurgeryBillControllerBlockingBillsForDeleteView } from '../api/models';

@Component({
  selector: 'app-inward-bill-surgery-list',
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
          <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
          <label class="mx-2">Type Patient Name or BHT : </label>
          <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <span>{{ displayValues.bhtNo }}</span>
          <button type="button" (click)="navigateToAddSurgeriesFromAdmissionProfile()" [disabled]="submitting()">Add Surgery</button>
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
          <table>
            <thead>
              <tr>
                <th>Bill No</th>
                <th>Type</th>
                <th>Surgery Bill Type</th>
                <th>Total</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              @for (bb of surgeryBillController.blockingBillsForDelete; track $index) {
                <tr>
                  <td>
      <!-- TODO(widget): element bound to surgeryBillController.blockingBillsForDelete not emitted: not_modelled_in_repeat -->
                  </td>
                  <td>
      <!-- TODO(widget): element bound to surgeryBillController.blockingBillsForDelete not emitted: not_modelled_in_repeat -->
                  </td>
                  <td>
      <!-- TODO(widget): element bound to surgeryBillController.blockingBillsForDelete not emitted: not_modelled_in_repeat -->
                  </td>
                  <td>
      <!-- TODO(widget): element bound to surgeryBillController.blockingBillsForDelete not emitted: not_modelled_in_repeat -->
                  </td>
                  <td>
      <!-- TODO(widget): element bound to surgeryBillController.blockingBillsForDelete not emitted: not_modelled_in_repeat -->
                  </td>
                </tr>
              }
            </tbody>
          </table>
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.surgeryList not emitted: endpoint_not_available -->
        </span>
      }
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
    </form>
  `,
})
export class InwardBillSurgeryListComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { bhtNo: string } = { bhtNo: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected surgeryBillController: { blockingBillsForDelete: SurgeryBillControllerBlockingBillsForDeleteView[] } = { blockingBillsForDelete: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly surgeryBillControllerApi: SurgeryBillControllerApi,
  ) {}
  // TODO(nav): outcome "/theater/surgery_bill_summary?faces-redirect=true" -> /surgery-bill-summary; action method navigateToSurgeryBillSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/inward_bill_surgery_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-inward-bill-surgery-list-xhtml');
    this.surgeryBillControllerApi.getBlockingBillsForDelete().subscribe({
      next: (value) => { this.surgeryBillController.blockingBillsForDelete = value;  },
      error: (error: unknown) => { console.error('surgeryBillController.blockingBillsForDelete', error); },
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

  protected navigateToAddSurgeriesFromAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.surgeryBillControllerApi.navigateToAddSurgeriesFromAdmissionProfile().subscribe({
      next: () => {
        void this.router.navigateByUrl('/surgery-add');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddSurgeriesFromAdmissionProfile', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/inward_bill_surgery_list.xhtml)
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
