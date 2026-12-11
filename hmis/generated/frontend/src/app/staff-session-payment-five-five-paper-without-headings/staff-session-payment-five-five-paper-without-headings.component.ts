import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerUserPreferenceView } from '../api/models';

@Component({
  selector: 'app-staff-session-payment-five-five-paper-without-headings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Payment Invoice</label>
      <label>Doctor Name</label>
      <label class="mx-2">:</label>
      <label>Session Name</label>
      <label class="mx-2">:</label>
      <label>Session Date</label>
      <label class="mx-2">:</label>
      <label>Session Date</label>
      <label class="mx-2">:</label>
      <label>Consultation Practitioner Fee</label>
      <label>Total</label>
      <label>Paid by : </label>
      <label>Paid Date : </label>
      <label>Printed by : </label>
      <span>{{ displayValues.name }}</span>
      <label>Printed Date : </label>
      <span>{{ displayValues.currentDate }}</span>
      <label>---------------------------------------</label>
      <label>Signature (Paid by)</label>
      <label>---------------------------------------------</label>
      <span>{{ displayValues.pharmacyBillFooter }}</span>
    </form>
  `,
})
export class StaffSessionPaymentFiveFivePaperWithoutHeadingsComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; currentDate: string; pharmacyBillFooter: string } = { name: '', currentDate: '', pharmacyBillFooter: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected sessionController: { currentDate: string | null; userPreference: SessionControllerUserPreferenceView | null } = { currentDate: null, userPreference: null };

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
    this.sessionControllerApi.getUserPreference().subscribe({
      next: (value) => { this.sessionController.userPreference = value;  },
      error: (error: unknown) => { console.error('sessionController.userPreference', error); },
    });
  }
}
