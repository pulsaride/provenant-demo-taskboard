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
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-bill-intrim-print',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <label>Inward Final Bill</label>
                <div>
                  <button type="button" class="ui-button-info  mx-1" (click)="saveIntrimBill()" [disabled]="submitting()">Save Interim </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): call bound to inwardRawTextFinalBillController.streamInterimBill not emitted: endpoint_not_available -->
                  <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">navigateToSearchPatients</button>
                  <!-- TODO(ui_text): command_text_not_extracted -->
                  <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">navigateToOpdPatientProfile</button>
                  <!-- TODO(ui_text): command_text_not_extracted -->
                  <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">navigateToInpatientProfile</button>
                  <!-- TODO(ui_text): command_text_not_extracted -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): component_library_not_modelled --></td>
                  <td>
                    <table class="ui-panelgrid" style="min-width: 100%;">
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Total Charges</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.total }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Paid </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.paidAmount }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Due </label></td>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Adjusted Total </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.adjustedTotal }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Different With Actual and Adjusted </label></td>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                  <td>
                    <table>
                      <tbody>
                        <tr>
                          <td><label>Printing Admission Time</label></td>
                          <td>
                            <!-- TODO(widget): p:calendar bound to printingAdmissionTime not emitted: widget_type_unproven -->
                          </td>
                        </tr>
                        <tr>
                          <td><label>Printing Discharge Time</label></td>
                          <td>
                            <!-- TODO(widget): p:calendar bound to printingDischargeTime not emitted: widget_type_unproven -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
      <!-- TODO(widget): p:dataTable bound to intrimPrintController.currentBill.billItems not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): component_library_not_modelled -->
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=blur listener=#&#123;intrimPrintController.calAdjustedTotal()&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;Interim&#39;,view).clientId&#125;) bound to c.adjustedValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBillIntrimPrintComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; paidAmount: number; adjustedTotal: number } = { total: 0, paidAmount: 0, adjustedTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-bill-intrim-print-xhtml');
  }

  protected saveIntrimBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: intrimPrintController.saveIntrimBill
    // business logic not yet extracted for saveIntrimBill — see eir::uir's module docs
    console.warn("saveIntrimBill: business logic not yet extracted — see eir::uir's module docs");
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim_print.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim_print.xhtml)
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
}
