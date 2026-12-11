import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationControllerApi } from '../api/investigation-controller.api';

@Component({
  selector: 'app-replaceable-ix',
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
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back </button>
      <button type="button" (click)="addItem()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:autoComplete bound to parentItem not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to childItem not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="removeItem()" [disabled]="submitting()">Remove </button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event=itemSelect process=cmbPi update=lstIfi) bound to itemForItemController.parentItem: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=cmbPi update=lstIfi) bound to itemForItemController.childItem: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReplaceableIxComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationControllerApi: InvestigationControllerApi,
  ) {}

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/replaceable_ix.xhtml)
    this.investigationControllerApi.navigateToManageInvestigation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemForItemController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemForItemController.removeItem
    // business logic not yet extracted for removeItem — see eir::uir's module docs
    console.warn("removeItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
