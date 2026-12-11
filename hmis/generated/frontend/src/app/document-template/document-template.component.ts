import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { DocumentTemplateControllerApi } from '../api/document-template-controller.api';
import { CoveringLetterColumn } from '../api/models';

@Component({
  selector: 'app-document-template',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveUserDocumentTemplate()" data-legacy-body>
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
      <label for="name" class="form-label fw-bold">Name:</label>
      <input id="name" type="text" formControlName="name" class="form-control mt-1" placeholder="Enter template name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: title, validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:force_selection_absent -->
      <label for="type" class="form-label fw-bold">Type:</label>
      <select id="type" formControlName="type">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: enum_options_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to type not reproduced: title, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="subject" type="text" formControlName="subject" class="form-control mt-1" placeholder="Enter email subject" />
      <!-- TODO(widget-attributes): attributes bound to subject not reproduced: required_expression_not_carried, title, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="rowColumnList" formControlName="rowColumnList" multiple>
        <!-- TODO(options): not emitted: item_mapping_unresolved -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to rowColumnList not reproduced: layout, title -->
      <!-- TODO(widget): p:selectBooleanButton bound to defaultTemplate not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): p:selectBooleanButton bound to autoGenerate not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <button type="submit" class="ui-button-success" [disabled]="submitting()">Save Template</button>
      <!-- TODO(widget): p:textEditor bound to contents not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event=change update=subjectPanel columnsPanel placeholdersCoveringLetter) bound to type: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;textEditorWidget&#39;).clear()) bound to offset:8903: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;textEditorWidget&#39;).clear()) bound to offset:8903: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DocumentTemplateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    type: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    subject: [''],
    rowColumnList: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected documentTemplateController: { coveringLetterColumns: CoveringLetterColumn[] } = { coveringLetterColumns: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly documentTemplateControllerApi: DocumentTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.documentTemplateControllerApi.getCoveringLetterColumns().subscribe({
      next: (value) => { this.documentTemplateController.coveringLetterColumns = value;  },
      error: (error: unknown) => { console.error('documentTemplateController.coveringLetterColumns', error); },
    });
  }

  protected saveUserDocumentTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: documentTemplateController.saveUserDocumentTemplate
    // business logic not yet extracted for saveUserDocumentTemplate — see eir::uir's module docs
    console.warn("saveUserDocumentTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
