import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-bms5x5-w-ithout-header-channel-bill-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Channel Payment Receipt</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Consultant</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Date / Time</label>
      <label>:</label>
      <label>-</label>
      <label>Room No.</label>
      <label>:</label>
      <label>Name</label>
      <label>:</label>
      <label>Gender / Age </label>
      <label>:</label>
      <label>Phone</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billFeesWIthoutZeroValue not emitted: repeat_source_unproven -->
      <label>Session Name</label>
      <label>:</label>
      <label>Bill No</label>
      <label>:</label>
      <label>Billed By</label>
      <label>:</label>
      <label>Printed By</label>
      <label>:</label>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.currentDate }}</span>
      <label>Bill ID :</label>
      <!-- TODO(widget): p:graphicImage bound to createBarcodeCode128 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.payments not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class Bms5x5WIthoutHeaderChannelBill1Component implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; currentDate: string } = { name: '', currentDate: '' };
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
