import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-dosage-forms-multiple',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="string" formControlName="string">
        <option value="0">Active</option>
        <option value="1">De-Active</option>
      </select>
      <button type="button" (click)="fillPharmacyCategory()" [disabled]="submitting()">Fill</button>
      <button type="button" (click)="actveSelectedCategories()" [disabled]="submitting()">Active Categories</button>
      <button type="button" (click)="deActveSelectedCategories()" [disabled]="submitting()">De-Active Categories</button>
      <!-- TODO(widget): p:dataTable bound to dataAdministrationController.pharmaceuticalItemCategorys not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, selection) -->
      <!-- TODO(f:ajax event=change process=&#64;this update=pan) bound to string: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class DosageFormsMultipleComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    string: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_admin" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/admin/dosage_forms_multiple.xhtml@773)

  protected fillPharmacyCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: dataAdministrationController.fillPharmacyCategory
    // business logic not yet extracted for fillPharmacyCategory — see eir::uir's module docs
    console.warn("fillPharmacyCategory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected actveSelectedCategories(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: dataAdministrationController.actveSelectedCategories
    // business logic not yet extracted for actveSelectedCategories — see eir::uir's module docs
    console.warn("actveSelectedCategories: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected deActveSelectedCategories(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: dataAdministrationController.deActveSelectedCategories
    // business logic not yet extracted for deActveSelectedCategories — see eir::uir's module docs
    console.warn("deActveSelectedCategories: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
