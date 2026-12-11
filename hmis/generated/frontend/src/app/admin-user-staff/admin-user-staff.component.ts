import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-user-staff',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveUser()" data-legacy-body>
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
      <label>Select User</label>
      <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:source_shape (scrollHeight) -->
      <!-- TODO(widget): p:selectOneListbox bound to staff not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Save</button>
      <!-- TODO(f:ajax event=itemSelect process=user update=ins) bound to webUserController.completeUser: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminUserStaffComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}

  protected saveUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: webUserController.saveUser
    // business logic not yet extracted for saveUser — see eir::uir's module docs
    console.warn("saveUser: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
