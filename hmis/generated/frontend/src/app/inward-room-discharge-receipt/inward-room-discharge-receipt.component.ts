import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { AdmissionControllerApi } from '../api/admission-controller.api';

@Component({
  selector: 'app-inward-room-discharge-receipt',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToAdmissionProfilePage()" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="submit" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.roomForReceipt.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.roomForReceipt.patientEncounter.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.roomForReceipt.patientEncounter.patient.person.ageAsString not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.roomForReceipt.patientEncounter.dateOfAdmission not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.roomForReceipt.roomFacilityCharge.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.roomForReceipt.admittedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.roomForReceipt.dischargedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.roomForReceipt.dischargedBy.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): html_element_not_carried:style -->
      }
      <button type="button" routerLink="/admission-profile" [queryParams]="conversation.carried()">admission-profile</button>
      <!-- TODO(p:commandButton class=ui-button-info event=action onclick=window.print();) bound to offset:1880: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info event=action onclick=window.print();) bound to offset:1880: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardRoomDischargeReceiptComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-room-discharge-receipt-xhtml');
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_room_discharge_receipt.xhtml)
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
