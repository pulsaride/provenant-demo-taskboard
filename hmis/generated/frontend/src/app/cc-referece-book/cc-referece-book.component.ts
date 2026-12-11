import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cc-referece-book',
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
      <label>Collecting Centre Name</label>
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <label>Book Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="strbookNumber" type="text" formControlName="strbookNumber" class="w-100" />
      <label>Starting Reference Number (Minimum 01)</label>
      <!-- TODO(widget): p:inputText bound to startingReferenceNumber not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Ending Reference Number (Maximum 99)</label>
      <!-- TODO(widget): p:inputText bound to endingReferenceNumber not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <button type="button" (click)="saveLabBook()" [disabled]="submitting()">Save</button>
    </form>
  `,
})
export class CcRefereceBookComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    strbookNumber: [''],
  });


  constructor(private readonly fb: FormBuilder) {}

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: agentReferenceBookController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveLabBook(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: agentReferenceBookController.saveLabBook
    // business logic not yet extracted for saveLabBook — see eir::uir's module docs
    console.warn("saveLabBook: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
