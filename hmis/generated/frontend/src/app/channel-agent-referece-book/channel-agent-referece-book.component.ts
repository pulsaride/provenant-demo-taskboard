import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-channel-agent-referece-book',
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
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(widget): p:inputNumber bound to bookNumber not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to startingReferenceNumber not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to endingReferenceNumber not emitted: widget_not_proven -->
      <button type="button" (click)="saveChannelBook()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to agentReferenceBookController.agentReferenceBooks not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;agentReferenceBookController.listnerChannelAgentSelect&#125; process=&#64;this update=tabView) bound to agentReferenceBookController.agentReferenceBook.institution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelAgentRefereceBookComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected saveChannelBook(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: agentReferenceBookController.saveChannelBook
    // business logic not yet extracted for saveChannelBook — see eir::uir's module docs
    console.warn("saveChannelBook: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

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
}
