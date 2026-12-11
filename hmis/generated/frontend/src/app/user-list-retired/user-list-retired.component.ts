import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-user-list-retired',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="cancelRetirement()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to webUserController.webUseLights not emitted: table_attributes_unsupported (ajax, column:rendered, column:sortBy, selection, selectionMode) -->
      <button type="submit" [disabled]="submitting()">Cancel Retirement</button>
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to webUserController.webUseLights: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to webUserController.webUseLights: ajax_owner_not_emitted -->
    </form>
  `,
})
export class UserListRetiredComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  protected cancelRetirement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.cancelRetirement().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelRetirement', error);
        this.submitting.set(false);
      },
    });
  }
}
