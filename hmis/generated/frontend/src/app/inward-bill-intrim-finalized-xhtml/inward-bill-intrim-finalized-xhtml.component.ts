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
import { PatientEncounterReportControllerApi } from '../api/patient-encounter-report-controller.api';

@Component({
  selector: 'app-inward-bill-intrim-finalized-xhtml',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="selectAllBillItems()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">All Bill Items ( Pharmacy Issue )</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">patient Details</span></div>
              <div class="ui-panel-content">
                <label>Type Patinet Name or BHT : </label>
                <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:source_shape -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <button type="submit" [disabled]="submitting()">Fill</button>
              </div>
            </div>
            <div id="gpDetail" class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Issuing Details</span></div>
              <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to patientEncounterReportController.billItem not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect process=acPt2 update=:#&#123;p:resolveFirstComponentWithId(&#39;gpDetail&#39;,view).clientId&#125;) bound to patientEncounterReportController.current: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBillIntrimFinalizedXhtmlComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientEncounterReportControllerApi: PatientEncounterReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-bill-intrim-finalized-xhtml-xhtml');
  }

  protected selectAllBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientEncounterReportControllerApi.selectAllBillItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('selectAllBillItems', error);
        this.submitting.set(false);
      },
    });
  }
}
