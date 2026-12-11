import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';

@Component({
  selector: 'app-upload-to-add-department-fees-by-item-code',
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" (click)="uploadToAddDepartmentFeesByItemCode()" [disabled]="submitting()">Upload and Add Fee Values</button>
      <button type="button" (click)="saveImportedDepartmentFees()" [disabled]="submitting()">Save Imported Fees</button>
      <!-- TODO(widget): p:dataTable bound to itemController.importedFees not emitted: table_attributes_unsupported (column:sortBy, filterBy, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to itemController.importFailures not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class UploadToAddDepartmentFeesByItemCodeComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
  ) {}

  protected uploadToAddDepartmentFeesByItemCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.uploadToAddDepartmentFeesByItemCode
    // business logic not yet extracted for uploadToAddDepartmentFeesByItemCode — see eir::uir's module docs
    console.warn("uploadToAddDepartmentFeesByItemCode: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveImportedDepartmentFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.saveImportedDepartmentFees
    // business logic not yet extracted for saveImportedDepartmentFees — see eir::uir's module docs
    console.warn("saveImportedDepartmentFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
