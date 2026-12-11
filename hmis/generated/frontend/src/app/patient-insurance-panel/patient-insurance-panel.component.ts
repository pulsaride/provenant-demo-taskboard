import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientInsuranceControllerApi } from '../api/patient-insurance-controller.api';
import { PatientInsuranceControllerInsuranceProfilesView } from '../api/models';

@Component({
  selector: 'app-patient-insurance-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addInsurance()">
      <div class="ui-panel">
        <!-- TODO(ui_text): layout_id_not_carried -->
        <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Insurance Profiles</label></span></div>
        <div class="ui-panel-content">
          <!-- TODO(ui_text): panel_group_attribute:id -->
          <div class="row g-2 align-items-end">
            <div class="col-12 col-md-3">
              <label class="form-label">Insurer / Credit Company</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="creditCompany" type="text" formControlName="creditCompany" />
              <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
            </div>
            <div class="col-6 col-md-2">
              <label class="form-label">Member ID</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="memberId" type="text" formControlName="memberId" class="w-100" />
              <!-- TODO(widget-attributes): attributes bound to memberId not reproduced: autocomplete -->
            </div>
            <div class="col-6 col-md-2">
              <label class="form-label">Policy No</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="policyNo" type="text" formControlName="policyNo" class="w-100" />
              <!-- TODO(widget-attributes): attributes bound to policyNo not reproduced: autocomplete -->
            </div>
            <div class="col-6 col-md-2">
              <label class="form-label">Reference No</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="referenceNo" type="text" formControlName="referenceNo" class="w-100" />
              <!-- TODO(widget-attributes): attributes bound to referenceNo not reproduced: autocomplete -->
            </div>
            <div class="col-6 col-md-1">
              <label class="form-label">Credit Limit</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="creditLimit" type="text" formControlName="creditLimit" class="w-100" />
              <!-- TODO(widget-attributes): attributes bound to creditLimit not reproduced: autocomplete, onclick -->
            </div>
            <div class="col-6 col-md-2">
              <label class="form-label">Valid From</label>
              <!-- TODO(widget): p:datePicker bound to validFrom not emitted: widget_type_unproven -->
            </div>
            <div class="col-6 col-md-2">
              <label class="form-label">Valid To</label>
              <!-- TODO(widget): p:datePicker bound to validTo not emitted: widget_type_unproven -->
            </div>
            <div class="col-6 col-md-1 d-flex align-items-end">
              <div>
                <label class="form-label d-block">Primary</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="primary" type="checkbox" formControlName="primary" />
              </div>
            </div>
            <div class="col-12 col-md-2">
              <button type="submit" [disabled]="submitting()">Add</button>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Insurer</th>
                <th>Member ID</th>
                <th>Policy No</th>
                <th>Reference No</th>
                <th>Credit Limit</th>
                <th>Valid From</th>
                <th>Valid To</th>
                <th>Primary</th>
                <th>Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (pi of patientInsuranceController.insuranceProfiles; track $index) {
                <tr>
                  <td>
                      {{ pi.creditCompany?.name }}
                  </td>
                  <td>
      <!-- TODO(widget): element bound to patientInsuranceController.insuranceProfiles not emitted: not_modelled_in_repeat -->
                  </td>
                  <td>
      <!-- TODO(widget): element bound to patientInsuranceController.insuranceProfiles not emitted: not_modelled_in_repeat -->
                  </td>
                  <td>
      <!-- TODO(widget): element bound to patientInsuranceController.insuranceProfiles not emitted: not_modelled_in_repeat -->
                  </td>
                  <td>
      <!-- TODO(widget): p:inputText bound to creditLimit not emitted: converter_number_unsupported (child:f:convertNumber) -->
                  </td>
                  <td>
      <!-- TODO(widget): p:datePicker bound to validFrom not emitted: widget_type_unproven -->
                  </td>
                  <td>
      <!-- TODO(widget): p:datePicker bound to validTo not emitted: widget_type_unproven -->
                      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  </td>
                  <td>
      <!-- TODO(widget): element bound to patientInsuranceController.insuranceProfiles not emitted: not_modelled_in_repeat -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): text_expression_not_carried -->
                  </td>
                  <td>
                      <div class="d-flex gap-1">
      <!-- TODO(widget): p:command bound to saveInsurance not emitted: row_command_not_carried:row_argument -->
                        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:command bound to deactivateInsurance not emitted: confirm_dialog_not_proven:no_global_dialog -->
                      </div>
                  </td>
                </tr>
              }
              @if ((patientInsuranceController.insuranceProfiles ?? []).length === 0) {
                <tr>
                  <td colspan="10">No insurance profiles recorded for this patient</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
      <!-- TODO(p:commandButton class=w-100 ui-button-success event=action process=gpAddInsurance update=gpAddInsurance tblInsurance) bound to patientInsuranceController.addInsurance: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=tblInsurance update=tblInsurance) bound to patientInsuranceController.saveInsurance: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this update=tblInsurance) bound to patientInsuranceController.deactivateInsurance: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PatientInsurancePanelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    creditCompany: [''],
    memberId: [''],
    policyNo: [''],
    referenceNo: [''],
    creditLimit: [0],
    primary: [false],
  });


  protected patientInsuranceController: { insuranceProfiles: PatientInsuranceControllerInsuranceProfilesView[] } = { insuranceProfiles: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientInsuranceControllerApi: PatientInsuranceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientInsuranceControllerApi.getInsuranceProfiles().subscribe({
      next: (value) => { this.patientInsuranceController.insuranceProfiles = value;  },
      error: (error: unknown) => { console.error('patientInsuranceController.insuranceProfiles', error); },
    });
  }

  protected addInsurance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientInsuranceController.addInsurance
    // business logic not yet extracted for addInsurance — see eir::uir's module docs
    console.warn("addInsurance: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
