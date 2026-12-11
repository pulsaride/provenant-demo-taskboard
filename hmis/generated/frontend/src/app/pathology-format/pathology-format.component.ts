import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationItemControllerApi } from '../api/investigation-item-controller.api';

@Component({
  selector: 'app-pathology-format',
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
      <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="button" (click)="newTemplate()" [disabled]="submitting()">Add New Template</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <button type="button" (click)="saveTemplate()" [disabled]="submitting()">Save Template </button>
      <!-- TODO(widget): p:textEditor bound to htmltext not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=details) bound to investigationItemController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=details update=&#64;form) bound to investigationItemController.saveTemplate: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PathologyFormatComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationItemControllerApi: InvestigationItemControllerApi,
  ) {}

  protected newTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationItemControllerApi.newTemplate().subscribe({
      next: () => {
        this.reload_details();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('newTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: investigationItemController.saveTemplate
    // business logic not yet extracted for saveTemplate — see eir::uir's module docs
    console.warn("saveTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_details(): void {
  }
}
