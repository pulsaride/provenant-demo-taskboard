import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { InstitutionControllerUpdateCollectingCentreCreditLimitRequest } from '../api/models';

@Component({
  selector: 'app-lab-institutions-udate-credit-limit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="updateCollectingCentreCreditLimit()" data-legacy-body>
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
        <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
        <span>{{ displayValues.id }}</span>
      <!-- TODO(widget): output bound to institutionController.current.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.chequePrintingName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.institutionCode not emitted: endpoint_not_available -->
        <!-- TODO(widget): p:inputText bound to standardCreditLimit not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:inputText bound to allowedCredit not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:inputText bound to maxCreditLimit not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(widget): p:inputText bound to ballance not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <button type="submit" [disabled]="submitting()">Update Credit</button>
      }
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail) bound to institutionController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action) bound to institutionController.updateCollectingCentreCreditLimit: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class LabInstitutionsUdateCreditLimitComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number } = { id: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-institutions-udate-credit-limit-xhtml');
  }

  protected updateCollectingCentreCreditLimit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: institutionController.updateCollectingCentreCreditLimit
    // business logic not yet extracted for updateCollectingCentreCreditLimit — see eir::uir's module docs
    console.warn("updateCollectingCentreCreditLimit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
