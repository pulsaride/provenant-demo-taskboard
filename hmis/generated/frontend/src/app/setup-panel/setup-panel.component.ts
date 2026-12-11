import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InwardRawTextReceiptControllerApi } from '../api/inward-raw-text-receipt-controller.api';

@Component({
  selector: 'app-setup-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="streamPrintAgentZip()">
      <!-- TODO(ui_text): layout_attributes_unsupported:toggleable -->
      <ol class="mb-2 ps-3">
        <li>Download the print agent below and unzip it to <code>C:&#92;hmis-print&#92;</code>.</li>
        <li>Share the dot-matrix printer: Printer properties, Sharing tab, tick <i>Share this printer</i>.</li>
        <li>Copy <code>print-agent-config.example.json</code> to <code>print-agent-config.json</code> and set <code>PrinterPath</code> to the printer&#39;s exact name and <code>WatchFolder</code> to <code>C:&#92;hmis-print</code>.</li>
        <li>In Chrome, Settings, Downloads: set the location to <code>C:&#92;hmis-print</code> and turn off <i>Ask where to save each file</i>.</li>
        <li>Put a shortcut to <code>start-agent-hidden.vbs</code> in the Startup folder (<code>shell:startup</code>), then run it once.</li>
      </ol>
      <div class="d-flex gap-2 align-items-center">
        <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
        <button type="submit" [disabled]="submitting()">Download print agent (.zip)</button>
        <a href="https://github.com/hmislk/hmis/wiki/Dot-Matrix-Printing-for-Inward-Deposit-and-Payment-Receipts" target="_blank"> Full setup guide and troubleshooting </a>
      </div>
    </form>
  `,
})
export class SetupPanelComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardRawTextReceiptControllerApi: InwardRawTextReceiptControllerApi,
  ) {}

  protected streamPrintAgentZip(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardRawTextReceiptControllerApi.streamPrintAgentZip().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('streamPrintAgentZip', error);
        this.submitting.set(false);
      },
    });
  }
}
