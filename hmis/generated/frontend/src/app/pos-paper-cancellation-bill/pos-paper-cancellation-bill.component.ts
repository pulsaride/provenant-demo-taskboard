import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerLoggedPreferenceView } from '../api/models';

@Component({
  selector: 'app-pos-paper-cancellation-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label> /</label>
      <label>Name</label>
      <label>Age / Sex</label>
      <label>/</label>
      <label>Admission Type</label>
      <label>BHT No</label>
      <label>Cancelled At</label>
      <label>Cancellation Bill No</label>
      <label>Payment Method</label>
      <label>Amount</label>
      <span>{{ displayValues.pharmacyBillFooter }}</span>
      <label>Powered by CareCode (Pvt) Ltd</label>
    </form>
  `,
})
export class PosPaperCancellationBillComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { pharmacyBillFooter: string } = { pharmacyBillFooter: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { loggedPreference: SessionControllerLoggedPreferenceView | null } = { loggedPreference: null };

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
    this.sessionControllerApi.getLoggedPreference().subscribe({
      next: (value) => { this.sessionController.loggedPreference = value;  },
      error: (error: unknown) => { console.error('sessionController.loggedPreference', error); },
    });
  }
}
