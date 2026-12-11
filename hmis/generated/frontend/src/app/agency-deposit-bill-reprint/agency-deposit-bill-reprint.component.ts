import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AgentPaymentReceiveSearchControllerApi } from '../api/agent-payment-receive-search-controller.api';

@Component({
  selector: 'app-agency-deposit-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToCancelAgentBillView()" data-legacy-body>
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
      <button type="submit" class="ui-button-danger" [disabled]="submitting()">To Cancel </button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.netTotal }}</span>
    </form>
  `,
})
export class AgencyDepositBillReprintComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; deptId: string; paymentMethod: unknown; netTotal: number } = { name: '', deptId: '', paymentMethod: null, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly agentPaymentReceiveSearchControllerApi: AgentPaymentReceiveSearchControllerApi,
  ) {}

  protected navigateToCancelAgentBillView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.agentPaymentReceiveSearchControllerApi.navigateToCancelAgentBillView().subscribe({
      next: () => {
        void this.router.navigateByUrl('/agency-deposit-bill-cancellation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCancelAgentBillView', error);
        this.submitting.set(false);
      },
    });
  }
}
