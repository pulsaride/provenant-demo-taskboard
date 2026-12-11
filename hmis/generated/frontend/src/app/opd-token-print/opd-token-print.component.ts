import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { OpdTokenControllerApi } from '../api/opd-token-controller.api';

@Component({
  selector: 'app-opd-token-print',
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
      <button type="button" (click)="navigateToCreateNewOpdToken()" [disabled]="submitting()">New OPD Token</button>
      <button type="button" (click)="navigateToNewOpdBillFromToken()" [disabled]="submitting()">New OPD Bill</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to currentToken not emitted: widget_not_proven -->
    </form>
  `,
})
export class OpdTokenPrintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly opdTokenControllerApi: OpdTokenControllerApi,
  ) {}

  protected navigateToCreateNewOpdToken(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.opdTokenControllerApi.navigateToCreateNewOpdToken().subscribe({
      next: () => {
        void this.router.navigateByUrl('/token-opd-token');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreateNewOpdToken', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNewOpdBillFromToken(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/token/opd_token_print.xhtml)
    // TODO(nav): outcome "/opd/opd_bill?faces-redirect=true" -> /opd-opd-bill; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/token/opd_token_print.xhtml)
    // TODO(nav): outcome "/opd/opd_bill_ac?faces-redirect=true" -> /opd-bill-ac; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/opd/token/opd_token_print.xhtml)
    this.opdBillControllerApi.navigateToNewOpdBillFromToken().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNewOpdBillFromToken', error);
        this.submitting.set(false);
      },
    });
  }
}
