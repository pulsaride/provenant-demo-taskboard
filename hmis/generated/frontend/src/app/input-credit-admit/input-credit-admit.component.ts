import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-credit-admit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addCreditCompnay()">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label class="form-label">Company Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <label class="form-label">Credit Limit</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditLimit" type="text" formControlName="creditLimit" class="w-100 form-control" />
      <!-- TODO(widget-attributes): attributes bound to creditLimit not reproduced: autocomplete, onclick -->
      <label class="form-label">Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="descreption" type="text" formControlName="descreption" class="w-100 form-control" />
      <!-- TODO(widget-attributes): attributes bound to descreption not reproduced: autocomplete, onclick -->
      <label class="form-label">Policy Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="policyNo" type="text" formControlName="policyNo" class="w-100 form-control" />
      <!-- TODO(widget-attributes): attributes bound to policyNo not reproduced: autocomplete -->
      <label class="form-label">Reference Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referanceNo" type="text" formControlName="referanceNo" class="w-100 form-control" />
      <!-- TODO(widget-attributes): attributes bound to referanceNo not reproduced: autocomplete -->
      <button type="submit" [disabled]="submitting()">Add Credit Company</button>
      <!-- TODO(widget): p:dataTable bound to admissionController.encounterCreditCompanies not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=panelCompanyDesc) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=w-100 ui-button-success event=action process=&#64;parent update=tblCom gpDetails) bound to admissionController.addCreditCompnay: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=btnRemove update=tblCom) bound to admissionController.removeCreditCompany: ajax_process_target_unresolved:btnRemove -->
    </form>
  `,
})
export class InputCreditAdmitComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
    creditLimit: [0],
    descreption: [''],
    policyNo: [''],
    referanceNo: [''],
  });


  constructor(private readonly fb: FormBuilder) {}

  protected addCreditCompnay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: admissionController.addCreditCompnay
    // business logic not yet extracted for addCreditCompnay — see eir::uir's module docs
    console.warn("addCreditCompnay: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
