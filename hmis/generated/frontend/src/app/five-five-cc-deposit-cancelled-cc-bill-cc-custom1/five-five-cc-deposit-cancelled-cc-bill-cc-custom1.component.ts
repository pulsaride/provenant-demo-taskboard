import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-five-five-cc-deposit-cancelled-cc-bill-cc-custom1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.address }}</span>
      <span>{{ displayValues.phone }}</span>
      <label>Collecting Centre Payment Receipt **Cancelled**</label>
      <label>Receipt No:</label>
      <label>Date:</label>
      <label>Time:</label>
      <label>Agency:</label>
      <label>Code:</label>
      <label>Type:</label>
      <label>Payment Type:</label>
      <label>Total:</label>
      <span>{{ displayValues.currentDate }}</span>
    </form>
  `,
})
export class FiveFiveCcDepositCancelledCcBillCcCustom1Component implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; address: string; phone: string; currentDate: string } = { name: '', address: '', phone: '', currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }
}
